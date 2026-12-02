import path from "path";
import fs from "fs/promises";
import { cp } from "fs/promises";
import chalk from "chalk";
import { AssetManager } from "./helpers/assets";
import { elementCdn } from "@hyperbook/types";
import {
  vfile,
  hyperbook,
  VFileBook,
  VFileGlossary,
  getPasswords,
  excludeMatcherFor,
  languagesOf,
} from "@hyperbook/fs";
import {
  clearCollectedPasswords,
  type ArchiveInclude,
} from "@hyperbook/markdown";
import {
  Hyperproject,
  HyperbookContext,
  HyperbookJson,
  HyperbookPage,
  Navigation,
} from "@hyperbook/types";
import { runArchive, type ArchiveIncludes } from "./archive";
import {
  ASSETS_FOLDER,
  buildSingleBookPage,
  buildSingleGlossaryPage,
  makeBaseCtx,
  runBuildProject,
  hostedRuntimeFor,
  writeSearchIndex,
} from "./build";

/** Simple concurrency limiter — avoids adding p-limit as a dependency. */
function pLimit(concurrency: number) {
  let active = 0;
  const queue: (() => void)[] = [];
  const next = () => {
    if (queue.length > 0) queue.shift()!();
  };
  return <T>(fn: () => Promise<T>): Promise<T> =>
    new Promise<T>((resolve, reject) => {
      const run = () => {
        active++;
        const release = () => {
          active--;
          next();
        };
        let running: Promise<T>;
        try {
          running = fn();
        } catch (e) {
          release();
          reject(e);
          return;
        }
        running.then(resolve, reject).finally(release);
      };
      if (active < concurrency) {
        run();
      } else {
        queue.push(run);
      }
    });
}

type ChangeType =
  | "content-book"
  | "content-glossary"
  | "public"
  | "config"
  | "structural"
  // A file inlined into one or more pages: those pages have to be rebuilt.
  | "dependency";

export class IncrementalBuilder {
  private root: string;
  private rootProject: Hyperproject;
  private hyperbookJson: HyperbookJson | null = null;
  private baseCtx: Pick<
    HyperbookContext,
    "config" | "makeUrl" | "project" | "root" | "version" | "passwords"
  > | null = null;
  private pagesAndSections: Pick<
    Navigation,
    "pages" | "sections" | "glossary"
  > | null = null;
  private pageList: HyperbookPage[] | null = null;
  private searchDocuments: Map<string, any[]> = new Map();
  private directives: Set<string> = new Set();
  // Archive includes per page, so a single page save can re-zip the archives it
  // declares includes for without a full rebuild.
  private archiveIncludes: Map<string, Record<string, ArchiveInclude[]>> =
    new Map();
  private rootOut: string = "";
  private assetsOut: string = "";
  private initialized = false;

  // Track known files for structural change detection
  private knownBookFiles: Set<string> = new Set();
  private knownGlossaryFiles: Set<string> = new Set();

  // Reverse dependency index: inlined file -> pages that inlined it. Built from
  // what each page actually read, so a change maps to the pages it can affect
  // rather than to a guess based on the file's folder.
  private dependents: Map<string, Set<string>> = new Map();
  // Page absolute path -> the file it was built from, to rebuild by dependency.
  private bookFileByPath: Map<string, VFileBook> = new Map();
  private glossaryFileByPath: Map<string, VFileGlossary> = new Map();
  // Nav-relevant shape of the last build, to notice when every page goes stale.
  private navigationFingerprint = "";
  // Asset copies already started. Pages rebuild concurrently, and two of them
  // wanting the same directive would otherwise run overlapping fs.cp calls
  // into one destination — which is not atomic, and whose failures are
  // swallowed. Keyed by asset, holding the in-flight promise.
  private assetCopies: Map<string, Promise<void>> = new Map();

  constructor(
    root: string,
    rootProject: Hyperproject,
    private readonly assets = new AssetManager(),
  ) {
    this.root = root;
    this.rootProject = rootProject;
  }

  async initialize(): Promise<void> {
    console.log(`${chalk.yellow("[Incremental]")} Full initial build...`);
    await this.fullRebuild(!!process.env.HYPERBOOK_CACHE);

    // Populate caches after full build
    await this.refreshCaches();
    this.initialized = true;
    console.log(
      `${chalk.green("[Incremental]")} Initial build complete. Incremental mode active.`,
    );
  }

  /**
   * Full rebuild that also repopulates the dependency graph and the cached
   * search documents, so incremental updates afterwards start from the truth.
   */
  private async fullRebuild(reuseCache = false): Promise<void> {
    this.dependents.clear();
    this.searchDocuments.clear();
    this.archiveIncludes.clear();
    // The full build rewrites the output tree, so nothing copied before it
    // can be assumed to still be there.
    this.assetCopies.clear();
    await runBuildProject(
      this.rootProject,
      this.rootProject,
      undefined,
      undefined,
      (href, result) => {
        this.recordPageResult(href, result);
      },
      this.assets,
      reuseCache,
    );
  }

  /** Indexes one page's dependencies, search documents and archive includes. */
  private recordPageResult(
    href: string,
    result: {
      dependencies: string[];
      searchDocuments: any[];
      archiveIncludes: Record<string, ArchiveInclude[]>;
    },
  ): void {
    this.archiveIncludes.set(href, result.archiveIncludes || {});
    // Drop stale edges first: a page that no longer uses a file must not keep
    // being rebuilt when that file changes.
    for (const pages of this.dependents.values()) {
      pages.delete(href);
    }
    for (const dependency of result.dependencies) {
      let pages = this.dependents.get(dependency);
      if (!pages) {
        pages = new Set();
        this.dependents.set(dependency, pages);
      }
      pages.add(href);
    }
    this.searchDocuments.set(href, result.searchDocuments);
  }

  /** All includes declared across the built pages, merged per archive name. */
  private aggregatedArchiveIncludes(): ArchiveIncludes {
    const includes: ArchiveIncludes = {};
    for (const perPage of this.archiveIncludes.values()) {
      for (const [name, list] of Object.entries(perPage)) {
        (includes[name] ||= []).push(...list);
      }
    }
    return includes;
  }

  /** Re-zips the archives with the includes all built pages declared. */
  private async refreshArchives(): Promise<void> {
    await runArchive(
      this.root,
      this.rootOut,
      "Incremental",
      this.aggregatedArchiveIncludes(),
    );
  }

  /**
   * Re-zips when the changed file is pulled into an archive via include=.
   * Editing an included asset otherwise left the zip stale in the dev server.
   */
  private async refreshArchivesIfInsideInclude(absPath: string): Promise<void> {
    const inside = Object.values(this.aggregatedArchiveIncludes()).some(
      (list) =>
        list.some((inc) => {
          const src = path.resolve(this.root, "." + inc.src);
          return absPath === src || absPath.startsWith(src + path.sep);
        }),
    );
    if (inside) {
      await this.refreshArchives();
    }
  }

  /**
   * Everything that is baked into every page's HTML — the sidebar, page order,
   * titles. When this changes, one rebuilt page is not enough.
   */
  private computeNavigationFingerprint(): string {
    return JSON.stringify({
      sections: this.pagesAndSections?.sections ?? [],
      pages: this.pagesAndSections?.pages ?? [],
    });
  }

  private async refreshCaches(): Promise<void> {
    const project = this.rootProject;
    if (project.type !== "book") {
      // For libraries, we don't support incremental — always full rebuild
      return;
    }

    this.hyperbookJson = await hyperbook.getJson(this.root);
    let basePath = project.basePath;

    if (!basePath && this.hyperbookJson?.basePath) {
      basePath = this.hyperbookJson.basePath;
    }
    if (basePath && !basePath.startsWith("/")) {
      basePath = "/" + basePath;
    }
    if (basePath && basePath.endsWith("/")) {
      basePath = basePath.slice(0, -1);
    }
    this.hyperbookJson.basePath = basePath;

    // Reloaded on every full init, so editing the registry during a dev
    // session takes effect.
    const { passwords } = await getPasswords(this.root, this.hyperbookJson, {
      reload: true,
    });
    this.baseCtx = {
      ...makeBaseCtx(this.root, this.hyperbookJson, basePath, this.rootProject),
      passwords,
    };
    this.pagesAndSections = await hyperbook.getPagesAndSections(this.root);
    this.pageList = hyperbook.getPageList(
      this.pagesAndSections.sections,
      this.pagesAndSections.pages,
    );

    this.rootOut = path.join(this.root, ".hyperbook", "out");
    this.assetsOut = path.join(this.rootOut, ASSETS_FOLDER);

    // Track known files
    this.knownBookFiles.clear();
    this.knownGlossaryFiles.clear();
    this.bookFileByPath.clear();
    this.glossaryFileByPath.clear();
    const bookFiles = await vfile.listForFolder(this.root, "book");
    for (const f of bookFiles) {
      this.knownBookFiles.add(f.path.absolute);
      this.bookFileByPath.set(f.path.absolute, f);
    }
    const glossaryFiles = await vfile.listForFolder(this.root, "glossary");
    for (const f of glossaryFiles) {
      this.knownGlossaryFiles.add(f.path.absolute);
      this.glossaryFileByPath.set(f.path.absolute, f);
    }

    this.navigationFingerprint = this.computeNavigationFingerprint();
  }

  classifyChange(
    filePath: string,
    eventType: "add" | "change" | "unlink",
  ): ChangeType {
    const absPath = path.resolve(this.root, filePath);

    // Config changes always trigger full rebuild
    if (filePath === "hyperbook.json" || filePath === "hyperlibrary.json") {
      return "config";
    }

    // A file some page inlined — rebuild those pages, whatever folder it is in.
    // Checked before the folder rules, because a `src=` target usually lives in
    // public/ or book/ and would otherwise be treated as a plain asset.
    if (this.dependents.get(absPath)?.size) {
      return "dependency";
    }

    // Public file changes (check before structural to avoid unnecessary full rebuilds)
    const publicDir = path.join(this.root, "public");
    const bookPublicDir = path.join(this.root, "book-public");
    const glossaryPublicDir = path.join(this.root, "glossary-public");
    if (
      absPath.startsWith(publicDir + path.sep) ||
      absPath.startsWith(bookPublicDir + path.sep) ||
      absPath.startsWith(glossaryPublicDir + path.sep)
    ) {
      return "public";
    }

    // File add/delete is structural (affects navigation)
    if (eventType === "add" || eventType === "unlink") {
      return "structural";
    }

    // Content changes to book files
    const bookDir = path.join(this.root, "book");
    if (absPath.startsWith(bookDir + path.sep) || absPath === bookDir) {
      const isMarkdown =
        filePath.endsWith(".md") ||
        filePath.endsWith(".md.hbs") ||
        filePath.endsWith(".md.json") ||
        filePath.endsWith(".md.yml");
      if (isMarkdown) {
        return "content-book";
      }
      return "public";
    }

    // Content changes to glossary files
    const glossaryDir = path.join(this.root, "glossary");
    if (absPath.startsWith(glossaryDir + path.sep) || absPath === glossaryDir) {
      // A picture next to a glossary page is an asset, like one in book/.
      const isMarkdown =
        filePath.endsWith(".md") ||
        filePath.endsWith(".md.hbs") ||
        filePath.endsWith(".md.json") ||
        filePath.endsWith(".md.yml");
      if (!isMarkdown && absPath !== glossaryDir) {
        return "public";
      }
      return "content-glossary";
    }

    // Template/snippet changes or anything else → structural (full rebuild)
    return "structural";
  }

  async handleChange(
    filePath: string,
    eventType: "add" | "change" | "unlink",
  ): Promise<{ changedPages: string[] | "*" }> {
    // A protect block added anywhere changes what a ::passwordlist elsewhere
    // should list, so the collected report never survives a change.
    clearCollectedPasswords(this.root);

    // A book in several languages is built once per language; rebuilding a
    // page here would only reach one of them, so it is rebuilt as a whole.
    const multilingual =
      this.rootProject.type === "book" &&
      languagesOf(await hyperbook.getJson(this.root)).length > 0;
    if (!this.initialized || this.rootProject.type !== "book" || multilingual) {
      // Fall back to full rebuild for libraries or uninitialized state
      await this.fullRebuild();
      await this.refreshCaches();
      // A first build that threw leaves the builder uninitialized, and the dev
      // server now survives that. Once one succeeds the caches are true again,
      // so incremental mode can take over rather than staying on full rebuilds
      // for the rest of the session.
      if (this.rootProject.type === "book") {
        this.initialized = true;
      }
      return { changedPages: "*" };
    }

    const changeType = this.classifyChange(filePath, eventType);

    switch (changeType) {
      case "config":
      case "structural": {
        console.log(
          `${chalk.yellow("[Incremental]")} Structural change detected, full rebuild...`,
        );
        vfile.clean(this.root);
        await this.fullRebuild();
        await this.refreshCaches();
        return { changedPages: "*" };
      }

      case "dependency": {
        const absPath = path.resolve(this.root, filePath);
        const pages = [...(this.dependents.get(absPath) || [])];
        console.log(
          `${chalk.yellow("[Incremental]")} Dependency change: ${filePath} -> ${pages.length} page(s)`,
        );

        // The file itself may also be a served asset (a `src=` script under
        // public/ is both inlined and downloadable), so copy it as well.
        await this.copyIfPublic(filePath);
        // It may also be pulled into a zip via an archive's include=.
        await this.refreshArchivesIfInsideInclude(absPath);

        vfile.clean(this.root);
        await this.refreshCaches();

        const rebuilt: string[] = [];
        // Index once: the per-page scan of both maps was quadratic in the
        // number of affected pages.
        const absoluteByHref = new Map<string, string>();
        for (const f of this.bookFileByPath.values()) {
          absoluteByHref.set(f.path.href || "/", f.path.absolute);
        }
        for (const f of this.glossaryFileByPath.values()) {
          // Book pages win on a collision, as they did before.
          const href = f.path.href || "/glossary";
          if (!absoluteByHref.has(href)) {
            absoluteByHref.set(href, f.path.absolute);
          }
        }

        // Rebuild all affected pages concurrently with a concurrency limit
        // to avoid overwhelming the CPU for large dependency graphs.
        const limit = pLimit(4);
        const results = await Promise.all(
          pages.map((href) =>
            limit(async () => {
              const absolute = absoluteByHref.get(href);
              if (!absolute) return null;
              return this.rebuildPage(absolute);
            }),
          ),
        );
        for (const r of results) {
          if (r) rebuilt.push(r);
        }

        await this.refreshSearchIndex();
        console.log(
          `${chalk.green("[Incremental]")} Rebuilt: ${rebuilt.join(", ") || "nothing"}`,
        );
        return { changedPages: rebuilt };
      }

      case "content-book": {
        console.log(
          `${chalk.yellow("[Incremental]")} Content change: ${filePath}`,
        );
        // Clear vfile cache so it re-reads the changed file
        vfile.clean(this.root);
        // Refresh navigation (fast — reads frontmatter only)
        this.pagesAndSections = await hyperbook.getPagesAndSections(this.root);
        this.pageList = hyperbook.getPageList(
          this.pagesAndSections.sections,
          this.pagesAndSections.pages,
        );

        const bookFiles = await vfile.listForFolder(this.root, "book");
        const absPath = path.resolve(this.root, filePath);
        const changedFile = bookFiles.find((f) => f.path.absolute === absPath);

        if (!changedFile) {
          console.log(
            `${chalk.yellow("[Incremental]")} Could not find changed file, full rebuild...`,
          );
          await this.fullRebuild();
          await this.refreshCaches();
          return { changedPages: "*" };
        }

        const result = await buildSingleBookPage(
          changedFile,
          this.baseCtx!,
          this.pageList,
          this.pagesAndSections,
          this.rootOut,
          this.assetsOut,
          this.hyperbookJson!,
        );

        // A page that stops declaring includes still leaves a stale zip, so
        // compare against what the page declared before this rebuild.
        const hadIncludes = Object.keys(
          this.archiveIncludes.get(changedFile.path.href || "/") || {},
        ).length;

        // Reindex, so a page that dropped a `src=` or a snippet stops being
        // rebuilt when that file changes.
        this.recordPageResult(changedFile.path.href || "/", result);
        for (const directive of result.directives) {
          this.directives.add(directive);
        }

        // Copy any new directive assets
        await this.copyDirectiveAssets(result.directives);
        await this.copyEmojiAssets(result.emojis);

        const changedHref = changedFile.path.href || "/";

        // The sidebar is baked into every page, so a rename or reorder makes
        // all of them stale — rebuilding just this one would leave the rest
        // showing the old title.
        const nextFingerprint = this.computeNavigationFingerprint();
        if (nextFingerprint !== this.navigationFingerprint) {
          console.log(
            `${chalk.yellow("[Incremental]")} Navigation changed, rebuilding all pages...`,
          );
          this.navigationFingerprint = nextFingerprint;
          const navLimit = pLimit(4);
          await Promise.all(
            [...this.bookFileByPath.keys()]
              .filter((absolute) => absolute !== absPath)
              .map((absolute) => navLimit(() => this.rebuildPage(absolute))),
          );
          await Promise.all(
            [...this.glossaryFileByPath.keys()].map((absolute) =>
              navLimit(() => this.rebuildPage(absolute)),
            ),
          );
          await this.refreshSearchIndex();
          if (hadIncludes || Object.keys(result.archiveIncludes).length) {
            await this.refreshArchives();
          }
          return { changedPages: "*" };
        }

        await this.refreshSearchIndex();
        if (hadIncludes || Object.keys(result.archiveIncludes).length) {
          await this.refreshArchives();
        }
        console.log(`${chalk.green("[Incremental]")} Rebuilt: ${changedHref}`);
        return { changedPages: [changedHref] };
      }

      case "content-glossary": {
        console.log(
          `${chalk.yellow("[Incremental]")} Glossary change: ${filePath}`,
        );
        vfile.clean(this.root);
        this.pagesAndSections = await hyperbook.getPagesAndSections(this.root);
        this.pageList = hyperbook.getPageList(
          this.pagesAndSections.sections,
          this.pagesAndSections.pages,
        );

        const glossaryFiles = await vfile.listForFolder(this.root, "glossary");
        const absPath = path.resolve(this.root, filePath);
        const changedFile = glossaryFiles.find(
          (f) => f.path.absolute === absPath,
        );

        if (!changedFile) {
          console.log(
            `${chalk.yellow("[Incremental]")} Could not find changed glossary file, full rebuild...`,
          );
          await this.fullRebuild();
          await this.refreshCaches();
          return { changedPages: "*" };
        }

        const result = await buildSingleGlossaryPage(
          changedFile,
          this.baseCtx!,
          this.pageList,
          this.pagesAndSections,
          this.rootOut,
          this.assetsOut,
          this.hyperbookJson!,
        );

        const hadIncludes = Object.keys(
          this.archiveIncludes.get(changedFile.path.href || "/glossary") || {},
        ).length;

        this.recordPageResult(changedFile.path.href || "/glossary", result);
        for (const directive of result.directives) {
          this.directives.add(directive);
        }

        await this.copyDirectiveAssets(result.directives);
        await this.copyEmojiAssets(result.emojis);

        const changedHref = changedFile.path.href || "/glossary";
        await this.refreshSearchIndex();
        if (hadIncludes || Object.keys(result.archiveIncludes).length) {
          await this.refreshArchives();
        }
        console.log(`${chalk.green("[Incremental]")} Rebuilt: ${changedHref}`);
        return { changedPages: [changedHref] };
      }

      case "public": {
        console.log(
          `${chalk.yellow("[Incremental]")} Public file change: ${filePath}`,
        );
        await this.copyIfPublic(filePath);
        // A file under book/ that an archive includes is part of a zip, not
        // just a plain asset.
        await this.refreshArchivesIfInsideInclude(
          path.resolve(this.root, filePath),
        );

        // No page inlined this file — it is a plain asset, so nothing needs
        // rebuilding, but any page could embed it, so reload everything.
        return { changedPages: "*" };
      }
    }
  }

  /** Copies a changed file to the output if it lives in a public folder. */
  private async copyIfPublic(filePath: string): Promise<void> {
    const absPath = path.resolve(this.root, filePath);
    // The folders whose files are copied as they are, and where they go:
    // book/ is served from the root, glossary/ under /glossary (see the
    // book-public and glossary-public folders of the fs package).
    const publicDirs: [string, string][] = [
      [path.join(this.root, "public"), ""],
      [path.join(this.root, "book"), ""],
      [path.join(this.root, "glossary"), "glossary"],
    ];
    for (const [dir, under] of publicDirs) {
      if (!absPath.startsWith(dir + path.sep)) continue;
      const relativePath = path.join(under, path.relative(dir, absPath));
      const destPath = path.join(this.rootOut, relativePath);
      // A Typst source is part of the site only when a page offers it for
      // download; the full build copied those, so only they are updated.
      if (
        absPath.toLowerCase().endsWith(".typ") &&
        !(await fs.stat(destPath).catch(() => null))
      ) {
        return;
      }
      // `exclude` in hyperbook.json: such a file is not part of the site.
      const excluded = excludeMatcherFor(
        await vfile.getJson(this.root).catch(() => null),
      );
      if (excluded(relativePath)) {
        await fs.rm(destPath, { force: true });
        return;
      }
      try {
        await fs.mkdir(path.dirname(destPath), { recursive: true });
        await cp(absPath, destPath);
        console.log(`${chalk.green("[Incremental]")} Copied: ${relativePath}`);
      } catch (e) {
        console.log(
          `${chalk.red("[Incremental]")} Failed to copy: ${relativePath}`,
        );
      }
      return;
    }
  }

  /** Rebuilds one book or glossary page and reindexes what it consumed. */
  private async rebuildPage(absPath: string): Promise<string | null> {
    const bookFile = this.bookFileByPath.get(absPath);
    if (bookFile) {
      const result = await buildSingleBookPage(
        bookFile,
        this.baseCtx!,
        this.pageList!,
        this.pagesAndSections!,
        this.rootOut,
        this.assetsOut,
        this.hyperbookJson!,
      );
      const href = bookFile.path.href || "/";
      this.recordPageResult(href, result);
      for (const directive of result.directives) {
        this.directives.add(directive);
      }
      await this.copyDirectiveAssets(result.directives);
      await this.copyEmojiAssets(result.emojis);
      return href;
    }

    const glossaryFile = this.glossaryFileByPath.get(absPath);
    if (glossaryFile) {
      const result = await buildSingleGlossaryPage(
        glossaryFile,
        this.baseCtx!,
        this.pageList!,
        this.pagesAndSections!,
        this.rootOut,
        this.assetsOut,
        this.hyperbookJson!,
      );
      const href = glossaryFile.path.href || "/glossary";
      this.recordPageResult(href, result);
      for (const directive of result.directives) {
        this.directives.add(directive);
      }
      await this.copyDirectiveAssets(result.directives);
      await this.copyEmojiAssets(result.emojis);
      return href;
    }

    return null;
  }

  /** Rewrites search.js from the cached per-page documents. */
  private async refreshSearchIndex(): Promise<void> {
    if (!this.hyperbookJson?.search) return;
    const all: any[] = [];
    for (const docs of this.searchDocuments.values()) {
      all.push(...docs);
    }
    await writeSearchIndex(
      this.hyperbookJson,
      this.baseCtx!,
      all,
      this.rootOut,
      "Incremental",
    );
  }

  /**
   * Runs `copy` at most once per key. The entry is registered synchronously,
   * so concurrent callers await the same copy rather than racing it.
   */
  private copyOnce(key: string, copy: () => Promise<void>): Promise<void> {
    let inFlight = this.assetCopies.get(key);
    if (!inFlight) {
      inFlight = copy();
      this.assetCopies.set(key, inFlight);
      inFlight.catch(() => this.assetCopies.delete(key));
    }
    return inFlight;
  }

  /**
   * Emojis are copied one file at a time, so a book only ships the Twemoji
   * images it actually uses.
   */
  private async copyEmojiAssets(newEmojis: string[]): Promise<void> {
    if (newEmojis.length === 0) return;
    const emojiPath = path.join(__dirname, "assets", "emoji");
    const emojiOut = path.join(this.assetsOut, "emoji");
    await Promise.all(
      newEmojis.map((emoji) =>
        this.copyOnce(`emoji:${emoji}`, async () => {
          await fs.mkdir(emojiOut, { recursive: true });
          try {
            await cp(
              path.join(emojiPath, `${emoji}.svg`),
              path.join(emojiOut, `${emoji}.svg`),
            );
          } catch {
            // Emoji has no asset
          }
        }),
      ),
    );
  }

  private async copyDirectiveAssets(newDirectives: string[]): Promise<void> {
    await Promise.all(
      newDirectives.map((directive) =>
        this.copyOnce(`directive:${directive}`, async () => {
          await this.assets.copyDirective(
            directive,
            this.assetsOut,
            !!(
              this.hyperbookJson &&
              elementCdn(
                this.hyperbookJson,
                directive,
                hostedRuntimeFor(directive),
              )
            ),
          );
        }),
      ),
    );
  }
}

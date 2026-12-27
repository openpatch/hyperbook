import path, { posix } from "path";
import fs, { mkdir } from "fs/promises";
import chalk from "chalk";
import readline from "readline";
import {
  hyperproject,
  vfile,
  hyperbook,
  VFileBook,
  VFileGlossary,
  getPasswords,
  copy,
  withLanguage,
  languagesOf,
  currentLanguage,
  languageBasePath,
} from "@hyperbook/fs";
import { VFile } from "vfile";
import {
  formatMessageSummary,
  lineOffsetFor,
  reportMessages,
  type MessageCounts,
} from "./helpers/report-error";
import {
  breakProgressLine,
  endProgress,
  writeProgress,
} from "./helpers/terminal";
import { runArchive } from "./archive";
import { runTypst, writeTypstPackages } from "./typst";
import { makeDir } from "./helpers/make-dir";
import { rimraf } from "rimraf";
import unzipper from "unzipper";
import {
  Link,
  Hyperproject,
  HyperbookContext,
  HyperbookJson,
  HyperbookPage,
  HyperbookSection,
  Navigation,
  PageLanguages,
  isExternalUrl,
} from "@hyperbook/types";
import lunr from "lunr";
import {
  process as hyperbookProcess,
  stripProtectBlocks,
  storedElements,
  type ArchiveInclude,
  type StoredElement,
  type TypstJob,
  type TypstPackage,
} from "@hyperbook/markdown";
import packageJson from "./package.json";
import { AssetManager } from "./helpers/assets";
import { HostedRuntime, elementCdn, runtimePart } from "@hyperbook/types";

export const ASSETS_FOLDER = "__hyperbook_assets";

/**
 * Builds the lunr index and writes search.js. Extracted so the dev server can
 * regenerate it after an incremental rebuild instead of leaving it stale.
 */
/**
 * A lunr language plugin: from the copy next to the bundled CLI, else from
 * the lunr-languages package (Hyperbook run from its sources, as in tests).
 */
function lunrLanguage(file: string): (l: typeof lunr) => void {
  try {
    return require(`./lunr-languages/${file}`);
  } catch {
    // A path made at runtime: bundlers (ncc, the VS Code extension's
    // webpack) must not try to bundle the package's min/ folder, which its
    // exports do not allow as a whole.
    const fallback = path.join(
      path.dirname(require.resolve("lunr-languages/package.json")),
      "min",
      file,
    );
    return require(fallback);
  }
}

export async function writeSearchIndex(
  hyperbookJson: HyperbookJson,
  baseCtx: Pick<HyperbookContext, "makeUrl">,
  searchDocuments: any[],
  rootOut: string,
  prefix = "Hyperbook",
): Promise<void> {
  if (!hyperbookJson.search) return;

  const documents: Record<string, any> = {};
  console.log(`${chalk.blue(`[${prefix}]`)} Building search index`);

  let foundLanguage = false;
  if (hyperbookJson.language && hyperbookJson.language !== "en") {
    try {
      // The code ends up in a require() path, so only a bare language code is
      // accepted; anything else could load a file from the book itself.
      if (!/^[a-z]{2,3}$/.test(hyperbookJson.language)) {
        throw new Error(`Not a language code: ${hyperbookJson.language}`);
      }
      // Only register lunr language plugins once to avoid "Overwriting" warnings
      if (!(lunr as any)["_hyperbook_lang_loaded_" + hyperbookJson.language]) {
        lunrLanguage("lunr.stemmer.support.min.js")(lunr);
        lunrLanguage(`lunr.${hyperbookJson.language}.min.js`)(lunr);
        (lunr as any)["_hyperbook_lang_loaded_" + hyperbookJson.language] =
          true;
      }
      foundLanguage = true;
    } catch (e) {
      console.log(e);
      console.log(
        `${chalk.yellow(`[${prefix}]`)} ${hyperbookJson.language} is not a valid value for the language key. See https://github.com/MihaiValentin/lunr-languages for possible values. Falling back to English.`,
      );
    }
  }

  const idx = lunr(function () {
    if (foundLanguage) {
      // @ts-ignore
      this.use(lunr[hyperbookJson.language]);
    }
    this.ref("href");
    this.field("description");
    this.field("keywords");
    this.field("heading");
    this.field("content");
    this.metadataWhitelist = ["position"];

    searchDocuments.forEach((doc) => {
      const href = baseCtx.makeUrl(doc.href, "book");
      const docWithBase = {
        ...doc,
        href,
      };
      this.add(docWithBase);
      documents[href] = docWithBase;
    });
  });

  // An ES module rather than globals, so the client can `import()` it lazily on
  // the first search instead of every page paying for it up front.
  const js = `
export const LUNR_INDEX = ${JSON.stringify(idx)};
export const SEARCH_DOCUMENTS = ${JSON.stringify(documents)};
`;

  await fs.writeFile(path.join(rootOut, ASSETS_FOLDER, "search.js"), js);
}

/** A book page and the elements on it that keep a reader's work. */
export interface ElementPage {
  href: string;
  title: string;
  /** The names of the sections the page is in, outermost first. */
  sections?: string[];
  elements: StoredElement[];
}

/** href → the names of the sections around it, from the navigation. */
function sectionPaths(
  sections: {
    name?: string;
    href?: string;
    pages: { href?: string }[];
    sections: any[];
  }[],
  outer: string[] = [],
  paths = new Map<string, string[]>(),
): Map<string, string[]> {
  for (const section of sections) {
    const path = section.name ? [...outer, section.name] : outer;
    for (const page of section.pages) {
      if (page.href) paths.set(page.href, path);
    }
    sectionPaths(section.sections, path, paths);
  }
  return paths;
}

/**
 * Writes `_hyperbook/elements.json`: which element (and store table) a
 * saved row belongs to, page by page in the book's order. Hyperbook Cloud
 * reads it to show teachers what their students worked on; only books with
 * `cloud` get it. Pages outside the navigation (hidden ones) come last.
 */
export async function writeElementIndex(
  rootOut: string,
  pages: ElementPage[],
  pageList: { href?: string; name?: string }[],
  sections: Parameters<typeof sectionPaths>[0] = [],
): Promise<void> {
  const order = new Map(pageList.map((p, i) => [p.href || "/", i]));
  // The name the navigation shows (front matter `name` or `title`), so the
  // teacher sees the same titles as in the book.
  const names = new Map(pageList.map((p) => [p.href || "/", p.name]));
  const paths = sectionPaths(sections);
  const withSections = pages.map((page) => {
    const path = paths.get(page.href);
    const title = names.get(page.href) || page.title;
    return path && path.length > 0
      ? { ...page, title, sections: path }
      : { ...page, title };
  });
  const sorted = [...withSections].sort(
    (a, b) =>
      (order.get(a.href) ?? Infinity) - (order.get(b.href) ?? Infinity) ||
      a.href.localeCompare(b.href),
  );
  const dir = path.join(rootOut, "_hyperbook");
  await makeDir(dir, { recursive: true });
  await fs.writeFile(
    path.join(dir, "elements.json"),
    JSON.stringify({ version: 1, pages: sorted }),
  );
}

/** Called once per built page so a caller can index what each page consumed. */
export type PageResultSink = (href: string, result: SinglePageResult) => void;

export interface SinglePageResult {
  searchDocuments: any[];
  directives: string[];
  /** Twemoji file names used on this page, without the .svg extension. */
  emojis: string[];
  /** Absolute paths whose contents were inlined into this page. */
  dependencies: string[];
  /** Non-fatal diagnostics this page produced, already printed. */
  messages: MessageCounts;
  /**
   * The raw diagnostics behind `messages`, for hosts that surface them in
   * their own UI — the VS Code preview maps them onto squiggles in the
   * editor. Positions are relative to the processed markdown.
   */
  rawMessages: unknown[];
  /** Lines of the source before the processed markdown (null: no honest mapping). */
  lineOffset: number | null;
  /** Archive includes this page's archive directives declared, by archive name. */
  archiveIncludes: Record<string, ArchiveInclude[]>;
  /** Typst documents this page shows (`::pdf` with a `.typ` source). */
  typstJobs: TypstJob[];
  /** `.typ` sources this page hands out as they are (`:download`). */
  typstDownloads: string[];
  /** Elements that keep a reader's work, in page order (for elements.json). */
  storedElements: StoredElement[];
}

/** A page run through the markdown pipeline, before anything is written. */
export interface ProcessedPage {
  result: VFile;
  /** Absolute paths whose contents were inlined into this page. */
  dependencies: Set<string>;
  /**
   * Lines to add to the result's positions to land on the source the author
   * edits, or null when snippets or templates make that impossible.
   */
  lineOffset: number | null;
}

/** Runs a page's markdown through the pipeline with the given navigation. */
async function processPage(
  file: VFileBook | VFileGlossary,
  baseCtx: Pick<
    HyperbookContext,
    "config" | "makeUrl" | "project" | "root" | "version" | "passwords"
  >,
  navigation: Navigation,
): Promise<ProcessedPage> {
  // Templates and snippets were inlined while the vfile was read; directive
  // `src=` files are collected as the markdown is processed.
  const dependencies = new Set<string>(
    (file.markdown.dependencies || []).map((d) => path.resolve(file.root, d)),
  );
  const languages = pageLanguages(baseCtx.config, file.path.href);
  const ctx: HyperbookContext = {
    ...baseCtx,
    ...(languages
      ? {
          languages,
          config: {
            ...baseCtx.config,
            links: [...(baseCtx.config.links || []), languageMenu(languages)],
          },
        }
      : {}),
    navigation,
    dependencies,
  };
  // Pass a VFile rather than a bare string so build errors name the source
  // file instead of reporting a bare line number.
  const result = await hyperbookProcess(
    new VFile({ path: file.path.absolute, value: file.markdown.content }),
    ctx,
  );
  return {
    result,
    dependencies,
    // Positions are relative to the processed markdown, which has lost its
    // frontmatter; shift them back onto the file.
    lineOffset: lineOffsetFor(
      await fs.readFile(file.path.absolute, "utf8").catch(() => ""),
      file.markdown.content,
    ),
  };
}

/**
 * Processes a book page without writing or printing anything: what a build
 * does with it up to the HTML, for callers that only want the diagnostics.
 */
export async function processBookPage(
  file: VFileBook,
  baseCtx: Pick<
    HyperbookContext,
    "config" | "makeUrl" | "project" | "root" | "version" | "passwords"
  >,
  pageList: HyperbookPage[],
  pagesAndSections: Pick<Navigation, "pages" | "sections" | "glossary">,
): Promise<ProcessedPage> {
  const n1 = await hyperbook.getNavigationForFile(pageList, file);
  return processPage(file, baseCtx, { ...n1, ...pagesAndSections });
}

export async function buildSingleBookPage(
  file: VFileBook,
  baseCtx: Pick<
    HyperbookContext,
    "config" | "makeUrl" | "project" | "root" | "version" | "passwords"
  >,
  pageList: HyperbookPage[],
  pagesAndSections: Pick<Navigation, "pages" | "sections" | "glossary">,
  rootOut: string,
  assetsOut: string,
  hyperbookJson: HyperbookJson,
): Promise<SinglePageResult> {
  const { result, dependencies, lineOffset } = await processBookPage(
    file,
    baseCtx,
    pageList,
    pagesAndSections,
  );
  // Print anything the plugins flagged: wrong colon counts, missing referenced
  // files, weak password blocks. These used to be collected and discarded.
  const messages = reportMessages(result, { lineOffset });
  const searchDocuments = [...(result.data.searchDocuments || [])];
  const directives = Object.keys(result.data.directives || {});
  const emojis = [...(result.data.emojis || [])];

  for (const generated of (result.data.generatedFiles as any[]) || []) {
    let genDir;
    if (generated.relativeTo === "page") {
      genDir = path.join(rootOut, file.path.directory);
    } else {
      genDir = path.join(assetsOut, `directive-${generated.directive}`);
    }
    await makeDir(genDir, { recursive: true });
    await fs.writeFile(
      path.join(genDir, generated.filename),
      generated.content,
    );
  }

  let directoryOut = path.join(rootOut, file.path.directory);
  let href: string;
  if (file.name === "index") {
    href = path.posix.join(file.path.href || "", "index.html");
  } else if (hyperbookJson.trailingSlash) {
    directoryOut = path.join(directoryOut, file.name);
    href = path.posix.join(file.path.href || "", "index.html");
  } else {
    href = file.path.href + ".html";
  }
  const fileOut = path.join(rootOut, href);
  await makeDir(directoryOut, { recursive: true });
  if (file.markdown.data.permaid) {
    const permaOut = path.join(rootOut, "@");
    await makeDir(permaOut, { recursive: true });
    const permaFileOut = path.join(
      permaOut,
      file.markdown.data.permaid + ".html",
    );
    const redirectUrl = posix.join(
      "/",
      hyperbookJson.basePath || "",
      file.path.href || "",
    );
    const redirectHtml = `<!DOCTYPE html>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=${redirectUrl}">
<link rel="canonical" href="${redirectUrl}">
`;
    await fs.writeFile(permaFileOut, redirectHtml);
  }
  await fs.writeFile(fileOut, result.value);
  await writeTypstPackages(
    baseCtx.root,
    rootOut,
    hyperbookJson,
    (result.data.typstPackages as TypstPackage[]) || [],
  );

  return {
    searchDocuments,
    directives,
    emojis,
    dependencies: [...dependencies],
    messages,
    rawMessages: [...(result.messages || [])],
    lineOffset,
    archiveIncludes:
      (result.data.archiveIncludes as Record<string, ArchiveInclude[]>) || {},
    typstJobs: (result.data.typstJobs as TypstJob[]) || [],
    typstDownloads: (result.data.typstDownloads as string[]) || [],
    storedElements: storedElements(result),
  };
}

/** Like processBookPage, for a glossary entry. */
export async function processGlossaryPage(
  file: VFileGlossary,
  baseCtx: Pick<
    HyperbookContext,
    "config" | "makeUrl" | "project" | "root" | "version" | "passwords"
  >,
  pageList: HyperbookPage[],
  pagesAndSections: Pick<Navigation, "pages" | "sections" | "glossary">,
): Promise<ProcessedPage> {
  const n1 = await hyperbook.getNavigationForFile(pageList, file);
  const navigation: Navigation = {
    ...n1,
    ...pagesAndSections,
  };

  if (!navigation.current && file.markdown.data) {
    navigation.current = {
      name: file.markdown.data.name || file.name,
      href: file.path.href || undefined,
      path: file.path,
      scripts: file.markdown.data.scripts,
      styles: file.markdown.data.styles,
      description: file.markdown.data.description,
      keywords: file.markdown.data.keywords,
      lang: file.markdown.data.lang,
      qrcode: file.markdown.data.qrcode,
      toc: file.markdown.data.toc,
      layout: file.markdown.data.layout,
    };
  }

  return processPage(file, baseCtx, navigation);
}

export async function buildSingleGlossaryPage(
  file: VFileGlossary,
  baseCtx: Pick<
    HyperbookContext,
    "config" | "makeUrl" | "project" | "root" | "version" | "passwords"
  >,
  pageList: HyperbookPage[],
  pagesAndSections: Pick<Navigation, "pages" | "sections" | "glossary">,
  rootOut: string,
  assetsOut: string,
  hyperbookJson: HyperbookJson,
): Promise<SinglePageResult> {
  const { result, dependencies, lineOffset } = await processGlossaryPage(
    file,
    baseCtx,
    pageList,
    pagesAndSections,
  );
  // Print anything the plugins flagged: wrong colon counts, missing referenced
  // files, weak password blocks. These used to be collected and discarded.
  const messages = reportMessages(result, { lineOffset });
  const searchDocuments = [...(result.data.searchDocuments || [])];
  const directives = Object.keys(result.data.directives || {});
  const emojis = [...(result.data.emojis || [])];

  for (const generated of (result.data.generatedFiles as any[]) || []) {
    let genDir;
    if (generated.relativeTo === "page") {
      genDir = path.join(rootOut, file.path.directory);
    } else {
      genDir = path.join(assetsOut, `directive-${generated.directive}`);
    }
    await makeDir(genDir, { recursive: true });
    await fs.writeFile(
      path.join(genDir, generated.filename),
      generated.content,
    );
  }

  const glossaryOut = path.join(rootOut, "glossary");
  let href = file.path.href + ".html";
  let fileOut = path.join(rootOut, href);
  if (hyperbookJson.trailingSlash) {
    href = path.posix.join(file.path.href || "", "index.html");
    fileOut = path.join(rootOut, file.path.href || "", "index.html");
    await makeDir(path.join(rootOut, file.path.href || ""), {
      recursive: true,
    });
  } else {
    await makeDir(glossaryOut, { recursive: true });
  }
  await fs.writeFile(fileOut, result.value);
  await writeTypstPackages(
    baseCtx.root,
    rootOut,
    hyperbookJson,
    (result.data.typstPackages as TypstPackage[]) || [],
  );

  return {
    searchDocuments,
    directives,
    emojis,
    dependencies: [...dependencies],
    messages,
    rawMessages: [...(result.messages || [])],
    lineOffset,
    archiveIncludes:
      (result.data.archiveIncludes as Record<string, ArchiveInclude[]>) || {},
    typstJobs: (result.data.typstJobs as TypstJob[]) || [],
    typstDownloads: (result.data.typstDownloads as string[]) || [],
    storedElements: storedElements(result),
  };
}

/**
 * Unpacks an .h5p file to `fileOut`, the address the player reads it from,
 * with its libraries moved into the shared H5P assets.
 */
export async function extractH5p(
  source: string,
  fileOut: string,
  assetsOut: string,
): Promise<void> {
  await unzipper.Open.file(source).then((zip) =>
    zip.extract({ path: fileOut }),
  );

  // Read and modify h5p.json to ensure MathDisplay dependency is present
  const h5pJsonPath = path.join(fileOut, "h5p.json");
  const h5pJson = JSON.parse(await fs.readFile(h5pJsonPath, "utf8"));

  // Check if H5P.MathDisplay dependency already exists
  const hasMathDisplay = h5pJson.preloadedDependencies?.some(
    (dep: any) => dep.machineName === "H5P.MathDisplay",
  );

  // Add MathDisplay dependency if not present
  if (!hasMathDisplay) {
    const mathDisplayDependency = {
      machineName: "H5P.MathDisplay",
      majorVersion: 1,
      minorVersion: 0,
    };

    // Initialize preloadedDependencies array if it doesn't exist
    if (!h5pJson.preloadedDependencies) {
      h5pJson.preloadedDependencies = [];
    }

    h5pJson.preloadedDependencies.push(mathDisplayDependency);

    // Write the modified h5p.json back to file
    await fs.writeFile(h5pJsonPath, JSON.stringify(h5pJson, null, 2));
  }

  const h5pLibraries = path.join(assetsOut, "directive-h5p", "libraries");
  await makeDir(h5pLibraries, { recursive: true });

  const files = await fs.readdir(fileOut);
  const libraryFolders = files.filter(
    (file) => !["content", "h5p.json"].includes(file),
  );
  for (const libraryFolder of libraryFolders) {
    await copy(
      path.join(fileOut, libraryFolder),
      path.join(h5pLibraries, libraryFolder),
      {
        // copy() replaces existing files, like force: true did.
      },
    );
    await rimraf(path.join(fileOut, libraryFolder));
  }

  // The player reads the extracted directory at the original `.h5p` URL.
  // Keep the source archive inside it as well so an opt-in H5P export
  // button has a real file to download rather than pointing at a folder.
  await copy(source, path.join(fileOut, path.basename(source)));
}

/** Generates the favicons from the book's logo, when it is a local file. */
export async function generateFaviconsFromLogo(
  root: string,
  rootOut: string,
  hyperbookJson: HyperbookJson,
  prefix = "Hyperbook",
): Promise<void> {
  if (!hyperbookJson.logo) return;
  console.log(`${chalk.blue(`[${prefix}]`)} Generating favicons from logo.`);

  // Only generate if logo is a local file (not a URL)
  if (!hyperbookJson.logo.includes("://")) {
    let logoPath: string | null = null;

    // Resolve logo path by checking multiple locations
    if (hyperbookJson.logo.startsWith("/")) {
      // Absolute path starting with / - check book folder, then public folder
      const bookPath = path.join(root, "book", hyperbookJson.logo);
      const publicPath = path.join(root, "public", hyperbookJson.logo);

      try {
        await fs.access(bookPath);
        logoPath = bookPath;
      } catch (e) {
        try {
          await fs.access(publicPath);
          logoPath = publicPath;
        } catch (e2) {
          // Not found in either location
        }
      }
    } else {
      // Relative path - check root folder, then book folder, then public folder
      const rootPath = path.join(root, hyperbookJson.logo);
      const bookPath = path.join(root, "book", hyperbookJson.logo);
      const publicPath = path.join(root, "public", hyperbookJson.logo);

      try {
        await fs.access(rootPath);
        logoPath = rootPath;
      } catch (e) {
        try {
          await fs.access(bookPath);
          logoPath = bookPath;
        } catch (e2) {
          try {
            await fs.access(publicPath);
            logoPath = publicPath;
          } catch (e3) {
            // Not found in any location
          }
        }
      }
    }

    if (logoPath) {
      try {
        const { generateFavicons } =
          await import("./helpers/generate-favicons");
        await generateFavicons(logoPath, rootOut, hyperbookJson, ASSETS_FOLDER);
        console.log(
          `${chalk.green(`[${prefix}]`)} Favicons generated successfully.`,
        );
      } catch (e) {
        console.log(
          `${chalk.yellow(`[${prefix}]`)} Warning: Could not generate favicons. Error: ${e instanceof Error ? e.message : String(e)}`,
        );
      }
    } else {
      console.log(
        `${chalk.yellow(`[${prefix}]`)} Warning: Could not generate favicons. Logo file not found: ${hyperbookJson.logo}`,
      );
    }
  }
}

/**
 * Generates an llms.txt file by combining all markdown files in order
 */
export async function generateLlmsTxt(
  root: string,
  rootOut: string,
  hyperbookJson: HyperbookJson,
  pagesAndSections: Pick<Navigation, "pages" | "sections" | "glossary">,
  version: string,
): Promise<void> {
  const lines: string[] = [];

  // Add header with book name and version
  lines.push(`<SYSTEM>${hyperbookJson.name} - Version ${version}</SYSTEM>`);
  lines.push(""); // Empty line after header

  // Get all book files once to avoid repeated file system operations
  const allFiles = await vfile.listForFolder(root, "book");

  // Helper function to recursively process sections and pages
  const processSection = async (
    section: HyperbookSection,
    level: number = 0,
  ): Promise<void> => {
    // Skip if hidden
    if (section.hide) {
      return;
    }

    // A protected section's own content stays out; its pages are visited
    // below and skip themselves if they inherited the protection.
    const sectionProtected = Boolean(section.protect);

    // Add section header if it has content
    if (section.href && !section.isEmpty && !sectionProtected) {
      const file = allFiles.find((f) => f.path.href === section.href);
      if (file) {
        // Add section name as a header
        lines.push(`# ${section.name}`);
        lines.push("");

        // Get the markdown content without frontmatter
        const content = stripProtectBlocks(file.markdown.content).trim();
        if (content) {
          lines.push(content);
          lines.push(""); // Empty line after content
        }
      }
    }

    // Process nested pages
    if (section.pages) {
      for (const page of section.pages) {
        await processPage(page);
      }
    }

    // Process nested sections
    if (section.sections) {
      for (const subsection of section.sections) {
        await processSection(subsection, level + 1);
      }
    }
  };

  const processPage = async (page: HyperbookPage): Promise<void> => {
    // Skip if hidden or empty
    if (page.hide || page.isEmpty) {
      return;
    }

    // llms.txt dumps the source, so a protected page would publish both its
    // content and the password attribute in plaintext.
    if (page.protect) {
      return;
    }

    if (page.href) {
      const file = allFiles.find((f) => f.path.href === page.href);
      if (file) {
        // Add page name as a header
        lines.push(`# ${page.name}`);
        lines.push("");

        // Get the markdown content without frontmatter
        const content = stripProtectBlocks(file.markdown.content).trim();
        if (content) {
          lines.push(content);
          lines.push(""); // Empty line after content
        }
      }
    }
  };

  // Process root-level pages first
  for (const page of pagesAndSections.pages) {
    await processPage(page);
  }

  // Process sections
  for (const section of pagesAndSections.sections) {
    await processSection(section);
  }

  // Write the llms.txt file
  lines.push(`
When you are writing a hyperbook syntax you must use markdown plus the documented elements, also keep track of colons. Colons act like parentheses in programming languages. Every opening colon must have a closing colon. For example, in the syntax :bold text: the first colon opens the bold formatting and the second colon closes it. If there is a missing colon, it can lead to formatting errors or unexpected behavior in the rendered output. Always ensure that colons are properly paired to maintain the intended structure and appearance of your hyperbook content.

Single colons are inline elements.

Example: :t[Test]

Double colons are block elements.

Example: ::pdf{src="lesson.pdf"}

Triple colons are special elements that can contain other elements inside them.

Example:

:::::alert{info}

::::tabs

:::tab{title="JavaScript"}

Hi

:::


::::

:::::

When you want to nest elements you need to increase the number of colons by one for each level of nesting. The outer level should have the most colons.

Also you need to use unique ids when the element supports it.
`);
  const llmsTxtContent = lines.join("\n");
  await fs.writeFile(path.join(rootOut, "llms.txt"), llmsTxtContent);
}

export async function runBuildProject(
  project: Hyperproject,
  rootProject: Hyperproject,
  out?: string,
  filter?: string,
  onPage?: PageResultSink,
  assets = new AssetManager(),
  reuseCache = false,
): Promise<void> {
  const name = hyperproject.getName(project);
  if (project.type === "book") {
    const languages = languagesOf(await hyperbook.getJson(project.src));
    if (languages.length === 0) {
      console.log(`${chalk.cyan(`[${name}]`)} Building Book.`);
      await runBuild(
        project.src,
        rootProject,
        project.basePath,
        name,
        out,
        filter,
        onPage,
        assets,
        reuseCache,
      );
      return;
    }
    // A book in several languages: built once per language, each read in its
    // language (see @hyperbook/fs's language.ts) and served below its code.
    for (const language of languages) {
      console.log(`${chalk.cyan(`[${name}]`)} Building Book (${language}).`);
      await withLanguage(language, () =>
        runBuild(
          project.src,
          rootProject,
          project.basePath,
          `${name} ${language}`,
          out,
          filter,
          onPage,
          assets,
          reuseCache,
        ),
      );
    }
  } else {
    console.log(`${chalk.cyan(`[${name}]`)} Building Library.`);
    if (!out) {
      out = project.src;
    }
    await rimraf(path.join(out, ".hyperbook", "out"));
    for (const p of project.projects) {
      await runBuildProject(
        p,
        rootProject,
        out,
        filter,
        onPage,
        assets,
        reuseCache,
      );
    }
  }
}

/** Each language's own name for the language menu. */
const LANGUAGE_NAMES: Record<string, string> = {
  de: "Deutsch",
  en: "English",
  es: "Español",
  fr: "Français",
  it: "Italiano",
  nl: "Nederlands",
  pt: "Português",
};

/**
 * Where the page at `href` is in each of the book's languages, for a book with
 * several (`config` read in the language being built, its basePath already
 * below the language's code). Undefined for a book in one language.
 */
export function pageLanguages(
  config: HyperbookJson,
  href: string | null | undefined,
): PageLanguages | undefined {
  const languages = languagesOf(config);
  // A localized config says which language it is in; else the scope does.
  const current =
    config.language && languages.includes(config.language)
      ? config.language
      : currentLanguage(config);
  if (languages.length === 0 || !current) return undefined;
  const source = languages[0];
  // The book's own base path, without the current language's code.
  let base = config.basePath || "";
  if (current !== source && base.endsWith(`/${current}`)) {
    base = base.slice(0, -(current.length + 1));
  }
  return {
    current,
    source,
    storageKey: `hyperbook-language:${base || "/"}`,
    detect: config.detectLanguage !== false,
    alternates: languages.map((language) => ({
      language,
      label: LANGUAGE_NAMES[language] || language,
      href: posix.join(
        "/",
        base,
        language === source ? "" : language,
        href || "/",
      ),
    })),
  };
}

/** The language menu in the header: the same page in every language. */
function languageMenu(languages: PageLanguages): Link {
  return {
    label:
      languages.alternates.find((a) => a.language === languages.current)
        ?.label || languages.current,
    icon: "🌐",
    links: languages.alternates.map((alternate) => ({
      label: alternate.label,
      href: alternate.href,
      lang: alternate.language,
    })),
  };
}

export function makeBaseCtx(
  root: string,
  hyperbookJson: HyperbookJson,
  basePath: string | undefined,
  rootProject: Hyperproject,
): Pick<
  HyperbookContext,
  | "config"
  | "makeUrl"
  | "project"
  | "root"
  | "version"
  | "passwords"
  | "sharedAssetsBase"
  | "cdnElements"
> {
  const resolveRelativePath = (p: string, page: HyperbookPage): string => {
    if (p.startsWith("/")) {
      return p;
    }
    let currentPageDir: string;
    // A glossary page's folder is relative to glossary/, and its pages and
    // the files next to them are served under /glossary.
    const glossaryDir = path.join(root, "glossary") + path.sep;
    if (page.path?.absolute?.startsWith(glossaryDir)) {
      currentPageDir = posix.join("/glossary", page.path.directory || "");
    } else if (page.path?.directory) {
      currentPageDir = posix.join("/", page.path.directory);
    } else {
      currentPageDir = posix.dirname(page.href || "/");
    }
    return posix.normalize(posix.resolve(currentPageDir, p));
  };

  return {
    root,
    config: hyperbookJson,
    version: packageJson.version,
    sharedAssetsBase: sharedAssetsBase(),
    cdnElements: hostCdnElements(),
    makeUrl: (p, base, page, options = { versioned: true }) => {
      if (typeof p === "string") {
        if (isExternalUrl(p)) {
          return p;
        }
        // a heading on the same page: no path to resolve, nor to put a
        // language or base path in front of
        if (p.startsWith("#")) {
          return p;
        }
        if (p.endsWith(".md.hbs")) {
          p = p.slice(0, -7);
        } else if (p.endsWith(".md.json")) {
          p = p.slice(0, -8);
        } else if (p.endsWith(".md.yml")) {
          p = p.slice(0, -7);
        } else if (p.endsWith(".md")) {
          p = p.slice(0, -3);
        }
        if (page && !p.startsWith("/")) {
          p = resolveRelativePath(p, page);
        }
        p = [p] as any;
      }
      if (Array.isArray(p) && page) {
        p = (p as string[]).map((segment) => {
          if (typeof segment === "string" && !segment.startsWith("/")) {
            return resolveRelativePath(segment, page);
          }
          return segment;
        });
      }
      const pathArr = p as string[];
      switch (base) {
        case "glossary":
          return posix.join("/", basePath || "", "glossary", ...pathArr);
        case "book":
          return posix.join(basePath || "", ...pathArr);
        case "public":
          return posix.join(basePath || "", ...pathArr);
        case "archive":
          return posix.join("/", basePath || "", "archives", ...pathArr);
        case "assets":
          if (pathArr.length === 1 && pathArr[0] === "/") {
            return `${posix.join("/", basePath || "", ASSETS_FOLDER, ...pathArr)}`;
          } else {
            let result = `${posix.join("/", basePath || "", ASSETS_FOLDER, ...pathArr)}`;
            if (options?.versioned) {
              result += `?v=${packageJson.version}`;
            }
            return result;
          }
      }
    },
    project: rootProject,
  };
}

/**
 * Where a host serves Hyperbook's element runtimes itself, as a root-relative
 * base ("/…/"). Hyperbook Cloud sets HYPERBOOK_SHARED_ASSETS_BASE; without
 * it (a normal build) element runtimes come from the book's own assets folder
 * or the public CDNs.
 */
export function sharedAssetsBase(): string | undefined {
  const value = process.env.HYPERBOOK_SHARED_ASSETS_BASE?.trim();
  if (!value || !value.startsWith("/")) return undefined;
  return value.endsWith("/") ? value : `${value}/`;
}

/**
 * The elements a host loads from their public CDNs instead of serving them
 * itself (HYPERBOOK_CDN_ELEMENTS, comma-separated): an admin's choice, the
 * default for books that do not decide in their hyperbook.json.
 */
let cachedCdnElements: readonly string[] | undefined;
function hostCdnElements(): readonly string[] {
  if (cachedCdnElements === undefined) {
    const value = process.env.HYPERBOOK_CDN_ELEMENTS?.trim();
    cachedCdnElements = value
      ? value
          .split(",")
          .map((element) => element.trim())
          .filter((element) => /^[a-z0-9-]+$/.test(element))
      : [];
  }
  return cachedCdnElements;
}

/**
 * Where a host serves this element's runtime from: its shared base, the
 * element's public CDN ("cdn"), or nothing (no host).
 */
export function hostedRuntimeFor(element: string): HostedRuntime {
  if (hostCdnElements().includes(runtimePart(element).element)) return "cdn";
  return sharedAssetsBase();
}

/**
 * Copies Hyperbook's own assets (styles, client scripts, fonts) into the
 * output, leaving out element runtimes and emojis, which are copied as pages
 * use them.
 */
export async function copyMainAssets(
  assetsOut: string,
  hyperbookJson: HyperbookJson,
  onProgress?: (done: number, total: number) => void,
): Promise<void> {
  const assetsPath = path.join(__dirname, "assets");
  await mkdir(assetsOut, { recursive: true });
  const mainAssets = await fs.readdir(assetsPath);
  let i = 1;
  for (let asset of mainAssets) {
    const assetPath = path.join(assetsPath, asset);
    const assetOut = path.join(assetsOut, asset);
    if (!asset.startsWith("directive-") && asset !== "emoji") {
      await copy(assetPath, assetOut, {
        filter: (src) => {
          if (src.includes("lunr-languages")) {
            return (
              hyperbookJson.language !== undefined &&
              hyperbookJson.language !== "en" &&
              (src.endsWith("lunr-languages") ||
                src.endsWith(`lunr.${hyperbookJson.language}.min.js`) ||
                src.endsWith(`lunr.stemmer.support.min.js`))
            );
          }
          return true;
        },
      });
    }
    onProgress?.(i++, mainAssets.length);
  }
}

/** Puts the interface texts in the book's language into the copied i18n.js. */
export async function writeI18n(
  assetsOut: string,
  hyperbookJson: HyperbookJson,
): Promise<void> {
  const supportLanguages = await fs
    .readdir(path.join(__dirname, "locales"))
    .then((files) => files.map((file) => file.split(".")[0]));
  let language = "en";
  if (
    hyperbookJson.language &&
    supportLanguages.includes(hyperbookJson.language)
  ) {
    language = hyperbookJson.language;
  }

  const i18nJS = await fs.readFile(path.join(assetsOut, "i18n.js"), "utf-8");
  const locales = await fs.readFile(
    path.join(__dirname, "locales", `${language}.json`),
    "utf-8",
  );
  await fs.writeFile(
    path.join(assetsOut, "i18n.js"),
    i18nJS.replace(
      /\/\/[\s]*LOCALES[\s\S]*?[\s]*\/\/[\s]*LOCALES/g,
      `
  // GENERATED
  const locales = ${locales};
`,
    ),
  );
}

async function runBuild(
  root: string,
  rootProject: Hyperproject,
  basePath?: string,
  prefix?: string,
  out?: string,
  filter?: string,
  onPage?: PageResultSink,
  assets = new AssetManager(),
  reuseCache = false,
): Promise<void> {
  console.log(`${chalk.blue(`[${prefix}]`)} Reading hyperbook.json.`);
  const hyperbookJson = await hyperbook.getJson(root);

  if (!basePath && hyperbookJson?.basePath) {
    basePath = hyperbookJson.basePath;
  }

  if (basePath && !basePath.startsWith("/")) {
    basePath = "/" + basePath;
  }

  if (basePath && basePath.endsWith("/")) {
    basePath = basePath.slice(0, -1);
  }

  // A language other than the source is served below its code.
  basePath = languageBasePath(basePath, hyperbookJson);
  hyperbookJson.basePath = basePath;

  if (!(reuseCache && (await vfile.isCacheFresh(root)))) {
    vfile.clean(root);
  }

  let link: Link | undefined = undefined;
  if (rootProject.type === "library") {
    link = await hyperproject.getLink(rootProject, hyperbookJson.language);
  }
  if (link) {
    if (!hyperbookJson.links) {
      hyperbookJson.links = [link];
    } else {
      hyperbookJson.links.push(link);
    }
  }

  const languages = languagesOf(hyperbookJson);
  const language = currentLanguage(hyperbookJson);
  let rootOut = path.join(
    root,
    ".hyperbook",
    "out",
    languages.length > 0 && language && language !== languages[0]
      ? language
      : "",
  );
  if (out) {
    rootOut = path.join(out, ".hyperbook", "out", basePath || "");
  }
  const assetsOut = path.join(rootOut, ASSETS_FOLDER);
  // Diagnostics scroll past mid-build behind the progress counters, so tally
  // them and repeat the total next to "Build success".
  const totalMessages: MessageCounts = { warnings: 0, infos: 0 };
  console.log(
    `${chalk.blue(`[${prefix}]`)} Cleaning output folder ${rootOut}.`,
  );

  // Archive includes are declared on the pages' archive directives, so the
  // zips are written after the pages have been processed (see the runArchive
  // call below the page loops).
  const archiveIncludes: Record<string, ArchiveInclude[]> = {};
  // Typst documents are built after the pages too, and `.typ` sources are
  // copied only when a download names them.
  const typstJobs: TypstJob[] = [];
  const typstDownloads = new Set<string>();

  // Passwords are attached to the build context rather than to config: the
  // config object is serialized into pages in several places.
  const { passwords } = await getPasswords(root, hyperbookJson);
  const baseCtx = {
    ...makeBaseCtx(root, hyperbookJson, basePath, rootProject),
    passwords,
  };

  const directives = new Set<string>([]);
  const emojis = new Set<string>([]);
  const pagesAndSections = await hyperbook.getPagesAndSections(root);
  const pageList = hyperbook.getPageList(
    pagesAndSections.sections,
    pagesAndSections.pages,
  );

  const searchDocuments: any[] = [];

  let bookFiles = await vfile.listForFolder(root, "book");
  if (filter) {
    bookFiles = bookFiles.filter((b) => b.path.absolute.endsWith(filter));
  }

  const elementPages: ElementPage[] = [];
  let i = 1;
  for (let file of bookFiles) {
    const pageResult = await buildSingleBookPage(
      file,
      baseCtx,
      pageList,
      pagesAndSections,
      rootOut,
      assetsOut,
      hyperbookJson,
    );
    searchDocuments.push(...pageResult.searchDocuments);
    if (pageResult.storedElements.length > 0) {
      elementPages.push({
        href: file.path.href || "/",
        title:
          file.markdown.data.name ||
          (file.markdown.data as { title?: string }).title ||
          file.name,
        elements: pageResult.storedElements,
      });
    }
    for (const [archiveName, includes] of Object.entries(
      pageResult.archiveIncludes,
    )) {
      (archiveIncludes[archiveName] ||= []).push(...includes);
    }
    typstJobs.push(...pageResult.typstJobs);
    for (const href of pageResult.typstDownloads) typstDownloads.add(href);
    for (let directive of pageResult.directives) {
      directives.add(directive);
    }
    for (let emoji of pageResult.emojis) {
      emojis.add(emoji);
    }
    totalMessages.warnings += pageResult.messages.warnings;
    totalMessages.infos += pageResult.messages.infos;
    onPage?.(file.path.href || file.path.absolute, pageResult);

    writeProgress(
      `${chalk.blue(`[${prefix}]`)} Building book: [${i++}/${bookFiles.length}]`,
    );
  }
  endProgress();

  let glossaryFiles = await vfile.listForFolder(root, "glossary");
  if (filter) {
    glossaryFiles = glossaryFiles.filter((f) =>
      f.path.absolute?.endsWith(filter),
    );
  }

  i = 1;
  for (let file of glossaryFiles) {
    const pageResult = await buildSingleGlossaryPage(
      file,
      baseCtx,
      pageList,
      pagesAndSections,
      rootOut,
      assetsOut,
      hyperbookJson,
    );
    searchDocuments.push(...pageResult.searchDocuments);
    // Glossary entries can hold tasks too; they come after the book's pages.
    if (pageResult.storedElements.length > 0) {
      elementPages.push({
        href: file.path.href || "/glossary",
        title:
          file.markdown.data.name ||
          (file.markdown.data as { title?: string }).title ||
          file.name,
        elements: pageResult.storedElements,
      });
    }
    for (const [archiveName, includes] of Object.entries(
      pageResult.archiveIncludes,
    )) {
      (archiveIncludes[archiveName] ||= []).push(...includes);
    }
    typstJobs.push(...pageResult.typstJobs);
    for (const href of pageResult.typstDownloads) typstDownloads.add(href);
    for (let directive of pageResult.directives) {
      directives.add(directive);
    }
    for (let emoji of pageResult.emojis) {
      emojis.add(emoji);
    }
    totalMessages.warnings += pageResult.messages.warnings;
    totalMessages.infos += pageResult.messages.infos;
    onPage?.(file.path.href || file.path.absolute, pageResult);

    writeProgress(
      `${chalk.blue(`[${prefix}]`)} Building glossary: [${i++}/${glossaryFiles.length}]`,
    );
  }
  endProgress();

  // Zipped after the pages: the includes come from their archive directives.
  await runArchive(root, rootOut, prefix, archiveIncludes);

  const assetsPath = path.join(__dirname, "assets");
  await mkdir(assetsOut, {
    recursive: true,
  });

  let otherFiles = await vfile.listForFolder(root, "public");
  let bookOtherFiles = await vfile.listForFolder(root, "book-public");
  let glossaryOtherFiles = await vfile.listForFolder(root, "glossary-public");
  i = 1;
  // Where each copied file comes from, by address: a Typst document must
  // not be built over one of them.
  const copied = new Map<string, string>();
  for (let file of [...otherFiles, ...bookOtherFiles, ...glossaryOtherFiles]) {
    if (
      file.extension.toLowerCase() === ".typ" &&
      !typstDownloads.has(file.path.href || "")
    ) {
      // A source stays private unless a page offers it for download.
      continue;
    }
    if (file.path.href) {
      copied.set(
        file.path.href,
        path.relative(root, file.path.absolute).split(path.sep).join("/"),
      );
    }
    const directoryOut = path.join(rootOut, file.path.directory);
    await makeDir(directoryOut, {
      recursive: true,
    });
    if (file.path.href && file.extension !== ".h5p") {
      const fileOut = path.join(rootOut, file.path.href);
      await copy(file.path.absolute, fileOut);
    } else if (file.path.href && file.extension === ".h5p") {
      await extractH5p(
        file.path.absolute,
        path.join(rootOut, file.path.href),
        assetsOut,
      );
    }
    writeProgress(
      `${chalk.blue(`[${prefix}]`)} Copying public files: [${i++}/${otherFiles.length}]`,
    );
  }
  endProgress();

  try {
    await runTypst({
      root,
      rootOut,
      config: hyperbookJson,
      jobs: typstJobs,
      copied,
      prefix,
    });
  } catch (e) {
    breakProgressLine();
    throw e;
  }

  // Generate favicons if logo exists and no favicon.ico is present
  const faviconPath = path.join(rootOut, "favicon.ico");
  let faviconExists = false;
  try {
    await fs.access(faviconPath);
    faviconExists = true;
  } catch (e) {
    // Favicon doesn't exist
  }

  if (!faviconExists && hyperbookJson.logo) {
    await generateFaviconsFromLogo(root, rootOut, hyperbookJson, prefix);
  }

  i = 1;
  for (let directive of directives) {
    writeProgress(
      `${chalk.blue(`[${prefix}]`)} Copying directive assets: [${i++}/${directives.size}]`,
    );
    try {
      await assets.copyDirective(
        directive,
        assetsOut,
        !!elementCdn(hyperbookJson, directive, hostedRuntimeFor(directive)),
      );
    } catch (e) {
      // Close the progress line so the failure is not appended to it.
      breakProgressLine();
      throw e;
    }
  }
  endProgress();

  if (emojis.size > 0) {
    const emojiPath = path.join(assetsPath, "emoji");
    const emojiOut = path.join(assetsOut, "emoji");
    await mkdir(emojiOut, { recursive: true });
    i = 1;
    for (let emoji of emojis) {
      writeProgress(
        `${chalk.blue(`[${prefix}]`)} Copying emojis: [${i++}/${emojis.size}]`,
      );
      try {
        await copy(
          path.join(emojiPath, `${emoji}.svg`),
          path.join(emojiOut, `${emoji}.svg`),
        );
      } catch (e) {
        // Close the progress line so the failure is not appended to it.
        breakProgressLine();
        console.log(
          `${chalk.red(`[${prefix}]`)} Failed copying emoji: ${emoji}`,
        );
      }
    }
    endProgress();
  }

  await copyMainAssets(assetsOut, hyperbookJson, (done, total) =>
    writeProgress(
      `${chalk.blue(`[${prefix}]`)} Copying hyperbook assets: [${done}/${total}]`,
    ),
  );
  endProgress();

  await writeSearchIndex(
    hyperbookJson,
    baseCtx,
    searchDocuments,
    rootOut,
    prefix,
  );

  await writeI18n(assetsOut, hyperbookJson);

  if (hyperbookJson.cloud) {
    await writeElementIndex(
      rootOut,
      elementPages,
      pageList,
      pagesAndSections.sections,
    );
  }

  // Generate llms.txt if enabled
  if (hyperbookJson.llms) {
    console.log(`${chalk.blue(`[${prefix}]`)} Generating llms.txt`);
    await generateLlmsTxt(
      root,
      rootOut,
      hyperbookJson,
      pagesAndSections,
      packageJson.version,
    );
  }

  const summary = formatMessageSummary(totalMessages);
  console.log(
    `${chalk.green(`[${prefix}]`)} Build success: ${rootOut}${
      summary ? ` (${summary})` : ""
    }`,
  );
}

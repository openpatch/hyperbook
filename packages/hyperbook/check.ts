import path from "path";
import fs from "fs/promises";
import chalk from "chalk";
import { createHash } from "crypto";
import {
  hyperbook,
  hyperproject,
  languagesOf,
  vfile,
  withLanguage,
  VFile,
  VFileBook,
  VFileGlossary,
} from "@hyperbook/fs";
import { Hyperproject, isExternalUrl } from "@hyperbook/types";
import { collectLinkTargets } from "@hyperbook/markdown";

export interface CheckOptions {
  /** Treat warnings as failures too, for CI gating. */
  strict?: boolean;
}

export interface Finding {
  file: string;
  line?: number;
  column?: number;
  reason: string;
  severity: "error" | "warning";
  /** Stable id for the kind of problem, for tools reading the output. */
  rule?: string;
}

/** Schemes that never point at something inside the book. */
const EXTERNAL_SCHEME = /^(mailto:|tel:|data:|javascript:)/i;

/**
 * Splits a URL into the part that must resolve to a file and the fragment.
 * Returns null when the URL is not ours to check.
 */
export function targetOf(url: string): string | null {
  if (!url) return null;
  if (isExternalUrl(url) || EXTERNAL_SCHEME.test(url)) return null;
  // A bare fragment points inside the current page.
  if (url.startsWith("#")) return null;

  const withoutFragment = url.split("#")[0].split("?")[0];
  if (!withoutFragment) return null;
  return withoutFragment;
}

/**
 * Source extensions `makeUrl` strips, so a link may carry any of them.
 * Longest first, since `.md` is a suffix of the others.
 */
const PAGE_EXTENSIONS = [".md.hbs", ".md.json", ".md.yml", ".md"];

/**
 * Normalizes a book-relative href for comparison.
 *
 * Folds together the spellings that address the same page: an index page is
 * addressed by its directory but authors reasonably write `/section/index`,
 * and a link may name the source file (`/elements/alert.md`) because
 * `makeUrl` strips the extension when rendering.
 */
export function normalize(href: string): string {
  let out = href.replace(/\/+$/, "");
  if (!out.startsWith("/")) out = `/${out}`;

  for (const extension of PAGE_EXTENSIONS) {
    if (out.endsWith(extension)) {
      out = out.slice(0, -extension.length);
      break;
    }
  }

  if (out.endsWith("/index")) out = out.slice(0, -"/index".length);
  return out || "/";
}

/**
 * The directory a relative link on this page resolves against.
 *
 * Mirrors `resolveRelativePath` in build.ts, which is what actually rewrites
 * these URLs. The distinction matters for index pages: their `href` is the
 * directory itself (`/section` for `section/index.md`), so taking `dirname` of
 * it — correct for every other page — climbs one level too far and reports
 * working links as broken.
 */
function linkBaseDirectory(file: {
  path: { directory?: string; href: string | null };
}): string {
  if (file.path.directory) return path.posix.join("/", file.path.directory);
  return path.posix.dirname(file.path.href || "/");
}

/**
 * How many lines of the source precede the markdown the parser saw.
 *
 * `markdown.content` has had its frontmatter stripped, so positions from the
 * parse are shifted relative to the file the author edits. When the content is
 * no longer a suffix of the source — snippets and handlebars templates are
 * expanded inline — no honest mapping exists and positions are dropped rather
 * than reported wrongly.
 */
async function lineOffsetFor(
  absolutePath: string,
  content: string,
): Promise<number | null> {
  let source: string;
  try {
    source = await fs.readFile(absolutePath, "utf8");
  } catch {
    return null;
  }
  if (!source.endsWith(content)) return null;
  return source.slice(0, source.length - content.length).split("\n").length - 1;
}

/**
 * Locates a frontmatter key in the source, so a diagnostic can point at it.
 *
 * Frontmatter is stripped before the markdown is parsed, so its positions are
 * not in the tree. Returns undefined rather than guessing when the key cannot
 * be found.
 */
async function frontmatterFieldLine(
  absolutePath: string,
  field: string,
): Promise<number | undefined> {
  let source: string;
  try {
    source = await fs.readFile(absolutePath, "utf8");
  } catch {
    return undefined;
  }

  const lines = source.split("\n");
  // Only look inside the leading `---` block.
  if (lines[0]?.trim() !== "---") return undefined;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === "---") return undefined;
    if (new RegExp(`^\\s*${field}\\s*:`).test(lines[i])) return i + 1;
  }
  return undefined;
}

/**
 * Reports permaids claimed by more than one page.
 *
 * The build writes each permalink to `@/<permaid>.html`, so duplicates
 * silently overwrite one another and whichever page happens to be built last
 * wins. The losing page stays reachable at its own URL, but its permalink —
 * the stable address the author published precisely so it would not change —
 * quietly points at a different page.
 */
async function duplicatePermaidFindings(
  permaids: Map<string, VFileBook[]>,
): Promise<Finding[]> {
  const findings: Finding[] = [];

  for (const [permaid, files] of permaids) {
    if (files.length < 2) continue;

    // The last page built is the one that survives, so the earlier ones are
    // the ones losing their permalink. Report each of them against the winner.
    const winner = files[files.length - 1];
    for (const file of files.slice(0, -1)) {
      findings.push({
        file: file.path.absolute,
        line: await frontmatterFieldLine(file.path.absolute, "permaid"),
        reason:
          `Duplicate permaid "${permaid}", also declared by ${winner.path.relative}. ` +
          `Only one page can own /@/${permaid}; this one loses it.`,
        severity: "error",
        rule: "duplicate-permaid",
      });
    }
  }

  return findings;
}

/** What a link may point at in one book: its pages, public files and permalinks. */
export interface LinkIndex {
  known: Set<string>;
  /** `.typ` files in public folders that no page offers with `:download`. */
  unpublishedTypst: Set<string>;
  /** The book's basePath, which authors of a library may write in front of a link. */
  basePath: string;
}

/** The files of a book's public folders, which links may point at. */
export async function listPublicFiles(root: string): Promise<VFile[]> {
  return [
    ...(await vfile.listForFolder(root, "public")),
    ...(await vfile.listForFolder(root, "book-public")),
    ...(await vfile.listForFolder(root, "glossary-public")),
  ];
}

/**
 * Collects everything a link in the book may point at. Cheap once the files
 * are listed: no page is parsed, only scanned for `:download` of a `.typ`.
 */
export function linkIndex(
  basePath: string | undefined,
  bookFiles: VFileBook[],
  glossaryFiles: VFileGlossary[],
  publicFiles: VFile[],
): LinkIndex {
  // Everything a link is allowed to point at.
  const known = new Set<string>();
  for (const file of [...bookFiles, ...glossaryFiles]) {
    if (file.path.href) known.add(normalize(file.path.href));
  }
  // A Typst source is published only when a page offers it with
  // `:download`; a plain link to any other one would 404.
  const offeredTypst = new Set<string>();
  for (const file of [...bookFiles, ...glossaryFiles]) {
    const content = file.markdown?.content;
    if (typeof content !== "string") continue;
    for (const match of content.matchAll(
      /:download\[[^\]]*\]\{[^}]*\bsrc="([^"]+\.typ)"/gi,
    )) {
      const src = match[1]!;
      offeredTypst.add(
        src.startsWith("/")
          ? normalize(src)
          : normalize(path.posix.resolve(linkBaseDirectory(file), src)),
      );
    }
  }
  const unpublishedTypst = new Set<string>();
  for (const file of publicFiles) {
    if (
      file.path.href &&
      file.extension.toLowerCase() === ".typ" &&
      !offeredTypst.has(normalize(file.path.href))
    ) {
      unpublishedTypst.add(normalize(file.path.href));
      continue;
    }
    if (file.path.href) known.add(normalize(file.path.href));
  }
  // The book root is always addressable even though no file is named "/".
  known.add("/");

  // Permalinks come only from book pages: `buildSingleBookPage` is the one
  // that writes `@/<permaid>.html`, so a permaid on a glossary page produces
  // no file and a link to it would 404.
  for (const file of bookFiles) {
    const permaid = file.markdown?.data?.permaid;
    if (permaid) known.add(normalize(`/@/${permaid}`));
  }

  return { known, unpublishedTypst, basePath: normalize(basePath || "/") };
}

/** Pages claiming a permaid another page claims too (see duplicatePermaidFindings). */
export async function permaidFindings(
  bookFiles: VFileBook[],
): Promise<Finding[]> {
  /** permaid -> the book pages declaring it, in build order. */
  const permaids = new Map<string, VFileBook[]>();
  for (const file of bookFiles) {
    const permaid = file.markdown?.data?.permaid;
    if (!permaid) continue;
    const existing = permaids.get(permaid);
    if (existing) existing.push(file);
    else permaids.set(permaid, [file]);
  }
  return duplicatePermaidFindings(permaids);
}

/**
 * The links and images of one page that point at nothing in `index`.
 *
 * `remarkLink` and `remarkImage` rewrite URLs without ever checking that the
 * target exists, so a mistyped page or a renamed screenshot builds cleanly and
 * only 404s once a reader clicks it.
 */
export async function pageLinkFindings(
  index: LinkIndex,
  file: VFileBook | VFileGlossary,
): Promise<Finding[]> {
  const content = file.markdown?.content;
  if (typeof content !== "string") return [];
  const findings: Finding[] = [];

  // Inside a library each book is served under its own basePath, and authors
  // write the deployed URL ("/de/elements/tabs"), while the hrefs collected
  // in the index are book-relative ("/elements/tabs").
  const { basePath } = index;
  const stripBasePath = (href: string): string => {
    if (basePath === "/") return href;
    if (href === basePath) return "/";
    if (href.startsWith(`${basePath}/`)) return href.slice(basePath.length);
    return href;
  };

  let offset: number | null | undefined;
  for (const target of collectLinkTargets(content)) {
    const raw = targetOf(target.url);
    if (raw === null) continue;

    // Relative targets resolve against the page's own directory.
    const resolved = raw.startsWith("/")
      ? normalize(raw)
      : normalize(path.posix.resolve(linkBaseDirectory(file), raw));

    if (index.known.has(resolved)) continue;
    if (index.known.has(stripBasePath(resolved))) continue;

    // Read the source only for a page that has a broken link.
    if (offset === undefined) {
      offset = await lineOffsetFor(file.path.absolute, content);
    }
    findings.push({
      file: file.path.absolute,
      line:
        offset !== null && target.line !== undefined
          ? target.line + offset
          : undefined,
      column: offset !== null ? target.column : undefined,
      reason: index.unpublishedTypst.has(resolved)
        ? `${target.kind} target is a Typst source, which is not published: ${target.url}. Show the document with ::pdf[…]{src="…"}, or offer the source with :download[…]{src="…"}.`
        : `${target.kind} target does not exist: ${target.url}`,
      severity: "error",
      rule: "broken-link",
    });
  }
  return findings;
}

/** Verifies that every internal link and image in a book resolves. */
export async function checkBook(project: Hyperproject): Promise<Finding[]> {
  const root = project.src;
  const bookFiles = await vfile.listForFolder(root, "book");
  const glossaryFiles = await vfile.listForFolder(root, "glossary");
  const index = linkIndex(
    project.basePath,
    bookFiles,
    glossaryFiles,
    await listPublicFiles(root),
  );

  const findings = await permaidFindings(bookFiles);
  for (const file of [...bookFiles, ...glossaryFiles]) {
    findings.push(...(await pageLinkFindings(index, file)));
  }
  // A translation's text has links of its own.
  const languages = languagesOf(await hyperbook.getJson(root));
  for (const language of languages.slice(1)) {
    const translated = await withLanguage(language, async () => [
      ...(await vfile.listForFolder(root, "book")),
      ...(await vfile.listForFolder(root, "glossary")),
    ]);
    for (const file of translated) {
      if (file.translation?.status !== "translated") continue;
      const found = await withLanguage(language, () =>
        pageLinkFindings(index, file),
      );
      findings.push(
        ...found.map((f) => ({ ...f, file: file.translation!.absolute! })),
      );
    }
  }
  findings.push(...(await translationFindings(project)));
  return findings;
}

/**
 * The version of a source page a translation records in `translationOf`: the
 * start of the SHA-256 of the source file. It changes with every edit of the
 * source, which is what the check compares it with.
 */
export async function sourceVersion(absolute: string): Promise<string> {
  const source = await fs.readFile(absolute);
  return createHash("sha256").update(source).digest("hex").slice(0, 10);
}

/**
 * In a book with several languages: translations whose source page changed
 * since they were translated (their `translationOf` is an older version), or
 * that do not say which version they translate, and translation files for a
 * page that does not exist.
 */
export async function translationFindings(
  project: Hyperproject,
): Promise<Finding[]> {
  const root = project.src;
  const languages = languagesOf(await hyperbook.getJson(root));
  if (languages.length === 0) return [];
  const findings: Finding[] = [];

  for (const language of languages.slice(1)) {
    const files = await withLanguage(language, async () => [
      ...(await vfile.listForFolder(root, "book")),
      ...(await vfile.listForFolder(root, "glossary")),
    ]);
    for (const file of files) {
      const translation = file.translation;
      if (translation?.status !== "translated" || !translation.absolute) {
        continue;
      }
      const current = await sourceVersion(file.path.absolute);
      const recorded = (file.markdown.data as { translationOf?: unknown })
        .translationOf;
      const relative = path.relative(root, file.path.absolute);
      if (recorded === undefined || recorded === null || recorded === "") {
        findings.push({
          file: translation.absolute,
          reason: `Says not which version of ${relative} it translates. Add "translationOf: ${current}" to it, so a change of the page shows up here.`,
          severity: "warning",
          rule: "translation-untracked",
        });
      } else if (String(recorded) !== current) {
        findings.push({
          file: translation.absolute,
          line: await frontmatterFieldLine(translation.absolute, "translationOf"),
          reason: `${relative} changed since it was translated (translationOf: ${recorded}). Update the translation, then set "translationOf: ${current}".`,
          severity: "warning",
          rule: "translation-outdated",
        });
      }
    }
    findings.push(...(await orphanTranslations(root, language, languages)));
  }
  return findings;
}

/** Translation files (`x.de.md`) next to which there is no page (`x.md`). */
async function orphanTranslations(
  root: string,
  language: string,
  languages: string[],
): Promise<Finding[]> {
  const findings: Finding[] = [];
  const walk = async (directory: string): Promise<void> => {
    const entries = await fs
      .readdir(directory, { withFileTypes: true })
      .catch(() => []);
    const names = new Set(entries.map((e) => e.name));
    for (const entry of entries) {
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        await walk(absolute);
        continue;
      }
      const match = /^(.*)\.([a-z]{2,3})(\.md(?:\.(?:hbs|json|yml))?)$/.exec(
        entry.name,
      );
      if (!match || match[2] !== language || !languages.includes(match[2])) {
        continue;
      }
      if (!names.has(match[1] + match[3])) {
        findings.push({
          file: absolute,
          reason: `Translates ${match[1] + match[3]}, which does not exist. It is not shown anywhere.`,
          severity: "warning",
          rule: "translation-orphan",
        });
      }
    }
  };
  await walk(path.join(root, "book"));
  await walk(path.join(root, "glossary"));
  return findings;
}

/**
 * Flags config keys Hyperbook does not know about.
 *
 * Unknown keys are ignored silently at build time, so a typo like `"seach"`
 * turns the feature off with no indication anywhere that it was ever asked for.
 * Only the top level is checked: that is where the schema is flat enough for
 * the answer to be unambiguous, and where the mistakes actually happen.
 */
export async function checkConfigKeys(project: Hyperproject): Promise<Finding[]> {
  const configName =
    project.type === "library" ? "hyperlibrary.json" : "hyperbook.json";
  const schemaName =
    project.type === "library"
      ? "hyperlibrary.schema.json"
      : "hyperbook.schema.json";

  let known: Set<string>;
  try {
    const schema = JSON.parse(
      await fs.readFile(path.join(__dirname, "schemas", schemaName), "utf8"),
    );
    known = new Set(Object.keys(schema.properties || {}));
  } catch {
    // Shipped alongside the CLI; if it is missing, skip rather than fail.
    return [];
  }
  if (known.size === 0) return [];
  // Authors are encouraged to point editors at the schema.
  known.add("$schema");

  const configPath = path.join(project.src, configName);
  let config: Record<string, unknown>;
  try {
    config = JSON.parse(await fs.readFile(configPath, "utf8"));
  } catch {
    // A malformed config already fails earlier, with a position.
    return [];
  }

  return Object.keys(config)
    .filter((key) => !known.has(key))
    .map((key) => ({
      file: configPath,
      reason: `Unknown option "${key}". It has no effect. Expected one of: ${[
        ...known,
      ]
        .sort()
        .join(", ")}`,
      severity: "warning" as const,
      rule: "unknown-config-key",
    }));
}

/** Walks a project tree, checking every book it contains. */
export async function checkProject(project: Hyperproject): Promise<Finding[]> {
  const config = await checkConfigKeys(project);
  if (project.type === "library") {
    const nested = await Promise.all(project.projects.map(checkProject));
    return [...config, ...nested.flat()];
  }
  return [...config, ...(await checkBook(project))];
}

/**
 * Runs every static check over a project.
 * @returns true when nothing blocking was found.
 */
export async function runCheck(
  project: Hyperproject,
  options: CheckOptions = {},
): Promise<boolean> {
  const name = hyperproject.getName(project);
  console.log(`${chalk.blue(`[${name}]`)} Checking ${project.src}`);

  const findings = await checkProject(project);

  for (const finding of findings) {
    const where = [finding.file, finding.line, finding.column]
      .filter((part) => part !== undefined && part !== null)
      .join(":");
    const severity =
      finding.severity === "error"
        ? chalk.red("error")
        : chalk.yellow("warning");
    console.error(`${severity} ${where}`);
    console.error(`  ${finding.reason}`);
  }

  const errors = findings.filter((f) => f.severity === "error").length;
  const warnings = findings.length - errors;

  if (findings.length === 0) {
    console.log(`${chalk.green(`[${name}]`)} No problems found.`);
    return true;
  }

  const parts = [
    errors > 0 ? `${errors} error${errors === 1 ? "" : "s"}` : "",
    warnings > 0 ? `${warnings} warning${warnings === 1 ? "" : "s"}` : "",
  ].filter(Boolean);
  console.log(`${chalk.yellow(`[${name}]`)} ${parts.join(", ")}.`);

  return errors === 0 && !(options.strict && warnings > 0);
}

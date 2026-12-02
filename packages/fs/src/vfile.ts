import matter from "gray-matter";
import fs from "fs/promises";
import fsD from "fs";
import type { Dirent } from "fs";
import path from "path";
import {
  Glossary,
  HyperbookFrontmatter,
  HyperbookJson,
  Language,
  TranslationStatus,
} from "@hyperbook/types";
import {
  currentLanguage,
  deepMerge,
  languagesOf,
  localizeJson,
  translationOf,
} from "./language";
import yaml from "yaml";
import { fromMarkdown } from "mdast-util-from-markdown";
import { directive } from "micromark-extension-directive";
import { directiveFromMarkdown } from "mdast-util-directive";
import { visit } from "unist-util-visit";
import { handlebars, registerHelpers } from "./handlebars";
import { FrontmatterParseError } from "./errors";
import { excludeMatcherFor } from "./exclude";

/** hyperbook.json's source, by its path with the stat that read it. */
const jsonSources = new Map<string, { mtimeMs: number; source: string }>();

export const getJson = async (root: string): Promise<HyperbookJson> => {
  const file = path.join(root, "hyperbook.json");
  const { mtimeMs } = await fs.stat(file);
  let cached = jsonSources.get(file);
  if (cached?.mtimeMs !== mtimeMs) {
    cached = {
      mtimeMs,
      source: await fs.readFile(file).then((f) => f.toString()),
    };
    jsonSources.set(file, cached);
  }
  // Parsed per call, like an uncached read: what callers do to the object
  // stays their own. In the language being read (see language.ts).
  return localizeJson(JSON.parse(cached.source));
};

export type VFileBase = {
  root: string;
  folder: string;
  path: {
    directory: string;
    relative: string;
    absolute: string;
    href: string | null;
    permalink: string | null;
  };
  name: string;
  extension: string;
  /**
   * In a book with several languages: where the page's text comes from in the
   * language being read, and the translation file merged over the page.
   */
  translation?: VFileTranslation;
};

export type VFileTranslation = {
  status: TranslationStatus;
  /** The translation file (`setup.de.md`), when there is one. */
  absolute?: string;
  /** The source page's name: the navigation is sorted by it in every language. */
  sourceName?: string;
};

export type VFileArchive = VFileBase & {
  folder: "archives";
  extension: ".zip";
};

export const pageExtensions = [
  ".md",
  ".md.hbs",
  ".md.json",
  ".md.yml",
] as const;

// this function checks if a file has a page extension. It also does work for two points like ".md.json", ".md.yml" or ".md.hbs" in the extension name, which path.extname does not.
function hasPageExtension(file: string): boolean {
  return pageExtensions.some((ext) => file.endsWith(ext));
}

/** The book's languages and the one it is read in now (see language.ts). */
async function readingLanguage(
  root: string,
): Promise<{ languages: Language[]; language: Language | undefined }> {
  const json = await getJson(root).catch(() => ({}) as HyperbookJson);
  return { languages: languagesOf(json), language: currentLanguage(json) };
}

/**
 * A page of a book with several languages, as the scan finds it: null for a
 * translation file (`setup.de.md`), which is not a page of its own, else the
 * translation to merge over the page in the language being read, if any.
 */
function translationFor(
  directory: string,
  names: Set<string>,
  name: string,
  ext: string,
  reading: { languages: Language[]; language: Language | undefined },
): { absolute?: string } | null {
  const { languages, language } = reading;
  if (languages.length === 0) return {};
  if (translationOf(name, languages)) return null;
  if (!language || language === languages[0]) return {};
  const file = `${name}.${language}${ext}`;
  return names.has(file) ? { absolute: path.join(directory, file) } : {};
}

/** What a page's text is in the language being read, once its data is known. */
function translationStatus(
  translation: { absolute?: string },
  data: HyperbookFrontmatter,
  reading: { languages: Language[]; language: Language | undefined },
): TranslationStatus | undefined {
  const { languages, language } = reading;
  if (languages.length === 0) return undefined;
  if (!language || language === languages[0]) return "source";
  if (translation.absolute) return "translated";
  return data.translate === false ? "untranslated" : "missing";
}

export type VFileGlossary = VFileBase & {
  folder: "glossary";
  extension: (typeof pageExtensions)[number];
  markdown: {
    content: string;
    data: HyperbookFrontmatter;
    /** Files inlined into the content (templates, snippets), relative to root. */
    dependencies?: string[];
  };
  references: VFileBook[];
};

export type VFileBook = VFileBase & {
  folder: "book";
  extension: (typeof pageExtensions)[number];
  markdown: {
    content: string;
    data: HyperbookFrontmatter;
    /** Files inlined into the content (templates, snippets), relative to root. */
    dependencies?: string[];
  };
};

export type VFilePublic = VFileBase & {
  folder: "public";
  extension: string;
};

export type VFileBookPublic = VFileBase & {
  folder: "book-public";
  extension: string;
};

export type VFileGlossaryPublic = VFileBase & {
  folder: "glossary-public";
  extension: string;
};

export type VFileSnippet = VFileBase & {
  folder: "snippets";
  extension: ".hbs";
};

export type VFile =
  | VFileArchive
  | VFileGlossary
  | VFileBook
  | VFilePublic
  | VFileBookPublic
  | VFileGlossaryPublic
  | VFileSnippet;

export type VDirectoryBase = {
  root: string;
  name: string;
  path: {
    relative: string;
    absolute: string;
  };
};

export type VDirectoryArchive = VDirectoryBase & {
  folder: "archives";
  files: VFileArchive[];
};

export type VDirectoryGlossary = VDirectoryBase & {
  folder: "glossary";
  files: VFileGlossary[];
  directories: VDirectoryGlossary[];
};

export type VDirectoryBook = VDirectoryBase & {
  folder: "book";
  files: VFileBook[];
  directories: VDirectoryBook[];
  index?: VFileBook;
};

export type VDirectoryPublic = VDirectoryBase & {
  folder: "public";
  files: VFilePublic[];
  directories: VDirectoryPublic[];
};

export type VDirectoryBookPublic = VDirectoryBase & {
  folder: "book-public";
  files: VFileBookPublic[];
  directories: VDirectoryBookPublic[];
};
export type VDirectoryGlossaryPublic = VDirectoryBase & {
  folder: "glossary-public";
  files: VFileGlossaryPublic[];
  directories: VDirectoryGlossaryPublic[];
};

export type VDirectorySnippets = VDirectoryBase & {
  folder: "snippets";
  files: VFileSnippet[];
};

export type VDirectory =
  | VDirectoryArchive
  | VDirectoryGlossary
  | VDirectoryBook
  | VDirectoryPublic
  | VDirectoryBookPublic
  | VDirectoryGlossaryPublic
  | VDirectorySnippets;

const folders = ["archives", "glossary", "book", "public", "snippets"] as const;

async function getDirectoryArchives(root: string): Promise<VDirectoryArchive> {
  const vfiles: VFileArchive[] = [];

  try {
    const files = await fs.readdir(path.join(root, "archives"));
    for (const file of files) {
      const stat = await fs.stat(path.join(root, "archives", file));
      if (stat.isDirectory()) {
        const { name } = path.parse(file);
        const vfile: VFileArchive = {
          folder: "archives",
          name,
          path: {
            href: "/archives/" + name + ".zip",
            permalink: null,
            absolute: path.join(root, "archives", file),
            relative: file,
            directory: "",
          },
          extension: ".zip",
          root,
        };
        vfiles.push(vfile);
      }
    }
  } catch {}

  return {
    name: "",
    root,
    path: {
      relative: "archives",
      absolute: path.join(root, "archives"),
    },
    folder: "archives",
    files: vfiles,
  };
}

async function getDirectoryBook(root: string): Promise<VDirectoryBook> {
  const reading = await readingLanguage(root);
  async function getTree(directory: VDirectoryBook): Promise<VDirectoryBook> {
    // Dirents tell directories from files without a stat of every entry;
    // only a symlink needs one, to see what it points at.
    const files = await fs
      .readdir(path.join(directory.path.absolute), { withFileTypes: true })
      .catch(() => [] as Dirent[]);
    const names = new Set(files.map((entry) => entry.name));
    for (const entry of files) {
      const file = entry.name;
      const stat =
        entry.isDirectory() || !entry.isSymbolicLink()
          ? null
          : await fs.stat(path.join(directory.path.absolute, file));
      if (entry.isDirectory() || stat?.isDirectory()) {
        const { name } = path.parse(file);
        const d: VDirectoryBook = {
          name,
          root,
          folder: "book",
          directories: [],
          files: [],
          path: {
            absolute: path.join(directory.path.absolute, file),
            relative: path.join(directory.path.relative, file),
          },
        };
        directory.directories.push(await getTree(d));
      } else {
        let { ext, name } = path.parse(file);
        if (ext == ".hbs" && file.endsWith(".md.hbs")) {
          ext = ".md.hbs";
          name = name.slice(0, name.length - 3);
        } else if (ext == ".json" && file.endsWith(".md.json")) {
          ext = ".md.json";
          name = name.slice(0, name.length - 3);
        } else if (ext == ".yml" && file.endsWith(".md.yml")) {
          ext = ".md.yml";
          name = name.slice(0, name.length - 3);
        }
        if (!hasPageExtension(file)) {
          continue;
        }
        const translation = translationFor(
          directory.path.absolute,
          names,
          name,
          ext,
          reading,
        );
        if (!translation) {
          continue; // a translation, merged into its page
        }
        let vfileBase: VFileBase = {
          folder: "book",
          path: {
            permalink: null,
            directory: directory.path.relative,
            absolute: path.join(directory.path.absolute, file),
            relative: path.join(directory.path.relative, file),
            href: "",
          },
          extension: ext,
          name,
          root,
          ...(translation.absolute
            ? {
                translation: {
                  status: "translated" as const,
                  absolute: translation.absolute,
                },
              }
            : {}),
        };
        const markdown = await getMarkdown(vfileBase);
        const status = translationStatus(translation, markdown.data, reading);
        if (status) {
          vfileBase.translation = {
            status,
            absolute: translation.absolute,
            sourceName: name,
          };
        }
        let vfile: VFileBook = {
          ...vfileBase,
          path: {
            ...vfileBase.path,
            permalink: markdown.data.permaid
              ? `/@/${markdown.data.permaid}`
              : null,
          },
          folder: "book",
          extension: ext as (typeof pageExtensions)[number],
          markdown,
        };

        let href = "/";
        if (vfile.path.directory) {
          href = path.posix.join(href, vfile.path.directory);
        }
        if (vfile.name !== "index") {
          href = path.posix.join(href, vfile.name);
        }
        vfile.path.href = href.trim();
        if (name === "index") {
          directory.index = vfile;
        } else {
          directory.files.push(vfile);
        }
      }
    }
    return directory;
  }
  return getTree({
    root,
    path: {
      relative: "",
      absolute: path.join(root, "book"),
    },
    name: "",
    folder: "book",
    directories: [],
    files: [],
  });
}

async function getDirectoryGlossary(root: string): Promise<VDirectoryGlossary> {
  const reading = await readingLanguage(root);
  const bookFiles: VFileBook[] = (await listForFolder(root, "book")) as any;
  async function getTree(
    directory: VDirectoryGlossary,
  ): Promise<VDirectoryGlossary> {
    // Dirents tell directories from files without a stat of every entry;
    // only a symlink needs one, to see what it points at.
    const files = await fs
      .readdir(path.join(directory.path.absolute), { withFileTypes: true })
      .catch(() => [] as Dirent[]);
    const names = new Set(files.map((entry) => entry.name));
    for (const entry of files) {
      const file = entry.name;
      const stat =
        entry.isDirectory() || !entry.isSymbolicLink()
          ? null
          : await fs.stat(path.join(directory.path.absolute, file));
      if (entry.isDirectory() || stat?.isDirectory()) {
        const { name } = path.parse(file);
        const d: VDirectoryGlossary = {
          name,
          root,
          folder: "glossary",
          directories: [],
          files: [],
          path: {
            absolute: path.join(directory.path.absolute, file),
            relative: path.join(directory.path.relative, file),
          },
        };
        directory.directories.push(await getTree(d));
      } else {
        let { ext, name } = path.parse(file);
        if (ext == ".hbs" && file.endsWith(".md.hbs")) {
          ext = ".md.hbs";
          name = name.slice(0, name.length - 3);
        }
        if (!hasPageExtension(file)) {
          continue;
        }
        const translation = translationFor(
          directory.path.absolute,
          names,
          name,
          ext,
          reading,
        );
        if (!translation) {
          continue; // a translation, merged into its term
        }
        let vfilebase: VFileBase = {
          folder: "glossary",
          path: {
            permalink: null,
            directory: directory.path.relative,
            absolute: path.join(directory.path.absolute, file),
            relative: path.join(directory.path.relative, file),
            href: "",
          },
          name,
          root,
          extension: ext,
          ...(translation.absolute
            ? {
                translation: {
                  status: "translated" as const,
                  absolute: translation.absolute,
                },
              }
            : {}),
        };
        const markdown = await getMarkdown(vfilebase);
        const status = translationStatus(translation, markdown.data, reading);
        if (status) {
          vfilebase.translation = {
            status,
            absolute: translation.absolute,
            sourceName: name,
          };
        }
        let vfile: VFileGlossary = {
          ...vfilebase,
          folder: "glossary",
          extension: ext as (typeof pageExtensions)[number],
          markdown,
          references: [],
        };
        let href = "/glossary";
        if (vfile.path.directory) {
          href = path.posix.join(href, vfile.path.directory);
        }
        if (vfile.name !== "index") {
          href = path.posix.join(href, vfile.name);
        }
        vfile.path.href = href.trim();
        directory.files.push(vfile);
      }
    }
    return directory;
  }
  const directory = await getTree({
    root,
    path: {
      relative: "",
      absolute: path.join(root, "glossary"),
    },
    name: "",
    folder: "glossary",
    directories: [],
    files: [],
  });

  // Which book pages reference which term, with every page scanned once
  // instead of once per term and page: the terms are many, the pages more.
  // Bracketed text counts for the term it is, an anchor for the term it is,
  // or the one whose dot-separated sub-page it names - like the term's own
  // match before, where a usage like :t[b]{#c} counts for both b and c.
  const glossaryFiles = (await flatDirectory(directory)) as VFileGlossary[];
  const usages = /:t\[(.*?)\](?:\{#([^}]*)\})?/g;
  const pagesByTerm = new Map<string, VFileBook[]>();
  for (const bookFile of bookFiles) {
    if (bookFile.markdown.data.hide) continue;
    const found = new Set<string>();
    for (const usage of bookFile.markdown.content.matchAll(usages)) {
      const text = usage[1]!;
      const anchor = usage[2];
      for (const term of glossaryFiles) {
        const name = term.name;
        if (found.has(name)) continue;
        if (
          text === name ||
          (anchor !== undefined &&
            (anchor === name || anchor.startsWith(name + ".")))
        ) {
          found.add(name);
          (pagesByTerm.get(name) ?? pagesByTerm.set(name, []).get(name)!).push(
            bookFile,
          );
        }
      }
    }
  }
  for (const term of glossaryFiles) {
    term.references = pagesByTerm.get(term.name) ?? [];
  }
  return directory;
}

async function getDirectoryGlossaryPublic(
  root: string,
): Promise<VDirectoryGlossaryPublic> {
  async function getTree(
    directory: VDirectoryGlossaryPublic,
  ): Promise<VDirectoryGlossaryPublic> {
    const files = await fs
      .readdir(path.join(directory.path.absolute))
      .catch(() => []);
    for (const file of files) {
      const stat = await fs.stat(path.join(directory.path.absolute, file));
      if (stat.isDirectory()) {
        const { name } = path.parse(file);
        const d: VDirectoryGlossaryPublic = {
          name,
          root,
          folder: "glossary-public",
          directories: [],
          files: [],
          path: {
            absolute: path.join(directory.path.absolute, file),
            relative: path.join(directory.path.relative, file),
          },
        };
        directory.directories.push(await getTree(d));
      } else {
        let { ext, name } = path.parse(file);
        if (hasPageExtension(file)) continue;
        let vfile: VFileGlossaryPublic = {
          folder: "glossary-public",
          path: {
            permalink: null,
            directory: directory.path.relative,
            absolute: path.join(directory.path.absolute, file),
            relative: path.join(directory.path.relative, file),
            href: "/" + path.posix.join(directory.path.relative, file),
          },
          name,
          root,
          extension: ext,
        };
        directory.files.push(vfile);
      }
    }
    return directory;
  }
  return getTree({
    root,
    path: {
      relative: "glossary",
      absolute: path.join(root, "glossary"),
    },
    name: "",
    folder: "glossary-public",
    directories: [],
    files: [],
  });
}

async function getDirectoryPublic(root: string): Promise<VDirectoryPublic> {
  async function getTree(
    directory: VDirectoryPublic,
  ): Promise<VDirectoryPublic> {
    const files = await fs
      .readdir(path.join(directory.path.absolute))
      .catch(() => []);
    for (const file of files) {
      const stat = await fs.stat(path.join(directory.path.absolute, file));
      if (stat.isDirectory()) {
        const { name } = path.parse(file);
        const d: VDirectoryPublic = {
          name,
          root,
          folder: "public",
          directories: [],
          files: [],
          path: {
            absolute: path.join(directory.path.absolute, file),
            relative: path.join(directory.path.relative, file),
          },
        };
        directory.directories.push(await getTree(d));
      } else {
        let { ext, name } = path.parse(file);
        let vfile: VFilePublic = {
          folder: "public",
          path: {
            permalink: null,
            directory: directory.path.relative,
            absolute: path.join(directory.path.absolute, file),
            relative: path.join(directory.path.relative, file),
            href: "/" + path.posix.join(directory.path.relative, file),
          },
          name,
          root,
          extension: ext,
        };
        directory.files.push(vfile);
      }
    }
    return directory;
  }
  return getTree({
    root,
    path: {
      relative: "",
      absolute: path.join(root, "public"),
    },
    name: "",
    folder: "public",
    directories: [],
    files: [],
  });
}

async function getDirectoryBookPublic(
  root: string,
): Promise<VDirectoryBookPublic> {
  async function getTree(
    directory: VDirectoryBookPublic,
  ): Promise<VDirectoryBookPublic> {
    const files = await fs
      .readdir(path.join(directory.path.absolute))
      .catch(() => []);
    for (const file of files) {
      const stat = await fs.stat(path.join(directory.path.absolute, file));
      if (stat.isDirectory()) {
        const { name } = path.parse(file);
        const d: VDirectoryBookPublic = {
          name,
          root,
          folder: "book-public",
          directories: [],
          files: [],
          path: {
            absolute: path.join(directory.path.absolute, file),
            relative: path.join(directory.path.relative, file),
          },
        };
        directory.directories.push(await getTree(d));
      } else {
        let { ext, name } = path.parse(file);
        if (hasPageExtension(file)) continue;
        let vfile: VFileBookPublic = {
          folder: "book-public",
          path: {
            permalink: null,
            directory: directory.path.relative,
            absolute: path.join(directory.path.absolute, file),
            relative: path.join(directory.path.relative, file),
            href: "/" + path.posix.join(directory.path.relative, file),
          },
          name,
          root,
          extension: ext,
        };
        directory.files.push(vfile);
      }
    }
    return directory;
  }
  return getTree({
    root,
    path: {
      relative: "",
      absolute: path.join(root, "book"),
    },
    name: "",
    folder: "book-public",
    directories: [],
    files: [],
  });
}

export async function getGlossary(root: string): Promise<Glossary> {
  const files: VFileGlossary[] = await listForFolder(root, "glossary");
  const glossary: Glossary = {};

  for (const file of files) {
    if (!file.path.href) {
      continue;
    }

    const { data } = file.markdown;
    const name = data.name ?? data.title ?? file.name;

    const letter = name[0].toUpperCase();
    if (!glossary[letter]) {
      glossary[letter] = [];
    }

    glossary[letter].push({
      name,
      href: file.path.href,
    });
  }

  return glossary;
}

export async function get(
  root: string,
  folder: "book",
  path: string,
  by?: keyof VFile["path"],
): Promise<VFileBook>;
export async function get(
  root: string,
  folder: "snippets",
  path: string,
  by?: keyof VFile["path"],
): Promise<VFileSnippet>;
export async function get(
  root: string,
  folder: "archives",
  path: string,
  by?: keyof VFile["path"],
): Promise<VFileArchive>;
export async function get(
  root: string,
  folder: "public",
  path: string,
  by?: keyof VFile["path"],
): Promise<VFilePublic>;
export async function get(
  root: string,
  folder: "glossary",
  path: string,
  by?: keyof VFile["path"],
): Promise<VFileGlossary>;
export async function get(
  root: string,
  folder: VDirectory["folder"],
  path: string,
  by: keyof VFile["path"] = "href",
): Promise<VFile> {
  const files = await listForFolder(root, folder as any);
  const file = files.find((f) => f.path[by] == path);
  if (!file) {
    throw new Error(`File for ${path} not found!`);
  }
  return file;
}

/**
 * The persisted listings of a language other than the source carry its code,
 * so the languages of a book do not read each other's: `vfiles.de.json`.
 */
async function cacheSuffix(root: string): Promise<string> {
  const { languages, language } = await readingLanguage(root);
  return languages.length > 0 && language && language !== languages[0]
    ? `.${language}`
    : "";
}

export async function getDirectory(
  root: string,
  folder: "book",
): Promise<VDirectoryBook>;
export async function getDirectory(
  root: string,
  folder: "archives",
): Promise<VDirectoryArchive>;
export async function getDirectory(
  root: string,
  folder: "glossary",
): Promise<VDirectoryGlossary>;
export async function getDirectory(
  root: string,
  folder: "public",
): Promise<VDirectoryPublic>;
export async function getDirectory(
  root: string,
  folder: "book-public",
): Promise<VDirectoryBookPublic>;
export async function getDirectory(
  root: string,
  folder: "glossary-public",
): Promise<VDirectoryGlossaryPublic>;
export async function getDirectory(
  root: string,
  folder: "snippets",
): Promise<VDirectorySnippets>;
export async function getDirectory(
  root: string,
  folder: VDirectory["folder"],
): Promise<VDirectory> {
  const cache = path.join(
    root,
    `vdirectory.${folder}${await cacheSuffix(root)}.json`,
  );
  if (process.env.HYPERBOOK_CACHE && fsD.existsSync(cache)) {
    return JSON.parse(fsD.readFileSync(cache, "utf8"));
  }
  switch (folder) {
    case "glossary": {
      const dir = await getDirectoryGlossary(root);
      if (process.env.HYPERBOOK_CACHE) {
        fsD.writeFileSync(cache, JSON.stringify(dir));
      }
      return dir;
    }
    case "archives": {
      const dir = await getDirectoryArchives(root);
      if (process.env.HYPERBOOK_CACHE) {
        fsD.writeFileSync(cache, JSON.stringify(dir));
      }
      return dir;
    }
    case "public": {
      const dir = await getDirectoryPublic(root);
      if (process.env.HYPERBOOK_CACHE) {
        fsD.writeFileSync(cache, JSON.stringify(dir));
      }
      return dir;
    }
    case "book-public": {
      const dir = await getDirectoryBookPublic(root);
      return dir;
    }
    case "glossary-public": {
      const dir = await getDirectoryGlossaryPublic(root);
      return dir;
    }
    default: {
      const dir = await getDirectoryBook(root);
      if (process.env.HYPERBOOK_CACHE) {
        fsD.writeFileSync(cache, JSON.stringify(dir));
      }
      return dir;
    }
  }
}

const flatDirectory = async (directory: VDirectory): Promise<VFile[]> => {
  let allFiles: VFile[] = [];
  if (directory.files) {
    allFiles.push(...directory.files);
    if ("index" in directory && directory.index) {
      allFiles.push(directory.index);
    }
  }

  if ("directories" in directory && directory.directories) {
    for (const d of directory.directories) {
      const dirFiles = await flatDirectory(d);
      allFiles.push(...dirFiles);
    }
  }

  return allFiles;
};

export async function listForFolder(
  root: string,
  folder: "book",
): Promise<VFileBook[]>;
export async function listForFolder(
  root: string,
  folder: "snippets",
): Promise<VFileSnippet[]>;
export async function listForFolder(
  root: string,
  folder: "archives",
): Promise<VFileArchive[]>;
export async function listForFolder(
  root: string,
  folder: "public",
): Promise<VFilePublic[]>;
export async function listForFolder(
  root: string,
  folder: "book-public",
): Promise<VFileBookPublic[]>;
export async function listForFolder(
  root: string,
  folder: "glossary-public",
): Promise<VFileGlossaryPublic[]>;
export async function listForFolder(
  root: string,
  folder: "glossary",
): Promise<VFileGlossary[]>;
export async function listForFolder(
  root: string,
  folder: VDirectory["folder"],
): Promise<VFile[]> {
  const directory = await getDirectory(root, folder as any);
  const files = await flatDirectory(directory);
  if (!COPIED_FOLDERS.has(folder)) return files;
  // `exclude` in hyperbook.json keeps copied files out of the site. A book
  // whose config cannot be read excludes nothing; the build reports it.
  const excluded = excludeMatcherFor(await getJson(root).catch(() => null));
  return files.filter((file) => !file.path.href || !excluded(file.path.href));
}

/** The folders whose files a build copies as they are. */
const COPIED_FOLDERS: ReadonlySet<string> = new Set([
  "public",
  "book-public",
  "glossary-public",
]);

export const list = async (root: string): Promise<VFile[]> => {
  const cache = path.join(root, `vfiles${await cacheSuffix(root)}.json`);
  if (process.env.HYPERBOOK_CACHE && fsD.existsSync(cache)) {
    return JSON.parse(fsD.readFileSync(cache, "utf8"));
  }
  const vfiles = await Promise.all(
    folders.flatMap((folder) => listForFolder(root, folder as any)),
  ).then((f) => f.flat());
  if (process.env.HYPERBOOK_CACHE) {
    fsD.writeFileSync(cache, JSON.stringify(vfiles));
  }
  return vfiles;
};

export const clean = async (root: string): Promise<void> => {
  // Every language's listings: vfiles.json, vfiles.de.json, vdirectory.book.json …
  const listing = new RegExp(
    `^(vfiles|vdirectory\\.(${folders.join("|")}))(\\.[a-z]{2,3})?\\.json$`,
  );
  for (const file of fsD.existsSync(root) ? fsD.readdirSync(root) : []) {
    if (listing.test(file)) {
      fsD.rmSync(path.join(root, file));
    }
  }
};

/**
 * Whether the persisted listings under `root` can still be trusted: they must
 * exist and nothing in the book may have been modified after the oldest of
 * them was written. Only stats files and directories (a directory's mtime
 * moves when entries are added, removed or renamed), so it is far cheaper than
 * rebuilding the listings. Catches edits made while no watcher was running.
 */
export const isCacheFresh = async (root: string): Promise<boolean> => {
  const suffix = await cacheSuffix(root);
  const cacheFiles = [
    path.join(root, `vfiles${suffix}.json`),
    ...folders.map((folder) =>
      path.join(root, `vdirectory.${folder}${suffix}.json`),
    ),
  ].filter((file) => fsD.existsSync(file));
  if (!cacheFiles.includes(path.join(root, `vfiles${suffix}.json`))) return false;

  let cachedAt = Infinity;
  for (const file of cacheFiles) {
    cachedAt = Math.min(cachedAt, (await fs.stat(file)).mtimeMs);
  }

  const isNewer = async (target: string): Promise<boolean> => {
    let stat;
    try {
      stat = await fs.stat(target);
    } catch {
      return false;
    }
    if (stat.mtimeMs >= cachedAt) return true;
    if (!stat.isDirectory()) return false;
    for (const entry of await fs.readdir(target)) {
      if (await isNewer(path.join(target, entry))) return true;
    }
    return false;
  };

  for (const entry of [...folders, "hyperbook.json", "hyperbook.yml"]) {
    if (await isNewer(path.join(root, entry))) return false;
  }
  return true;
};

export const extractLines = (
  content: string,
  lines?: string,
  ellipsis?: string,
): string => {
  if (!lines || typeof lines !== "string") {
    return content;
  }

  let extractedLines: string[] = [];
  if (!lines.startsWith("reg:")) {
    const lineNumbers: number[] = [];
    for (const line of lines.split(",")) {
      if (line.includes("-")) {
        const [start, end] = line.split("-");
        for (let i = Number(start); i <= Number(end); i++) {
          lineNumbers.push(i);
        }
      } else {
        lineNumbers.push(Number(line));
      }
    }

    const contentLines = content.split("\n");
    let lastLineNumber = 0;
    for (const lineNumber of lineNumbers) {
      if (lineNumber - lastLineNumber > 1 && ellipsis) {
        extractedLines.push(ellipsis);
      }
      extractedLines.push(contentLines[lineNumber - 1]);
      lastLineNumber = lineNumber;
    }
    if (lastLineNumber < contentLines.length - 1 && ellipsis) {
      extractedLines.push(ellipsis);
    }
  } else {
    const contentLines = content.split("\n");
    const reg = new RegExp(lines.slice(4));
    extractedLines = contentLines.filter((c) => !reg.test(c));
  }

  return extractedLines.join("\n");
};

/** A js-yaml exception: `mark` points into the string gray-matter parsed. */
type YamlException = {
  reason?: string;
  mark?: { line: number; column: number };
};

/**
 * Maps a YAML error's position inside the frontmatter back onto the file.
 *
 * gray-matter hands the parser everything after the opening `---`, so the
 * parsed string's first line is the delimiter line itself; the two differ only
 * by whatever precedes the delimiter.
 */
const frontmatterPosition = (
  markdown: string,
  mark: { line: number; column: number },
): { line: number; column: number } => {
  const delimiter = markdown.indexOf("---");
  const linesBefore =
    delimiter < 0 ? 0 : markdown.slice(0, delimiter).split("\n").length - 1;
  return { line: linesBefore + mark.line + 1, column: mark.column + 1 };
};

/**
 * The line the parser tripped on, with a caret under the column, plus a hint
 * for the mistake that causes most of these: a title or description holding a
 * colon, which YAML reads as a second mapping key.
 */
const frontmatterExcerpt = (
  markdown: string,
  position: { line: number; column: number },
): string => {
  const source = markdown.split("\n")[position.line - 1];
  if (source === undefined) return "";
  const gutter = `${position.line} | `;
  const parts = [
    "",
    `${gutter}${source}`,
    `${" ".repeat(gutter.length + position.column - 1)}^`,
  ];
  const unquoted = /^\s*([A-Za-z0-9_-]+):\s+([^"'\s].*:\s.*)$/.exec(source);
  if (unquoted) {
    parts.push(
      "",
      `A value containing ": " has to be quoted: ${unquoted[1]}: "${unquoted[2]}"`,
    );
  }
  return parts.join("\n");
};

/**
 * Reads the frontmatter, turning a YAML failure into an error that names the
 * file and the line instead of the parser's context-free complaint.
 *
 * `located` is false for the templated extensions, where the parsed markdown
 * is a template's output rather than the file on disk: the name is still worth
 * having, the line numbers would point at nothing.
 */
const parseFrontmatter = (markdown: string, file: string, located: boolean) => {
  try {
    return matter(markdown);
  } catch (e) {
    // gray-matter caches a text's result before parsing it, so a failed
    // parse would stay behind and the next read of the same text would
    // pass as a page without frontmatter.
    delete (matter as unknown as { cache: Record<string, unknown> }).cache[
      markdown
    ];
    const { reason, mark } = (e ?? {}) as YamlException;
    if (!reason) throw e;
    const position =
      located && mark ? frontmatterPosition(markdown, mark) : undefined;
    throw new FrontmatterParseError(
      file,
      position ? reason + frontmatterExcerpt(markdown, position) : reason,
      position,
    );
  }
};

/** A page's markdown, with the stats that made it current: what `getMarkdown`
 * read, by the page's absolute path. Rendering a page of a big book walks
 * every page of the book (see getDirectoryBook); a cache hit re-reads none
 * of them, only stats the page and the templates and snippets its content
 * was built from. */
type MarkdownCacheEntry = {
  mtimeMs: number;
  size: number;
  dependencies: { path: string; mtimeMs: number; size: number }[];
  markdown: NonNullable<VFileBook["markdown"]>;
};
const markdownCache = new Map<string, MarkdownCacheEntry>();

/** Whether every dependency is still what it was statted as; a missing one counts as changed. */
const dependenciesUnchanged = async (
  dependencies: MarkdownCacheEntry["dependencies"],
) => {
  for (const dependency of dependencies) {
    const stat = await fs.stat(dependency.path).catch(() => null);
    if (
      !stat ||
      stat.mtimeMs !== dependency.mtimeMs ||
      stat.size !== dependency.size
    ) {
      return false;
    }
  }
  return true;
};

/**
 * Hides the code in a page — fenced and indented blocks, inline code — behind
 * placeholders, so that snippet expansion does not touch it.
 *
 * Snippets are expanded on the raw text, before the page is parsed. Without
 * this, a page explaining snippets (`` `:::snippet{#aufgabe}` ``) had the
 * mention replaced by the snippet, which swallowed everything up to the next
 * `:::` and left the page garbled; a `:::` inside a code block in a snippet's
 * body likewise ended the snippet early. The positions come from the same
 * parser the page goes through later, so what counts as code here is what
 * renders as code.
 */
export function maskCode(content: string): {
  masked: string;
  restore: (text: string) => string;
} {
  // Nothing to protect from on a page without snippets.
  if (!content.includes("snippet")) {
    return { masked: content, restore: (text) => text };
  }
  const tree = fromMarkdown(content, {
    extensions: [directive()],
    mdastExtensions: [directiveFromMarkdown()],
  });
  const ranges: [number, number][] = [];
  visit(tree, (node) => {
    if (node.type !== "code" && node.type !== "inlineCode") return;
    const start = node.position?.start.offset;
    const end = node.position?.end.offset;
    if (start !== undefined && end !== undefined) ranges.push([start, end]);
  });
  if (ranges.length === 0) return { masked: content, restore: (text) => text };

  const hidden: string[] = [];
  let masked = "";
  let at = 0;
  for (const [start, end] of ranges.sort((a, b) => a[0] - b[0])) {
    if (start < at) continue;
    masked += content.slice(at, start) + `\u0000hbcode${hidden.length}\u0000`;
    hidden.push(content.slice(start, end));
    at = end;
  }
  masked += content.slice(at);
  return {
    masked,
    // A placeholder may have been copied into a snippet's body any number of
    // times; each one gets its code back.
    restore: (text) =>
      text.replace(/\u0000hbcode(\d+)\u0000/g, (_, i) => hidden[Number(i)]!),
  };
}

type RuntimeOptions = {
  helpers: Record<string, (...args: any[]) => unknown>;
  data: Record<string, unknown>;
};

/**
 * `name.<language><extension>` in `folder` when there is one, else
 * `name<extension>`: a template or snippet of a language's own.
 */
async function localized(
  folder: string,
  name: string,
  extension: string,
  language: Language | undefined,
): Promise<string> {
  if (language) {
    const own = path.join(folder, `${name}.${language}${extension}`);
    if (await fs.stat(own).then((s) => s.isFile(), () => false)) {
      return own;
    }
  }
  return path.join(folder, name + extension);
}

/**
 * The words templates use, for the `t` helper: `templates/strings.json`, with
 * `templates/strings.<language>.json` over it. Both are optional.
 */
async function templateStrings(
  root: string,
  language: Language | undefined,
  addDependency: (absolute: string) => void,
): Promise<Record<string, string>> {
  const read = async (absolute: string): Promise<Record<string, string>> => {
    const source = await fs.readFile(absolute, "utf8").catch(() => null);
    if (source === null) return {};
    addDependency(absolute);
    try {
      return JSON.parse(source);
    } catch (e) {
      throw new Error(`${absolute} is not valid JSON: ${(e as Error).message}`);
    }
  };
  const folder = path.join(root, "templates");
  const strings = await read(path.join(folder, "strings.json"));
  if (!language) return strings;
  return { ...strings, ...(await read(path.join(folder, `strings.${language}.json`))) };
}

/**
 * `{{t "key"}}`: the word for `key` in the language being read, the key itself
 * when there is none. `{{t "greeting" name=user}}` fills `{name}` in it.
 */
function makeTranslate(strings: Record<string, string>) {
  return (key: unknown, options?: { hash?: Record<string, unknown> }) => {
    const text = typeof key === "string" ? (strings[key] ?? key) : "";
    const hash = options?.hash || {};
    return text.replace(/\{(\w+)\}/g, (match, name) =>
      name in hash ? String(hash[name]) : match,
    );
  };
}

/** A data page's (or its translation's) data: yml or json. */
async function readData(absolute: string, extension: string): Promise<any> {
  const source = await fs.readFile(absolute).then((f) => f.toString());
  if (extension === ".md.yml") return yaml.parse(source) ?? {};
  try {
    return JSON.parse(source);
  } catch {
    return {};
  }
}

export const getMarkdown = async (
  file: VFileBase,
): Promise<VFileBook["markdown"]> => {
  if (file.folder !== "book" && file.folder !== "glossary") {
    throw Error(
      `Unsupported file location. Only files from book and glossary are supported for reading their markdown content.`,
    );
  }

  registerHelpers(handlebars, { file });

  // The language the page is read in: a page of a book with several languages
  // is cached once per language, with its translation among its dependencies.
  const reading = await readingLanguage(file.root);
  const language = reading.language;
  const translation = file.translation?.absolute;
  const cacheKey =
    reading.languages.length > 0
      ? `${file.path.absolute}#${language}${translation ? "+translation" : ""}`
      : file.path.absolute;

  // The page, statted: an unchanged page with unchanged dependencies is not
  // read again. Like a fresh parse, the caller gets its own copy.
  const stat = await fs.stat(file.path.absolute);
  const cached = markdownCache.get(cacheKey);
  if (
    cached &&
    cached.mtimeMs === stat.mtimeMs &&
    cached.size === stat.size &&
    (await dependenciesUnchanged(cached.dependencies))
  ) {
    return {
      content: cached.markdown.content,
      data: { ...cached.markdown.data },
      dependencies: [...(cached.markdown.dependencies ?? [])],
    };
  }

  // Everything inlined into this page, so the dev server knows which pages to
  // rebuild when one of these files changes. Kept relative to the book root so
  // the value stays portable between machines.
  const dependencies: string[] = [];
  const addDependency = (absolute: string) =>
    dependencies.push(path.relative(file.root, absolute));
  if (translation) addDependency(translation);

  // What every template, page template and snippet of the page renders with:
  // `{{t "key"}}` and `{{@language}}`. Passed per call rather than registered,
  // so pages read in different languages at the same time do not mix them.
  const runtime: RuntimeOptions = {
    helpers: {
      t: makeTranslate(
        await templateStrings(file.root, language, addDependency),
      ),
    },
    data: { language },
  };

  /** Renders a data file (yml or json) through the template it names. */
  const renderData = async (j: any, source: string): Promise<string> => {
    if (!j.template) {
      console.log(
        `${file.extension === ".md.yml" ? "Yaml" : "JSON"} files need a template. You need to define a template property in your ${file.extension === ".md.yml" ? "yaml" : "json"} file: ${source}`,
      );
      return "";
    }
    const templatePath = await localized(
      path.join(file.root, "templates"),
      j.template,
      ".md.hbs",
      language,
    );
    addDependency(templatePath);
    const templateSource = await fs.readFile(templatePath);
    return handlebars.compile(templateSource.toString())(j, runtime);
  };

  let markdown = "";
  // The translation's text, when it replaces the page's (all but data files).
  let translated: string | undefined;
  if (file.extension === ".md.yml" || file.extension === ".md.json") {
    // A translation's data is merged over the page's before the template
    // runs: what it does not say (template, permaid, examples) stays the page's.
    let j = await readData(file.path.absolute, file.extension);
    if (translation) {
      j = deepMerge(j, await readData(translation, file.extension));
    }
    markdown = await renderData(j, file.path.absolute);
  } else if (file.extension === ".md") {
    markdown = await fs.readFile(file.path.absolute).then((f) => f.toString());
    if (translation) {
      translated = await fs.readFile(translation).then((f) => f.toString());
    }
  } else if (file.extension === ".md.hbs") {
    const render = (absolute: string) =>
      fs
        .readFile(absolute)
        .then((f) => handlebars.compile(f.toString())({}, runtime));
    markdown = await render(file.path.absolute);
    if (translation) {
      translated = await render(translation);
    }
  } else {
    console.log(
      `Unsupported file extension ${file.extension}. Only .md, .md.yml, .md.json and .md.hbs files are supported.`,
    );
  }
  let { content, data } = parseFrontmatter(
    markdown,
    file.path.absolute,
    file.extension === ".md",
  );
  if (translation && translated !== undefined) {
    // The translation's frontmatter over the page's, its text instead of the
    // page's: a translated page keeps the page's index, permaid and scripts.
    const parsed = parseFrontmatter(
      translated,
      translation,
      file.extension === ".md",
    );
    data = deepMerge(data, parsed.data);
    content = parsed.content;
  }
  // apply Snippets, leaving code alone
  const code = maskCode(content);
  content = code.masked;
  const reg =
    /((:+)snippet{#([a-zA-Z0-9-]+)(( +([a-zA-Z]+)=(\d+|false|true|".*?"))*) *})/g;
  const varReg = /([a-zA-Z]+)=(\d+|false|true|".*")/;
  const snippets = [...content.matchAll(reg)];

  const hyperbook = await getJson(file.root);
  for (const snippet of snippets) {
    const dots = snippet[2];
    const snippetId = snippet[3];
    const snippetPath = await localized(
      path.join(file.root, "snippets"),
      snippetId,
      ".md.hbs",
      language,
    );
    addDependency(snippetPath);
    const snippetFile = await fs.readFile(snippetPath, { encoding: "utf8" });
    const template = handlebars.compile(snippetFile);

    const vars: Record<string, any> = {
      hyperbook,
      c: dots, // same level
      c1: dots + ":", // one more colon
      c2: dots + "::", // two more colons
      c3: dots + ":::", // three more colons
      c4: dots + "::::", // four more colons
      l1: dots.length > 1 ? dots.slice(1) : ":", // one less colon (l = less)
      l2: dots.length > 2 ? dots.slice(2) : ":", // two less colons
      l3: dots.length > 3 ? dots.slice(3) : ":", // three less colons
      l4: dots.length > 4 ? dots.slice(4) : ":", // four less colons
    };
    for (const m of snippet[4].match(/(?:[^\s"]+|"[^"]*")+/g) || []) {
      const r = varReg.exec(m);
      if (r) {
        if (r[2].startsWith('"') && r[2].endsWith('"')) {
          vars[r[1]] = r[2].slice(1, -1);
        } else if (r[2] === "false") {
          vars[r[1]] = false;
        } else if (r[2] === "true") {
          vars[r[1]] = true;
        } else {
          vars[r[1]] = Number(r[2]);
        }
      }
    }
    if (dots.length > 2) {
      const r = `${snippet[0].replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&")}([\\s\\S]*?)${dots}`;
      const m = content.match(new RegExp(r, "m"));
      if (m) {
        vars["content"] = m[1];
        // A replacer function inserts the result literally. A replacement
        // string would expand $`, $&, $' and $$ inside the snippet.
        const rendered = template(vars, runtime);
        content = content.replace(m[0], () => rendered);
      }
    } else {
      const rendered = template(vars, runtime);
      content = content.replace(snippet[0], () => rendered);
    }
  }
  content = code.restore(content);

  // The page's dependencies, statted: what the content was built from.
  const dependencyStats: MarkdownCacheEntry["dependencies"] = [];
  for (const dependency of new Set(
    dependencies.map((relative) => path.resolve(file.root, relative)),
  )) {
    const depStat = await fs.stat(dependency).catch(() => null);
    if (depStat) {
      dependencyStats.push({
        path: dependency,
        mtimeMs: depStat.mtimeMs,
        size: depStat.size,
      });
    }
  }

  const parsed = {
    content,
    dependencies,
    data: { ...data } as HyperbookFrontmatter,
  };
  markdownCache.set(cacheKey, {
    mtimeMs: stat.mtimeMs,
    size: stat.size,
    dependencies: dependencyStats,
    markdown: parsed,
  });
  return {
    content,
    dependencies: [...dependencies],
    data: { ...parsed.data },
  };
};

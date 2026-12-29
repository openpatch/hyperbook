import { HyperbookContext } from "@hyperbook/types";
import fs from "fs";
import path from "path";
import { WorkspaceFile } from "./ideWorkspace";

/** A file of the book: `path` begins in the folder it was looked for in. */
interface BookFile {
  path: string;
  /** Its address on the site, from the root: "/fish/Fish/code.scratch". */
  site: string;
  absolute: string;
}

/**
 * The files in a folder of the book, which is looked for in book/ and in
 * public/ (both are served from the site's root), from the page's folder or,
 * with a slash at the beginning, from the root. null if there is none.
 */
export function filesInFolder(
  folder: string,
  ctx: HyperbookContext,
): BookFile[] | null {
  const directory = ctx.navigation.current?.path?.directory || "";
  // never above the book's root
  const fromRoot = path.posix.resolve("/", directory, folder);
  const files = new Map<string, BookFile>();
  let isFound = false;
  for (const base of ["book", "public"]) {
    const top = path.join(ctx.root, base, fromRoot);
    ctx.dependencies?.add(top);
    if (!fs.statSync(top, { throwIfNoEntry: false })?.isDirectory()) continue;
    isFound = true;
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name.startsWith(".")) continue;
        const absolute = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          walk(absolute);
          continue;
        }
        // in book/ these are pages and templates
        if (!entry.isFile() || (base === "book" && /\.(md|hbs)$/i.test(entry.name)))
          continue;
        const relative = path.relative(top, absolute).split(path.sep).join("/");
        if (files.has(relative)) continue;
        files.set(relative, {
          path: relative,
          site: path.posix.join(fromRoot, relative),
          absolute,
        });
      }
    };
    walk(top);
  }
  return isFound
    ? [...files.values()].sort((a, b) =>
        a.path < b.path ? -1 : a.path > b.path ? 1 : 0,
      )
    : null;
}

/** The files of a project that lies in a folder; null if there is none. */
export function projectFiles(
  folder: string,
  ctx: HyperbookContext,
  isText: (path: string) => boolean,
): WorkspaceFile[] | null {
  const page = ctx.navigation.current || undefined;
  return (
    filesInFolder(folder, ctx)?.map(({ path: name, site, absolute }) => {
      ctx.dependencies?.add(absolute);
      return isText(name)
        ? { path: name, content: fs.readFileSync(absolute, "utf8") }
        : { path: name, url: ctx.makeUrl(site, "public", page) };
    }) ?? null
  );
}

/* ---- Asset libraries: what readers can copy into their project. ---- */

const KINDS = [
  "pictures",
  "costumes",
  "backdrops",
  "sounds",
  "sprites",
  "files",
] as const;
type Kind = (typeof KINDS)[number];

interface LibraryItem {
  name: string;
  url: string;
  tags?: string[];
  folder?: string;
}
interface LibrarySprite {
  name: string;
  costumes: LibraryItem[];
  sounds: LibraryItem[];
  code?: string;
  tags?: string[];
  folder?: string;
}
/** What Codebude reads from a library.json. */
export type AssetLibrary = Record<
  Kind,
  {
    tags: { key: string; label: string }[];
    library: (LibraryItem | LibrarySprite)[];
  }
>;

/** The folders of a library for projects with sprites; both languages do. */
const FOLDERS: Record<Kind, RegExp> = {
  pictures: /^(pictures|bilder)$/i,
  costumes: /^(costumes|kostüme|kostueme)$/i,
  backdrops: /^(backdrops|bühnenbilder|buehnenbilder)$/i,
  sounds: /^(sounds|klänge|klaenge)$/i,
  sprites: /^(sprites|figuren)$/i,
  files: /^(files|dateien)$/i,
};
const PICTURE = /\.(svg|png|jpe?g|gif|bmp)$/i;
const SOUND = /\.(wav|mp3)$/i;
const CODE = /(^|\/)code\.scratch$/i;

const isForBlocks = (paths: string[]) =>
  paths.some((p) => {
    const [first, ...rest] = p.normalize("NFC").split("/");
    return (
      (rest.length > 0 &&
        (FOLDERS.costumes.test(first) || FOLDERS.backdrops.test(first))) ||
      (rest.length > 1 && FOLDERS.sprites.test(first))
    );
  });

/**
 * The library that a folder without a library.json is: the same rules as
 * `npx @code-bude/cli assets` (arrangeAssets in Codebude's asset-library.js),
 * so that a book can have a folder and nothing else.
 * Any folders and files; or, for projects with sprites, costumes/, backdrops/,
 * sounds/, sprites/ and files/.
 */
export function arrangeLibrary(
  paths: string[],
  urlOf: (path: string) => string,
): AssetLibrary {
  const found = Object.fromEntries(
    KINDS.map((kind) => [kind, { tags: [], library: [] }]),
  ) as unknown as AssetLibrary;
  const baseOf = (p: string) => path.posix.basename(p).normalize("NFC");
  const item = (p: string, isWhole = false): LibraryItem => ({
    name: isWhole ? baseOf(p) : baseOf(p).replace(/\.\w+$/, ""),
    url: urlOf(p),
  });
  const add = (
    kind: Kind,
    entry: LibraryItem | LibrarySprite,
    between: string[],
    folder = between.join("/"),
  ) => {
    const tag = between.join(" / ");
    if (tag && !found[kind].tags.some((t) => t.key === tag))
      found[kind].tags.push({ key: tag, label: tag });
    found[kind].library.push({
      ...entry,
      ...(tag ? { tags: [tag] } : {}),
      ...(folder ? { folder } : {}),
    });
  };
  const byName = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
  const sprites = new Map<string, LibrarySprite>();
  const hasBlocks = isForBlocks(paths);
  for (const p of [...paths].sort(byName.compare)) {
    if (p === "collection.json" || p === "library.json") continue;
    const parents = p.normalize("NFC").split("/").slice(0, -1);
    if (!hasBlocks) {
      const kind = PICTURE.test(p) ? "pictures" : SOUND.test(p) ? "sounds" : "files";
      const between =
        parents.length > 0 && FOLDERS[kind].test(parents[0])
          ? parents.slice(1)
          : parents;
      add(kind, item(p, kind === "files"), between, parents.join("/"));
      continue;
    }
    const [first, ...between] = parents;
    const kind = first && KINDS.find((k) => FOLDERS[k].test(first));
    if (!kind) continue;
    if (kind === "files") add(kind, item(p, true), between);
    else if (kind !== "sprites") {
      if ((kind === "sounds" ? SOUND : PICTURE).test(p))
        add(kind, item(p), between);
    } else if (between.length > 0) {
      const key = between.join("/");
      const sprite = sprites.get(key) ?? {
        name: between[between.length - 1],
        costumes: [],
        sounds: [],
      };
      sprites.set(key, sprite);
      if (CODE.test(p)) sprite.code = urlOf(p);
      else if (PICTURE.test(p)) sprite.costumes.push(item(p));
      else if (SOUND.test(p)) sprite.sounds.push(item(p));
    }
  }
  for (const [key, sprite] of sprites)
    if (sprite.costumes.length > 0)
      add("sprites", sprite, key.split("/").slice(0, -1));
  return found;
}

/** An address of a library, or, for a folder without a list, what is in it. */
export type LibrarySource =
  { url: string } | { folder: string; library: AssetLibrary };

/**
 * The libraries that `asset-library` names, comma-separated: folders of the
 * book, a library.json, or addresses (also of a repository on GitHub, which
 * Codebude knows).
 */
export function assetLibraries(
  value: string,
  ctx: HyperbookContext,
): { sources: LibrarySource[]; missing: string[] } {
  const page = ctx.navigation.current || undefined;
  const sources: LibrarySource[] = [];
  const missing: string[] = [];
  for (const name of value.split(",").map((s) => s.trim()).filter(Boolean)) {
    if (/^https?:\/\//i.test(name)) {
      sources.push({ url: name });
      continue;
    }
    const fromRoot = path.posix.resolve("/", page?.path?.directory || "", name);
    if (/\.json$/i.test(name)) {
      const absolute = ["book", "public"]
        .map((base) => path.join(ctx.root, base, fromRoot))
        .find((p) => fs.statSync(p, { throwIfNoEntry: false })?.isFile());
      if (!absolute) missing.push(name);
      else {
        ctx.dependencies?.add(absolute);
        sources.push({ url: ctx.makeUrl(fromRoot, "public", page) });
      }
      continue;
    }
    const files = filesInFolder(name, ctx);
    if (!files) {
      missing.push(name);
      continue;
    }
    // somebody has written the list, with names in several languages perhaps
    const list = files.find((f) => f.path === "library.json");
    if (list) {
      sources.push({ url: ctx.makeUrl(list.site, "public", page) });
      continue;
    }
    const siteOf = new Map(files.map((f) => [f.path, f.site]));
    sources.push({
      folder: fromRoot,
      library: arrangeLibrary([...siteOf.keys()], (p) =>
        ctx.makeUrl(siteOf.get(p)!, "public", page),
      ),
    });
  }
  return { sources, missing };
}

// Register directive nodes in mdast:
/// <reference types="mdast-util-directive" />
//
import { HyperbookContext } from "@hyperbook/types";
import fs from "fs";
import path from "path";
import { Code, Root } from "mdast";
import {
  ContainerDirective,
  LeafDirective,
  TextDirective,
} from "mdast-util-directive";
import { visit } from "unist-util-visit";
import { VFile } from "vfile";
import { LibrarySource, assetLibraries, projectFiles } from "./codebudeAssets";
import { elementAssetUrl } from "./elementAssets";
import {
  expectDirective,
  fileWarning,
  isDirective,
  registerDirective,
} from "./remarkHelper";
import {
  collectWorkspace,
  compareAttributes,
  cssHeight,
  encodeWorkspace,
  FileAction,
  fileActionAttributes,
  isTextPath,
  listAssetFiles,
  WorkspaceFile,
} from "./ideWorkspace";
import { resolveDirectiveId } from "./directiveId";
import { recordStoredElement } from "./storedElements";
import {
  findTypstImports,
  registerTypstPackages,
  resolveTypstPackages,
  specKey,
} from "./typstPackages";

interface ProjectType {
  /** Code-block languages whose unnamed block is the main file. */
  langs: string[];
  main: string;
  /** The parts of Codebude the type runs with (elementRuntimeParts). */
  parts: string[];
  /** What readers may do with files where the page does not say it. */
  files?: FileAction[];
  /** It shows something by itself, so a page can show only that. */
  shows?: boolean;
  /** Its files are not called like the main one: any will do. */
  anyMain?: boolean;
  /** There is no asset library for it. */
  noLibrary?: boolean;
}

/** The project types of Codebude, by the name `type="…"` takes. */
export const CODEBUDE_TYPES: Record<string, ProjectType> = {
  // A program in Java grows by classes, and each has a file of its own.
  java: {
    langs: ["java"],
    main: "Main.java",
    parts: ["java"],
    files: ["create", "rename", "delete"],
    anyMain: true,
  },
  python: { langs: ["python", "py"], main: "main.py", parts: ["python"] },
  web: { langs: ["html"], main: "index.html", parts: [], shows: true },
  p5: {
    langs: ["js", "javascript", "p5"],
    main: "sketch.js",
    parts: ["p5"],
    shows: true,
  },
  sql: {
    langs: ["sql", "mysql"],
    main: "main.sql",
    parts: ["sql"],
    shows: true,
    anyMain: true,
  },
  typst: {
    langs: ["typ", "typst"],
    main: "main.typ",
    parts: ["typst"],
    files: ["create", "upload"],
    shows: true,
  },
  openscad: {
    langs: ["scad", "openscad"],
    main: "main.scad",
    parts: ["scad", "openscad"],
    files: ["upload"],
    shows: true,
  },
  pythonscad: {
    langs: ["python", "py"],
    main: "main.py",
    parts: ["scad", "pythonscad"],
    files: ["upload"],
    shows: true,
  },
  ev3: {
    langs: ["json", "blocks"],
    main: "main.blocks",
    parts: ["ev3"],
    noLibrary: true,
  },
  calliope: {
    langs: ["calliope"],
    main: "main.calliope",
    parts: ["calliope"],
    noLibrary: true,
  },
  // Sprites with the blocks of Scratch: each is a folder with its blocks,
  // costumes and sounds, so readers may add and change files.
  blockflow: {
    langs: ["scratch"],
    main: "Stage/code.scratch",
    parts: ["blockflow"],
    files: ["create", "upload", "rename", "delete"],
    shows: true,
    anyMain: true,
  },
  assembler: {
    langs: ["asm", "assembler"],
    main: "main.asm",
    parts: ["assembler"],
    noLibrary: true,
  },
};

type Directive = ContainerDirective | LeafDirective | TextDirective;

/** The type a directive names, or the one its first code block is written in. */
export const codebudeType = (node: Directive): string => {
  const named = node.attributes?.type?.trim().toLowerCase();
  if (named && Object.prototype.hasOwnProperty.call(CODEBUDE_TYPES, named))
    return named;
  for (const child of node.children || []) {
    if (child.type !== "code") continue;
    const lang = (child as Code).lang?.toLowerCase() || "";
    // Two types are written in Python; pythonscad has to be named.
    const type = Object.keys(CODEBUDE_TYPES).find(
      (t) => t !== "ev3" && CODEBUDE_TYPES[t].langs.includes(lang),
    );
    if (type) return type;
  }
  return "java";
};

/** What Codebude shows in its editor (isText in Codebude's files.js). */
const TEXT_FILES = [
  ".java",
  ".tmx",
  ".tsx",
  ".tmj",
  ".tsj",
  ".frag",
  ".vert",
  ".glsl",
  ".properties",
  ".ini",
  ".fnt",
  ".atlas",
  ".sql",
  ".blocks",
  ".calliope",
  ".scratch",
  ".asm",
];

/** A path in a program: "assets/bee.png". */
const FILE_LITERAL =
  /(["'])([^"'\\\n:]+\.(?:png|jpe?g|gif|webp|bmp|svg|wav|mp3|ogg|flac|mp4|webm|pdf|ttf|otf|tmx|tsx|frag|vert|glsl|txt|csv|json|stl|bib))\1/gi;

/** The libraries Java runs with: what `libraries` says, or what the code imports. */
const javaLibraries = (named: unknown, files: WorkspaceFile[]): string[] => {
  if (named !== undefined && named !== null)
    return [
      ...new Set(
        String(named)
          .split(/[\s,]+/)
          .filter((l) => l && l !== "java"),
      ),
    ];
  // nrw and junit are small; Scratch is 7 MB a reader would wait for.
  return [
    ...(files.some((f) => /\borg\.openpatch\.scratch\b/.test(f.content || ""))
      ? ["scratch"]
      : []),
    "nrw",
    "junit",
  ];
};

/** The files of the folders that `assets` names, shared by a page's IDEs. */
interface AssetList {
  id: string;
  files: WorkspaceFile[];
}

/** JSON for the client, once in a page however many IDEs read it. */
const dataNode = (id: string, content: unknown) => ({
  type: "codebudeAssets",
  data: {
    hName: "script",
    hProperties: { type: "application/json", id },
    // Nothing in a file may end the script element.
    hChildren: [
      { type: "text", value: JSON.stringify(content).replace(/</g, "\\u003c") },
    ],
  },
});

/**
 * Codebude: Java, Python, websites and more in the browser. The client builds
 * a <codebude-ide> element from the workspace; Codebude itself is loaded when
 * a reader comes near the first one.
 */
export default (ctx: HyperbookContext) => () => {
  const name = "codebude";
  const config = ctx.config.elements?.codebude;
  return (tree: Root, file: VFile) => {
    const assetLists = new Map<string, AssetList>();
    const lists: AssetList[] = [];
    const libraryLists = new Map<string, { id: string; library: unknown }>();
    visit(tree, function (node) {
      if (!isDirective(node) || node.name !== name) return;

      const data = node.data || (node.data = {});
      const attributes = node.attributes || {};
      const id = attributes.id || resolveDirectiveId(file, node);
      const warn = (rule: string, message: string) =>
        fileWarning(file, rule, message, node as never);

      const typeName = codebudeType(node);
      const type = CODEBUDE_TYPES[typeName];
      if (
        attributes.type &&
        attributes.type.trim().toLowerCase() !== typeName
      ) {
        warn(
          "invalid-attribute-value",
          `The codebude directive does not know type="${attributes.type}"; use ${Object.keys(CODEBUDE_TYPES).join(", ")}.`,
        );
      }
      const mode = attributes.mode ?? "editor";
      if (!["editor", "preview"].includes(mode)) {
        warn(
          "invalid-attribute-value",
          `The codebude directive does not know mode="${mode}"; use editor or preview.`,
        );
      }
      const isPreview = mode === "preview";
      const layout = attributes.layout ?? config?.layout ?? "compact";
      if (!["compact", "page"].includes(layout)) {
        warn(
          "invalid-attribute-value",
          `The codebude directive does not know layout="${layout}"; use compact or page.`,
        );
      }
      if (isPreview && attributes.layout) {
        warn("ignored-attribute", `mode="preview" has no layout="…".`);
      }
      const isPage = layout === "page" && !isPreview;

      recordStoredElement(file, name, id, node);
      expectDirective(node, file, name, ["leaf", "container"]);

      // A project that lies in a folder of the book.
      let given: WorkspaceFile[] = [];
      if (attributes.project) {
        const found = projectFiles(
          attributes.project,
          ctx,
          (p) =>
            isTextPath(p) ||
            TEXT_FILES.includes(path.posix.extname(p).toLowerCase()),
        );
        if (found) given = found;
        else
          warn(
            "missing-file",
            `The folder "${attributes.project}" that project="…" names does not exist.`,
          );
      }

      const workspace = collectWorkspace(node, file, ctx, {
        name,
        langs: type.langs,
        defaultMain: type.main,
        textExtensions: TEXT_FILES,
        bareNames: true,
        solutionApart: true,
        anyMain: !!type.anyMain,
        given,
      });
      const { files } = workspace;

      // Files next to the page, by the path a program loads them with: the
      // folders `assets` names, and what the program mentions.
      const page = ctx.navigation.current || undefined;
      const directory = page?.path?.directory || "";
      const entryOf = (
        relative: string,
        from = directory,
      ): WorkspaceFile | null => {
        const site = path.posix.resolve("/", from, relative);
        const absolute = ["book", "public"]
          .map((base) => path.join(ctx.root, base, site))
          .find((p) => fs.existsSync(p) && fs.statSync(p).isFile());
        if (!absolute) return null;
        ctx.dependencies?.add(absolute);
        return TEXT_FILES.includes(path.posix.extname(relative).toLowerCase())
          ? { path: relative, content: fs.readFileSync(absolute, "utf8") }
          : { path: relative, url: ctx.makeUrl(site, "public", page) };
      };
      let assets: AssetList | undefined;
      if (attributes.assets) {
        const { paths, missing } = listAssetFiles(
          String(attributes.assets),
          ctx,
        );
        for (const folder of missing) {
          warn(
            "missing-file",
            `The folder "${folder}" that assets="…" names does not exist next to this page.`,
          );
        }
        // A path out of the project would not be one on the desktop either.
        const key = paths.join("\n");
        assets = assetLists.get(key);
        if (!assets) {
          // Written into the page once, however many IDEs share it: a folder
          // of a thousand pictures would otherwise be repeated in each. At the
          // end of the page, because an IDE's own content is replaced, and a
          // protected section would lock it away from the others.
          assets = {
            id: `codebude-assets-${assetLists.size + 1}`,
            files: paths
              .filter((p) => !p.startsWith("../"))
              .flatMap((p) => entryOf(p) ?? []),
          };
          assetLists.set(key, assets);
          if (assets.files.length > 0) lists.push(assets);
        }
      }
      for (const { path: filePath, content } of [...files]) {
        if (!content || !/\.(java|py|js|html|css|typ|scad)$/.test(filePath))
          continue;
        for (const [, , written] of content.matchAll(FILE_LITERAL)) {
          // In a website, "/images/bee.png" is a file of the book.
          const isRooted = written.startsWith("/");
          if (isRooted && typeName !== "web" && typeName !== "p5") continue;
          const literal = written.replace(/^\//, "");
          if (
            /^\/|(^|\/)\.\.?(\/|$)/.test(literal) ||
            [...files, ...(assets?.files ?? [])].some(
              (f) => f.path === literal,
            )
          )
            continue;
          const found = entryOf(literal, isRooted ? "/" : directory);
          if (found) files.push(found);
        }
      }

      // SQL: a database of the book, by its path in public/ or an address.
      if (attributes.db) {
        if (typeName !== "sql") {
          warn("ignored-attribute", `db="…" is for type="sql" only.`);
        } else if (!files.some((f) => /\.(db|sqlite3?)$/i.test(f.path))) {
          files.push({
            path: path.posix.basename(attributes.db.replace(/[?#].*$/, "")),
            url: ctx.makeUrl(attributes.db, "public", page),
          });
        }
      }

      // The solution a drawing is compared with takes the main file's place.
      const compare = compareAttributes(node, file, workspace, name);
      const solutions = files.filter((f) => f.role === "solution");
      if (solutions.length > 0 && !solutions.some((f) => f.path === workspace.main))
        solutions[0].path = workspace.main;

      const libraries =
        typeName === "java"
          ? javaLibraries(attributes.libraries ?? config?.libraries, files)
          : [];
      const packages = (attributes.packages || "")
        .split(/[\s,]+/)
        .filter(Boolean);
      let projectPackages: string[] | Record<string, string> = [];
      if (typeName === "python") {
        projectPackages = packages;
      } else if (typeName === "typst") {
        // What the document imports, and what readers may import, as far as
        // the book or the shared folder has it: packed by the build.
        const found = resolveTypstPackages(
          ctx,
          findTypstImports(
            [...files.map((f) => f.content ?? ""), ...packages].join("\n"),
          ),
        );
        registerTypstPackages(file, found);
        projectPackages = Object.fromEntries(
          found.map((pkg) => [specKey(pkg), ctx.makeUrl(pkg.href, "public")]),
        );
      } else if (packages.length > 0) {
        warn(
          "ignored-attribute",
          `packages="…" is for type="python" and type="typst" only.`,
        );
      }
      // The project begins with its main file.
      const mainAt = files.findIndex(
        (f) => f.path === workspace.main && f.role !== "solution",
      );
      if (mainAt > 0) files.unshift(...files.splice(mainAt, 1));

      // What readers can copy into their project.
      const libraryNames = attributes["asset-library"] ?? config?.assetLibrary;
      const sources: LibrarySource[] = [];
      if (libraryNames && type.noLibrary) {
        if (attributes["asset-library"])
          warn(
            "ignored-attribute",
            `type="${typeName}" has no asset library, so asset-library="…" does nothing.`,
          );
      } else if (libraryNames && !isPreview) {
        const found = assetLibraries(String(libraryNames), ctx);
        for (const missing of found.missing)
          warn(
            "missing-file",
            `The asset library "${missing}" does not exist.`,
          );
        sources.push(...found.sources);
      }
      // "#id" is a list in this page.
      const libraryRefs = sources.map((source) => {
        if ("url" in source) return source.url;
        let list = libraryLists.get(source.folder);
        if (!list) {
          list = {
            id: `codebude-library-${libraryLists.size + 1}`,
            library: source.library,
          };
          libraryLists.set(source.folder, list);
        }
        return `#${list.id}`;
      });

      registerDirective(file, name, ["client.js"], ["style.css"], []);
      const parts = [
        ...type.parts,
        ...(libraries.includes("scratch") ? ["scratch"] : []),
      ];
      for (const part of parts) registerDirective(file, `${name}-${part}`);

      const height =
        attributes.height || (isPreview ? undefined : config?.height || (isPage ? "700px" : "500px"));
      const { "data-files": fileActions = "none" } = fileActionAttributes(
        node,
        file,
        {
          name,
          // Taking something from a library makes a file.
          defaults:
            sources.length > 0
              ? [...new Set<FileAction>([...(type.files ?? []), "create"])]
              : type.files,
          accept: "",
          configured: config?.files,
        },
      );

      if (
        sources.length > 0 &&
        attributes["asset-library"] &&
        !fileActions.split(",").includes("create")
      ) {
        warn(
          "ignored-attribute",
          `Readers can only take something from the asset library if files="…" allows create.`,
        );
      }

      data.hName = "div";
      data.hProperties = {
        class: ["directive-codebude", ...(isPreview ? ["preview"] : []), ...(isPage ? ["whole"] : [])],
        id,
        "data-src": elementAssetUrl(ctx, name, "include/codebude-ide.js"),
        "data-workspace": encodeWorkspace(workspace),
        ...(assets?.files.length ? { "data-assets": assets.id } : {}),
        "data-libraries":
          typeName === "java" ? ["java", ...libraries].join(" ") : typeName,
        "data-files": fileActions.split(",").join(" "),
        ...("readonly" in attributes ? { "data-readonly": "true" } : {}),
        ...(isPreview ? { "data-mode": "preview" } : {}),
        ...(isPage ? { "data-layout": "page" } : {}),
        ...(libraryRefs.length > 0
          ? { "data-asset-library": JSON.stringify(libraryRefs) }
          : {}),
        ...("autorun" in attributes || (isPreview && type.shows)
          ? { "data-autorun": "true" }
          : {}),
        ...(Object.keys(projectPackages).length > 0
          ? { "data-packages": JSON.stringify(projectPackages) }
          : {}),
        ...compare,
        ...(height ? { style: `--codebude-height: ${cssHeight(height)}` } : {}),
      };
      data.hChildren = [];
    });
    for (const { id, files } of lists)
      tree.children.push(dataNode(id, files) as never);
    for (const { id, library } of libraryLists.values())
      tree.children.push(dataNode(id, library) as never);
  };
};

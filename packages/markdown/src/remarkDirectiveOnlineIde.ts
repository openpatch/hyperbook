// Register directive nodes in mdast:
/// <reference types="mdast-util-directive" />
//
import { HyperbookContext, elementCdn, hostedRuntime } from "@hyperbook/types";
import { elementAssetUrl } from "./elementAssets";
import { Code, Root, Text } from "mdast";
import path from "path";
import fs from "fs";
import { createHash } from "crypto";
import { visit } from "unist-util-visit";
import { VFile } from "vfile";
import { scriptFlagsAttribute, splitScriptFlags } from "./ideWorkspace";
import {
  expectContainerDirective,
  isCode,
  isDirective,
  registerDirective,
  requestJS,
  fileWarning,
} from "./remarkHelper";
import { ElementContent } from "hast";
import { resolveDirectiveId } from "./directiveId";
import { recordStoredElement } from "./storedElements";

// The embedded Online-IDE distinguishes scripts by data-type: "image" and
// "asset" are fetched as a blob and become a data URL (shader sources are
// decoded back to text by the IDE), "hint" is a markdown hint, and anything
// else is a plain text file. Text formats like .json must not become data
// URLs, because nothing on the IDE side decodes them.
const IMAGE_FILES = /\.(png|jpe?g|gif|webp|bmp|svg|ico|avif)$/i;
const ASSET_FILES =
  /\.(frag|vert|glsl|wav|wave|mp3|ogg|opus|flac|m4a|aac|webm|mp4|ttf|otf|woff2?)$/i;

function workspaceFileDataType(dest: string): string {
  if (IMAGE_FILES.test(dest)) return "image";
  if (ASSET_FILES.test(dest)) return "asset";
  return "java";
}

/**
 * The files in the folders `assets` names ("assets", or "assets,levels"),
 * which lie next to the page, as paths from the page's folder
 * ("assets/actor/held.png") - the paths a program loads them by. A folder is
 * looked for in book/ and in public/, which are both served from the site's
 * root, so the files of both are there to be loaded.
 */
function listAssetFiles(
  assets: string,
  ctx: HyperbookContext,
): { paths: string[]; missing: string[] } {
  const directory = ctx.navigation.current?.path?.directory || "";
  const paths = new Set<string>();
  const missing: string[] = [];
  for (const folder of assets.split(",").map((f) => f.trim()).filter(Boolean)) {
    // from the page's folder, and never above the book's root
    const fromRoot = path.posix.resolve("/", directory, folder);
    let found = false;
    for (const base of ["book", "public"]) {
      const absolute = path.join(ctx.root, base, fromRoot);
      ctx.dependencies?.add(absolute);
      let stat: fs.Stats | undefined;
      try {
        stat = fs.statSync(absolute);
      } catch {
        continue;
      }
      if (!stat.isDirectory()) continue;
      found = true;
      const walk = (dir: string) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          // hidden files, and the pages and templates a book folder may hold
          if (entry.name.startsWith(".")) continue;
          const child = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(child);
          } else if (entry.isFile() && !/\.(md|hbs)$/i.test(entry.name)) {
            const site = path.posix.join(
              fromRoot,
              path.relative(absolute, child).split(path.sep).join("/"),
            );
            const relative = path.posix.relative(
              path.posix.resolve("/", directory),
              site,
            );
            // the list is JSON inside a <script>
            if (!/[<>]/.test(relative)) paths.add(relative);
          }
        }
      };
      walk(absolute);
    }
    if (!found) missing.push(folder);
  }
  return { paths: [...paths].sort(), missing };
}

export default (ctx: HyperbookContext) => () => {
  const name = "onlineide";
  const cdn = elementCdn(ctx.config, name, hostedRuntime(ctx, name));
  return (tree: Root, file: VFile) => {
    visit(tree, function (node) {
      if (isDirective(node)) {
        if (node.name !== name) return;

        const data = node.data || (node.data = {});
        const attributes = node.attributes || {};
        const {
          height = ctx.config.elements?.onlineide?.height ||
            "calc(100dvh - 80px)",
          fileList = true,
          console: con = true,
          pCode = false,
          libraries = "",
          bottomPanel = true,
          errorList = true,
          speed = 1000,
          outputWidth = ctx.config.elements?.onlineide?.outputWidth,
          assets,
          id = resolveDirectiveId(file, node),
        } = attributes;
        recordStoredElement(file, name, id, node);

        // Width of the output panel next to the editor, as CSS ("60%",
        // "520px"). Left out, the IDE keeps its own 300px. Quotes would end
        // the value inside data-java-online, so they are dropped.
        const outputWidthConfig = outputWidth
          ? `, 'outputWidth': '${String(outputWidth).replace(/['"\\]/g, "")}'`
          : "";

        // Relative paths in a program (addCostume("held", "assets/held.png"))
        // start from the folder of this page's Markdown file, as they start
        // from the project folder on the desktop. An assets folder next to the
        // page then serves every page in that folder.
        const page = ctx.navigation.current;
        const assetBase = page
          ? ctx
              .makeUrl(".", "book", page, { versioned: false })
              .replace(/\/?$/, "/")
          : undefined;
        const assetBaseConfig = assetBase
          ? `, 'assetBaseUrl': '${assetBase.replace(/['"\\]/g, "")}'`
          : "";

        // assets="assets" shows the files of that folder next to the page in
        // the IDE's file list, and its export takes all of them along. The
        // list is written into the page once, however many IDEs share it: a
        // folder of a thousand pictures would otherwise be repeated in each.
        let assetFilesConfig = "";
        const assetListElements: ElementContent[] = [];
        if (assets) {
          const { paths, missing } = listAssetFiles(String(assets), ctx);
          for (const folder of missing) {
            fileWarning(
              file,
              "missing-file",
              `The folder "${folder}" that assets="…" names does not exist next to this page.`,
              node as never,
            );
          }
          const listId =
            "onlineide-assets-" +
            createHash("sha1")
              .update(
                (page?.path?.directory || "") + "\n" + paths.join("\n"),
              )
              .digest("hex")
              .slice(0, 12);
          const written: string[] = ((file.data as Record<string, unknown>)
            .onlineideAssetLists ||= []) as string[];
          if (!written.includes(listId)) {
            written.push(listId);
            assetListElements.push({
              type: "element",
              tagName: "script",
              properties: { type: "application/json", id: listId },
              children: [{ type: "text", value: JSON.stringify(paths) }],
            });
          }
          assetFilesConfig = `, 'assetFilesFrom': '${listId}'`;
        }

        // Collect the files the program works with: ::file directives, and
        // the @file lines the directive read before ::file existed. A ::file
        // may be hidden, or readOnly, for readers to run but not to see (the
        // tests a solution has to pass, say).
        const binaryFiles: { dest: string; url: string }[] = [];
        const fileFlags: { hidden: boolean; readOnly: boolean }[] = [];
        for (const child of node.children) {
          if (
            child.type === "leafDirective" &&
            (child as { name?: string }).name === "file"
          ) {
            const fileAttributes =
              (child as { attributes?: Record<string, string> }).attributes ||
              {};
            const src = fileAttributes.src;
            if (!src) {
              fileWarning(
                file,
                "missing-attribute",
                `::file in the ${name} directive needs a src="…".`,
                child as never,
              );
              continue;
            }
            binaryFiles.push({
              dest: fileAttributes.path || path.posix.basename(src),
              url: ctx.makeUrl(
                src,
                "public",
                ctx.navigation.current || undefined,
              ),
            });
            fileFlags.push({
              hidden: "hidden" in fileAttributes,
              readOnly: "readonly" in fileAttributes,
            });
            continue;
          }

          let text = "";
          if (child.type === "text") {
            text = (child as Text).value;
          } else if (child.type === "paragraph") {
            const reconstructText = (paragraphNode: any): string => {
              if (paragraphNode.type === "text") return paragraphNode.value;
              if (paragraphNode.type === "link") return paragraphNode.url;
              if (paragraphNode.children) {
                return paragraphNode.children.map(reconstructText).join("");
              }
              return "";
            };
            text = child.children.map(reconstructText).join("");
          }

          if (!text) continue;
          const fileMatches = text.matchAll(
            /@file\s+dest="([^"]+)"\s+src="([^"]+)"/g,
          );
          for (const match of fileMatches) {
            const dest = match[1];
            const src = match[2];
            const url = ctx.makeUrl(
              src,
              "public",
              ctx.navigation.current || undefined,
            );
            binaryFiles.push({ dest, url });
            fileFlags.push({ hidden: false, readOnly: false });
          }
        }

        expectContainerDirective(node, file, name);
        if (cdn) requestJS(file, ["cdn-workers.js"]);
        registerDirective(
          file,
          name,
          [
            {
              type: "module",
              crossorigin: true,
              src: cdn
                ? elementAssetUrl(ctx, name, "include/online-ide-embedded.js")
                : "include/online-ide-embedded.js",
              position: "head",
              versioned: false,
            },
          ],
          [
            "style.css",
            cdn
              ? elementAssetUrl(ctx, name, "include/online-ide-embedded.css")
              : "include/online-ide-embedded.css",
          ],
          [],
        );

        const codes: ElementContent[] = node.children
          ?.filter(isCode)
          .map((n) => {
            const { title, hidden, readOnly } = splitScriptFlags(n.meta);
            return {
              type: "element",
              tagName: "script",
              properties: {
                type: "text/plain",
                title,
                "data-type":
                  n.lang === "md" || n.lang === "markdown" ? "hint" : "java",
                "data-online-ide": scriptFlagsAttribute({ hidden, readOnly }),
              },
              children: [
                {
                  type: "text",
                  value: n.value,
                },
              ],
            };
          });

        // Add the ::file and @file entries as workspace files with a
        // data-type matching the kind of file, as the embedded IDE expects it.
        const fileElements: ElementContent[] = binaryFiles.map((file, i) => ({
          type: "element",
          tagName: "script",
          properties: {
            type: "text/plain",
            title: file.dest,
            "data-type": workspaceFileDataType(file.dest),
            src: file.url,
            "data-online-ide": scriptFlagsAttribute(fileFlags[i] || {}),
          },
          children: [],
        }));

        data.hName = "div";
        data.hProperties = {
          class: "directive-onlineide",
          style: `--onlineide-height: ${height}`,
        };
        data.hChildren = [
          {
            type: "element",
            tagName: "div",
            properties: {
              class: "java-online",
              style: `padding: 0; margin: 0;`,
              "data-java-online": `{'id': '${id}', 'speed': ${speed}, 'withBottomPanel': ${bottomPanel},'withPCode': ${pCode},'withConsole': ${con},'withFileList': ${fileList},'withErrorList': ${errorList}, 'libraries': [${libraries?.split(",").map((lib) => `'${lib.trim()}'`)}], 'binaryFiles': ${JSON.stringify(binaryFiles)}${outputWidthConfig}${assetBaseConfig}${assetFilesConfig}}`,
            },
            children: [...codes, ...fileElements],
          },
          // beside the IDE's div, not in it: the IDE reads every <script>
          // inside as a file of the workspace
          ...assetListElements,
        ];
      }
    });
  };
};

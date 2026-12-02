// Register directive nodes in mdast:
/// <reference types="mdast-util-directive" />
//
import { HyperbookContext } from "@hyperbook/types";
import { Root } from "mdast";
import { visit } from "unist-util-visit";
import { VFile } from "vfile";
import { expectDirective, isDirective, registerDirective } from "./remarkHelper";

/**
 * Scratch blocks, drawn by scratchblocks: a script of its own with
 * `:::scratchblock`, or one block inside a sentence or a table cell with
 * `:scratchblock[move (10) steps]`.
 */
export default (ctx: HyperbookContext) => () => {
  const name = "scratchblock";
  return (tree: Root, file: VFile) => {
    visit(tree, function (node) {
      if (isDirective(node)) {
        if (node.name !== name) return;

        const data = node.data || (node.data = {});

        expectDirective(node, file, name, ["container", "text"]);
        registerDirective(
          file,
          name,
          ["scratchblocks.min.js", "translations.js", "client.js"],
          ["style.css"],
          [],
        );

        if (node.type === "textDirective") {
          // The block as written: Markdown inside the label would take the
          // underscores and stars of a block's text as emphasis.
          const source = inlineSource(node, file);
          if (source !== undefined) {
            node.children = [{ type: "text", value: source }];
          }
          data.hName = "span";
          data.hProperties = {
            class: "directive-scratchblock-inline",
          };
          return;
        }

        // The scripts as written: as Markdown, a blank line between two
        // scripts became two paragraphs, which scratchblocks read as one line.
        const source = containerSource(node, file);
        if (source !== undefined) {
          node.children = [{ type: "text", value: source }] as any;
        }
        data.hName = "pre";
        data.hProperties = {
          class: "directive-scratchblock",
        };
      }
    });
  };
};

/** The label of `:scratchblock[…]{…}` as it stands in the file. */
const inlineSource = (
  node: { position?: { start: { offset?: number }; end: { offset?: number } } },
  file: VFile,
): string | undefined => {
  const start = node.position?.start.offset;
  const end = node.position?.end.offset;
  if (start === undefined || end === undefined) return undefined;
  const written = String(file.value).slice(start, end);
  const open = written.indexOf("[");
  if (open < 0) return undefined;
  // the label ends at the bracket that closes the first one
  let depth = 0;
  for (let i = open; i < written.length; i++) {
    if (written[i] === "\\") {
      i++;
      continue;
    }
    if (written[i] === "[") depth++;
    if (written[i] === "]" && --depth === 0) {
      return written.slice(open + 1, i);
    }
  }
  return undefined;
};

/** The lines between `:::scratchblock` and its closing `:::`, as they stand in the file. */
const containerSource = (
  node: { position?: { start: { offset?: number }; end: { offset?: number } } },
  file: VFile,
): string | undefined => {
  const start = node.position?.start.offset;
  const end = node.position?.end.offset;
  if (start === undefined || end === undefined) return undefined;
  const lines = String(file.value).slice(start, end).split(/\r?\n/);
  // the opening line, and the closing fence if there is one
  lines.shift();
  if (lines.length > 0 && /^\s*:{3,}\s*$/.test(lines[lines.length - 1])) lines.pop();
  // the indentation of the directive itself, e.g. inside a list
  const indent = Math.min(
    ...lines.filter((l) => l.trim() !== "").map((l) => l.length - l.trimStart().length),
  );
  return lines.map((l) => l.slice(Number.isFinite(indent) ? indent : 0)).join("\n").trim();
};

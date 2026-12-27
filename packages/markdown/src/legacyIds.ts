import { HyperbookContext } from "@hyperbook/types";
import { Element, Root } from "hast";
import type { Root as MarkdownRoot } from "mdast";
import { visit } from "unist-util-visit";
import { VFile } from "vfile";
import { resolveDirectiveId } from "./directiveId";
import { remark } from "./process";
import { isDirective, registerDirective } from "./remarkHelper";

// Hash the nodes at the same points as the old renderers. In particular,
// link and image transforms between the groups can change the hash.
const captureIds =
  (...names: string[]) =>
  () =>
  (tree: MarkdownRoot, file: VFile) => {
    visit(tree, (node) => {
      if (
        isDirective(node) &&
        names.includes(node.name) &&
        node.attributes?.id === undefined
      ) {
        resolveDirectiveId(file, node);
      }
    });
  };

// Leave p5 intact through unpacking. Its historical ID came from hast,
// after all the remark transforms, rather than from the Markdown node.
const preserveP5 = () => (_tree: MarkdownRoot, file: VFile) => {
  registerDirective(file, "p5");
};

type ResolvedId = { name: string; start: number; end: number; id: string };

/** Recover saved-work keys for the migrator without loading any IDE assets. */
export async function legacyDirectiveIds(
  content: string,
  ctx: HyperbookContext,
): Promise<{ original: ResolvedId[]; workspace: ResolvedId[] }> {
  const processor = remark(ctx, {
    early: [captureIds("pyide", "webide", "p5", "onlineide")],
    sql: [captureIds("sqlide")],
    dockLabels: { p5: "dock-label-p5" },
    late: [captureIds("typst", "openscad"), preserveP5],
  });
  const file = new VFile({ value: content });
  const tree = (await processor.run(processor.parse(file), file)) as Root;

  // The first pass pins the hast ID of an old sketch. A sketch already
  // written in workspace syntax skips that pass and used the Markdown ID.
  const workspace = [...(file.data.resolvedDirectiveIds || [])];
  if (!content.includes("p5")) return { original: workspace, workspace };
  const original = workspace.filter(({ name }) => name !== "p5");
  visit(tree, "element", (node: Element) => {
    if (node.tagName !== "p5") return;
    const explicit = node.properties?.id;
    const id =
      typeof explicit === "string" ? explicit : resolveDirectiveId(file, node);
    const start = node.position?.start.offset;
    const end = node.position?.end.offset;
    if (start !== undefined && end !== undefined) {
      original.push({ name: "p5", start, end, id });
    }
  });
  return { original, workspace };
}

/** Compatibility API for callers requesting only the pre-remark p5 IDs. */
export async function legacyP5Ids(content: string, ctx: HyperbookContext) {
  return (await legacyDirectiveIds(content, ctx)).original.filter(
    ({ name }) => name === "p5",
  );
}

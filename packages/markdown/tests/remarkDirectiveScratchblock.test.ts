import { describe, expect, it } from "vitest";
import rehypeStringify from "rehype-stringify";
import remarkToRehype from "remark-rehype";
import remarkGfm from "remark-gfm";
import { unified } from "unified";
import remarkDirective from "remark-directive";
import remarkDirectiveRehype from "remark-directive-rehype";
import { VFile } from "vfile";
import { ctx } from "./mock";
import remarkDirectiveScratchblock from "../src/remarkDirectiveScratchblock";
import remarkParse from "../src/remarkParse";

const toHtml = (md: string) => {
  const file = new VFile(md);
  const html = String(
    unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use([remarkDirective, remarkDirectiveRehype, remarkDirectiveScratchblock(ctx)])
      .use(remarkToRehype)
      .use(rehypeStringify)
      .processSync(file),
  );
  return { html, messages: file.messages.map((m) => m.reason) };
};

describe("remarkDirectiveScratchblock", () => {
  it("draws a script of its own", () => {
    const { html } = toHtml(`
:::scratchblock
when green flag clicked
move (10) steps
:::
`);
    expect(html).toContain('<pre class="directive-scratchblock">');
    expect(html).toContain("move (10) steps");
  });

  it("draws one block in a sentence, as written", () => {
    const { html, messages } = toHtml(
      "Use :scratchblock[move (10) steps] to walk.",
    );
    expect(html).toBe(
      '<p>Use <span class="directive-scratchblock-inline">move (10) steps</span> to walk.</p>',
    );
    expect(messages).toEqual([]);
  });

  it("keeps brackets, underscores and stars of a block", () => {
    const { html } = toHtml(
      "| Scratch | Java |\n| --- | --- |\n| :scratchblock[switch costume to [bunny_1 v]] | a |\n| :scratchblock[say [*hi*] for (2) seconds] | b |\n| :scratchblock[<touching [edge v]?>] | c |\n",
    );
    expect(html).toContain(
      '<span class="directive-scratchblock-inline">switch costume to [bunny_1 v]</span>',
    );
    expect(html).toContain(
      '<span class="directive-scratchblock-inline">say [*hi*] for (2) seconds</span>',
    );
    expect(html).toContain(
      '<span class="directive-scratchblock-inline">&#x3C;touching [edge v]?></span>',
    );
  });
});

import { HyperbookContext } from "@hyperbook/types";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import fs from "fs";
import os from "os";
import path from "path";
import { process as processMarkdown } from "../src/process";
import { ctx } from "./mock";

const F = "```";

async function render(md: string, context: HyperbookContext = ctx) {
  const result = await processMarkdown(md, context);
  const html = String(result.value);
  const encoded = /data-workspace="([^"]*)"/.exec(html)![1];
  return {
    html,
    result,
    files: JSON.parse(Buffer.from(encoded, "base64").toString("utf8"))
      .files as Record<string, unknown>[],
    messages: result.messages.map((m) => String(m.reason)),
  };
}

describe("remarkDirectiveCodebude", () => {
  it("collects the files with their flags", async () => {
    const { html, files, messages, result } = await render(
      `:::codebude{height=400 libraries="nrw, junit" id="t"}

${F}java file="Zoo.java"
class Zoo { String s = "ä"; }
${F}

${F}java ZooTest.java hidden
class ZooTest {}
${F}

${F}md file="Task.md" readonly
# Task
${F}

:::
`,
    );
    expect(files).toEqual([
      { path: "Zoo.java", content: 'class Zoo { String s = "ä"; }' },
      { path: "ZooTest.java", content: "class ZooTest {}", hidden: true },
      { path: "Task.md", content: "# Task", readonly: true },
    ]);
    expect(messages).toEqual([]);
    expect(html).toContain("--codebude-height: 400px");
    expect(html).toContain('data-libraries="java nrw junit"');
    // classes have files of their own, so readers may add some
    expect(html).toContain('data-files="create rename delete"');
    expect(Object.keys(result.data.directives!)).toEqual([
      "codebude",
      "codebude-java",
    ]);
    expect(html).toContain("directive-codebude/include/codebude-ide.js");
    expect(result.data.storedElements?.[0]).toMatchObject({
      id: "t",
      name: "codebude",
      table: "codebude",
    });
  });

  it("calls a block without a name Main.java", async () => {
    const { files } = await render(`:::codebude\n${F}java\nclass Main {}\n${F}\n:::`);
    expect(files).toEqual([{ path: "Main.java", content: "class Main {}" }]);
  });

  it.each<[string, string, string, string[]]>([
    ["python", "main.py", "python", ["python"]],
    ["html", "index.html", "web", []],
    ["js", "sketch.js", "p5", ["p5"]],
    ["sql", "main.sql", "sql", ["sql"]],
    ["typ", "main.typ", "typst", ["typst"]],
    ["scad", "main.scad", "openscad", ["scad", "openscad"]],
  ])("knows a project by its %s block", async (
    lang: string,
    main: string,
    type: string,
    parts: string[],
  ) => {
    const { html, files, messages, result } = await render(
      `:::codebude\n${F}${lang}\nx\n${F}\n:::`,
    );
    expect(files).toEqual([{ path: main, content: "x" }]);
    expect(html).toContain(`data-libraries="${type}"`);
    expect(messages).toEqual([]);
    expect(Object.keys(result.data.directives!)).toEqual([
      "codebude",
      ...parts.map((p) => `codebude-${p}`),
    ]);
  });

  it("takes the type an author names, and reports one it does not know", async () => {
    const scad = await render(
      `:::codebude{type="pythonscad"}\n${F}python\nx\n${F}\n:::`,
    );
    expect(scad.html).toContain('data-libraries="pythonscad"');
    const wrong = await render(
      `:::codebude{type="ruby"}\n${F}python\nx\n${F}\n:::`,
    );
    expect(wrong.html).toContain('data-libraries="python"');
    expect(wrong.messages.join()).toContain('type="ruby"');
  });

  it("loads Scratch only for programs that use it", async () => {
    const { html, result } = await render(
      `:::codebude\n${F}java\nimport org.openpatch.scratch.Window;\n${F}\n:::`,
    );
    expect(html).toContain('data-libraries="java scratch nrw junit"');
    expect(result.data.directives).toHaveProperty("codebude-scratch");
  });

  it("compares with a solution, which takes the main file's place", async () => {
    const { html, files } = await render(
      `:::codebude{compare pass=90}\n${F}python\na\n${F}\n\n${F}python file="solution.py" role="solution"\nb\n${F}\n:::`,
    );
    expect(files).toEqual([
      { path: "main.py", content: "a" },
      { path: "main.py", content: "b", hidden: true, role: "solution" },
    ]);
    expect(html).toContain('data-compare="true"');
    expect(html).toContain('data-pass="90"');
  });

  it("takes a solution whose files are named like the reader's", async () => {
    const { files } = await render(
      `:::codebude{compare}\n${F}java Main.java\na\n${F}\n\n${F}java file="Bee.java" role="solution"\nb\n${F}\n\n${F}java file="Main.java" role="solution"\nc\n${F}\n:::`,
    );
    expect(files.map((f: any) => [f.path, f.content, f.role])).toEqual([
      ["Main.java", "a", undefined],
      ["Bee.java", "b", "solution"],
      ["Main.java", "c", "solution"],
    ]);
  });

  it("shows only the result with mode=preview", async () => {
    const { html } = await render(
      `:::codebude{mode="preview" height=300}\n${F}typ\n= A\n${F}\n:::`,
    );
    expect(html).toContain('class="directive-codebude preview"');
    expect(html).toContain('data-mode="preview"');
    expect(html).toContain('data-autorun="true"');
    expect(html).toContain("--codebude-height: 300px");
  });

  it("passes on what readers may do, packages, and a database", async () => {
    const python = await render(
      `:::codebude{files="create,delete" packages="perlin-noise"}\n${F}python\nx\n${F}\n:::`,
    );
    expect(python.html).toContain('data-files="create delete"');
    expect(python.html).toContain("[&#x22;perlin-noise&#x22;]");
    const sql = await render(
      `:::codebude{db="/zoo.db"}\n${F}sql\nx\n${F}\n:::`,
    );
    expect(sql.files[1]).toEqual({ path: "zoo.db", url: "/public/zoo.db" });
    const java = await render(
      `:::codebude{db="/zoo.db"}\n${F}java\nx\n${F}\n:::`,
    );
    expect(java.messages.join()).toContain('type="sql" only');
  });

  it("takes what readers may do from the book's settings", async () => {
    const book = {
      ...ctx,
      config: { ...ctx.config, elements: { codebude: { files: "open" } } },
    } as HyperbookContext;
    const all = await render(`:::codebude\n${F}java\nx\n${F}\n:::`, book);
    expect(all.html).toContain('data-files="create upload rename delete"');
    const own = await render(
      `:::codebude{files="none"}\n${F}java\nx\n${F}\n:::`,
      book,
    );
    expect(own.html).toContain('data-files="none"');
    expect(own.messages).toEqual([]);
  });

  it("names the dock's tab after the project", async () => {
    const { html } = await render(
      `:::codebude{dock}\n${F}python\nx\n${F}\n:::`,
    );
    expect(html).toContain('data-dock-label="Python"');
  });

  describe("files next to the page", () => {
    let root: string;
    let context: HyperbookContext;
    beforeAll(() => {
      root = fs.mkdtempSync(path.join(os.tmpdir(), "codebude-"));
      for (const [name, text] of Object.entries({
        "book/games/assets/bee.png": "png",
        "book/games/assets/level.tmx": "<map/>",
        "book/games/secret.txt": "x",
        "book/other.png": "png",
      })) {
        fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
        fs.writeFileSync(path.join(root, name), text);
      }
      context = {
        ...ctx,
        root,
        navigation: {
          ...ctx.navigation,
          current: {
            ...ctx.navigation.current!,
            path: { directory: "games" } as never,
          },
        },
      };
    });
    afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

    it("takes those the program names, and no others", async () => {
      const { files } = await render(
        `:::codebude\n${F}java file="Main.java"\nf("assets/bee.png"); f("../other.png"); f("/other.png"); f("none.png");\n${F}\n:::`,
        context,
      );
      expect(files.slice(1)).toEqual([
        { path: "assets/bee.png", url: "/public/games/assets/bee.png" },
      ]);
    });

    it("gives a website the files it names from the book's root", async () => {
      const { files } = await render(
        `:::codebude\n${F}html file="index.html"\n<img src="/other.png"><img src="/none.png">\n${F}\n:::`,
        context,
      );
      expect(files.slice(1)).toEqual([
        { path: "other.png", url: "/public/other.png" },
      ]);
    });

    it("takes the folders that assets names", async () => {
      const one = `:::codebude{assets="assets,none"}\n${F}java file="Main.java"\nclass Main {}\n${F}\n:::`;
      const { html, files, messages } = await render(
        `${one}\n\n${one}`,
        context,
      );
      // once for both
      expect(html.match(/data-assets="codebude-assets-1"/g)).toHaveLength(2);
      const lists = [
        ...html.matchAll(
          /<script type="application\/json" id="codebude-assets-1">(.*?)<\/script>/g,
        ),
      ];
      expect(lists).toHaveLength(1);
      expect(files).toHaveLength(1);
      expect(JSON.parse(lists[0][1])).toEqual([
        { path: "assets/bee.png", url: "/public/games/assets/bee.png" },
        { path: "assets/level.tmx", content: "<map/>" },
      ]);
      expect(messages.join()).toContain('The folder "none"');
    });
  });
});

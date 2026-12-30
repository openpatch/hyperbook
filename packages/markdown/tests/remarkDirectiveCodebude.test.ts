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
    ["calliope", "main.calliope", "calliope", ["calliope"]],
    ["asm", "main.asm", "assembler", ["assembler"]],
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

  describe("with files of the book", () => {
    let root: string;
    let book: HyperbookContext;
    beforeAll(() => {
      root = fs.mkdtempSync(path.join(os.tmpdir(), "hyperbook-codebude-lib-"));
      const files: Record<string, string> = {
        "public/fish/Stage/code.scratch": "{}",
        "public/fish/Fish/code.scratch": '{"x":1}',
        "public/fish/Fish/fish.png": "png",
        "public/fish/tutorial.md": "## One",
        "public/art/Animals/bee 1.png": "png",
        "public/art/pop.wav": "wav",
        "public/art/data.csv": "a",
        "public/sprites/sprites/Animals/Cat/cat.png": "png",
        "public/sprites/sprites/Animals/Cat/code.scratch": "{}",
        "public/sprites/backdrops/sea.svg": "<svg/>",
        "public/listed/library.json": "{}",
        "public/listed/a.png": "png",
      };
      for (const [name, content] of Object.entries(files)) {
        fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
        fs.writeFileSync(path.join(root, name), content);
      }
      book = { ...ctx, root, dependencies: new Set() } as HyperbookContext;
    });
    afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

    const listIn = (html: string, id: string) =>
      JSON.parse(
        new RegExp(`<script type="application/json" id="${id}">(.*?)</script>`, "s").exec(html)![1],
      );

    it("takes a project from a folder", async () => {
      const { html, files, messages, result } = await render(
        `::codebude{type="blockflow" project="/fish"}`,
        book,
      );
      expect(messages).toEqual([]);
      expect(files).toEqual([
        // it begins with its main file
        { path: "Stage/code.scratch", content: "{}" },
        { path: "Fish/code.scratch", content: '{"x":1}' },
        { path: "Fish/fish.png", url: expect.stringContaining("fish/Fish/fish.png") },
        { path: "tutorial.md", content: "## One" },
      ]);
      expect(html).toContain('data-libraries="blockflow"');
      expect(html).toContain('data-files="create upload rename delete"');
      expect(Object.keys(result.data.directives!)).toEqual([
        "codebude",
        "codebude-blockflow",
      ]);
    });

    it("lets a block replace a file of the folder", async () => {
      const { files } = await render(
        `:::codebude{type="blockflow" project="/fish"}\n${F}scratch file="Fish/code.scratch"\nmine\n${F}\n:::`,
        book,
      );
      expect(files.filter((f) => f.path === "Fish/code.scratch")).toEqual([
        { path: "Fish/code.scratch", content: "mine" },
      ]);
    });

    it("reports folders that do not exist", async () => {
      const { messages } = await render(
        `:::codebude{project="/nowhere" asset-library="/nothing"}\n${F}python\nx\n${F}\n:::`,
        book,
      );
      expect(messages.join()).toContain('"/nowhere"');
      expect(messages.join()).toContain('"/nothing"');
    });

    it("makes a library from a folder, once for all IDEs of a page", async () => {
      const one = (id: string) => `:::codebude{id="${id}" asset-library="/art, https://example.com/lib/"}\n${F}python\nx\n${F}\n:::`;
      const { html, messages } = await render(`${one("a")}\n\n${one("b")}`, book);
      expect(messages).toEqual([]);
      // readers can only take something if they may make files
      expect(html).toContain('data-files="create"');
      expect(html.match(/id="codebude-library-/g)).toHaveLength(1);
      expect(html).toContain("#codebude-library-1");
      expect(html).toContain("https://example.com/lib/");
      const list = listIn(html, "codebude-library-1");
      expect(list.pictures.library).toEqual([
        {
          name: "bee 1",
          url: expect.stringContaining("art/Animals/bee"),
          tags: ["Animals"],
          folder: "Animals",
        },
      ]);
      expect(list.sounds.library[0].name).toBe("pop");
      expect(list.files.library[0].name).toBe("data.csv");
    });

    it("knows sprites, and takes a library.json as it is", async () => {
      const { html } = await render(
        `::codebude{type="blockflow" asset-library="/sprites,/listed"}`,
        book,
      );
      expect(html).toContain("listed/library.json");
      const list = listIn(html, "codebude-library-1");
      expect(list.sprites.library).toEqual([
        {
          name: "Cat",
          costumes: [{ name: "cat", url: expect.stringContaining("Cat/cat.png") }],
          sounds: [],
          code: expect.stringContaining("Cat/code.scratch"),
          tags: ["Animals"],
          folder: "Animals",
        },
      ]);
      expect(list.backdrops.library[0].name).toBe("sea");
    });

    it("takes the library of the whole book, but not where there is none", async () => {
      const whole = {
        ...book,
        config: {
          ...book.config,
          elements: { codebude: { assetLibrary: "/art", layout: "page" } },
        },
      } as HyperbookContext;
      const python = await render(`:::codebude\n${F}python\nx\n${F}\n:::`, whole);
      expect(python.html).toContain("data-asset-library");
      expect(python.html).toContain('data-layout="page"');
      const asm = await render(`:::codebude\n${F}asm\nHALT\n${F}\n:::`, whole);
      expect(asm.html).not.toContain("data-asset-library");
      expect(asm.messages).toEqual([]);
      const named = await render(
        `:::codebude{asset-library="/art"}\n${F}asm\nHALT\n${F}\n:::`,
        book,
      );
      expect(named.messages.join()).toContain("has no asset library");
      const closed = await render(
        `:::codebude{asset-library="/art" files="none"}\n${F}python\nx\n${F}\n:::`,
        book,
      );
      expect(closed.messages.join()).toContain("allows create");
    });
  });

  it("shows the whole IDE with layout=page, but not in a preview", async () => {
    const page = await render(`:::codebude{layout="page"}\n${F}python\nx\n${F}\n:::`);
    // Not "page": that class is the link of a page in the navigation.
    expect(page.html).toContain('class="directive-codebude whole"');
    expect(page.html).toContain('data-layout="page"');
    expect(page.html).toContain("--codebude-height: 700px");
    const preview = await render(
      `:::codebude{layout="page" mode="preview"}\n${F}html\nx\n${F}\n:::`,
    );
    expect(preview.html).not.toContain("data-layout");
    expect(preview.messages).toHaveLength(1);
    const wrong = await render(`:::codebude{layout="big"}\n${F}python\nx\n${F}\n:::`);
    expect(wrong.messages.join()).toContain('layout="big"');
  });
});

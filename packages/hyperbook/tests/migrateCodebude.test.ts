import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import fs from "fs/promises";
import os from "os";
import path from "path";
import { Hyperproject } from "@hyperbook/types";
import { runMigrate } from "../migrate";
import { pythonTest } from "../migrate/codebude";

let root: string;
let logs: string[];

beforeEach(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), "hyperbook-codebude-"));
  await fs.mkdir(path.join(root, "book"), { recursive: true });
  await fs.mkdir(path.join(root, ".git"));
  await fs.writeFile(
    path.join(root, "hyperbook.json"),
    JSON.stringify({ name: "T" }),
  );
  logs = [];
  for (const kind of ["log", "error"] as const)
    vi.spyOn(console, kind).mockImplementation((...a) => {
      logs.push(a.join(" "));
    });
});

afterEach(async () => {
  vi.restoreAllMocks();
  await fs.rm(root, { recursive: true, force: true });
});

const F = "```";
const project = () =>
  ({ name: "T", src: root, type: "book" }) as Hyperproject;

/** Migrates one page and returns it. */
const migrate = async (
  source: string,
  codebude: true | string[] = true,
  name = "page.md",
) => {
  const file = path.join(root, "book", name);
  await fs.writeFile(file, source);
  const ok = await runMigrate(project(), { force: true, codebude });
  return { ok, page: await fs.readFile(file, "utf8") };
};

describe("migrate --codebude", () => {
  it("makes plain Java of an onlineide", async () => {
    const { page } = await migrate(
      `:::onlineide{id="a" height="400px" speed="1000" fileList="false" libraries="nrw" dock="Java: Liste"}\n\n${F}java Main.java\nList<String> namen = new ArrayList<>();\nSystem.out.println(namen);\n${F}\n\n${F}java hidden\nclass Hund {}\n${F}\n\n${F}md\nLies zuerst.\n${F}\n\n:::\n`,
    );
    expect(page).toBe(
      `:::codebude{id="a" height="400px" dock="Java: Liste"}\n\n${F}java Main.java\nimport java.util.ArrayList;\nimport java.util.List;\n\nvoid main() {\n    List<String> namen = new ArrayList<>();\n    System.out.println(namen);\n}\n${F}\n\n${F}java file="Main2.java" hidden\nclass Hund {}\n${F}\n\n${F}md file="Hint.md" readonly\nLies zuerst.\n${F}\n\n:::\n`,
    );
  });

  it("keeps the Markdown IDs of p5 workspaces that skip the old syntax pass", async () => {
    const sketch = `:::p5{mode="editor"}\n${F}js file="sketch.js"\nfunction setup() {}\n${F}\n:::\n`;
    const { page } = await migrate(sketch + "\n" + sketch);
    const id = "9be2b89e4610c411472162abf80a7ea710310159015860ca1b80684e93e254f4";
    expect(page).toContain(`:::codebude{id="${id}"}`);
    expect(page).toContain(`:::codebude{id="${id}-2"}`);
  });

  it("pins the id that saved work has", async () => {
    const { page } = await migrate(
      `:::onlineide\n${F}java\nvoid main() {}\n${F}\n:::\n`,
    );
    expect(page).toMatch(/^:::codebude\{id="[0-9a-f]{64}"\}\n/);
  });

  it("puts imports above code that a template brings", async () => {
    await fs.writeFile(
      path.join(root, "book", "Bild.java"),
      "class Bild extends Sprite {}\n",
    );
    const { page } = await migrate(
      `:::onlineide{id="t" libraries="scratch"}\n${F}java Bild.java\n{{{rfile "/book/Bild.java"}}}\n${F}\n:::\n`,
      true,
      "page.md.hbs",
    );
    expect(page).toContain(
      `:::codebude{id="t"}\n${F}java Bild.java\nimport org.openpatch.scratch.Sprite;\n\n{{{rfile "/book/Bild.java"}}}\n${F}`,
    );
  });

  it("leaves what Codebude cannot run, and says so", async () => {
    const world = `:::onlineide{id="w"}\n${F}java Main.java\nWorld w = new World(800, 600);\n${F}\n:::\n`;
    expect((await migrate(world)).page).toBe(world);
    expect(logs.join("\n")).toContain("Online-IDE's own World");

    await fs.writeFile(
      path.join(root, "book", "Lose.java"),
      'System.out.println("Hallo");\n',
    );
    const loose = `:::onlineide{id="l"}\n${F}java Main.java\n{{{rfile "/book/Lose.java"}}}\n${F}\n:::\n`;
    expect((await migrate(loose, true, "loose.md.hbs")).page).toBe(loose);
    expect(logs.join("\n")).toContain("stays an onlineide");
  });

  it("converts the other IDEs", async () => {
    const { page } = await migrate(
      [
        `:::pyide{id="p" canvas compare pass="90" packages="perlin-noise"}\n${F}python file="main.py"\nprint(1)\n${F}\n:::`,
        `:::sqlide{id="s" db="/world.sqlite"}\n${F}sql\nSELECT 1;\n${F}\n${F}sql Loesung.sql\nSELECT 2;\n${F}\n:::`,
        `:::webide{id="w" height="300px"}\n${F}html file="index.html"\n<p>\n${F}\n:::`,
        `:::p5{id="q"}\n${F}js file="sketch.js"\nfunction setup() {}\n${F}\n:::`,
        `:::p5{id="r" mode="editor"}\n${F}js file="sketch.js"\nfunction setup() {}\n${F}\n:::`,
        `:::openscad{id="o" library="BOSL2"}\n${F}scad file="main.scad"\ncube(1);\n${F}\n:::`,
        `::openscad{id="e"}`,
        `:::typst{id="t" mode="edit"}\n${F}typ file="main.typ"\n= Hi\n${F}\n:::`,
      ].join("\n\n") + "\n",
    );
    expect(page.match(/^:+\w+.*$/gm)!.filter((l) => l !== ":::")).toEqual([
      ':::codebude{id="p" compare pass="90" packages="perlin-noise"}',
      ':::codebude{id="s" db="/world.sqlite"}',
      ':::codebude{id="w" height="300px"}',
      ':::codebude{id="q" mode="preview"}',
      ':::codebude{id="r"}',
      ':::codebude{id="o"}',
      '::codebude{id="e" type="openscad"}',
      ':::codebude{id="t"}',
    ]);
  });

  it("converts the translations of a page", async () => {
    await fs.writeFile(
      path.join(root, "hyperbook.json"),
      JSON.stringify({ name: "T", language: "en", languages: ["en", "de"] }),
    );
    const de = path.join(root, "book", "page.de.md");
    const ide = (text: string) =>
      `# ${text}\n\n:::webide\n${F}html file="index.html"\n<p>${text}\n${F}\n:::\n`;
    await fs.writeFile(de, ide("Hallo"));
    const { page } = await migrate(ide("Hello"));
    const pinned = /:::codebude\{id="([0-9a-f]{64})"\}/;
    const translated = await fs.readFile(de, "utf8");
    expect(translated).toContain("<p>Hallo");
    // the saved work of each language is its own, as before
    expect(pinned.exec(page)![1]).not.toBe(pinned.exec(translated)![1]);
  });

  it("converts the templates of data pages, with the imports of all pages", async () => {
    await fs.mkdir(path.join(root, "templates"));
    const template = path.join(root, "templates", "method.md.hbs");
    await fs.writeFile(
      template,
      `---\nname: {{ name }}\n---\n\n{{#each examples}}\n:::onlineide{height="460px" libraries="scratch"}\n\n{{#each files}}\n@file dest="{{{ this }}}" src="/reference/{{{ this }}}"\n{{/each}}\n\n${F}java Example.java\n{{{ code }}}\n${F}\n\n:::\n{{/each}}\n`,
    );
    const page = (name: string, ...codes: string[]) =>
      fs.writeFile(
        path.join(root, "book", `${name}.md.json`),
        JSON.stringify({
          template: "method",
          name,
          examples: codes.map((code) => ({ code, files: ["waves.frag"] })),
        }),
      );
    await page("one", "void main() {\n  new Window(600, 240);\n}\n");
    await page("two", "void main() {\n  Stage s = new Stage();\n}\n");
    await page("three", "void main() {\n  Slider s;\n}\n", "void main() {\n  Toggle t;\n}\n");
    await page("four", "void main() {\n  Pen p;\n}\n");
    await migrate("# Nothing here\n");
    const after = await fs.readFile(template, "utf8");
    // what only one page needs is written in its own data
    const data = await fs.readFile(path.join(root, "book", "three.md.json"), "utf8");
    expect(JSON.parse(data).examples[0].code).toMatch(
      /^import org\.openpatch\.scratch\.ui\.Slider;\n\nvoid main/,
    );
    expect(JSON.parse(data).examples[1].code).toMatch(/^import .*\.ui\.Toggle;/);
    expect(after).not.toContain("scratch.ui");
    expect(after).toContain(':::codebude{height="460px"}');
    expect(after).toContain(
      '{{#each files}}\n::file{path="{{{ this }}}" src="/reference/{{{ this }}}"}\n{{/each}}',
    );
    expect(after).toContain("import org.openpatch.scratch.*;\n\n{{{ code }}}");
    expect(after).not.toContain("import org.openpatch.scratch.Stage;");
  });

  it("takes only the elements it is given", async () => {
    const source = `:::webide{id="w"}\n${F}html file="index.html"\n<p>\n${F}\n:::\n\n:::openscad{id="o"}\n${F}scad file="main.scad"\ncube(1);\n${F}\n:::\n`;
    const { page } = await migrate(source, ["openscad"]);
    expect(page).toBe(source.replace(":::openscad", ":::codebude"));
    expect((await migrate(source, ["pyde"])).ok).toBe(false);
  });

  it("changes nothing the second time", async () => {
    const { page } = await migrate(
      `:::pyide{id="p"}\n${F}python file="main.py"\nprint(1)\n${F}\n:::\n`,
    );
    expect((await migrate(page)).page).toBe(page);
  });
});

describe("tests of the PyIDE", () => {
  it("become functions that assert", () => {
    expect(
      pythonTest(
        '#SCRIPT#\nif maximum([7]) == 7:\n    print("Bestanden: Ein Element")\nelse:\n    print("Nicht bestanden: erwartet 7, erhalten", maximum([7]))',
        2,
      ),
    ).toBe(
      'from main import *\n\n\ndef test_2_ein_element():\n    assert maximum([7]) == 7, f"erwartet 7, erhalten {maximum([7])}"\n',
    );
    expect(
      pythonTest('#SCRIPT#\nassert summe(1, 2) == 3, "3 erwartet"', 1),
    ).toBe(
      'from main import *\n\n\ndef test_1():\n    assert summe(1, 2) == 3, "3 erwartet"\n',
    );
  });

  it("are left alone when it is unclear how they fail", () => {
    expect(pythonTest("#SCRIPT#\nprint(summe(1, 2))", 1)).toBeNull();
    expect(pythonTest("def f():\n    #SCRIPT#\nassert f()", 1)).toBeNull();
  });
});

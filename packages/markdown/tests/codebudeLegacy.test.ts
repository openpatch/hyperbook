import { describe, expect, it } from "vitest";
// @ts-expect-error a plain script the page loads
import * as legacy from "../assets/directive-codebude/legacy.js";

const { plainJava, fromIde, fromOnlineIde, fromSqlIde } = legacy;
const java = (text: string, libraries: string[] = []) =>
  plainJava({ "Main.java": text }, { libraries })["Main.java"];
const table = (rows: Record<string, string>) => ({
  get: async (key: string) =>
    key in rows ? { scriptId: key, script: rows[key] } : undefined,
});
const project = (files: Record<string, string>, hidden: string[] = []) => ({
  files,
  assets: {},
  hidden,
  readonly: [],
});
const saved = (part: object) => ({
  version: 1,
  files: {},
  assets: {},
  removed: [],
  written: {},
  places: [],
  ...part,
});

describe("the two classes List", () => {
  it("are told apart by what the program does", () => {
    const options = { libraries: ["nrw"] };
    expect(
      legacy.missingImports("List<String> a = new ArrayList<>();", options),
    ).toEqual(["import java.util.ArrayList;", "import java.util.List;"]);
    expect(legacy.missingImports("List<String> a; a.toFirst();", options)).toEqual([
      "import nrw.List;",
    ]);
  });
});

describe("code for the Online-IDE as plain Java", () => {
  it("leaves plain Java alone", () => {
    const text =
      'import java.util.List;\n\npublic class Main {\n  // an ArrayList\n  String s = "Random";\n  java.util.Map m;\n}\n';
    expect(java(text)).toBe(text);
  });

  it("adds the imports a program needs", () => {
    expect(java("class A { ArrayList<Integer> l; Random r; }")).toBe(
      "import java.util.ArrayList;\nimport java.util.Random;\n\nclass A { ArrayList<Integer> l; Random r; }",
    );
    expect(java("class A { Stack s; }", ["nrw"])).toContain("import nrw.Stack;");
    expect(java("class A { Random r; }", ["scratch"])).toContain(
      "import org.openpatch.scratch.Random;",
    );
    expect(java("import java.util.*;\nclass A { Set s; }")).toBe(
      "import java.util.*;\nclass A { Set s; }",
    );
  });

  it("does not import what the project has itself", () => {
    const files = plainJava({
      "Main.java": "class Main { Stack s; }",
      "Stack.java": "class Stack { }",
    });
    expect(files["Main.java"]).toBe("class Main { Stack s; }");
  });

  it("puts statements without a method into main", () => {
    expect(
      java("// Start\nint x = 1;\nif (x > 0) {\n    x++;\n} else x--;\n\nclass A { }\n"),
    ).toBe(
      "void main() {\n    // Start\n    int x = 1;\n    if (x > 0) {\n        x++;\n    } else x--;\n}\n\nclass A { }\n",
    );
    const methods = "void main() {\n    f();\n}\n\nvoid f() { }\n";
    expect(java(methods)).toBe(methods);
    expect(java("f();\n\nint f() { return 1; }\n")).toBe(
      "void main() {\n    f();\n}\n\nint f() { return 1; }\n",
    );
  });

  it("makes its tests JUnit tests", () => {
    expect(
      java("@Test\nclass T {\n  @Test\n  void a() { assertEquals(1, 1); }\n}\n"),
    ).toBe(
      "import static org.junit.jupiter.api.Assertions.*;\nimport org.junit.jupiter.api.Test;\n\nclass T {\n  @Test\n  void a() { assertEquals(1, 1); }\n}\n",
    );
  });

  it("knows Random.randint", () => {
    expect(java("class A { int a = Random.randint(1, 6), b = Random.randint(0, n - 1); }")).toContain(
      "a = new Random().nextInt(1, 7), b = new Random().nextInt(0, n);",
    );
  });
});

describe("saved work of earlier IDEs", () => {
  it("takes the files of the shared table", () => {
    const row = {
      id: "a",
      runtime: "pyide",
      files: [
        { path: "main.py", content: "mine" },
        { path: "same.py", content: "same" },
        { path: "own.py", content: "own", created: true },
        { path: "bee.png", url: "data:image/png;base64,AAAA", created: true },
      ],
      removed: ["old.py", "gone.py"],
    };
    const page = project({ "main.py": "page", "same.py": "same", "old.py": "" });
    expect(fromIde(row, page)).toEqual(
      saved({
        files: { "main.py": "mine", "own.py": "own" },
        assets: { "bee.png": { data: "AAAA" } },
        removed: ["old.py"],
      }),
    );
    expect(
      fromIde({ files: [{ path: "main.py", content: "page" }] }, page),
    ).toBeNull();
  });

  it("takes the scripts of the Online-IDE, as plain Java", async () => {
    const page = project({
      "Main.java": "class Main { }",
      "Old.java": "",
      "MainTest.java": "",
    }, ["MainTest.java"]);
    expect(
      await fromOnlineIde(
        table({
          x: JSON.stringify(["Main.java", "Neu"]),
          "xMain.java": "class Main { Random r; }",
          xNeu: "class Neu { }",
        }),
        "x",
        page,
        ["java", "junit"],
      ),
    ).toEqual(
      saved({
        files: {
          "Main.java": "import java.util.Random;\n\nclass Main { Random r; }",
          "Neu.java": "class Neu { }",
        },
        removed: ["Old.java"],
      }),
    );
    expect(await fromOnlineIde(table({}), "x", page, [])).toBeNull();
  });

  it("takes the newer Online-IDE's workspace, and the SQL-IDE's scripts", async () => {
    const workspace = JSON.stringify({
      modules: [
        { name: "Main.java", text: "class Main { int x; }" },
        { name: "folder", text: "", isFolder: true },
      ],
    });
    expect(
      (
        await fromOnlineIde(
          table({ "x-workspace": workspace }),
          "x",
          project({ "Main.java": "class Main { }" }),
          [],
        )
      ).files,
    ).toEqual({ "Main.java": "class Main { int x; }" });
    expect(
      (
        await fromSqlIde(
          table({ y: '["main.sql"]', "ymain.sql": "SELECT 2" }),
          "y",
          project({ "main.sql": "SELECT 1" }),
        )
      ).files,
    ).toEqual({ "main.sql": "SELECT 2" });
  });
});

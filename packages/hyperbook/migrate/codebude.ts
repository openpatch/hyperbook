// The page uses the same code for readers' saved work; it is plain JavaScript.
// @ts-ignore
import * as legacy from "../../markdown/assets/directive-codebude/legacy.js";
import { Edit, Note } from "./edits";
import {
  atLines,
  codeChildren,
  fenceInfoEdit,
  MdNode,
  offsetsOf,
  Rule,
} from "./ide";

/**
 * `hyperbook migrate --codebude`: the seven IDEs as Codebude, one element for
 * all of them. The rules read the current syntax of each (the plain migration
 * runs first) and keep what a page shows and runs.
 *
 * Java and Python tests change on the way: the Online-IDE knew Java's classes
 * without an import and ran statements outside of a method, and the PyIDE's
 * tests printed whether they passed. Codebude runs real Java and real tests.
 */

const { missingImports, plainJava, javaName } = legacy as {
  missingImports: (
    text: string,
    options: { libraries: string[]; own: string[] },
  ) => string[];
  plainJava: (
    files: Record<string, string>,
    options: { libraries: string[] },
  ) => Record<string, string>;
  javaName: (name: string) => string;
};

type Attributes = Record<string, string | null | undefined>;

interface NewBlock {
  lang: string;
  file?: string;
  flags?: string;
}

/** Writes a block's info string, the shortest that says the same. */
const infoOf = ({ lang, file, flags = "" }: NewBlock) =>
  [lang, file === undefined ? "" : `file="${file}"`, flags]
    .filter(Boolean)
    .join(" ");

/** The flags of a meta line in the old syntax: `Main.java hidden`. */
const titleAndFlags = (meta: string | null | undefined) => {
  const words = (meta || "").split(/\s+/).filter(Boolean);
  const isFlag = (w: string) => w === "hidden" || w === "readonly";
  return {
    title: words.filter((w) => !isFlag(w)).join(" "),
    flags: words.filter(isFlag).join(" "),
  };
};

/**
 * New text for a code block, behind the fence and with its indentation.
 * Returns null where the block is not a plain fenced one.
 */
const contentEdit = (
  source: string,
  node: MdNode,
  text: string,
): Edit | null => {
  const { start, end } = offsetsOf(node);
  if (start === undefined || end === undefined) return null;
  const raw = source.slice(start, end);
  const first = raw.indexOf("\n");
  const last = raw.lastIndexOf("\n");
  if (!/^(`{3,}|~{3,})/.test(raw) || first === -1) return null;
  const indent = source.slice(source.lastIndexOf("\n", start - 1) + 1, start);
  if (indent.trim()) return null; // in a quote: every line has a mark
  const lines = text
    .replace(/\n+$/, "")
    .split("\n")
    .map((l) => (l ? indent + l : l));
  return {
    start: start + first + 1,
    end: start + Math.max(last, first),
    text: first === last ? lines.join("\n") + "\n" : lines.join("\n"),
  };
};

const contentStart = (source: string, node: MdNode) =>
  source.indexOf("\n", node.position!.start.offset!) + 1;

/** `type="…"`, where the first code block does not say it. */
const withType = (
  attributes: Attributes,
  type: string,
  firstLang: string | undefined,
  langs: string[],
): Attributes =>
  firstLang && langs.includes(firstLang) ? attributes : { type, ...attributes };

const without = (attributes: Attributes, ...names: string[]): Attributes =>
  Object.fromEntries(
    Object.entries(attributes).filter(([name]) => !names.includes(name)),
  );

const LIBRARIES = ["scratch", "nrw", "junit"];

/**
 * The imports above code that a template fills in, for all pages it makes: a
 * package that most of them need as a whole in the template, what few need in
 * their own data. Null when the code of a page needs more than imports to be
 * plain Java.
 */
const importsForPages = (
  texts: string[],
  libraries: string[],
): { common: string[]; own: { code: string; lines: string[] }[] } | null => {
  const bare = (text: string) => text.replace(/\s+/g, "");
  const packageLine = (line: string) =>
    /^import (?:static|java\.)/.test(line)
      ? line
      : line.replace(/\.\w+;$/, ".*;");
  const needed: { code: string; lines: string[] }[] = [];
  const counts = new Map<string, number>();
  for (const text of new Set(texts)) {
    const missing = missingImports(text, { libraries, own: [] });
    const plain = plainJava({ "Main.java": text }, { libraries })["Main.java"];
    const rest = plain
      .split("\n")
      .filter((l) => !missing.includes(l))
      .join("\n");
    if (bare(rest) !== bare(text)) return null;
    needed.push({ code: text, lines: missing });
    for (const line of new Set(missing.map(packageLine)))
      counts.set(line, (counts.get(line) ?? 0) + 1);
  }
  const common = [...counts]
    .filter(([, n]) => n * 2 >= needed.length)
    .map(([line]) => line)
    .sort();
  const own = needed
    .map(({ code, lines }) => ({
      code,
      lines: lines.filter((line) => !common.includes(packageLine(line))),
    }))
    .filter(({ lines }) => lines.length > 0);
  return { common, own };
};

const onlineide: Rule = {
  pin: true,
  alwaysPin: true,
  to: "codebude",
  migrate(node, source, rendered, onPages) {
    const { edits, notes } = atLines(node, source, ["file"]);
    const line = offsetsOf(node).line;
    const old: Attributes = { ...(node.attributes || {}) };
    let attributes = without(
      old,
      "fileList",
      "console",
      "pCode",
      "bottomPanel",
      "errorList",
      "speed",
      "outputWidth",
      "libraries",
    );
    const libraries = (old.libraries || "")
      .split(/[\s,]+/)
      .filter((l) => l && l !== "java");

    const codes = codeChildren(node);
    const shown = codeChildren(rendered ?? node);
    const files: Record<string, string> = {};
    const paths: string[] = [];
    const taken = new Set(
      codes.map((c) => titleAndFlags(c.meta).title).filter(Boolean),
    );
    codes.forEach((code, i) => {
      const { title, flags } = titleAndFlags(code.meta);
      const isHint = code.lang === "md" || code.lang === "markdown";
      let path = title.replace(/^file=/, "").replace(/"/g, "");
      if (isHint) {
        path = /\.md$/i.test(path) ? path : `${path || "Hint"}.md`;
      } else {
        // showLineNumbers and the like are no file names
        if (/^(showLineNumbers|\{.*\})$/i.test(path)) path = "";
        const base = path ? javaName(path) : "Main.java";
        path = base;
        for (let n = 2; !title && taken.has(path); n++)
          path = base.replace(/(\.\w+)$/, `${n}$1`);
      }
      taken.add(path);
      paths.push(path);
      const edit = fenceInfoEdit(
        source,
        code,
        infoOf({
          lang: isHint ? "md" : "java",
          file: path === "Main.java" && codes.length === 1 ? undefined : path,
          flags: isHint && !flags.includes("readonly") ? `readonly ${flags}`.trim() : flags,
        }),
      );
      // "```java Main.java hidden" says the same already
      const isSame =
        code.lang === "java" && /^\S+\.\w+$/.test(title) && title === path;
      if (edit && !isSame)
        edits.push(edit);
      if (!isHint) files[path] = shown[i]?.value ?? code.value ?? "";
    });

    const plain: Record<string, string> = plainJava(files, { libraries });
    // Not plain Java, and written somewhere this page cannot change.
    const stuck: string[] = [];
    const inData: { code: string; lines: string[] }[] = [];
    codes.forEach((code, i) => {
      const path = paths[i];
      if (!(path in files) || plain[path] === files[path]) return;
      const isTemplate = (shown[i]?.value ?? code.value) !== code.value;
      if (onPages) return;
      let edit: Edit | null = null;
      if (!isTemplate) {
        edit = contentEdit(source, code, plain[path]);
      } else {
        // The code comes from somewhere else. Imports can go above it.
        const lines: string[] = missingImports(files[path], {
          libraries,
          own: Object.values(files).flatMap((text) =>
            [...text.matchAll(/\b(?:class|interface|enum|record)\s+(\w+)/g)].map((m) => m[1]),
          ),
        });
        const isOnlyImports =
          plain[path].replace(/\s+/g, "") ===
          (lines.join("") + files[path]).replace(/\s+/g, "") ||
          plain[path].split("\n").filter((l) => !lines.includes(l)).join("").replace(/\s+/g, "") ===
          files[path].replace(/\s+/g, "");
        if (isOnlyImports && lines.length > 0) {
          const at = contentStart(source, code);
          edit = { start: at, end: at, text: lines.join("\n") + "\n\n" };
        }
      }
      if (edit) edits.push(edit);
      else stuck.push(path);
    });
    if (onPages)
      codes.forEach((code, i) => {
        const imports = importsForPages(
          onPages
            .map((page) => codeChildren(page)[i]?.value ?? "")
            .filter(Boolean),
          libraries,
        );
        if (!imports) return void stuck.push(paths[i]);
        inData.push(...imports.own);
        if (imports.common.length === 0) return;
        const at = contentStart(source, code);
        edits.push({
          start: at,
          end: at,
          text: imports.common.join("\n") + "\n\n",
        });
      });
    if (stuck.length > 0)
      return {
        edits: [],
        fileLines: [],
        notes: [
          {
            line,
            message: `The code of ${stuck.join(" and ")} comes from a template and is no plain Java (statements outside of a method, or @Test on a class), so this example stays an onlineide. Change the file the code comes from, and migrate again.`,
          },
        ],
        skip: true,
      };

    const unknown = libraries.filter((l) => !LIBRARIES.includes(l));
    if (unknown.length > 0)
      notes.push({
        line,
        message: `Codebude has no library "${unknown.join(", ")}" of the Online-IDE; this example will need changes.`,
      });
    // Scratch is loaded for code that imports it. Where only readers will
    // write such code, the page has to say it.
    if (
      libraries.includes("scratch") &&
      ![...Object.values(plain), ...edits.map((e) => e.text)].some((t) =>
        /\borg\.openpatch\.scratch\b/.test(t),
      )
    )
      attributes.libraries = "scratch nrw junit";
    const all = Object.values(plain).join("\n");
    const own = ["World", "Bitmap", "FilledShape", "GuiComponent"].filter(
      (c) =>
        new RegExp(
          `\\bnew\\s+${c}\\b|\\bextends\\s+${c}\\b|^\\s*(?:private\\s+|final\\s+)*${c}\\s+\\w+\\s*[=;]`,
          "m",
        ).test(all) &&
        !new RegExp(`\\b(?:class|import\\s+[\\w.]+\\.)\\s*${c}\\b`).test(all),
    );
    if (own.length > 0)
      return {
        edits: [],
        fileLines: [],
        notes: [
          {
            line,
            message: `This example uses the Online-IDE's own ${own.join(" and ")}, which Codebude does not have, so it stays an onlineide. Rewrite it with Scratch for Java to convert it.`,
          },
        ],
        skip: true,
      };
    attributes = withType(attributes, "java", codes[0]?.lang || undefined, ["java"]);
    return { attributes, edits, fileLines: [], notes, inData };
  },
};

/** Python's `print(…)` arguments as one message. */
const messageOf = (args: string) => {
  const text = args.trim();
  const m = /^(["'])((?:(?!\1)[^\\])*)\1\s*(?:,\s*(.+))?$/s.exec(text);
  if (!m) return `" ".join(map(str, (${text},)))`;
  const said = m[2].replace(
    /^\s*(?:fail(?:ed)?|nicht bestanden|falsch)\b\s*[:!.-]?\s*/i,
    "",
  );
  if (!m[3]) return said ? JSON.stringify(said) : "";
  if (/["'{}\\]/.test(m[3]) || /[{}]/.test(said))
    return said
      ? `" ".join(map(str, (${JSON.stringify(said)}, ${m[3]})))`
      : `" ".join(map(str, (${m[3]},)))`;
  // A comma inside of brackets does not separate arguments.
  const parts: string[] = [];
  let depth = 0;
  let part = "";
  for (const c of m[3]) {
    if ("([".includes(c)) depth++;
    if (")]".includes(c)) depth--;
    if (c === "," && depth === 0) {
      parts.push(part.trim());
      part = "";
    } else part += c;
  }
  if (part.trim()) parts.push(part.trim());
  return `f"${[said, ...parts.map((p) => `{${p}}`)].filter(Boolean).join(" ")}"`;
};

const PASS = /^\s*(?:pass(?:ed)?|bestanden|richtig)\b\s*[:!.-]?\s*/i;
const FAIL = /^\s*(?:fail(?:ed)?|nicht bestanden|falsch)\b/i;
const PRINT = String.raw`print\((.*)\)[ \t]*`;

/** The first string of a print, to tell what it says. */
const saidBy = (args: string) =>
  /^\s*f?(["'])((?:(?!\1).)*)\1/.exec(args)?.[2] ?? "";

/** A test's name from what it says when it passes. */
const testName = (said: string, n: number) => {
  const words = said
    .replace(PASS, "")
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  const short = words.length > 50 ? words.slice(0, 50).replace(/_[^_]*$/, "") : words;
  return `test_${n}${short ? `_${short}` : ""}`;
};

/**
 * A test of the PyIDE as one pytest and unittest runners find: a function that
 * asserts. Null when it cannot be told how the test fails.
 */
export const pythonTest = (text: string, n: number): string | null => {
  let code = text.replace(/\s+$/, "");
  if (/^[ \t]+#SCRIPT#/m.test(code)) return null;
  code = code.replace(/^#SCRIPT#[ \t]*$/m, "from main import *");
  if (code.includes("#SCRIPT#")) return null;
  // Real tests already.
  if (/^\s*(?:async\s+)?def\s+test|unittest\.TestCase/m.test(code)) return code + "\n";

  // Imports stay on top, with what stands between and before them.
  const lines = code.split("\n");
  let top = -1;
  lines.forEach((l, i) => {
    if (/^(?:from\s+\S+\s+import|import)\b/.test(l)) top = i;
  });
  const head = lines.slice(0, top + 1);
  let body = lines.slice(top + 1).join("\n").replace(/^\n+/, "");
  if (!body.trim()) return null;

  let said = "";
  let asserts = /^\s*(?:assert|raise)\b/m.test(body);
  // if ok: print("Bestanden …") else: print("Nicht bestanden …")
  body = body.replace(
    new RegExp(
      String.raw`^([ \t]*)if (.+):[ \t]*\n[ \t]+${PRINT}\n\1else:[ \t]*\n[ \t]+${PRINT}$`,
      "gm",
    ),
    (all, indent, condition, yes, no) => {
      const first = FAIL.test(saidBy(yes));
      if (first === FAIL.test(saidBy(no))) return all;
      asserts = true;
      const [ok, failed] = first ? [no, yes] : [yes, no];
      said ||= saidBy(ok);
      const message = messageOf(failed);
      const wanted = first ? `not (${condition})` : condition;
      return `${indent}assert ${wanted}${message ? `, ${message}` : ""}`;
    },
  );
  // Any other line that says it failed.
  body = body.replace(new RegExp(`^([ \\t]*)${PRINT}$`, "gm"), (all, indent, args) => {
    if (!FAIL.test(saidBy(args))) {
      if (PASS.test(saidBy(args))) said ||= saidBy(args);
      return all;
    }
    asserts = true;
    const message = messageOf(args);
    return `${indent}raise AssertionError${message ? `(${message})` : ""}`;
  });
  if (!asserts) return null;
  const inside = body
    .split("\n")
    .map((l) => (l.trim() ? `    ${l}` : ""))
    .join("\n");
  return [
    ...(head.length > 0 ? [...head, "", ""] : []),
    `def ${testName(said, n)}():`,
    inside,
    "",
  ].join("\n");
};

const pyide: Rule = {
  pin: true,
  alwaysPin: true,
  to: "codebude",
  migrate(node, source, rendered) {
    const edits: Edit[] = [];
    const notes: Note[] = [];
    const old: Attributes = { ...(node.attributes || {}) };
    const attributes = without(old, "canvas", "accept");
    const codes = codeChildren(node);
    const shown = codeChildren(rendered ?? node);
    if ("compare" in old && !("canvas" in old)) {
      // It never compared anything.
      delete attributes.compare;
      delete attributes.pass;
    }
    let tests = 0;
    codes.forEach((code, i) => {
      if (!/role\s*=\s*"?test\b/.test(code.meta || "")) return;
      tests += 1;
      const text = shown[i]?.value ?? code.value ?? "";
      const converted = text === code.value ? pythonTest(text, tests) : null;
      const edit = converted && contentEdit(source, code, converted);
      if (edit) edits.push(edit);
      else
        notes.push({
          line: code.position?.start.line,
          message:
            "This test could not be converted. Codebude finds functions that start with test_ and fail with assert; get the reader's code with: from main import *",
        });
    });
    return {
      attributes: withType(attributes, "python", codes[0]?.lang || undefined, ["python", "py"]),
      edits,
      fileLines: [],
      notes,
    };
  },
};

const sqlide: Rule = {
  pin: true,
  alwaysPin: true,
  to: "codebude",
  migrate(node, source) {
    const edits: Edit[] = [];
    const notes: Note[] = [];
    const attributes: Attributes = { ...(node.attributes || {}) };
    const codes = codeChildren(node);
    const taken = new Set<string>();
    for (const code of codes) {
      const { title, flags } = titleAndFlags(code.meta);
      const isHint = code.lang === "md" || code.lang === "markdown";
      const ending = isHint ? ".md" : ".sql";
      const base = title.replace(/^file=/, "").replace(/"/g, "") || (isHint ? "Hint" : "main");
      const plain = /\.\w+$/.test(base) ? base : base + ending;
      let path = plain;
      for (let n = 2; taken.has(path); n++) path = plain.replace(/(\.\w+)$/, `${n}$1`);
      taken.add(path);
      if (code.lang === "sql" && /^\S+\.\w+$/.test(title) && title === path)
        continue;
      const edit = fenceInfoEdit(
        source,
        code,
        infoOf({
          lang: isHint ? "md" : "sql",
          file: path === "main.sql" ? undefined : path,
          flags: isHint && !flags.includes("readonly") ? `readonly ${flags}`.trim() : flags,
        }),
      );
      if (edit) edits.push(edit);
    }
    if (!attributes.db)
      notes.push({
        line: offsetsOf(node).line,
        message:
          'This sqlide has no db="…": it used elements.sqlide.db of hyperbook.json, or a database of countries that Codebude does not have. Name a database of the book, or create tables in a file setup.sql.',
      });
    return {
      attributes: withType(
        attributes,
        "sql",
        codes[0]?.lang?.replace(/^mysql$/, "sql"),
        ["sql"],
      ),
      edits,
      fileLines: [],
      notes,
    };
  },
};

const webide: Rule = {
  pin: true,
  alwaysPin: true,
  to: "codebude",
  migrate: (node) => ({
    attributes: withType(
      without(node.attributes || {}, "accept"),
      "web",
      codeChildren(node)[0]?.lang || undefined,
      ["html"],
    ),
    edits: [],
    fileLines: [],
    notes: [],
  }),
};

/** p5 and Typst show only the result unless a page wants the editor. */
const shownFirst = (type: string, langs: string[], editor: string): Rule => ({
  pin: true,
  alwaysPin: true,
  to: "codebude",
  migrate(node) {
    const old = node.attributes || {};
    const attributes = without(old, "mode", "accept");
    if (old.mode !== editor) attributes.mode = "preview";
    return {
      attributes: withType(
        attributes,
        type,
        codeChildren(node)[0]?.lang || undefined,
        langs,
      ),
      edits: [],
      fileLines: [],
      notes: [],
    };
  },
});

const openscad: Rule = {
  pin: true,
  alwaysPin: true,
  to: "codebude",
  migrate(node) {
    const old = node.attributes || {};
    const notes: Note[] = [];
    const missing = (old.library || "")
      .split(/[\s,]+/)
      .filter((l) => l && !["BOSL2", "MCAD"].includes(l));
    if (missing.length > 0)
      notes.push({
        line: offsetsOf(node).line,
        message: `Codebude has the libraries BOSL2 and MCAD, but not ${missing.join(", ")}. Add its files with ::file{path="…" src="…"}.`,
      });
    return {
      attributes: withType(
        without(old, "library", "accept"),
        "openscad",
        codeChildren(node)[0]?.lang || undefined,
        ["scad", "openscad"],
      ),
      edits: [],
      fileLines: [],
      notes,
    };
  },
};

export const CODEBUDE_RULES: Record<string, Rule> = {
  onlineide,
  pyide,
  sqlide,
  webide,
  p5: shownFirst("p5", ["js", "javascript"], "editor"),
  openscad,
  typst: shownFirst("typst", ["typ", "typst"], "edit"),
};

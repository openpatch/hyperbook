import path from "path";
import fs from "fs/promises";
import os from "os";
import { describe, it, expect } from "vitest";
import * as vfile from "../src/vfile";
import * as hyperbook from "../src/hyperbook";
import {
  deepMerge,
  languageBasePath,
  languagesOf,
  translationOf,
  withLanguage,
} from "../src/language";

const root = path.join(__dirname, "fixtures", "multilingual-hyperbook");

const book = (language: "en" | "de") =>
  withLanguage(language, () => vfile.listForFolder(root, "book"));

const byHref = (files: vfile.VFileBook[], href: string) => {
  const file = files.find((f) => f.path.href === href);
  if (!file) throw new Error(`no page at ${href}`);
  return file;
};

describe("languages", () => {
  it("reads only books with two or more languages as multilingual", () => {
    expect(languagesOf({})).toEqual([]);
    expect(languagesOf({ languages: ["en"] })).toEqual([]);
    expect(languagesOf({ languages: ["en", "de", "en"] })).toEqual(["en", "de"]);
  });

  it("tells translation files by the suffix of a language other than the source", () => {
    expect(translationOf("setup.de", ["en", "de"])).toEqual({
      name: "setup",
      language: "de",
    });
    expect(translationOf("setup.en", ["en", "de"])).toBeNull();
    expect(translationOf("v1.2", ["en", "de"])).toBeNull();
    expect(translationOf("setup", ["en", "de"])).toBeNull();
  });

  it("merges objects key by key and replaces everything else", () => {
    expect(
      deepMerge(
        { a: 1, b: { c: 2, d: 3 }, list: [1, 2] },
        { b: { c: 4 }, list: [9], e: 5 },
      ),
    ).toEqual({ a: 1, b: { c: 4, d: 3 }, list: [9], e: 5 });
  });

  it("serves every language but the source below its code", async () => {
    const json = { languages: ["en", "de"] as ("en" | "de")[] };
    expect(withLanguage("en", () => languageBasePath(undefined, json))).toBe(
      undefined,
    );
    expect(withLanguage("de", () => languageBasePath(undefined, json))).toBe(
      "/de",
    );
    expect(withLanguage("de", () => languageBasePath("/docs", json))).toBe(
      "/docs/de",
    );
    // A book in one language ignores the scope.
    expect(withLanguage("de", () => languageBasePath("/docs", {}))).toBe(
      "/docs",
    );
  });

  it("reads hyperbook.json with the language's translations merged in", async () => {
    const en = await withLanguage("en", () => hyperbook.getJson(root));
    const de = await withLanguage("de", () => hyperbook.getJson(root));
    expect(en.name).toBe("Handbook");
    expect(en.language).toBe("en");
    expect(de.name).toBe("Handbuch");
    expect(de.language).toBe("de");
    expect(de.links).toEqual([
      { label: "Startseite", href: "https://example.org/de" },
    ]);
    // Outside a scope the book is read in its source language.
    expect((await hyperbook.getJson(root)).name).toBe("Handbook");
  });

  it("links edits to the translation when present and the source otherwise", async () => {
    const files = await book("de");
    const repo = "https://example.org/edit";
    expect(hyperbook.makeRepoLink(repo, byHref(files, "/setup"))).toBe(
      repo + "/book/setup.de.md",
    );
    expect(hyperbook.makeRepoLink(repo, byHref(files, "/notes"))).toBe(
      repo + "/book/notes.md",
    );
  });

  it("lists the source pages only, never the translation files", async () => {
    for (const language of ["en", "de"] as const) {
      const files = await book(language);
      expect(files.map((f) => f.path.href).sort()).toEqual([
        "/",
        "/api",
        "/changelog",
        "/guide",
        "/guide/alpha",
        "/guide/beta",
        "/notes",
        "/setup",
      ]);
    }
  });

  it("reads the source language as it is", async () => {
    const files = await book("en");
    const setup = byHref(files, "/setup");
    expect(setup.translation?.status).toBe("source");
    expect(setup.markdown.data.name).toBe("Setup");
    expect(setup.markdown.content).toContain("Install it.");
    expect(byHref(files, "/").markdown.content).toContain("A hint in English.");
  });

  it("merges a translation's frontmatter over the page and takes its text", async () => {
    const setup = byHref(await book("de"), "/setup");
    expect(setup.translation?.status).toBe("translated");
    expect(setup.translation?.absolute).toBe(
      path.join(root, "book", "setup.de.md"),
    );
    expect(setup.markdown.data).toMatchObject({
      name: "Einrichtung",
      index: 1,
      permaid: "setup",
      scripts: ["setup.js"],
      translationOf: "abc123",
    });
    expect(setup.markdown.content).toContain("Installiere es.");
    expect(setup.markdown.content).not.toContain("Install it.");
    // The page keeps its permalink in every language.
    expect(setup.path.permalink).toBe("/@/setup");
  });

  it("shows the source page where there is no translation", async () => {
    const files = await book("de");
    const notes = byHref(files, "/notes");
    expect(notes.translation?.status).toBe("missing");
    expect(notes.markdown.content).toContain("Not translated yet.");
    expect(byHref(files, "/changelog").translation?.status).toBe(
      "untranslated",
    );
  });

  it("merges a data page's translation before the template runs", async () => {
    const en = byHref(await book("en"), "/api");
    const de = byHref(await book("de"), "/api");
    expect(en.markdown.content).toContain("Moves the sprite.");
    expect(en.markdown.content).toContain("## Examples");
    expect(en.markdown.content).toContain("Built in en.");
    expect(de.translation?.status).toBe("translated");
    expect(de.markdown.content).toContain("Bewegt die Figur.");
    // what the translation does not say stays the page's
    expect(de.markdown.content).toContain("`move(10);`");
    expect(de.markdown.data.index).toBe(4);
    // the template's words in German
    expect(de.markdown.content).toContain("## Beispiele");
    expect(de.markdown.content).toContain("Gebaut auf de.");
  });

  it("uses a snippet's translation in a translated page", async () => {
    const index = byHref(await book("de"), "/");
    expect(index.markdown.content).toContain("Ein Hinweis auf Deutsch.");
  });

  it("keeps the languages apart when both are read, in any order", async () => {
    const de1 = byHref(await book("de"), "/setup").markdown.content;
    const en = byHref(await book("en"), "/setup").markdown.content;
    const de2 = byHref(await book("de"), "/setup").markdown.content;
    expect(en).toContain("Install it.");
    expect(de1).toContain("Installiere es.");
    expect(de2).toBe(de1);
    const [a, b] = await Promise.all([book("en"), book("de")]);
    expect(byHref(a, "/api").markdown.content).toContain("## Examples");
    expect(byHref(b, "/api").markdown.content).toContain("## Beispiele");
  });

  it("orders the navigation the same in every language", async () => {
    const order = async (language: "en" | "de") => {
      const { pages, sections } = await withLanguage(language, () =>
        hyperbook.getPagesAndSections(root),
      );
      return hyperbook
        .getPageList(sections, pages)
        .map((p) => `${p.href} ${p.translation}`);
    };
    const en = await order("en");
    const de = await order("de");
    expect(en.map((p) => p.split(" ")[0])).toEqual(
      de.map((p) => p.split(" ")[0]),
    );
    // Zeta is the German name of Alpha: it still comes before Beta.
    expect(de).toEqual([
      "/ translated",
      "/setup translated",
      "/notes missing",
      "/changelog untranslated",
      "/api translated",
      "/guide translated",
      "/guide/alpha translated",
      "/guide/beta missing",
    ]);
  });

  it("translates glossary terms", async () => {
    const terms = (language: "en" | "de") =>
      withLanguage(language, () => vfile.listForFolder(root, "glossary"));
    const [en] = await terms("en");
    const [de] = await terms("de");
    expect(en.markdown.data.name).toBe("Sprite");
    expect(de.markdown.data.name).toBe("Figur");
    expect(de.markdown.content).toContain("Eine Figur auf der Bühne.");
    expect(de.path.href).toBe("/glossary/sprite");
  });

  it("treats a dotted name as a page of its own in a book in one language", async () => {
    const single = await fs.mkdtemp(path.join(os.tmpdir(), "hyperbook-"));
    try {
      await fs.writeFile(
        path.join(single, "hyperbook.json"),
        JSON.stringify({ name: "One" }),
      );
      await fs.mkdir(path.join(single, "book"));
      await fs.writeFile(
        path.join(single, "book", "setup.de.md"),
        "---\nname: Setup\n---\n\nText",
      );
      const files = await withLanguage("de", () =>
        vfile.listForFolder(single, "book"),
      );
      expect(files.map((f) => f.path.href)).toEqual(["/setup.de"]);
      expect(files[0].translation).toBeUndefined();
    } finally {
      await fs.rm(single, { recursive: true, force: true });
    }
  });
});

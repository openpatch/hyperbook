import { afterEach, beforeEach, describe, expect, it } from "vitest";
import fs from "fs/promises";
import path from "path";
import os from "os";
import vm from "vm";
import { Hyperproject } from "@hyperbook/types";
import { pageLanguages, runBuildProject } from "../build";
import { checkBook, checkProject, sourceVersion } from "../check";

let root: string;
let project: Hyperproject;

const write = async (file: string, text = "x") => {
  await fs.mkdir(path.dirname(path.join(root, file)), { recursive: true });
  await fs.writeFile(path.join(root, file), text);
};

const read = (file: string) =>
  fs.readFile(path.join(root, ".hyperbook", "out", file), "utf8");

const exists = (file: string) =>
  fs
    .stat(path.join(root, ".hyperbook", "out", file))
    .then(() => true)
    .catch(() => false);

beforeEach(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), "hyperbook-languages-"));
  project = { name: "Handbook", src: root, type: "book" };
  await write(
    "hyperbook.json",
    JSON.stringify({
      name: "Handbook",
      languages: ["en", "de"],
      translations: { de: { name: "Handbuch" } },
    }),
  );
  await write("book/index.md", "---\nname: Welcome\n---\n\n# Welcome\n\n[Setup](/setup)\n");
  await write("book/index.de.md", "---\nname: Willkommen\n---\n\n# Willkommen\n\n[Einrichtung](/setup)\n");
  await write("book/setup.md", "---\nname: Setup\npermaid: setup\n---\n\n# Setup\n\nInstall it.\n");
  await write("book/setup.de.md", "---\nname: Einrichtung\n---\n\n# Einrichtung\n\nInstalliere es.\n");
  await write("book/notes.md", "---\nname: Notes\n---\n\n# Notes\n\nOnly in English.\n");
  await write("book/changelog.md", "---\nname: Changelog\ntranslate: false\n---\n\n# Changelog\n");
  await write("public/logo.txt", "logo");
});

afterEach(async () => {
  await fs.rm(root, { recursive: true, force: true });
});

it("builds every language, the source at the root and the others below their code", async () => {
  await runBuildProject(project, project);
  expect(await exists("index.html")).toBe(true);
  expect(await exists("setup.html")).toBe(true);
  expect(await exists("de/index.html")).toBe(true);
  expect(await exists("de/setup.html")).toBe(true);
  expect(await exists("de/notes.html")).toBe(true);
  expect(await exists("@/setup.html")).toBe(true);
  expect(await exists("de/@/setup.html")).toBe(true);
  // translation files are never pages of their own
  expect(await exists("setup.de.html")).toBe(false);
  expect(await exists("de/setup.de.html")).toBe(false);
  // public files are there for every language
  expect(await exists("logo.txt")).toBe(true);
  expect(await exists("de/logo.txt")).toBe(true);
});

it("renders each language in its own words, with links staying in the language", async () => {
  await runBuildProject(project, project);
  const en = await read("setup.html");
  const de = await read("de/setup.html");
  expect(en).toContain('<html lang="en"');
  expect(de).toContain('<html lang="de"');
  expect(en).toContain("<title>Setup - Handbook</title>");
  expect(de).toContain("<title>Einrichtung - Handbuch</title>");
  expect(de).toContain("Installiere es.");
  const deIndex = await read("de/index.html");
  expect(deIndex).toContain('href="/de/setup"');
});

it("links every page to itself in the other languages", async () => {
  await runBuildProject(project, project);
  for (const file of ["setup.html", "de/setup.html"]) {
    const html = await read(file);
    expect(html).toContain('<link rel="alternate" hreflang="en" href="/setup">');
    expect(html).toContain('<link rel="alternate" hreflang="de" href="/de/setup">');
    expect(html).toContain(
      '<link rel="alternate" hreflang="x-default" href="/setup">',
    );
    // the language menu leads to the same page and is remembered on a click
    expect(html).toMatch(
      /href="\/de\/setup" hreflang="de" data-hyperbook-language="de"/,
    );
    expect(html).toMatch(/href="\/setup" hreflang="en" data-hyperbook-language="en"/);
  }
});

it("says so on a page that is not translated yet, unless it is kept as it is", async () => {
  await runBuildProject(project, project);
  expect(await read("de/notes.html")).toContain("noch nicht übersetzt");
  expect(await read("de/notes.html")).toContain("Only in English.");
  expect(await read("notes.html")).not.toContain("not been translated");
  expect(await read("de/changelog.html")).not.toContain("noch nicht übersetzt");
});

it("serves a book with a base path below it, each language below its code", async () => {
  await write(
    "hyperbook.json",
    JSON.stringify({ name: "Handbook", languages: ["en", "de"], basePath: "/docs" }),
  );
  await runBuildProject(project, project);
  const de = await read("de/setup.html");
  expect(de).toContain('<link rel="alternate" hreflang="en" href="/docs/setup">');
  expect(de).toContain('<link rel="alternate" hreflang="de" href="/docs/de/setup">');
});

it("knows the page in every language", () => {
  expect(
    pageLanguages({ name: "x", languages: ["en", "de"], basePath: "/docs/de", language: "de" }, "/a/b"),
  ).toEqual({
    current: "de",
    source: "en",
    storageKey: "hyperbook-language:/docs",
    detect: true,
    alternates: [
      { language: "en", label: "English", href: "/docs/a/b" },
      { language: "de", label: "Deutsch", href: "/docs/de/a/b" },
    ],
  });
  expect(pageLanguages({ name: "x" }, "/a")).toBeUndefined();
});

/** Runs a built page's language script against a made-up browser. */
const runLanguageScript = (
  html: string,
  browser: { languages: string[]; saved?: string; path: string },
) => {
  const script = html.match(/<script>(\(function\(\)\{var c=.*?)<\/script>/)?.[1];
  if (!script) throw new Error("no language script");
  const store = new Map<string, string>();
  if (browser.saved) store.set("hyperbook-language:/", browser.saved);
  const replaced: string[] = [];
  const listeners: ((e: any) => void)[] = [];
  vm.runInNewContext(script, {
    navigator: { languages: browser.languages, language: browser.languages[0] },
    localStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => store.set(k, v),
    },
    location: {
      search: "?q=1",
      hash: "#top",
      replace: (to: string) => replaced.push(to),
    },
    document: {
      addEventListener: (_: string, listener: (e: any) => void) =>
        listeners.push(listener),
    },
  });
  const click = (language: string) =>
    listeners.forEach((l) =>
      l({
        target: {
          closest: () => ({ getAttribute: () => language }),
        },
      }),
    );
  return { replaced, store, click };
};

it("sends readers on to the language their browser prefers, from source pages only", async () => {
  await runBuildProject(project, project);
  const en = await read("setup.html");
  const de = await read("de/setup.html");

  expect(runLanguageScript(en, { languages: ["de-DE", "en"], path: "/setup" }).replaced).toEqual([
    "/de/setup?q=1#top",
  ]);
  expect(runLanguageScript(en, { languages: ["en-US", "de"], path: "/setup" }).replaced).toEqual([]);
  expect(runLanguageScript(en, { languages: ["fr", "de"], path: "/setup" }).replaced).toEqual([
    "/de/setup?q=1#top",
  ]);
  // a page in another language is never left by itself
  expect(runLanguageScript(de, { languages: ["en"], path: "/de/setup" }).replaced).toEqual([]);
});

it("keeps a reader's choice of language from the menu", async () => {
  await runBuildProject(project, project);
  const en = await read("setup.html");
  // A German reader who chose English stays in English.
  expect(
    runLanguageScript(en, { languages: ["de"], saved: "en", path: "/setup" }).replaced,
  ).toEqual([]);
  // An English reader who chose German gets German.
  expect(
    runLanguageScript(en, { languages: ["en"], saved: "de", path: "/setup" }).replaced,
  ).toEqual(["/de/setup?q=1#top"]);
  // A click on the menu is what saves the choice.
  const page = runLanguageScript(en, { languages: ["en"], path: "/setup" });
  page.click("de");
  expect(page.store.get("hyperbook-language:/")).toBe("de");
});

it("can leave the reader's browser language alone", async () => {
  await write(
    "hyperbook.json",
    JSON.stringify({ name: "Handbook", languages: ["en", "de"], detectLanguage: false }),
  );
  await runBuildProject(project, project);
  expect(
    runLanguageScript(await read("setup.html"), { languages: ["de"], path: "/setup" }).replaced,
  ).toEqual([]);
});

it("builds a book in one language as before", async () => {
  await write("hyperbook.json", JSON.stringify({ name: "Handbook" }));
  await runBuildProject(project, project);
  const html = await read("setup.html");
  expect(html).not.toContain("hreflang");
  expect(html).not.toContain("hyperbook-language");
  // a file named like a translation is a page of its own here
  expect(await exists("setup.de.html")).toBe(true);
  expect(await exists("de/setup.html")).toBe(false);
});

describe("hyperbook check", () => {
  const rules = async () =>
    (await checkBook(project)).map((f) => `${f.rule} ${path.relative(root, f.file)}`);

  it("asks a translation to say which version of its page it translates", async () => {
    const found = await checkBook(project);
    const untracked = found.find(
      (f) =>
        f.rule === "translation-untracked" &&
        f.file === path.join(root, "book", "index.de.md"),
    );
    expect(untracked).toBeDefined();
    const version = await sourceVersion(path.join(root, "book", "index.md"));
    expect(untracked?.reason).toContain(`translationOf: ${version}`);
  });

  it("finds translations whose page changed since", async () => {
    const version = await sourceVersion(path.join(root, "book", "setup.md"));
    await write(
      "book/setup.de.md",
      `---\nname: Einrichtung\ntranslationOf: ${version}\n---\n\n# Einrichtung\n`,
    );
    expect(await rules()).not.toContain("translation-outdated book/setup.de.md");
    await write("book/setup.md", "---\nname: Setup\n---\n\n# Setup\n\nInstall it now.\n");
    const outdated = (await checkBook(project)).find(
      (f) => f.rule === "translation-outdated",
    );
    expect(outdated?.file).toBe(path.join(root, "book", "setup.de.md"));
    expect(outdated?.line).toBe(3);
    expect(outdated?.reason).toContain(
      `translationOf: ${await sourceVersion(path.join(root, "book", "setup.md"))}`,
    );
  });

  it("finds translations of pages that do not exist", async () => {
    await write("book/gone.de.md", "# Weg\n");
    expect(await rules()).toContain("translation-orphan book/gone.de.md");
  });

  it("checks the links of a translation", async () => {
    await write(
      "book/setup.de.md",
      "---\nname: Einrichtung\n---\n\n# Einrichtung\n\n[Kaputt](/nowhere)\n",
    );
    const broken = (await checkBook(project)).filter(
      (f) => f.file === path.join(root, "book", "setup.de.md") && f.reason.includes("nowhere"),
    );
    expect(broken.length).toBe(1);
  });

  it("knows the new options", async () => {
    const found = await checkProject(project);
    expect(found.filter((f) => f.rule === "unknown-config-key")).toEqual([]);
  });
});

import { afterAll, beforeAll, expect, test } from "vitest";
import fs from "fs/promises";
import os from "os";
import path from "path";
import net from "net";
import { WebSocket } from "ws";
import { runDev } from "../dev";
import { sourceOfTranslation } from "../dev-languages";

let root: string;
let cwd: string;
let port: number;

const freePort = () =>
  new Promise<number>((resolve) => {
    const s = net.createServer();
    s.listen(0, () => {
      const { port } = s.address() as net.AddressInfo;
      s.close(() => resolve(port));
    });
  });

const write = async (file: string, text: string) => {
  await fs.mkdir(path.dirname(path.join(root, file)), { recursive: true });
  await fs.writeFile(path.join(root, file), text);
};

const text = async (pathname: string) =>
  (await fetch(`http://localhost:${port}${pathname}`)).text();

const nextReload = async () => {
  const ws = new WebSocket(`ws://localhost:${port}`);
  await new Promise((resolve) => ws.once("open", resolve));
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("no reload within 20s")), 20_000);
    ws.on("message", (data) => {
      if (JSON.parse(data.toString()).type === "reload") {
        clearTimeout(timer);
        ws.close();
        resolve();
      }
    });
  });
};

beforeAll(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), "hyperbook-dev-languages-"));
  await write(
    "hyperbook.json",
    JSON.stringify({
      name: "Handbook",
      search: true,
      languages: ["en", "de"],
      translations: { de: { name: "Handbuch" } },
    }),
  );
  await write("book/index.md", "---\nname: Welcome\n---\n\n# Welcome\n");
  // search collects text under headings
  await write("book/setup.md", "---\nname: Setup\npermaid: setup\n---\n\n# Setup\n\nInstall it.\n");
  await write("book/setup.de.md", "---\nname: Einrichtung\n---\n\n# Einrichtung\n\nInstalliere es.\n");
  await write("book/notes.md", "---\nname: Notes\n---\n\n# Notes\n\nOnly in English.\n");
  cwd = process.cwd();
  process.chdir(root);
  port = await freePort();
  await runDev({ port });
}, 120_000);

afterAll(async () => {
  process.chdir(cwd);
  await fs.rm(root, { recursive: true, force: true });
});

test("serves the source at the root and every other language below its code", async () => {
  expect(await text("/setup")).toContain("Install it.");
  const de = await text("/de/setup");
  expect(de).toContain("Installiere es.");
  expect(de).toContain('<html lang="de"');
  expect(de).toContain("Einrichtung - Handbuch");
  expect(await text("/de/")).toContain("Handbuch");
  expect(await text("/de/notes")).toContain("noch nicht übersetzt");
});

/** The search index once it holds `words`: it fills in the background. */
const searchHolding = async (pathname: string, words: string) => {
  let search = "";
  for (let i = 0; i < 50; i++) {
    search = await text(pathname);
    if (search.includes(words)) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  return search;
};

test("indexes each language for its own search", async () => {
  const en = await searchHolding("/__hyperbook_assets/search.js", "Install it.");
  const de = await searchHolding("/de/__hyperbook_assets/search.js", "Installiere es.");
  expect(en).toContain("Install it.");
  expect(en).not.toContain("Installiere es.");
  expect(de).toContain("Installiere es.");
  expect(de).toContain("Only in English."); // an untranslated page is found too
}, 30_000);

test("shows a changed translation on the next visit", async () => {
  const reload = nextReload();
  await write("book/setup.de.md", "---\nname: Einrichtung\n---\n\n# Einrichtung\n\nJetzt neu.\n");
  await reload;
  expect(await text("/de/setup")).toContain("Jetzt neu.");
  expect(await text("/setup")).toContain("Install it.");
});

test("names the page a translation file belongs to", () => {
  expect(sourceOfTranslation("book/setup.de.md", ["en", "de"])).toBe("book/setup.md");
  expect(sourceOfTranslation("book/api.de.md.json", ["en", "de"])).toBe(
    "book/api.md.json",
  );
  expect(sourceOfTranslation("book/setup.md", ["en", "de"])).toBeNull();
  expect(sourceOfTranslation("book/setup.fr.md", ["en", "de"])).toBeNull();
});

test("leads a permalink to its page in the language asked for", async () => {
  expect(await text("/@/setup")).toContain('content="0; url=/setup"');
  expect(await text("/de/@/setup")).toContain('content="0; url=/de/setup"');
});

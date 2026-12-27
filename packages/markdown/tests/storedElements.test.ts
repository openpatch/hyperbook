import { describe, expect, it } from "vitest";
import { ctx } from "./mock";
import { process } from "../src/process";
import { storedElements } from "../src/storedElements";

describe("storedElements", () => {
  it.each([
    "onlineide",
    "pyide",
    "webide",
    "sqlide",
    "p5",
    "typst",
    "openscad",
  ])("treats %s as unknown outside migration", async (name) => {
    const file = await process(`:::${name}{id="old"}\nexample\n:::`, ctx);
    expect(file.messages.some((m) => m.ruleId === "unknown-directive")).toBe(
      true,
    );
    expect(file.data.directives?.[name]).toBeUndefined();
    expect(String(file.value)).not.toContain("directive-" + name);
    expect(storedElements(file)).toEqual([]);
  });

  it("lists the elements that keep a reader's work, in page order", async () => {
    const result = await process(
      [
        `::textinput{placeholder="First"}`,
        ``,
        `:::tabs`,
        `::::tab{title="A"}`,
        `Text`,
        `::::`,
        `:::`,
        ``,
        `::textinput{id="named" placeholder="Second"}`,
        ``,
        "````md",
        "```",
        "````",
        ``,
        `::struktolab{id="sl"}`,
        ``,
      ].join("\n"),
      ctx,
    );
    const html = String(result.value);
    const first = html.match(
      /class="directive-textinput" data-id="([^"]+)"/,
    )![1];

    expect(storedElements(result)).toEqual([
      { id: first, name: "textinput", table: "textinput" },
      // An id the author gave counts too.
      { id: "named", name: "textinput", table: "textinput" },
      { id: "sl", name: "struktolab", table: "struktolab" },
    ]);
  });

  it("records Codebude as one row per project", async () => {
    const file = await process(
      ':::codebude{id="web"}\n```html\nHello\n```\n:::',
      ctx,
    );
    expect(storedElements(file)).toEqual([
      { id: "web", name: "codebude", table: "codebude" },
    ]);
  });

  it("lists checklist items and ABC editors", async () => {
    const result = await process(
      [
        "- [ ] Read the page",
        "- [x] Try the example",
        "",
        "```abcjs editor",
        "X:1",
        "K:C",
        "CDEF|",
        "```",
        "",
      ].join("\n"),
      ctx,
    );
    const html = String(result.value);
    const items = [...html.matchAll(/data-checklist-id="([^"]+)"/g)].map(
      (m) => m[1],
    );
    const abc = html.match(
      /class="directive-abc-music"[^>]*data-id="([^"]+)"/,
    )![1];
    expect(storedElements(result)).toEqual([
      {
        id: `:${items[0]}`,
        name: "checklist",
        table: "checklist",
        match: "suffix",
      },
      {
        id: `:${items[1]}`,
        name: "checklist",
        table: "checklist",
        match: "suffix",
      },
      { id: abc, name: "abc-music", table: "abcMusic" },
    ]);
  });

  it("gives ABC editors their own ids, but not plain tunes", async () => {
    const result = await process(
      [
        "```abcjs editor",
        "X:1",
        "CDEF|",
        "```",
        "",
        "```abcjs editor",
        "X:2",
        "GABc|",
        "```",
        "",
        "```abcjs",
        "X:3",
        "C|",
        "```",
        "",
      ].join("\n"),
      ctx,
    );
    const ids = [
      ...String(result.value).matchAll(
        /class="directive-abc-music"[^>]*?(?:data-id="([^"]+)")?>/g,
      ),
    ].map((m) => m[1]);
    expect(ids).toHaveLength(3);
    expect(ids[0]).toBeTruthy();
    expect(ids[1]).toBeTruthy();
    expect(ids[0]).not.toBe(ids[1]);
    expect(ids[2]).toBeUndefined();
  });

  it("lists H5P content, saved under its id", async () => {
    const result = await process(`::h5p{src="/quiz.h5p" id="quiz"}\n`, ctx);
    expect(storedElements(result)).toEqual([
      { id: "quiz", name: "h5p", table: "h5p" },
    ]);
  });

  it("is empty for a page without such elements", async () => {
    expect(storedElements(await process(`# Just text\n`, ctx))).toEqual([]);
  });
});

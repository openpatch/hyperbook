// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const source = readFileSync(
  path.join(__dirname, "../assets/bootstrap.js"),
  "utf8",
);
const searchToggle = vi.fn();

/** Presses "/" and says whether it opened the search. */
const slash = () => {
  document.dispatchEvent(
    new KeyboardEvent("keydown", { key: "/", bubbles: true, cancelable: true }),
  );
  return searchToggle.mock.calls.length > 0;
};

beforeAll(() => {
  document.body.innerHTML = `<input id="search-input"><div id="search-drawer"></div>
    <button id="plain"></button><textarea id="text"></textarea><div id="ide"></div>`;
  const hyperbook = {
    ui: { searchToggle, search() {} },
    store: {
      db: {
        collapsibles: { toArray: async () => [] },
        bookmarks: { toArray: async () => [] },
      },
    },
  };
  Object.assign(window, { hyperbook });
  vm.runInContext(
    source,
    vm.createContext({
      window,
      document,
      hyperbook,
      MutationObserver,
      setTimeout,
      clearTimeout,
      console,
      URLSearchParams,
      localStorage: window.localStorage,
    }),
  );
  (window as any).hyperbook.bootstrap.init(document);
  document.getElementById("ide")!.attachShadow({ mode: "open" }).innerHTML =
    `<textarea></textarea><canvas tabindex="0"></canvas><button></button>`;
});

beforeEach(() => searchToggle.mockClear());

describe('"/" opens the search', () => {
  it("from the page and from buttons", () => {
    document.getElementById("plain")!.focus();
    expect(slash()).toBe(true);
  });

  it("but not while the reader types in a field", () => {
    document.getElementById("text")!.focus();
    expect(slash()).toBe(false);
  });

  it("nor in an editor or a game inside a shadow root, like Codebude's", () => {
    const { shadowRoot } = document.getElementById("ide")!;
    shadowRoot!.querySelector("textarea")!.focus();
    expect(slash()).toBe(false);
    shadowRoot!.querySelector("canvas")!.focus();
    expect(slash()).toBe(false);
    shadowRoot!.querySelector("button")!.focus();
    expect(slash()).toBe(true);
  });
});

import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { afterEach, expect, it, vi } from "vitest";
import { process as processMarkdown } from "../src/process";
import { ctx } from "./mock";

const baseURI = "https://example.com/course/lesson/";
const assets = "/course/__hyperbook_assets/";
const read = (name: string) =>
  readFileSync(new URL(`../assets/${name}`, import.meta.url), "utf8");

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

it("renders GeoGebra with a local bootstrap and unversioned codebase under the book base path", async () => {
  const result = await processMarkdown(":::geogebra\nA=(1,2)\n:::", {
    ...ctx,
    makeUrl(p, base, current, options) {
      const url = ctx.makeUrl(p, base, current, options);
      return `/course${url}${options?.versioned === false ? "" : "?v=1"}`;
    },
  });
  expect(result.data.directives?.geogebra.scripts).toContain(
    "GeoGebra/deployggb.js",
  );
  expect(String(result.value)).toContain(
    'data-codebase="/course/assets/directive-geogebra/GeoGebra/HTML5/5.0/web3d/"',
  );
});

it("selects GeoGebra's local HTML5 codebase before injecting the applet", () => {
  let element: any;
  const calls: string[] = [];
  runInNewContext(read("directive-geogebra/geogebra-web-component.js"), {
    URL,
    HTMLElement: class {},
    customElements: {
      define: (_name: string, value: any) => {
        element = value;
      },
    },
    document: { baseURI, createElement: () => ({}) },
    window: {
      GGBApplet: class {
        setHTML5Codebase(url: string) {
          calls.push(url);
        }
        inject() {
          calls.push("inject");
        }
      },
    },
  });
  element.prototype.try_create.call({
    hasAttribute: () => false,
    getAttribute: () => `${assets}directive-geogebra/GeoGebra/HTML5/5.0/web3d/`,
    appendChild: () => {},
  });
  expect(calls).toEqual([
    `https://example.com${assets}directive-geogebra/GeoGebra/HTML5/5.0/web3d/`,
    "inject",
  ]);
});

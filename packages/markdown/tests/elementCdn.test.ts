import { describe, expect, it } from "vitest";
import {
  DownloadableElement,
  elementCdn,
  hostedRuntime,
} from "@hyperbook/types";
import { process as processMarkdown } from "../src/process";
import { elementAssetUrl } from "../src/elementAssets";
import ideReleases from "../ide-releases.json";
import excalidrawPackageJson from "../../web-component-excalidraw/package.json";
import { ctx } from "./mock";

const elements: [DownloadableElement, string][] = [
  ["geogebra", "::geogebra"],
  ["excalidraw", "::excalidraw"],
  ["codebude", ":::codebude\n```java\nclass Main {}\n```\n:::"],
  ["blockflow", '::blockflow-player{src="/game.sb3"}'],
  ["pdf", '::pdf[Script]{src="/script.pdf"}'],
  ["mathfield", ":::multievent\nSolve: {m{2x+3}}\n:::"],
];

describe.each(elements)(
  "%s CDN configuration",
  (element: DownloadableElement, markdown: string) => {
    it("defaults to local assets", async () => {
      const defaults = await processMarkdown(markdown, ctx);
      const configured = await processMarkdown(markdown, {
        ...ctx,
        config: {
          ...ctx.config,
          elements: {
            ...ctx.config.elements,
            [element]: {
              ...ctx.config.elements?.[element],
              cdn: false,
            },
          },
        },
      });
      expect(defaults.value).toBe(configured.value);
      expect(defaults.data.directives).toEqual(configured.data.directives);
    });

    it("accepts explicit false for local assets", async () => {
      const disabled = await processMarkdown(markdown, {
        ...ctx,
        config: {
          ...ctx.config,
          elements: {
            ...ctx.config.elements,
            [element]: { ...ctx.config.elements?.[element], cdn: false },
          },
        },
      });
      const output =
        String(disabled.value) + JSON.stringify(disabled.data.directives);
      expect(output).not.toContain('data-runtime-url="https://');
      expect(output).not.toContain("https://cdn.");
      expect(output).not.toContain("http://assets.example.com/");
      expect(disabled.data.directives).toHaveProperty(element);
    });

    it("uses the default CDN and a custom HTTP base URL", async () => {
      for (const cdn of [true, "http://assets.example.com/runtime"] as const) {
        const result = await processMarkdown(markdown, {
          ...ctx,
          config: { ...ctx.config, elements: { [element]: { cdn } } },
        });
        const output =
          String(result.value) + JSON.stringify(result.data.directives);
        expect(output).toContain(
          cdn === true
            ? {
                geogebra: "https://www.geogebra.org/apps/",
                blockflow: "https://blockflow.openpatch.org/",
                excalidraw:
                  "https://unpkg.com/@hyperbook/web-component-excalidraw@",
                codebude: `https://cdn.openpatch.org/codebude/${ideReleases.codebude}/`,
                pdf: "https://cdn.jsdelivr.net/npm/pdfjs-dist@",
                mathfield: "https://cdn.jsdelivr.net/npm/mathlive@",
              }[element]
            : "http://assets.example.com/runtime/",
        );
        if (element === "blockflow")
          expect(result.data.directives).not.toHaveProperty("blockflow");
      }
    });
  },
);

it.each([
  "ftp://example.com/",
  "javascript:alert(1)",
  "/relative",
  "",
  "https://example.com/?q=1",
  "https://example.com/#fragment",
  12,
  null,
])("rejects invalid CDN settings: %s", (cdn: unknown) => {
  expect(() =>
    elementCdn(
      { name: "Invalid", elements: { codebude: { cdn: cdn as string } } },
      "codebude",
    ),
  ).toThrow("elements.codebude.cdn");
});

it("uses pinned upstream GeoGebra codebases", () => {
  const configured = {
    ...ctx,
    config: {
      ...ctx.config,
      elements: { geogebra: { cdn: true } },
    },
  };
  expect(
    elementAssetUrl(configured, "geogebra", "GeoGebra/HTML5/5.0/web3d/"),
  ).toBe("https://www.geogebra.org/apps/5.4.931.2/web3d/");
});

it("loads Blockflow and Excalidraw from their upstream CDNs", () => {
  const configured = {
    ...ctx,
    config: {
      ...ctx.config,
      elements: { blockflow: { cdn: true }, excalidraw: { cdn: true } },
    },
  };
  expect(elementAssetUrl(configured, "blockflow", "editor.html")).toBe(
    "https://blockflow.openpatch.org/editor.html",
  );
  expect(
    elementAssetUrl(configured, "excalidraw", "hyperbook-excalidraw.umd.js"),
  ).toBe(
    `https://unpkg.com/@hyperbook/web-component-excalidraw@${excalidrawPackageJson.version}/dist/index.umd.js`,
  );
  const excalidraw = `https://unpkg.com/@excalidraw/excalidraw@${excalidrawPackageJson.dependencies["@excalidraw/excalidraw"]}/dist/prod/`;
  expect(elementAssetUrl(configured, "excalidraw", "excalidraw.css")).toBe(
    `${excalidraw}index.css`,
  );
  // Excalidraw resolves fonts/ beside its asset base.
  expect(elementAssetUrl(configured, "excalidraw", "")).toBe(excalidraw);
  // An unpkg URL needs an exact version to stay stable.
  expect(excalidraw).toMatch(/@\d+\.\d+\.\d+\/dist/);
});

it.each([
  ["codebude", ideReleases.codebude, "include/codebude-ide.js"],
] as const)(
  "pins %s's default CDN independently of the Markdown package",
  (element: DownloadableElement, version: string, file: string) => {
    const configured = {
      ...ctx,
      config: { ...ctx.config, elements: { [element]: { cdn: true } } },
    };
    expect(elementAssetUrl(configured, element, "")).toBe(
      `https://cdn.openpatch.org/${element}/${version}/`,
    );
    expect(elementAssetUrl(configured, element, file)).toBe(
      `https://cdn.openpatch.org/${element}/${version}/${file}`,
    );
  },
);

describe("shared assets of a host (Hyperbook Cloud)", () => {
  const base = "/_hyperbook/assets/0.117.0/";
  const shared = { ...ctx, sharedAssetsBase: base };

  it("takes the place of the default CDN for elements without a cdn setting", () => {
    expect(elementCdn(shared.config, "codebude", base)).toBe(true);
    // Unset defaults to local without a host; the host makes it shared.
    expect(elementCdn(shared.config, "pdf")).toBe(false);
    expect(elementCdn(shared.config, "pdf", base)).toBe(true);
    // Explicit choices keep their meaning.
    expect(
      elementCdn(
        { ...shared.config, elements: { pdf: { cdn: false } } },
        "pdf",
        base,
      ),
    ).toBe(false);
    expect(
      elementCdn(
        {
          ...shared.config,
          elements: { pdf: { cdn: "https://example.com/t/" } },
        },
        "pdf",
        base,
      ),
    ).toBe("https://example.com/t/");
  });

  it("resolves files with the layout of a local build", () => {
    expect(elementAssetUrl(shared, "codebude", "include/codebude-ide.js")).toBe(
      `${base}directive-codebude/include/codebude-ide.js`,
    );
    expect(elementAssetUrl(shared, "pdf", "cmaps/")).toBe(
      `${base}directive-pdf/cmaps/`,
    );
    const root = elementAssetUrl(shared, "excalidraw", "");
    expect(new URL("client.js", "https://preview.example" + root).href).toBe(
      `https://preview.example${base}directive-excalidraw/client.js`,
    );
  });

  it("falls back to the public CDN for elements the host does not serve", () => {
    // A host (an admin of a Hyperbook Cloud instance) may serve only some
    // elements itself and load the rest from their public CDNs.
    const excluded = {
      ...ctx,
      sharedAssetsBase: base,
      cdnElements: ["codebude"],
    };
    expect(hostedRuntime(excluded, "pdf")).toBe(base);
    expect(hostedRuntime(excluded, "codebude")).toBe("cdn");
    // The excluded element follows its public CDN, whatever the built-in
    // default would be; the served one keeps the shared base.
    expect(elementAssetUrl(excluded, "codebude", "include/codebude-ide.js")).toBe(
      `https://cdn.openpatch.org/codebude/${ideReleases.codebude}/include/codebude-ide.js`,
    );
    expect(elementAssetUrl(excluded, "pdf", "pdf.min.mjs")).toBe(
      `${base}directive-pdf/pdf.min.mjs`,
    );
  });

  it("serves an element from the public CDN even without a shared base", () => {
    // An instance whose admin set every element to its public CDN passes no
    // base at all. The choice still overrides the local default.
    const cdnOnly = { ...ctx, cdnElements: ["pdf"] };
    expect(hostedRuntime(cdnOnly, "pdf")).toBe("cdn");
    expect(
      elementCdn(cdnOnly.config, "pdf", hostedRuntime(cdnOnly, "pdf")),
    ).toBe(true);
    const url = elementAssetUrl(cdnOnly, "pdf", "pdf.min.mjs");
    expect(url).toContain("https://cdn.jsdelivr.net/npm/pdfjs-dist@");
    expect(url).not.toContain("/assets/");
  });

  it("keeps explicit local assets and custom CDNs as they are", async () => {
    const local = {
      ...shared,
      config: { ...ctx.config, elements: { pdf: { cdn: false } } },
    };
    expect(elementAssetUrl(local, "pdf", "pdf.min.mjs")).toBe(
      "/assets/directive-pdf/pdf.min.mjs",
    );

    const custom = {
      ...shared,
      config: {
        ...ctx.config,
        elements: { pdf: { cdn: "https://example.com/t/" } },
      },
    };
    expect(elementAssetUrl(custom, "pdf", "pdf.min.mjs")).toBe(
      "https://example.com/t/pdf.min.mjs",
    );
  });

  it("renders every element against the shared base instead of a public CDN", async () => {
    for (const [element, markdown] of elements) {
      const result = await processMarkdown(markdown, shared);
      const output =
        String(result.value) + JSON.stringify(result.data.directives);
      expect(output).toContain(base);
      expect(output).not.toContain("https://cdn.");
      expect(output).not.toContain("https://www.geogebra.org");
      expect(output).not.toContain("https://blockflow.openpatch.org");
      expect(output).not.toContain("https://unpkg.com/");
      if (element === "codebude") {
        expect(output).toContain(
          `data-src="${base}directive-codebude/include/codebude-ide.js"`,
        );
      }
    }
  });
});

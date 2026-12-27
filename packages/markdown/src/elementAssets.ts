import {
  DownloadableElement,
  HyperbookContext,
  elementCdn,
  hostedRuntime,
} from "@hyperbook/types";
import excalidrawPackageJson from "../../web-component-excalidraw/package.json";
import runtimeAssets from "../runtime-assets.json";
import ideReleases from "../ide-releases.json";

/** Hosted Blockflow app; the npm package does not include Blockflow's bundle. */
const blockflowCdn = "https://blockflow.openpatch.org/";

/** Resolve payload files; Hyperbook's integration scripts stay local. */
export function elementAssetUrl(
  ctx: HyperbookContext,
  element: DownloadableElement,
  file: string,
): string {
  const hosted = hostedRuntime(ctx, element);
  const cdn = elementCdn(ctx.config, element, hosted);
  if (!cdn)
    return (
      ctx.makeUrl(
        [`directive-${element}`, ...file.split("/").filter(Boolean)],
        "assets",
        undefined,
        { versioned: false },
      ) + (file === "" || file.endsWith("/") ? "/" : "")
    );
  // The host serves the runtimes itself (Hyperbook Cloud), with the same
  // layout as a local build, at an address that only changes with the
  // Hyperbook version. Elements keep their integration scripts locally.
  if (cdn === true && hosted && hosted !== "cdn") {
    // A directory keeps its trailing slash; so does a base ("" as the
    // file), because clients resolve their files against it with
    // new URL(file, base), which drops the last segment without one.
    return `${hosted.endsWith("/") ? hosted : `${hosted}/`}directive-${element}/${file}`;
  }
  if (typeof cdn === "string") return new URL(file, cdn).href;
  if (element === "codebude") {
    return new URL(
      file,
      `https://cdn.openpatch.org/${element}/${ideReleases[element]}/`,
    ).href;
  }
  if (element === "pdf") {
    // pdf.js's npm package keeps the legacy build in its own folder; the
    // local runtime flattens it next to the cmaps, fonts and decoders.
    const version = runtimeAssets.find(
      (asset) => asset.target === "directive-pdf",
    )!.version;
    const inPackage = /^pdf\.(worker\.)?min\.mjs$/.test(file)
      ? `legacy/build/${file}`
      : file;
    return `https://cdn.jsdelivr.net/npm/pdfjs-dist@${version}/${inPackage}`;
  }
  if (element === "geogebra") {
    const version = runtimeAssets.find(
      (asset) => asset.target === "directive-geogebra",
    )!.version;
    const relative = file
      .replace(/^GeoGebra\/(?:HTML5\/)?/, "")
      .replace(/^5\.0\//, `${version}/`);
    return `https://www.geogebra.org/apps/${relative}`;
  }
  if (element === "mathfield") {
    // MathLive is pinned as a single file; the Compute Engine's local copy is
    // its npm package's dist/esm-min, which jsDelivr serves as it is.
    if (file === "mathlive.min.mjs")
      return runtimeAssets.find(
        (asset) => asset.target === "directive-mathfield/mathlive.min.mjs",
      )!.url;
    if (file.startsWith("compute-engine/")) {
      const version = runtimeAssets.find(
        (asset) => asset.target === "directive-mathfield/compute-engine",
      )!.version;
      return `https://cdn.jsdelivr.net/npm/@cortex-js/compute-engine@${version}/dist/esm-min/${file.slice("compute-engine/".length)}`;
    }
  }
  if (element === "blockflow") return new URL(file, blockflowCdn).href;
  if (element === "excalidraw") {
    // The npm package omits Excalidraw's fonts and bundle; use their own packages.
    if (file === "hyperbook-excalidraw.umd.js")
      return `https://unpkg.com/${excalidrawPackageJson.name}@${excalidrawPackageJson.version}/dist/index.umd.js`;
    const base = `https://unpkg.com/@excalidraw/excalidraw@${excalidrawPackageJson.dependencies["@excalidraw/excalidraw"]}/dist/prod/`;
    return file === "excalidraw.css"
      ? `${base}index.css`
      : new URL(file, base).href;
  }
  throw new Error(`No default CDN asset for ${element}/${file}`);
}

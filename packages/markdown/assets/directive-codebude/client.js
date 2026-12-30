/// <reference path="../hyperbook.types.js" />

/**
 * Codebude: Java, Python, websites and more in the browser. Turns the workspace
 * a page was rendered with into a <codebude-ide>, and keeps the reader's changes
 * in the store.
 * @type {HyperbookCodebude}
 * @memberof hyperbook
 * @see hyperbook.store
 */
hyperbook.codebude = (function () {
  // legacy.js lies next to this script, wherever the book is served from.
  const here = /** @type {HTMLScriptElement | null} */ (document.currentScript)
    ?.src;

  const theme = () =>
    document.querySelector("dark-mode-toggle")?.mode === "dark"
      ? "dark"
      : "light";

  /** The project of the page, as <codebude-ide> opens it. */
  function projectOf({ workspace, assets, compare, pass, frame, packages }) {
    const bytes = Uint8Array.from(atob(workspace), (c) => c.charCodeAt(0));
    const project = { files: {}, assets: {}, hidden: [], readonly: [] };
    const solution = {};
    let picture = null;
    const files = JSON.parse(new TextDecoder().decode(bytes)).files;
    // The files of the folders next to the page, one list for all its IDEs.
    const shared = assets && document.getElementById(assets)?.textContent;
    if (shared) {
      const own = new Set(files.map((f) => f.path));
      files.push(...JSON.parse(shared).filter((f) => !own.has(f.path)));
    }
    for (const f of files) {
      const url =
        f.url === undefined ? null : new URL(f.url, document.baseURI).href;
      if (f.role === "solution") {
        solution[f.path] = f.content ?? "";
        continue;
      }
      if (f.role === "target") {
        // a picture written into the page is text: an SVG
        picture = url ?? new TextEncoder().encode(f.content ?? "");
        continue;
      }
      if (url === null) project.files[f.path] = f.content ?? "";
      else project.assets[f.path] = url;
      if (f.hidden) project.hidden.push(f.path);
      if (f.readonly) project.readonly.push(f.path);
    }
    if (compare)
      project.compare = {
        ...(picture ? { picture } : { solution }),
        pass: Number(pass),
        ...(frame ? { frame: Number(frame) } : {}),
      };
    if (packages) {
      const wanted = JSON.parse(packages);
      project.packages = Array.isArray(wanted)
        ? wanted
        : Object.fromEntries(
            Object.entries(wanted).map(([name, url]) => [
              name,
              new URL(url, document.baseURI).href,
            ]),
          );
    }
    return project;
  }

  /** The asset libraries: addresses, or "#id" for a list in this page. */
  const librariesOf = (refs) =>
    JSON.parse(refs).flatMap((ref) => {
      if (!ref.startsWith("#")) return new URL(ref, document.baseURI).href;
      const list = document.getElementById(ref.slice(1))?.textContent;
      return list ? JSON.parse(list) : [];
    });

  /**
   * What the reader changed. Without anything of Codebude's own, the work saved
   * under the same id by the element that was here before, which stays saved.
   */
  async function saved(id, project, libraries) {
    const { db } = hyperbook.store;
    const row = await db.codebude.get(id);
    if (row) return row.changes ?? null;
    const [ide, java, sql] = await Promise.all([
      db.ide.get(id),
      libraries.startsWith("java") ? hasScripts(db.onlineide, id) : false,
      libraries === "sql" ? hasScripts(db.sqlideScripts, id) : false,
    ]);
    if ((!ide && !java && !sql) || !here) return null;
    const legacy = await import(new URL("legacy.js", here).href);
    if (ide) return legacy.fromIde(ide, project);
    return java
      ? legacy.fromOnlineIde(db.onlineide, id, project, libraries.split(" "))
      : legacy.fromSqlIde(db.sqlideScripts, id, project);
  }
  const hasScripts = async (table, id) =>
    !!((await table.get(id)) ?? (await table.get(`${id}-workspace`)));

  /** What the whole IDE leaves to the page around it, by Codebude's command. */
  const COMMANDS = {
    open: "M3 19V5h6l2 3h8v3M3 19l3-8h16l-3 8z",
    export: "M12 4v12M7 11l5 5 5-5M4 20h16",
    reset: "M4 5v5h5M4.5 10A8 8 0 1 1 4 14",
    full: "M8 3H3v5M21 8V3h-5M16 21h5v-5M3 16v5h5",
  };

  /**
   * In a task these buttons are below the editor; the whole IDE has a place for
   * them in its header instead, because an app would have menus there.
   */
  function addCommands(ide, { files = "", readonly }) {
    // A ZIP file replaces the project, so readers must be allowed everything.
    const mayOpen =
      !readonly &&
      ["create", "upload", "rename", "delete"].every((action) =>
        files.split(" ").includes(action),
      );
    for (const [name, path] of Object.entries(COMMANDS)) {
      if (name === "open" && !mayOpen) continue;
      if (name === "reset" && readonly) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.slot = name === "full" ? "after" : "before";
      button.className = "codebude-command";
      button.title = hyperbook.i18n.get(`codebude-${name}`);
      button.ariaLabel = button.title;
      button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
      button.addEventListener("click", () => ide.command(name));
      ide.append(button);
    }
  }

  /** @param {HTMLElement} elem */
  async function start(elem) {
    const { src, libraries, readonly, mode, autorun, files, layout } =
      elem.dataset;
    try {
      await import(new URL(src, document.baseURI).href);
    } catch (e) {
      console.error(e);
      const message = document.createElement("p");
      message.className = "error";
      message.textContent = hyperbook.i18n.get("codebude-load-error");
      elem.replaceChildren(message);
      return;
    }
    const project = projectOf(elem.dataset);
    const ide = /** @type {any} */ (document.createElement("codebude-ide"));
    ide.setAttribute("theme", theme());
    ide.setAttribute("libraries", libraries);
    ide.setAttribute("file-actions", files ?? "none");
    if (readonly) ide.setAttribute("readonly", "");
    if (mode === "preview") ide.setAttribute("layout", "player");
    else if (layout) ide.setAttribute("layout", layout);
    if (elem.dataset.assetLibrary)
      ide.assetLibrary = librariesOf(elem.dataset.assetLibrary);
    if (autorun) ide.setAttribute("autorun", "");
    if (layout === "page" && mode !== "preview") addCommands(ide, elem.dataset);
    const table = hyperbook.store.db.codebude;
    // Only the result: there is nothing a reader could change or lose.
    if (mode !== "preview")
      ide.storage = {
        load: async () => {
          try {
            return await saved(elem.id, project, libraries);
          } catch (e) {
            console.error(e);
            return null;
          }
        },
        // "Reset" keeps an empty row, so that the work of an earlier IDE does
        // not come back.
        save: (changes) => table.put({ id: elem.id, changes }),
      };
    ide.open(project);
    elem.replaceChildren(ide);
  }

  // The runtimes are megabytes, so they wait until a reader comes near.
  const near = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        near.unobserve(target);
        start(/** @type {HTMLElement} */ (target));
      }
    },
    { rootMargin: "400px" },
  );

  /** @param {Document | HTMLElement} root */
  function init(root) {
    const found = [...root.querySelectorAll(".directive-codebude")];
    if (root instanceof HTMLElement && root.matches(".directive-codebude"))
      found.push(root);
    for (const elem of found) {
      if (!(elem instanceof HTMLElement) || elem.dataset.started) continue;
      elem.dataset.started = "true";
      near.observe(elem);
    }
  }

  document.addEventListener("DOMContentLoaded", () => init(document));

  document.addEventListener("colorschemechange", () => {
    for (const ide of document.querySelectorAll(
      ".directive-codebude > codebude-ide",
    ))
      ide.setAttribute("theme", theme());
  });

  // Elements that are added later, such as protected passages.
  new MutationObserver((mutations) => {
    for (const { addedNodes } of mutations)
      for (const node of addedNodes)
        if (node instanceof HTMLElement) init(node);
  }).observe(document.body, { childList: true, subtree: true });

  return { init };
})();

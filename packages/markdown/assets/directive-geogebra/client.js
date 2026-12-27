/// <reference path="../hyperbook.types.js" />

/**
 * GeoGebra math applet integration.
 * @type {HyperbookGeogebra}
 * @memberof hyperbook
 * @see hyperbook.store
 */
hyperbook.geogebra = (function () {
  /**
   * GeoGebra's fullscreen mode is active, but the browser did not grant
   * native fullscreen (iframe without allowfullscreen, webview, …). In this
   * case GeoGebra cannot leave fullscreen on its own, because it waits for a
   * fullscreenchange event that never comes.
   */
  function isEmulatedFullscreen(el) {
    const scaler = el.querySelector(".applet_scaler");
    return (
      !!scaler &&
      scaler.classList.contains("fullscreen") &&
      !document.fullscreenElement
    );
  }

  function isFullscreenButton(target) {
    const btn = target.closest && target.closest(".zoomPanelBtn");
    if (!btn) return false;
    const buttons = btn.parentElement.querySelectorAll(".zoomPanelBtn");
    // the fullscreen button is always the last button of the zoom panel
    return buttons[buttons.length - 1] === btn;
  }

  function setupFullscreenFallback(el, registerListeners) {
    let exiting = false;

    async function exitEmulatedFullscreen() {
      if (exiting) return;
      exiting = true;
      try {
        const app = await el.applet;
        const xml = app.getXML();
        // Recreate the applet at normal size from its original material
        // (keeps the app's UI settings) and restore the current construction.
        el.reset();
        el.try_create();
        const newApp = await el.applet;
        newApp.setXML(xml);
        registerListeners();
      } finally {
        exiting = false;
      }
    }

    const swallow = (e) => {
      if (!isEmulatedFullscreen(el) || !isFullscreenButton(e.target)) return;
      e.stopPropagation();
      e.preventDefault();
      if (e.type === "click") {
        exitEmulatedFullscreen();
      }
    };
    for (const type of [
      "pointerdown",
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click",
    ]) {
      el.addEventListener(type, swallow, true);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isEmulatedFullscreen(el)) {
        exitEmulatedFullscreen();
      }
    });
  }

  async function init(root) {
    const els = root.getElementsByTagName("hyperbook-geogebra");
    for (const el of els) {
      if (el.dataset.hyperbookInitialized) continue;
      el.dataset.hyperbookInitialized = "true";

      const id = el.getAttribute("data-id");

      const result = await hyperbook.store.db.geogebra.get(id);
      if (result && result.state) {
        el.setBase64(result.state);
      }

      const registerListeners = () => {
        el.registerUpdateListener(() => {
          el.getBase64((b) => {
            hyperbook.store.db.geogebra.put({ id, state: b });
          });
        });
      };
      registerListeners();
      setupFullscreenFallback(el, registerListeners);
    }
  }

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (
          node.nodeType === 1 &&
          node.classList.contains("directive-geogebra")
        ) {
          // Element node
          init(node);
        }
      });
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });

  // Initialize existing elements on document load
  document.addEventListener("DOMContentLoaded", () => {
    init(document);
  });

  return { init };
})();

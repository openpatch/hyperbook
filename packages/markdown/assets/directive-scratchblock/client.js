/// <reference path="../hyperbook.types.js" />

/**
 * Scratch block rendering.
 * @type {HyperbookScratchblock}
 * @memberof hyperbook
 */
hyperbook.scratchblock = (function () {
  const options = {
    style: "scratch3",
    languages: [
        "en",
        "de",
        "es",
        "fr",
        "zh_cn",
        "pl",
        "ja",
        "nl",
        "pt",
        "it",
        "he",
        "ko",
        "nb",
        "tr",
        "el",
        "ru",
        "ca",
        "id",
      ],
    scale: 1,
  };

  const init = () => {
    scratchblocks.renderMatching("pre.directive-scratchblock", options);
    // one block inside a sentence or a table cell
    scratchblocks.renderMatching("span.directive-scratchblock-inline", {
      ...options,
      inline: true,
      // about the height of a line of text
      scale: 0.675,
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    init();
  });

  // Observe for new elements
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1 && (node.matches("pre.directive-scratchblock, span.directive-scratchblock-inline") ||
            node.querySelector?.("pre.directive-scratchblock, span.directive-scratchblock-inline"))) {
          init();
        }
      });
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });

  return { init };
})();

// Register directive nodes in mdast:
/// <reference types="mdast-util-directive" />
//
import { HyperbookContext } from "@hyperbook/types";
import { ElementContent, Root } from "hast";
import { VFile } from "vfile";
import { darkModeStylesheetsLoader } from "./darkModeStylesheetsLoader";

/**
 * Sources a directive has already resolved to an address of their own:
 * external URLs (https://…) and the root-relative runtimes a host serves
 * itself (Hyperbook Cloud's /_hyperbook/assets/<version>/…, see
 * elementAssets.ts). Both go into the page as they are; makeUrl would bury
 * them under the directive's assets folder.
 */
const isResolvedSrc = (src: string): boolean =>
  src.includes("://") || src.startsWith("/");

function parseFont(font: string): [string, string] {
  const parts = font.split(":");
  if (parts.length == 2) {
    return [parts[0], parts[1]];
  }

  return [parts[0], "100%"];
}

/**
 * Emits the URLs the search client needs, rather than the scripts themselves.
 *
 * The lunr index for a large book runs to several megabytes, so loading it on
 * every page view — for the majority of readers who never open search — is by
 * far the biggest thing on the page. `ui.js` fetches these on the first search
 * interaction instead.
 */
/**
 * In a book with several languages: where the page is in each language, for
 * search engines, and the script that sends a reader on to their language.
 *
 * The script runs before anything is drawn. On a page in the source language
 * it goes to the same page in the language the reader chose before with the
 * language menu, else in the first language their browser prefers that the
 * book has; a page in another language is never left by itself, so a link to
 * it stays where it leads. A click on the language menu is remembered (only in
 * the reader's browser, in localStorage).
 */
const makeLanguageHead = (ctx: HyperbookContext): ElementContent[] => {
  const languages = ctx.languages;
  if (!languages) return [];
  const source = languages.alternates.find(
    (a) => a.language === languages.source,
  );
  const settings = {
    current: languages.current,
    source: languages.source,
    key: languages.storageKey,
    detect: languages.detect,
    pages: Object.fromEntries(
      languages.alternates.map((a) => [a.language, a.href]),
    ),
  };
  return [
    ...languages.alternates.map(
      (alternate) =>
        ({
          type: "element",
          tagName: "link",
          properties: {
            rel: ["alternate"],
            hreflang: alternate.language,
            href: alternate.href,
          },
          children: [],
        }) as ElementContent,
    ),
    ...(source
      ? [
          {
            type: "element",
            tagName: "link",
            properties: {
              rel: ["alternate"],
              hreflang: "x-default",
              href: source.href,
            },
            children: [],
          } as ElementContent,
        ]
      : []),
    {
      type: "element",
      tagName: "script",
      properties: {},
      children: [
        {
          type: "text",
          value: languageScript(settings),
        },
      ],
    },
  ];
};

/** The language script, see {@link makeLanguageHead}. */
export const languageScript = (settings: {
  current: string;
  source: string;
  key: string;
  detect: boolean;
  pages: Record<string, string>;
}): string =>
  `(function(){var c=${JSON.stringify(settings).replace(/</g, "\\u003c")};` +
  // a click on the language menu is the reader's choice, kept for next time
  `document.addEventListener("click",function(e){` +
  `var a=e.target&&e.target.closest&&e.target.closest("a[data-hyperbook-language]");` +
  `if(a)try{localStorage.setItem(c.key,a.getAttribute("data-hyperbook-language"))}catch(_){}},true);` +
  `if(!c.detect||c.current!==c.source)return;` +
  `var want=null;try{want=localStorage.getItem(c.key)}catch(_){}` +
  `if(!want){var l=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""];` +
  `for(var i=0;i<l.length;i++){var x=String(l[i]).toLowerCase().split("-")[0];if(c.pages[x]){want=x;break}}}` +
  `if(want&&want!==c.current&&c.pages[want])location.replace(c.pages[want]+location.search+location.hash)})();`;

const makeSearchScripts = (ctx: HyperbookContext): ElementContent[] => {
  if (!ctx.config.search) {
    return [];
  }

  const languages: string[] = [];
  if (ctx.config.language && ctx.config.language !== "en") {
    languages.push(
      ctx.makeUrl(["lunr-languages", "lunr.stemmer.support.min.js"], "assets"),
      ctx.makeUrl(
        ["lunr-languages", `lunr.${ctx.config.language}.min.js`],
        "assets",
      ),
    );
  }

  return [
    {
      type: "element",
      tagName: "script",
      properties: {
        type: "application/json",
        id: "hyperbook-search-config",
      },
      children: [
        {
          type: "text",
          value: JSON.stringify({
            lunr: ctx.makeUrl(["lunr.min.js"], "assets"),
            index: ctx.makeUrl(["search.js"], "assets"),
            languages,
          }),
        },
      ],
    },
  ];
};

const makeRootCssElement = ({
  makeUrl,
  config: { colors, font, fonts },
}: HyperbookContext): ElementContent => {
  let rootCss = `
html,
body {
  overflow: hidden;
  margin: 0;
  height: 100dvh;
  width: 100dvw;
}

body {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}

body::-webkit-scrollbar {
  display: none;
}
`;
  rootCss += `
:root {
  --color-brand: ${colors?.brand || "#007864"};
  --color-brand-dark: ${colors?.brandDark || colors?.brand || "#b5e3d8"};
  --color-brand-text: ${colors?.brandText || "white"};
  --main-width: 980px;
  --header-height: 3.75rem;
  --nav-width: minmax(300px, 0.33fr);
  --nav-font-size: 0.9rem;
  --element-gap: 1.5rem;
}`;

  if (font) {
    rootCss += `
@font-face {
  font-family: hyperbook-heading;
  src: url(${makeUrl(parseFont(font)[0], "public")});
  size-adjust: ${parseFont(font)[1]};
  font-display: swap;
}
@font-face {
  font-family: hyperbook-body;
  src: url(${makeUrl(parseFont(font)[0], "public")});
  size-adjust: ${parseFont(font)[1]};
  font-display: swap;
}
`;
  }
  if (fonts?.body) {
    rootCss += `
@font-face {
  font-family: hyperbook-body;
  src: url(${makeUrl(parseFont(fonts.body)[0], "public")});
  size-adjust: ${parseFont(fonts.body)[1]};
  font-display: swap;
}
`;
  }
  if (fonts?.heading) {
    rootCss += `
@font-face {
  font-family: hyperbook-heading;
  src: url(${makeUrl(parseFont(fonts.heading)[0], "public")});
  size-adjust: ${parseFont(fonts.heading)[1]};
  font-display: swap;
}
`;
  }

  if (fonts?.code) {
    rootCss += `
@font-face {
  font-family: hyperbook-code;
  src: url(${makeUrl(parseFont(fonts.code)[0], "public")});
  size-adjust: ${parseFont(fonts.code)[1]};
  font-display: swap;
}
`;
  }

  rootCss += `
body {
  overscroll-behavior-x: none;
  background-color: transparent;
  color: var(--color-text);
  font-family: hyperbook-body;
  font-weight: normal;
  font-size: 1rem;
  margin: 0;
  padding: 0;
}
`;

  return {
    type: "element",
    tagName: "style",
    properties: {},
    children: [
      {
        type: "raw",
        value: rootCss,
      },
    ],
  };
};

export default (ctx: HyperbookContext) => () => {
  const {
    makeUrl,
    config,
    navigation: { current: currentPage },
  } = ctx;
  return (tree: Root, file: VFile) => {
    const directives = file.data.directives || {};
    const js = file.data.js || [];
    const css = file.data.css || [];
    const legacyDirectiveIds = file.data.legacyDirectiveIds || {};
    const originalChildren = tree.children as ElementContent[];

    tree.children = [
      {
        type: "doctype",
        data: "html",
      },
      {
        type: "element",
        tagName: "html",
        properties: {
          lang: config.language || "en",
          class: "no-js",
        },
        children: [
          {
            type: "element",
            tagName: "head",
            properties: {},
            children: [
              {
                type: "element",
                tagName: "meta",
                properties: {
                  charset: "UTF-8",
                },
                children: [],
              },
              ...makeLanguageHead(ctx),
              {
                type: "element",
                tagName: "meta",
                properties: {
                  name: "viewport",
                  content:
                    "width=device-width, initial-scale=1,, interactive-widget=resizes-content",
                },
                children: [],
              },
              {
                type: "element",
                tagName: "title",
                properties: {},
                children: [
                  {
                    type: "text",
                    value: currentPage?.name
                      ? `${currentPage?.name} - ${config.name}`
                      : config.name,
                  },
                ],
              },
              {
                type: "element",
                tagName: "meta",
                properties: {
                  property: "og:title",
                  value: currentPage?.name
                    ? `${currentPage?.name} - ${config.name}`
                    : config.name,
                },
                children: [],
              },
              {
                type: "element",
                tagName: "meta",
                properties: {
                  name: "description",
                  content: `${currentPage?.description || config.description}`,
                },
                children: [],
              },
              {
                type: "element",
                tagName: "meta",
                properties: {
                  property: "og:description",
                  content: `${currentPage?.description || config.description}`,
                },
                children: [],
              },
              {
                type: "element",
                tagName: "meta",
                properties: {
                  name: "keywords",
                  content: currentPage?.keywords
                    ? `${currentPage?.keywords.join("")}`
                    : undefined,
                },
                children: [],
              },
              {
                type: "element",
                tagName: "link",
                properties: {
                  rel: ["icon"],
                  type: "image/x-icon",
                  href: makeUrl(["/favicon.ico"], "public"),
                },
                children: [],
              },
              {
                type: "element",
                tagName: "link",
                properties: {
                  rel: ["apple-touch-icon"],
                  sizes: "180x180",
                  href: makeUrl(["favicons", "apple-touch-icon.png"], "assets"),
                },
                children: [],
              },
              {
                type: "element",
                tagName: "link",
                properties: {
                  rel: ["manifest"],
                  href: makeUrl(["favicons", "manifest.webmanifest"], "assets"),
                },
                children: [],
              },
              {
                type: "element",
                tagName: "link",
                properties: {
                  rel: ["stylesheet"],
                  href: makeUrl(["normalize.css"], "assets"),
                },
                children: [],
              },
              makeRootCssElement(ctx),
              {
                type: "element",
                tagName: "noscript",
                properties: {
                  id: "dark-mode-toggle-stylesheets",
                },
                children: [
                  {
                    type: "element",
                    tagName: "link",
                    properties: {
                      rel: ["stylesheet"],
                      href: makeUrl(["light.css"], "assets"),
                      media: "(prefers-color-scheme: light)",
                    },
                    children: [],
                  },
                  {
                    type: "element",
                    tagName: "link",
                    properties: {
                      rel: ["stylesheet"],
                      href: makeUrl(["dark.css"], "assets"),
                      media: "(prefers-color-scheme: dark)",
                    },
                    children: [],
                  },
                ],
              },
              {
                type: "element",
                tagName: "script",
                properties: {},
                children: [
                  {
                    type: "raw",
                    value: `
// Remove no-js class as soon as JavaScript is available
document.documentElement.classList.remove('no-js');
// A menu the reader folded away stays folded, without sliding in first.
try {
  if (localStorage.getItem('hyperbook-nav-folded') === '1')
    document.documentElement.classList.add('nav-folded');
} catch (e) {}`,
                  },
                ],
              },
              ...(config.elements?.emoji?.style === "twemoji"
                ? [
                    {
                      type: "element" as const,
                      tagName: "script",
                      properties: {},
                      children: [
                        {
                          type: "raw" as const,
                          // Lets the client rebuild an emoji image from its id,
                          // for example when it renders a stored bookmark.
                          value: `
window.hyperbook = window.hyperbook || {};
window.hyperbook.emoji = { style: "twemoji", base: "${makeUrl(["emoji"], "assets", undefined, { versioned: false })}" };`,
                        },
                      ],
                    } as ElementContent,
                  ]
                : []),
              {
                type: "element",
                tagName: "script",
                properties: {},
                children: [
                  {
                    type: "raw",
                    value: darkModeStylesheetsLoader,
                  },
                ],
              },
              {
                type: "element",
                tagName: "script",
                properties: {
                  type: "module",
                  src: makeUrl(["dark-mode-toggle.js"], "assets"),
                },
                children: [],
              },
              {
                type: "element",
                tagName: "script",
                properties: {
                  src: makeUrl(["i18n.js"], "assets"),
                  defer: true,
                },
                children: [],
              },
              {
                type: "element",
                tagName: "script",
                properties: {
                  src: makeUrl(["dexie.min.js"], "assets"),
                  defer: true,
                },
                children: [],
              },
              {
                type: "element",
                tagName: "script",
                properties: {
                  src: makeUrl(["dexie-export-import.js"], "assets"),
                  defer: true,
                },
                children: [],
              },
              // Emitted before store.js so the migration map is in the DOM by
              // the time the store wraps its tables. Omitted entirely when
              // every directive on the page kept its previous id.
              ...(Object.keys(legacyDirectiveIds).length > 0
                ? [
                    {
                      type: "element" as const,
                      tagName: "script",
                      properties: {
                        type: "application/json",
                        id: "hyperbook-legacy-ids",
                      },
                      children: [
                        {
                          type: "text" as const,
                          value: JSON.stringify(legacyDirectiveIds),
                        },
                      ],
                    },
                  ]
                : []),
              // Before store.js, whose v11 upgrade calls into it.
              {
                type: "element",
                tagName: "script",
                properties: {
                  src: makeUrl(["store-ide-migration.js"], "assets"),
                  defer: true,
                },
                children: [],
              },
              {
                type: "element",
                tagName: "script",
                properties: {
                  src: makeUrl(["store.js"], "assets"),
                  defer: true,
                },
                children: [],
              },
              {
                type: "element",
                tagName: "script",
                properties: {},
                children: [
                  {
                    type: "raw",
                    value: `
window.Prism = window.Prism || {};
window.Prism.manual = true;`,
                  },
                ],
              },
              {
                type: "element",
                tagName: "script",
                properties: {
                  src: makeUrl(["prism", "prism.js"], "assets"),
                  defer: true,
                },
                children: [],
              },
              {
                type: "element",
                tagName: "script",
                properties: {
                  src: makeUrl(["prism", "prism-typst.js"], "assets"),
                  defer: true,
                },
                children: [],
              },
              {
                type: "element",
                tagName: "link",
                properties: {
                  rel: ["stylesheet"],
                  href: makeUrl(["prism", "prism.css"], "assets"),
                },
                children: [],
              },
              {
                type: "element",
                tagName: "link",
                properties: {
                  rel: ["stylesheet"],
                  href: makeUrl(
                    ["prism", "prism-theme-github-dark.css"],
                    "assets",
                  ),
                  media: "(prefers-color-scheme: dark)",
                },
                children: [],
              },
              {
                type: "element",
                tagName: "link",
                properties: {
                  rel: ["stylesheet"],
                  href: makeUrl(
                    ["prism", "prism-theme-github-light.css"],
                    "assets",
                  ),
                  media: "(prefers-color-scheme: light)",
                },
                children: [],
              },
              {
                type: "element",
                tagName: "link",
                properties: {
                  rel: ["stylesheet"],
                  href: makeUrl(["math", "katex.min.css"], "assets"),
                },
                children: [],
              },
              {
                type: "element",
                tagName: "link",
                properties: {
                  rel: ["stylesheet"],
                  href: makeUrl(["shell.css"], "assets"),
                },
                children: [],
              },
              {
                type: "element",
                tagName: "link",
                properties: {
                  rel: ["stylesheet"],
                  href: makeUrl(["content.css"], "assets"),
                },
                children: [],
              },
              {
                type: "element",
                tagName: "link",
                properties: {
                  rel: ["stylesheet"],
                  media: "print",
                  href: makeUrl(["print.css"], "assets"),
                },
                children: [],
              },
              {
                type: "element",
                tagName: "link",
                properties: {
                  rel: ["stylesheet"],
                  href: makeUrl(["code.css"], "assets"),
                },
                children: [],
              },
              ...css.map(
                (style) =>
                  ({
                    type: "element",
                    tagName: "link",
                    properties: {
                      rel: ["stylesheet"],
                      href: makeUrl(style, "assets"),
                    },
                    children: [],
                  }) as ElementContent,
              ),
              ...(ctx.config.styles || []).map(
                (style) =>
                  ({
                    type: "element",
                    tagName: "link",
                    properties: {
                      rel: ["stylesheet"],
                      href: style.includes("://")
                        ? style
                        : makeUrl(style, "public"),
                    },
                    children: [],
                  }) as ElementContent,
              ),
              ...(ctx.navigation.current?.styles || []).map(
                (style) =>
                  ({
                    type: "element",
                    tagName: "link",
                    properties: {
                      rel: ["stylesheet"],
                      href: style.includes("://")
                        ? style
                        : makeUrl(style, "public", currentPage || undefined),
                    },
                    children: [],
                  }) as ElementContent,
              ),
              {
                type: "element",
                tagName: "script",
                properties: {},
                children: [
                  {
                    type: "raw",
                    value: `
HYPERBOOK_ASSETS = "${makeUrl("/", "assets")}"
${ctx.config.cloud ? `HYPERBOOK_CLOUD = ${JSON.stringify(ctx.config.cloud).replace(/</g, '\\u003c')}` : ""}
`,
                  },
                ],
              },
              ...((ctx.config.version ?? "console") === "console" && ctx.version
                ? [
                    {
                      type: "element" as const,
                      tagName: "script",
                      properties: {},
                      children: [
                        {
                          type: "raw" as const,
                          value: `
console.log(
  "%c" +
  "Hyperbook v${ctx.version}",
  "font-family: monospace; font-size: 16px;"
);`,
                        },
                      ],
                    } as ElementContent,
                  ]
                : []),
              {
                type: "element",
                tagName: "script",
                properties: {
                  type: "module",
                  src: makeUrl(["side-drawer.js"], "assets"),
                  async: true,
                },
                children: [],
              },
              ...makeSearchScripts(ctx),
              {
                type: "element",
                tagName: "script",
                properties: {
                  src: makeUrl(["qrcode.js"], "assets"),
                  async: true,
                },
                children: [],
              },
              ...js.map(
                (script) =>
                  ({
                    type: "element",
                    tagName: "script",
                    properties: {
                      src: makeUrl(script, "assets"),
                    },
                    children: [],
                  }) as ElementContent,
              ),
              ...Object.entries(directives).flatMap(([directive, { styles }]) =>
                styles.map(
                  (style) =>
                    ({
                      type: "element",
                      tagName: "link",
                      properties: {
                        rel: ["stylesheet"],
                        href: isResolvedSrc(style)
                          ? style
                          : makeUrl(
                              ["directive-" + directive, style],
                              "assets",
                            ),
                      },
                      children: [],
                    }) as ElementContent,
                ),
              ),
              ...Object.entries(directives).flatMap(
                ([directive, { scripts }]) =>
                  scripts
                    .filter(
                      (script) =>
                        typeof script === "object" &&
                        script.position === "head",
                    )
                    .map((script) => {
                      if (typeof script === "object") {
                        const { position, versioned, src, ...properties } =
                          script;
                        let scriptSrc = isResolvedSrc(script.src)
                          ? script.src
                          : makeUrl(
                              ["directive-" + directive, script.src],
                              "assets",
                            );

                        if (!versioned) {
                          scriptSrc = scriptSrc.split("?")[0];
                        }
                        return {
                          type: "element",
                          tagName: "script",
                          properties: {
                            ...properties,
                            src: scriptSrc,
                          },
                          children: [],
                        } as ElementContent;
                      }
                      return null;
                    })
                    .filter((s) => s !== null),
              ),
            ],
          },
          {
            type: "element",
            tagName: "body",
            properties: {},
            children: [
              ...originalChildren,
              {
                type: "element",
                tagName: "script",
                properties: {
                  src: makeUrl(["bootstrap.js"], "assets"),
                  defer: true,
                },
                children: [],
              },
              {
                type: "element",
                tagName: "script",
                properties: {
                  src: makeUrl(["ui.js"], "assets"),
                  defer: true,
                },
                children: [],
              },
              ...(ctx.config.cloud
                ? [
                    {
                      type: "element",
                      tagName: "script",
                      properties: {
                        src: makeUrl(["cloud.js"], "assets"),
                        defer: true,
                      },
                      children: [],
                    } as ElementContent,
                  ]
                : []),
              ...Object.entries(directives).flatMap(
                ([directive, { scripts }]) =>
                  scripts
                    .filter(
                      (script) =>
                        typeof script !== "object" || script.position == "body",
                    )
                    .map((script) => {
                      if (typeof script === "object") {
                        const { position, versioned, src, ...properties } =
                          script;
                        let scriptSrc = isResolvedSrc(script.src)
                          ? script.src
                          : makeUrl(
                              ["directive-" + directive, script.src],
                              "assets",
                            );

                        if (!versioned) {
                          scriptSrc = scriptSrc.split("?")[0];
                        }
                        return {
                          type: "element",
                          tagName: "script",
                          properties: {
                            ...properties,
                            src: scriptSrc,
                          },
                          children: [],
                        } as ElementContent;
                      }
                      return {
                        type: "element",
                        tagName: "script",
                        properties: {
                          src: isResolvedSrc(script)
                            ? script
                            : makeUrl(
                                ["directive-" + directive, script],
                                "assets",
                              ),
                          defer: true,
                        },
                        children: [],
                      } as ElementContent;
                    }),
              ),
              ...(ctx.config.scripts || []).map(
                (script) =>
                  ({
                    type: "element",
                    tagName: "script",
                    properties: {
                      src: script.includes("://")
                        ? script
                        : makeUrl(script, "public"),
                      defer: true,
                    },
                    children: [],
                  }) as ElementContent,
              ),
              ...(ctx.navigation.current?.scripts || []).map(
                (script) =>
                  ({
                    type: "element",
                    tagName: "script",
                    properties: {
                      src: script.includes("://")
                        ? script
                        : makeUrl(script, "public", currentPage || undefined),
                      defer: true,
                    },
                    children: [],
                  }) as ElementContent,
              ),
            ],
          },
        ],
      },
    ];
  };
};

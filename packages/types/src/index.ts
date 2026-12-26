type ElementConfig = {
  version?: string;
};

export type ElementAssetConfig = ElementConfig & {
  /** Use the default CDN (true), a custom HTTP(S) asset base URL, or local assets (false). Defaults to true for PyIDE and false for other elements. */
  cdn?: boolean | string;
};

/** Small integration files retained locally when an element uses a CDN. */
export const elementCoreFiles = {
  blockflow: [] as string[],
  onlineide: ["style.css"],
  codebude: ["client.js", "legacy.js", "style.css"],
  sqlide: ["client.js", "style.css"],
  excalidraw: ["client.js", "style.css"],
  openscad: ["client.js", "worker.js", "style.css"],
  geogebra: ["client.js", "geogebra-web-component.js", "style.css"],
  pyide: ["client.js", "python-friendly-error-messages.js", "style.css"],
  typst: ["client.js", "style.css"],
  pdf: ["client.js", "style.css"],
  // MathLive and the Compute Engine, for the math fields of a multievent;
  // multievent.js is the integration and stays in directive-multievent.
  mathfield: [] as string[],
} satisfies Record<string, string[]>;

export type DownloadableElement = keyof typeof elementCoreFiles;

/** Files whose presence shows that an element's full runtime is available locally. */
export const elementRuntimeFiles: Record<DownloadableElement, string[]> = {
  blockflow: ["player.html"],
  onlineide: ["include/online-ide-embedded.js"],
  codebude: ["include/codebude-ide.js", "include/jaja/compiler.wasm"],
  sqlide: ["include/sql-ide-embedded.js"],
  excalidraw: ["hyperbook-excalidraw.umd.js"],
  geogebra: ["GeoGebra/deployggb.js"],
  pyide: ["pyodide/pyodide.js", "pyodide/pyodide-lock.json"],
  typst: [
    "typst-bundle.js",
    "typst-compiler.wasm",
    "fonts/LibertinusSerif-Regular.otf",
  ],
  openscad: [
    "openscad.wasm",
    "libraries/BOSL2.zip",
    "fonts/Roboto-Regular.ttf",
  ],
  pdf: ["pdf.min.mjs", "pdf.worker.min.mjs"],
  mathfield: ["mathlive.min.mjs", "compute-engine/compute-engine.js"],
};

/**
 * Parts of a runtime that only some pages need. A directive that uses a part
 * registers "<element>-<part>" beside "<element>"; a local build then copies
 * the files under these paths for the parts it met, and everything that
 * belongs to no part always. The download is still one bundle per element.
 */
export const elementRuntimeParts: Partial<
  Record<DownloadableElement, Record<string, string[]>>
> = {
  codebude: {
    java: ["include/jaja/compiler.wasm"],
    scratch: ["include/scratch"],
    python: ["include/python"],
    sql: ["include/sql"],
    typst: ["include/typst"],
    p5: ["include/p5"],
    // Both have the 3D view; each has a WebAssembly program of its own.
    openscad: ["include/openscad/openscad.wasm"],
    pythonscad: [
      "include/openscad/pythonscad.wasm",
      "include/openscad/pythonscad.data.gz",
    ],
    scad: ["include/openscad"],
    ev3: [
      "include/ev3",
      "include/blockly",
      "include/codebude-edit-blocks.js",
    ],
  },
};

/** The element a registered directive belongs to, and the part of its runtime. */
export function runtimePart(directive: string): {
  element: string;
  part?: string;
} {
  for (const [element, parts] of Object.entries(elementRuntimeParts)) {
    const part = directive.slice(element.length + 1);
    if (
      directive.startsWith(`${element}-`) &&
      Object.prototype.hasOwnProperty.call(parts, part)
    )
      return { element, part };
  }
  return { element: directive };
}

/**
 * Whether a file of a runtime belongs to this part, or, without one, to no
 * part. A file belongs to the part that names the longest path to it.
 */
export function isInRuntimePart(
  element: string,
  part: string | undefined,
  file: string,
): boolean {
  const parts = elementRuntimeParts[element as DownloadableElement] || {};
  let owner: string | undefined;
  let longest = 0;
  for (const [name, paths] of Object.entries(parts))
    for (const p of paths)
      if ((file === p || file.startsWith(`${p}/`)) && p.length > longest) {
        owner = name;
        longest = p.length;
      }
  return owner === part;
}

/** Whether a part's files lie somewhere under this folder. */
export function isAboveRuntimePart(
  element: string,
  part: string,
  folder: string,
): boolean {
  return (
    elementRuntimeParts[element as DownloadableElement]?.[part] || []
  ).some((p) => p.startsWith(`${folder}/`));
}

/**
 * Where a host serves this element's runtime from: its shared base (a
 * root-relative string), the element's public CDN ("cdn", an admin's choice
 * for elements the host does not want to serve itself), or nothing (no host,
 * or the element is not its business).
 */
export type HostedRuntime = string | "cdn" | undefined;

/**
 * Where a host serves this element's runtime from: the shared base, or the
 * public CDN for elements the admin chose to load from there (see
 * {@link HyperbookContext.cdnElements}).
 */
export function hostedRuntime(
  ctx: HyperbookContext,
  element: string,
): HostedRuntime {
  if (ctx.cdnElements?.includes(runtimePart(element).element)) return "cdn";
  return ctx.sharedAssetsBase;
}

/**
 * Whether an element loads its runtime over a CDN. `true` is the default CDN,
 * a string is a custom asset base URL, `false` keeps the runtime local.
 *
 * `hosted` is where the host serves this element from (see
 * {@link hostedRuntime}): it takes the place of the default CDN for every
 * element that does not ask for a custom URL or a local copy.
 */
export function elementCdn(
  config: HyperbookJson,
  directive: string,
  hosted?: HostedRuntime,
): boolean | string {
  const { element } = runtimePart(directive);
  if (!Object.prototype.hasOwnProperty.call(elementCoreFiles, element))
    return false;
  const value = config.elements?.[element as DownloadableElement]?.cdn;
  // Unset follows the host's choice — shared base or public CDN — and only
  // without a host falls back to the built-in default: PyIDE on a CDN.
  if (value === undefined) return hosted ? true : element === "pyide";
  if (value === false) return false;
  if (value === true) return true;
  if (typeof value === "string") {
    try {
      const url = new URL(value);
      if (
        ["http:", "https:"].includes(url.protocol) &&
        !url.search &&
        !url.hash
      ) {
        return url.href.replace(/\/?$/, "/");
      }
    } catch {}
  }
  throw new Error(
    `elements.${element}.cdn must be a boolean or an absolute HTTP(S) base URL without a query or fragment.`,
  );
}

export type Script =
  | string
  | {
      type?: "module" | "plain/text";
      src: string;
      crossorigin?: boolean;
      position: "head" | "body";
      versioned?: boolean;
    };

export type LinkWithLinks = {
  label: string;
  icon?: string;
  links: Link[];
};

export type LinkWithHref = {
  label: string;
  icon?: string;
  href: string;
  /**
   * The language the link leads to: rendered as `hreflang`, and a click on it
   * is remembered as the reader's choice of language (see `languages`).
   */
  lang?: string;
};

export type Link = LinkWithHref | LinkWithLinks;

export type Navigation = {
  next: HyperbookPage | null;
  previous: HyperbookPage | null;
  current: HyperbookPage | null;
  pages: HyperbookPage[];
  sections: HyperbookSection[];
  glossary: HyperbookPage[];
};

export type Term = {
  name: string;
  href: string;
};

export type Glossary = Record<string, Term[]>;

export type Language = "de" | "en" | "fr" | "es" | "it" | "pt" | "nl";

export type Layout = "default" | "wide" | "standalone";

export type BreadcrumbConfig = {
  home?: string;
  separator?: string;
};

export type PageNavigation = "default" | "hidden";

export type SectionNavigation =
  "default" | "hidden" | "virtual" | "page" | "expanded";

export type HyperbookPageFrontmatter = {
  name: string;
  title?: string;
  permaid?: string;
  lang?: Language;
  qrcode?: boolean;
  description?: string;
  keywords?: string[];
  scripts?: string[];
  styles?: string[];
  index?: number;
  hide?: boolean;
  toc?: boolean;
  next?: string;
  prev?: string;
  layout?: Layout;
  breadcrumb?: boolean | BreadcrumbConfig;
  navigation?: PageNavigation;
  /**
   * In a book with several `languages`: false keeps this page in the source
   * language on purpose (a changelog, say). Its translations show the source
   * page without the notice that it is not translated yet.
   */
  translate?: boolean;
  /**
   * On a translation (`page.de.md`): the version of the source page it
   * translates, as `hyperbook check` prints it. When the source changes,
   * `hyperbook check` lists the translation as outdated.
   */
  translationOf?: string;
  /**
   * Password-protects the whole page. On a section (its index.md) this is
   * inherited by every descendant that does not set its own.
   */
  protect?: ProtectReference;
};

export type HyperbookSectionFrontmatter = Omit<
  HyperbookPageFrontmatter,
  "navigation"
> & {
  virtual?: boolean;
  expanded?: boolean;
  navigation?: SectionNavigation;
};

export type ProtectInheritance = {
  /**
   * True when this page's `protect` came from an ancestor section rather than
   * from its own frontmatter.
   */
  protectInherited?: boolean;
  /**
   * href of the page or section whose frontmatter declared the protection.
   *
   * Everything that resolves to the same source shares one unlock, so entering
   * a section's password opens the whole section rather than every page asking
   * again for the same thing.
   */
  protectSource?: string;
};

/**
 * Where a page's text comes from in a book with several languages:
 * - "source": the page in the book's first language
 * - "translated": a translation (`page.de.md`) merged over the source page
 * - "missing": no translation yet, the source page is shown with a notice
 * - "untranslated": the source page with `translate: false`, shown as it is
 */
export type TranslationStatus =
  | "source"
  | "translated"
  | "missing"
  | "untranslated";

export type HyperbookPage = HyperbookPageFrontmatter &
  ProtectInheritance & {
    isEmpty?: boolean;
    translation?: TranslationStatus;
    href?: string;
    path?: {
      directory: string;
      relative: string;
      absolute: string;
      href: string | null;
      permalink: string | null;
    };
    repo?: string;
  };

export type HyperbookSection = HyperbookSectionFrontmatter &
  ProtectInheritance & {
    isEmpty?: boolean;
    href?: string;
    pages: HyperbookPage[];
    sections: HyperbookSection[];
    repo?: string;
  };

export type HyperbookFrontmatter =
  HyperbookPageFrontmatter | HyperbookSectionFrontmatter;

/**
 * How protected content is stored in the built HTML.
 *
 * - "encrypt": AES-256-GCM, key derived from the password with PBKDF2. The
 *   plaintext never leaves the build. Needs `crypto.subtle`, which browsers
 *   only expose in secure contexts (https or localhost).
 * - "obfuscate": the legacy behaviour — content and password both ship in the
 *   page. Provides no protection, but works from `file://`.
 */
export type ProtectMode = "encrypt" | "obfuscate";

export type ProtectConfig = {
  /** Defaults to "encrypt". */
  mode?: ProtectMode;
  /** PBKDF2 iterations. Defaults to 250000. */
  iterations?: number;
  /** Registry location, relative to the book root. Defaults to "passwords.json". */
  passwordsFile?: string;
};

/** One named password in the registry. */
export type PasswordEntry = {
  value: string;
  /** Label shown by `hyperbook passwords` and the passwordlist directive. */
  name?: string;
  description?: string;
};

/**
 * Contents of passwords.json.
 *
 * Keep this file out of version control if the book is public — it holds the
 * actual passwords. Values can also come from the environment; see the
 * `hyperbook passwords` documentation.
 */
export type PasswordsJson = {
  $schema?: string;
  /** The bare string form is shorthand for `{ "value": "..." }`. */
  passwords: { [key: string]: PasswordEntry | string };
};

/**
 * A password reference on a page or section, or on a `:::protect` directive.
 * The string form is a registry key.
 */
export type ProtectReference =
  | string
  | {
      /** Key in the password registry. */
      use?: string;
      /** Literal password, for books that do not use a registry. */
      password?: string;
      /** Human-readable label for this protected content in password lists. */
      name?: string;
      description?: string;
    };

export type TypstConfig = {
  /**
   * The Typst version the book is built with, one of those this Hyperbook
   * supports (0.15.0 and newer). Without it the newest supported version is
   * used, with a warning.
   */
  version?: string;
  /**
   * A folder in the book with Typst packages, laid out as
   * `<namespace>/<name>/<version>/` (`local/…` for `@local` imports, and
   * `preview/…` for Typst Universe packages the book carries).
   */
  packagePath?: string;
  /** A folder in the book with fonts for its Typst documents. */
  fontPath?: string;
};

export type HyperbookJson = {
  name: string;
  description?: string;
  logo?: string;
  allowDangerousHtml?: boolean;
  trailingSlash?: boolean;
  importExport?: boolean;
  search?: boolean;
  qrcode?: boolean;
  toc?: boolean;
  llms?: boolean;
  /**
   * Globs for files that must not reach the built site, matched against a
   * file's address in the site without the leading slash, for example
   * `["intern/**", "*.draft.pdf"]`. Applies to the files a build copies: `public/` and the
   * non-page files of `book/` and `glossary/`. Supports `*`, `**`, `?` and
   * `{a,b}`.
   */
  exclude?: string[];
  /**
   * Typst documents (`.typ`) built into PDFs, for `::pdf`.
   */
  typst?: TypstConfig;
  /**
   * Password protection behaviour. Passwords themselves live in a separate
   * registry file so this one can stay committed.
   */
  protect?: ProtectConfig;
  breadcrumb?: boolean | BreadcrumbConfig;
  author?: {
    name?: string;
    url?: string;
  };
  /**
   * Controls how the Hyperbook version is displayed.
   * - "text": Shows version below the "Powered by Hyperbook" label.
   * - "tooltip": Shows version on hover of the "Powered by Hyperbook" label.
   * - "console": Outputs version as ASCII art in the browser console (default).
   */
  version?: "text" | "tooltip" | "console";
  font?: string;
  fonts?: {
    heading?: string;
    body?: string;
    code?: string;
  };
  scripts?: string[];
  styles?: string[];
  colors?: {
    /**
     * @format color-hex
     */
    brand?: string;
    /**
     * @format color-hex
     */
    brandDark?: string;
    /**
     * @format color-hex
     */
    brandText?: string;
    inverted?: boolean;
  };
  basePath?: string;
  license?: string;
  language?: Language;
  /**
   * Builds the book in several languages, the first one being the source.
   * A translation sits next to its source page with the language before the
   * extension (`setup.de.md` next to `setup.md`, `api.de.md.json` next to
   * `api.md.json`): its frontmatter (or data) is merged over the source's and
   * its text replaces it. Pages without a translation show the source text.
   * Every language but the first is served below its code (`/de/setup`).
   */
  languages?: Language[];
  /**
   * Settings that differ in a language, merged over the others when that
   * language is built: `{ "de": { "name": "…", "links": [...] } }`.
   */
  translations?: Partial<Record<Language, Partial<HyperbookJson>>>;
  /**
   * With several `languages`: whether a page in the source language sends a
   * reader on to the same page in the language their browser prefers, unless
   * they chose a language with the language menu before. Default true.
   */
  detectLanguage?: boolean;
  repo?:
    | string
    | {
        url: string;
        label: string;
      };
  links?: Link[];
  /**
   * Hyperbook Cloud, for student logins and saving their work.
   *
   * A book hosted elsewhere names its address on the platform (`url`, e.g.
   * "https://physics.example.page") and its address name there (`id`).
   * Books the platform hosts get `{ "sameOrigin": true }` when it builds
   * them; set it by hand only to test.
   */
  cloud?:
    | {
        url: string;
        id: string;
      }
    | {
        sameOrigin: true;
      };
  elements?: {
    bookmarks?: false | ElementConfig;
    code?: ElementConfig & {
      theme?:
        | {
            dark: string;
            light: string;
          }
        | string;
      bypassInline?: boolean;
      showLineNumbers?: boolean;
    };
    blockflow?: ElementAssetConfig;
    geogebra?: ElementAssetConfig;
    openscad?: ElementAssetConfig;
    pyide?: ElementAssetConfig;
    typst?: ElementAssetConfig;
    pdf?: ElementAssetConfig;
    /** The math fields of a multievent: MathLive and the Compute Engine. */
    mathfield?: ElementAssetConfig;
    excalidraw?: ElementAssetConfig & {
      autoZoom?: boolean;
      center?: boolean;
      aspectRatio?: string;
      edit?: boolean;
    };
    onlineide?: ElementAssetConfig & {
      height?: string | number;
      outputWidth?: string;
    };
    codebude?: ElementAssetConfig & {
      height?: string | number;
      /** What Java programs may import, comma-separated: scratch, nrw, junit. */
      libraries?: string;
      /** What readers may do with files where a directive does not say it, comma-separated: create, upload, rename, delete; "open" for all, "none" for nothing. */
      files?: string;
    };
    kirimoto?: ElementConfig & {
      height?: string;
      settings?: string;
    };
    sqlide?: ElementAssetConfig & {
      db?: string;
      height?: string | number;
    };
    emoji?: ElementConfig & {
      /**
       * How emojis are rendered.
       * - "native": Emojis are kept as text and drawn with the emoji font of
       *   the reader's operating system (default).
       * - "twemoji": Emojis are replaced with Twemoji images, so they look the
       *   same on every platform.
       */
      style?: "native" | "twemoji";
    };
  };
};

export type LanguageString = Partial<Record<Language, string>>;

export type HyperlibraryJson = {
  name: string | LanguageString;
  library: {
    src: string;
    basePath: string;
    icon?: string;
    name?: string | LanguageString;
  }[];
  basePath?: string;
};

export type Hyperproject = {
  name: string | LanguageString;
  basePath?: string;
  icon?: string;
  src: string;
} & ({ type: "book" } | { type: "library"; projects: Hyperproject[] });

export interface HyperbookContext {
  root: string;
  config: HyperbookJson;
  library?: HyperlibraryJson;
  project?: Hyperproject;
  version?: string;
  makeUrl(
    path: string | string[],
    base: "public" | "book" | "archive" | "glossary" | "assets",
    page?: HyperbookPage,
    options?: {
      versioned?: boolean;
    },
  ): string;
  navigation: Navigation;
  /**
   * Root-relative base ("/…/") where the host serves Hyperbook's element
   * runtimes itself, e.g. a Hyperbook Cloud instance that extracts them once
   * per Hyperbook version. Elements whose `cdn` is not explicitly `false` or
   * a custom URL load from there instead of a public CDN or the book's own
   * assets folder. Set from `HYPERBOOK_SHARED_ASSETS_BASE`; books built
   * without it are unaffected.
   */
  sharedAssetsBase?: string;
  /**
   * Elements whose runtimes the host loads from their public CDNs instead
   * of serving them itself — an admin's choice, the default for books that do
   * not decide in their hyperbook.json. Set from
   * `HYPERBOOK_CDN_ELEMENTS`, a comma-separated list.
   */
  cdnElements?: readonly string[];
  /**
   * Resolved password registry.
   *
   * Deliberately kept off `config`: the config object is serialized into the
   * page in several places, and a password that reaches it would be published.
   * Only the protect plugins may read this.
   */
  passwords?: Record<string, PasswordEntry>;
  /**
   * Collects absolute paths of files inlined into the page while it is being
   * processed, so the dev server can rebuild exactly the pages that used them.
   * Only set during a build that tracks dependencies.
   */
  dependencies?: Set<string>;
  /**
   * The page's languages in a book with several: the language it is built in,
   * and where the same page is in each language.
   */
  languages?: PageLanguages;
}

export type PageLanguages = {
  current: Language;
  source: Language;
  /** Where a reader's choice of language is remembered in localStorage. */
  storageKey: string;
  /** Whether to send readers on to the language their browser prefers. */
  detect: boolean;
  /** The same page in every language, the current one included. */
  alternates: { language: Language; label: string; href: string }[];
};

/** One entry of a navigation level, either a page or a section. */
export type NavigationEntry =
  | { type: "page"; page: HyperbookPage }
  | { type: "section"; section: HyperbookSection };

/**
 * Pages and sections without an index keep their old order, pages first. A
 * section that is shown as a page is one of the pages here, because that is
 * how it is rendered.
 */
const FALLBACK_INDEX_PAGE = 9999;
const FALLBACK_INDEX_SECTION = 10000;

const isShownAsPage = (section: HyperbookSection): boolean =>
  section.navigation === "page";

/**
 * Brings the pages and the sections of one navigation level into a single
 * order. `index` decides, across both of them, so a section can sit between
 * two pages. Entries without an `index` fall back to pages before sections,
 * and entries that end up equal are ordered by name.
 *
 * Both lists are expected to be in order already, which is what reading a
 * hyperbook gives. They are merged rather than sorted, so the order a caller
 * built stays intact and only the two lists are woven together.
 */
export const sortNavigation = (
  pages: HyperbookPage[],
  sections: HyperbookSection[],
): NavigationEntry[] => {
  const pageKey = (page: HyperbookPage) => ({
    index: page.index ?? FALLBACK_INDEX_PAGE,
    kind: 0,
    name: page.name,
  });
  const sectionKey = (section: HyperbookSection) => ({
    index:
      section.index ??
      (isShownAsPage(section) ? FALLBACK_INDEX_PAGE : FALLBACK_INDEX_SECTION),
    kind: isShownAsPage(section) ? 0 : 1,
    name: section.name,
  });

  const entries: NavigationEntry[] = [];
  let p = 0;
  let s = 0;

  while (p < pages.length || s < sections.length) {
    if (s >= sections.length) {
      entries.push({ type: "page", page: pages[p++] });
      continue;
    }
    if (p >= pages.length) {
      entries.push({ type: "section", section: sections[s++] });
      continue;
    }

    const page = pageKey(pages[p]);
    const section = sectionKey(sections[s]);
    const takePage =
      page.index !== section.index
        ? page.index < section.index
        : page.kind !== section.kind
          ? page.kind < section.kind
          : page.name <= section.name;

    if (takePage) {
      entries.push({ type: "page", page: pages[p++] });
    } else {
      entries.push({ type: "section", section: sections[s++] });
    }
  }

  return entries;
};

/**
 * Matches a URI scheme at the start of a string, as defined by RFC 3986.
 * This covers `https://` and `data:` as well as schemes without an authority
 * like `mailto:`, `tel:` or `sms:`.
 */
const URL_SCHEME = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;

/**
 * Checks whether a path is an absolute URL and therefore must be passed
 * through untouched by `makeUrl`, instead of being resolved against the
 * hyperbook's base path.
 */
export const isExternalUrl = (path: string): boolean => URL_SCHEME.test(path);

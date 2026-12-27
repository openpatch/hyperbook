# @hyperbook/fs

## 0.33.0

### Minor Changes

- [`ea24247`](https://github.com/openpatch/hyperbook/commit/ea24247b7fac3bcc0a217d51a2d3a2889909da95) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - New element `codebude`: one IDE for Java, Python, websites, SQL, p5.js, Typst, OpenSCAD, PythonSCAD and EV3 robots. It runs in the browser, with hidden tests, drawings to copy and a debugger. A build takes along only the parts a book uses; with `cdn`, readers load them from a CDN.

  `hyperbook migrate --codebude` converts the other IDEs of a book to it. Readers keep their saved work.

### Patch Changes

- [`900a68d`](https://github.com/openpatch/hyperbook/commit/900a68d904f8da43ab8a4348a53681c0834a2a94) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The edit link on a translated page now opens its translation file. Pages shown in the source language still link to the source file.

## 0.32.0

### Minor Changes

- [`af1e3c7`](https://github.com/openpatch/hyperbook/commit/af1e3c703f9b10151bfeed8fbdbfe55454ca8074) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Books in several languages. List them in `hyperbook.json` (`"languages": ["en", "de"]`, the first being the source) and put a translation next to its page with the language before the extension: `setup.de.md` next to `setup.md`. The translation's frontmatter is merged over the page's and its text replaces the page's, so it keeps the page's index, permaid and scripts. A page made from data is translated with a data file of the same name (`api.de.md.json`) holding only the translated fields, merged over the page's data before the template runs; templates take their words from `templates/strings.json` and `templates/strings.de.json` through the new `{{t "key"}}` helper. Glossary entries, snippets and templates can be translated the same way, and `translations` in `hyperbook.json` holds the options that differ in a language.

  The source language is served as before and every other language below its code (`/de/setup`), with its own search index. A language menu leads to the same page in another language, pages link to each other with `hreflang`, and a page without a translation shows the source text with a notice (unless it has `translate: false`). A reader who opens a page of the source language is sent on to the language their browser prefers, unless they chose one in the menu before, which is remembered in their browser; `"detectLanguage": false` turns this off. `hyperbook dev` serves every language, `hyperbook render --language de` renders in one, and `hyperbook check` lists translations whose page changed since they were translated (`translationOf`), translations that do not say which version they translate, translation files without a page, and broken links in translations.

  Books in one language are built as before.

## 0.31.1

### Patch Changes

- [`ecbc339`](https://github.com/openpatch/hyperbook/commit/ecbc3392b6fc25a69855475696a8109a205e4c46) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Snippets mentioned in code are no longer expanded. A page explaining snippets, like `` `:::snippet{#aufgabe}` `` in a sentence or a `:::snippet` example in a code block, had the mention replaced by the snippet, which swallowed the text up to the next `:::` and garbled the page. A `:::` in inline code inside a snippet's body no longer ends the snippet early either.

## 0.31.0

### Minor Changes

- [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `hyperbook.json` has a new `exclude` setting: globs for files that must not be part of the built site, for example `["intern/**", "**/*.draft.*"]`. They are matched against the address a file would have in the site and apply to the files in `public/` and to everything in `book/` and `glossary/` that is not a page. The dev server does not serve such files either, and `hyperbook check` reports links that point at them.

## 0.30.5

### Patch Changes

- [`eb94de3`](https://github.com/openpatch/hyperbook/commit/eb94de382fdc1a06202cc603e37f6628bc649c14) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `hyperbook dev` renders a book page by page as you visit it, the way the cloud editor's preview does, instead of building the whole book before it starts. A large book is served in under a second instead of after a full build, and a save shows in a fraction of a second, also for changes that used to rebuild everything (a new or renamed page, a snippet, a template, `hyperbook.json`). After a change the open page reloads and keeps its scroll position, so directives start up exactly as readers see them. A broken page shows its error in place of itself and no longer takes the rest of the book down. The search index, the archives, `llms.txt`, unpacked H5P files and favicons are made the first time they are asked for; to get search and the archives' includes, every page is indexed once in the background, in a separate process. Libraries are still built in full and updated incrementally.

  `@hyperbook/fs`: a page whose frontmatter fails to parse now fails again when it is read a second time, instead of passing as a page without frontmatter.

## 0.30.4

### Patch Changes

- [#1230](https://github.com/openpatch/hyperbook/pull/1230) [`75a1c23`](https://github.com/openpatch/hyperbook/commit/75a1c23d4065230839359d038ca5d70c751da4bb) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `hyperbook dev` now enables the on-disk vfile cache (`HYPERBOOK_CACHE`) by default, so a restarted dev server reuses the persisted directory listings (`vdirectory.*.json`, `vfiles.json`) instead of re-walking and re-reading the whole book on the initial build. The new `vfile.isCacheFresh` check rejects persisted listings when anything in the book or `hyperbook.json` changed while the server was not running; `vfile.clean` still deletes them on every change during a session, and the watcher ignores them, so the cache files never trigger a rebuild. Setting `HYPERBOOK_CACHE` to an empty value opts out. The GitHub Pages workflow examples in the documentation now also cache the downloaded element runtimes between runs with `actions/cache` and `HYPERBOOK_ASSET_CACHE`, matching the guidance on the Caching page.

## 0.30.3

### Patch Changes

- [`aed7a3c`](https://github.com/openpatch/hyperbook/commit/aed7a3cf741df232d2f7ee6a98d4efaf70e349ce) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Preview rendering is no longer slow on large books. A page render of the editor's preview re-read and re-parsed every page of the book (three times over, plus a regex scan of every page per glossary term); pages and hyperbook.json are now cached by their modification times, the glossary's references are collected in one scan per page, and the directory walks stat only what they must. A save no longer re-checks out every file of the book: the preview's checkout is brought to the new commit by writing only what changed, which also keeps the caches warm. For a 4,000-file book, a preview render drops from ~4 s to ~0.3 s, and the checkout behind a save from rewriting every file to writing the one that changed.

## 0.30.2

### Patch Changes

- [`1cb7980`](https://github.com/openpatch/hyperbook/commit/1cb7980d32073d4840c783b0dc58d78db003a152) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update dependencies across the workspace to their latest versions
  (`pnpm update -r --latest`), including @types/node 26.6.6, webpack 5.112.2,
  vite ^8.3.5, react ^19.3.1, mermaid 12.2.0, chokidar 6.0.0, sass 1.107.0,
  shiki ^4.5.0, struktolab 0.6.3, and many more.

  Three upgrades were intentionally kept back:

  - TypeScript stays on 6.0.3 (7 is the native port without the JS API the
    code uses); @hyperbook/cloud keeps its existing ^7.0.2.
  - @types/vscode stays pinned at 1.125.0 (disabled in renovate.json, and
    @vscode/vsce rejects newer types against engines.vscode ^1.125.0).
  - vitest stays on ^4.1.10 outside @hyperbook/cloud (vitest 5 drops `.not`
    from the Assertion type and breaks `tsc --noEmit` on existing tests).

  The p5 completions in @hyperbook/markdown were regenerated with
  `pnpm p5:completions` for p5 2.3.4. Nothing changes in what a hyperbook
  renders.

## 0.30.1

### Patch Changes

- [#1219](https://github.com/openpatch/hyperbook/pull/1219) [`70869ef`](https://github.com/openpatch/hyperbook/commit/70869efdd0631e6efe294d6905f4f04ca9f2108e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `hyperbook build` runs under Node's permission model with access to just the book and the CLI: files are copied without `fs.cp`, which read every parent directory of the output up to `/`. The `language` setting only loads a search stemmer when it is a bare language code such as `de`.

## 0.30.0

### Minor Changes

- [#1200](https://github.com/openpatch/hyperbook/pull/1200) [`7eedebc`](https://github.com/openpatch/hyperbook/commit/7eedebc17c42ea4d27d643261698e5df5818acec) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Keep the Markdown npm package and the VS Code extension small by leaving out large element runtimes.

  The Markdown package no longer includes any of the eight large element runtimes; it keeps their integration scripts and styles. With `cdn: true`, Blockflow now loads from `blockflow.openpatch.org` and Excalidraw from its own packages on UNPKG. OpenSCAD, Online IDE and SQL IDE use independent, pinned releases on `cdn.openpatch.org`. Their owning repositories publish immutable runtime files to Cloudflare R2, and Hyperbook verifies the public CDN files before publishing a release.

  PyIDE now uses Pyodide's versioned jsDelivr CDN by default because its full local distribution is very large. Builds and asset prefetching skip downloading this runtime unless `elements.pyide.cdn` is explicitly `false`. Set it to `false` for self-hosted and offline books, and prefetch the runtime before an offline build. The documentation explains this default and how to cache runtime downloads in CI and assets on your hosting service.

  The VS Code extension no longer includes any of the eight large runtimes. Its preview resolves them like a Hyperbook build: elements with a `cdn` setting load from that CDN, and the others use the runtimes in the Hyperbook CLI's asset cache, which the extension now shares. Runtimes that are not downloaded yet load from their default CDN, and the preview offers to download them. The new commands "Download Element Runtimes..." and "Download All Element Runtimes" work like `hyperbook assets fetch` and `hyperbook assets fetch --all`.

  `@hyperbook/fs` now provides `AssetManager` and `assetCacheDir`, which the CLI and the VS Code extension share. `@hyperbook/types` exports `elementRuntimeFiles`, the files that show an element's runtime is available locally.

  The built Markdown ESM package also supports direct Node imports while remaining compatible with the CLI and extension bundles.

## 0.29.2

### Patch Changes

- [`20f3c54`](https://github.com/openpatch/hyperbook/commit/20f3c54a8ed0e4ccefaf7d4680cd420d23098713) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix snippets whose content contains dollar signs, such as spreadsheet references like `$B2` or a lone `` `$` ``. The rendered snippet was inserted with a replacement string, so `` $` ``, `$&`, `$'` and `$$` were expanded as special patterns — `` $` `` pasted the whole page before the snippet into it again, which showed up as nested blocks. Snippets are now inserted literally.

## 0.29.1

### Patch Changes

- [`9cee0b6`](https://github.com/openpatch/hyperbook/commit/9cee0b63d5922ed68e4acbffa21be006af7cebcc) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **dev**: A build failure no longer takes the dev server down with it.

  `hyperbook dev` used to exit when the initial build threw, so the author fixed
  the file against a dead port and started over. The server now starts anyway,
  prints the failure, and serves it: routes the broken build never wrote answer
  with an error page, pages still standing from an earlier build get the overlay
  as soon as they connect, and the save that fixes the problem rebuilds and
  reloads everything. A first build that failed also no longer pins the session
  to full rebuilds — incremental mode takes over once a build succeeds.

  **frontmatter**: A page whose frontmatter is not valid YAML now names the file
  and the line. The parser's own complaint ("incomplete explicit mapping pair")
  arrived with no indication of which page it came from; it now comes with
  `path:line:column`, the offending line with a caret under it, and — for the
  mistake that causes most of these — the quoted form that fixes it:

  ```
  error book/tokenisierung.md:2:22
  incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line
  2 | title: Text als Daten: Tokenisierung
                           ^

  A value containing ": " has to be quoted: title: "Text als Daten: Tokenisierung"
  ```

## 0.29.0

### Minor Changes

- [`5a07f01`](https://github.com/openpatch/hyperbook/commit/5a07f01af134279d6cccb03f5c6da41d7bacb19c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Make books lighter and printable, stop losing reader input, and start showing
  the diagnostics the build already produced.

  **The search index no longer loads on every page.** It was linked from the head
  of every page whether or not the reader opened search — 2.9 MB on this
  repository's own documentation, out of 3.1 MB of JavaScript per page view. It
  is fetched on the first search now, which leaves 284 KB. The index is also
  parsed once and kept, rather than rebuilt on every query, which made
  search-as-you-type and a `/` shortcut worth adding.

  **Interactive directives keep their id when the page around them is edited.**
  The id a directive stores reader input under was derived from a hash that
  included the node's position in the file, so inserting a paragraph above a
  `::textinput` changed it and silently orphaned every answer already written
  into it. Ids now come from the directive's own content, and books built with an
  older version are migrated on first load.

  Two directives on a page that are byte-for-byte identical are the one case a
  content-derived id cannot separate; they are told apart by their order, so
  editing one of them can still move a reader's work into the other. The build
  now warns when that situation exists and asks for an explicit `id`.

  **Books can be printed.** There was no print stylesheet at all, and because the
  reading layout is a fixed grid whose article pane scrolls, printing a chapter
  produced roughly one sheet. The rest is on paper now: the layout unwinds into
  normal flow, the interface is dropped, collapsed sections and every tab panel
  open, dark mode is not carried onto paper, and text a reader has typed into a
  `::textinput` prints in full instead of being cut off at the box.

  **The markdown plugins' diagnostics are printed.** Messages such as
  `Unexpected "::alert" leaf directive, use three colons` were produced on every
  build and then discarded — nothing read `vfile.messages`. They now appear
  during `hyperbook build`, in `hyperbook dev` (in the terminal and as an overlay
  in the browser), and as squiggles in the VS Code preview.

  **A new `hyperbook check` command** verifies that internal links and images
  resolve, that no two pages claim the same `permaid`, and that `hyperbook.json`
  has no options Hyperbook does not know about. It exits non-zero, so it can gate
  CI before a build.

  **Every directive now accepts the forms it actually supports.** Several
  asserted a single form and reported correct usage as a mistake: `geogebra`,
  `struktolab`, `p5` and the code editors (`pyide`, `webide`, `typst`,
  `openscad`) take either a body or an attribute, and `archive` and `download`
  work inline in a sentence as well as standalone. Three checks could never fire
  at all. `mermaid`'s now does.

  Also fixed: a book without a `language` was announced as Spanish to screen
  readers; the search field had no placeholder or label; `hyperbook dev -p 3000`
  searched from port 30001 when 3000 was busy; the "new version available" notice
  could never print; and a malformed `hyperbook.json` reported
  `Missing or invalid hyperbook.json/hyperlibray.json` instead of the line the
  error is on.

## 0.28.0

### Minor Changes

- [`a126ba6`](https://github.com/openpatch/hyperbook/commit/a126ba63ac90a3521a741d0966d74726e9547824) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Encrypt protected content, and add page, section and registry level passwords.

  `:::protect` used to embed both the content and the password in the built page,
  so anyone could read either from the HTML source. The content is now encrypted
  at build time with AES-256-GCM under a key derived from the password with
  PBKDF2, and the browser decrypts it once the password is entered. Nested
  protect blocks are encrypted innermost first, so an outer password reveals only
  the outer layer.

  Protected content also no longer leaks into the search index or `llms.txt`, and
  headings inside a protect block stay out of the table of contents. This was a
  live bug: `search.js` contained the full plaintext of every protected section.

  Because decryption needs the Web Crypto API, which browsers only expose over
  `https` or on `localhost`, books distributed as folders can opt out with
  `protect.mode: "obfuscate"` in `hyperbook.json`, which restores the old
  behaviour. Unlocking is now an explicit action — an Unlock button or Enter —
  because deriving the key takes a moment.

  New alongside it:

  - `protect` in page and section frontmatter, protecting the whole page. A
    section passes it down to everything inside it, and one password opens the
    whole section: the unlock is keyed on whichever page or section declared the
    `protect`, so readers do not re-enter it on every page. Protected entries are
    marked with a lock in the navigation.
  - A password registry in its own `passwords.json`, so passwords can be named,
    reused via `:::protect{use="..."}`, and kept out of the repository. Values can
    come from `HYPERBOOK_PASSWORDS_FILE`, `HYPERBOOK_PASSWORDS` or
    `HYPERBOOK_PASSWORD_<KEY>` instead. A name with no value fails the build
    rather than falling back to an empty password.
  - `hyperbook passwords list|init|check` to see every password a book uses,
    scaffold the registry, and verify in CI that nothing is missing.
  - A `::passwordlist` directive that puts the same overview on a page.

## 0.27.0

### Minor Changes

- [#1164](https://github.com/openpatch/hyperbook/pull/1164) [`87e7042`](https://github.com/openpatch/hyperbook/commit/87e7042b06523cbff6cddbd8ceb60c85075dea2a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update all dependencies to their latest versions

  Notable upgrades: Shiki 4, Mermaid 11.16, three.js 0.185, p5 2.3, Excalidraw 0.18.1, React 19.2, Express 5, TypeScript 6, ESLint 10 and Vite 8. Rendered output is unchanged.

  hyperbook-studio now requires VS Code 1.125.0 or newer.

## 0.26.0

### Minor Changes

- [#1159](https://github.com/openpatch/hyperbook/pull/1159) [`9bdb389`](https://github.com/openpatch/hyperbook/commit/9bdb389501ec7cbf96abaf8c6acbeededd311535) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Order pages and sections together by `index`. Pages were always rendered before
  the sections of the same level, so a page could not sit after or between them.
  The `index` of a page and the `index` of a section are now one order, and a
  section that ends up between two pages is rendered between them.

  The reading order follows the navigation, so the previous and next buttons, the
  breadcrumb and `::pagelist` agree with the sidebar.

  A page or a section without an `index` keeps its old place: pages come before
  sections, and a page wins a tie against a section. A book that gives its
  sections an `index` but leaves it off a page will see that page move behind
  those sections. Give the page an `index` to place it.

## 0.25.1

### Patch Changes

- [`8c766ec`](https://github.com/openpatch/hyperbook/commit/8c766ec08e154114dc2b1bd5103eda7b29948c5e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **dev**: The dev server now tracks which files each page inlines, so a change rebuilds exactly the pages that used it.

  Editing a file referenced by a directive's `src=` attribute previously reloaded the browser without rebuilding anything, so the page came back showing the old content — and for a file under `book/` nothing happened at all. Snippets and templates are now mapped to the pages that use them instead of forcing a full rebuild of the book.

  Two related fixes: renaming a page or changing its order rebuilds every page, because the navigation is baked into all of them and the rest were left showing the old title; and the search index is regenerated after an incremental build instead of going stale until the next full build.

## 0.25.0

### Minor Changes

- [`d474152`](https://github.com/openpatch/hyperbook/commit/d47415218d4ceadff26395d957d274aeaa315689) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add blockflow element

## 0.24.2

### Patch Changes

- [`28097df`](https://github.com/openpatch/hyperbook/commit/28097dfc6f7544d363789aa6368cd43935225886) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Convert navigation bug test to proper Vitest test suite. The standalone test-navigation-bug.js has been converted to a comprehensive test file (navigation-bug.test.ts) that validates navigation behavior with proper assertions and integration with the existing test infrastructure.

## 0.24.1

### Patch Changes

- [`f8d67df`](https://github.com/openpatch/hyperbook/commit/f8d67df980e25ed17c88d80d0ffb36ef71f0b633) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix empty pages show up in prev and next navigation

## 0.24.0

### Minor Changes

- [`a51613f`](https://github.com/openpatch/hyperbook/commit/a51613fe7a8a0ac2b8f521bdae1405e18193f62f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add new `navigation` field for pages and sections, and improve styling coherence.

## 0.23.0

### Minor Changes

- [`8f3efe1`](https://github.com/openpatch/hyperbook/commit/8f3efe19ff44fde0b174cc50c0904b8bd09b753f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add `title` as an alternative to `name` in page and section frontmatter for better compatibility with other documentation tools like MkDocs. When both are present, `name` takes precedence.

### Patch Changes

- [`db806c9`](https://github.com/openpatch/hyperbook/commit/db806c9f23fbac79bb23c14629efce74cfd8f08f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix missing handlebars helpers (like `dateformat`) in pagelist custom snippets. The basic helpers are now properly registered when using custom snippet templates with the pagelist directive.

## 0.22.0

### Minor Changes

- [`285212a`](https://github.com/openpatch/hyperbook/commit/285212a9ebc8aca431881d74e76528bdf4f2dc75) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add new Handlebars helpers for snippets and templates.

  **New Helpers:**

  - `dateformat`: Format dates with customizable patterns (YYYY-MM-DD, DD.MM.YYYY HH:mm:ss, etc.)
  - `truncate`: Truncate strings by character limit with configurable suffix
  - `truncateWords`: Truncate strings by word count with configurable suffix

## 0.21.2

### Patch Changes

- [`b0ebc52`](https://github.com/openpatch/hyperbook/commit/b0ebc52bccd63ced735757709013ed6c37adca0a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Another fix for the index.md in directory problem

## 0.21.1

### Patch Changes

- [`c5ae1cc`](https://github.com/openpatch/hyperbook/commit/c5ae1cc46e8b552e8c85725f94f197999da4fe5f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix path resolving when having an index.md in a directory.

## 0.21.0

### Minor Changes

- [`159473a`](https://github.com/openpatch/hyperbook/commit/159473aa378de2596eb0f0d493a3a6a48dc007f1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Support relative links in next and prev of the frontmatter

## 0.20.0

### Minor Changes

- [#1011](https://github.com/openpatch/hyperbook/pull/1011) [`f6f1b25`](https://github.com/openpatch/hyperbook/commit/f6f1b25f7a07e2cfcd8c2cfeb1807788aaa6c307) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Vastly improved learningmap element

## 0.19.0

### Minor Changes

- [`7ef905d`](https://github.com/openpatch/hyperbook/commit/7ef905d4f19828034d57af230a0ab2335689d9a3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add c and l variables to snippets to allow for dynamic amount of colons.

## 0.18.3

### Patch Changes

- [`c18ba75`](https://github.com/openpatch/hyperbook/commit/c18ba75d415e3d23eb1fafb7ebe69eac082457e0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix colons in headings not working. Fix spaces in filenames causing trouble. Add option to disable code highlighting and copy button for inline code blocks.

## 0.18.2

### Patch Changes

- [`91587c4`](https://github.com/openpatch/hyperbook/commit/91587c465412956142c0798a65258ebbfb8986bf) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix build crashes if index.md is empty

## 0.18.1

### Patch Changes

- [`e93c807`](https://github.com/openpatch/hyperbook/commit/e93c807db31d22bdc1b30d88bece90f1f7360912) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix sections need a index.md

## 0.18.0

### Minor Changes

- [`b914f85`](https://github.com/openpatch/hyperbook/commit/b914f8580aaae9969cb2be97b5ab6f1e7ce8564f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - You can now collocate images, videos, and other additional files directly within your book directory. This means you can reference media using relative paths, making it much easier to:

  - Organize your content intuitively
  - Collaborate with others
  - Share or version-control your Hyperbook with media included

  Example usage:

  ```md
  ![Image in the same directory as this markdown file](./image.png)
  ![Image one directory up relative to this markdown file](../image.png)
  ```

  This improvement enables a more seamless and portable authoring experience—no more managing separate static folders or absolute paths.

## 0.17.3

### Patch Changes

- [`b4b9593`](https://github.com/openpatch/hyperbook/commit/b4b9593aa46c33b47aa311e6aa7c8d0117bd753b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update dependencies

## 0.17.2

### Patch Changes

- [`9671fff`](https://github.com/openpatch/hyperbook/commit/9671fffd2f52d272e346a70f2727ed7ad9c894f7) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The development server does not crash anymore, when an error occurs.

## 0.17.1

### Patch Changes

- [`e1720b5`](https://github.com/openpatch/hyperbook/commit/e1720b5eec08da070bd76881e47c23b6850bb880) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update dependencies

## 0.17.0

### Minor Changes

- [`69328bb`](https://github.com/openpatch/hyperbook/commit/69328bb8b52cb683246a0d553941e249d89a7bf6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Make hyperbook config accessible in snippets

## 0.16.1

### Patch Changes

- [`e9bfec9`](https://github.com/openpatch/hyperbook/commit/e9bfec9f06eccabb119f8800274c69d14b2c0211) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix parsing of snippets parameters.

## 0.16.0

### Minor Changes

- [`27d2f47`](https://github.com/openpatch/hyperbook/commit/27d2f47e0e669b3738f62206bed767d29abce18a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve concat function to accept many strings

## 0.15.0

### Minor Changes

- [`d9f0b71`](https://github.com/openpatch/hyperbook/commit/d9f0b711775195fc56d9706dc196edf577591b2e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Allow permaids to be set in the frontmatter of a page. The permaids can be use in links and in the frontmatter for next and prev. See the page configuration documentation for details. All pages with permaids are available at /@/[permaid].

## 0.14.1

### Patch Changes

- [`2074212`](https://github.com/openpatch/hyperbook/commit/20742126a69229186a01ed7384b7c9ff5af483bd) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Sometimes snippets were not resolved correctly. This should fix the issue.

## 0.14.0

### Minor Changes

- [#882](https://github.com/openpatch/hyperbook/pull/882) [`26ae87e`](https://github.com/openpatch/hyperbook/commit/26ae87e19b01b6c2f45590ade4d681c5a27c932a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The release is a complete rewrite of the underlying process to generate the
  HTML files. React was removed from the project and replaced with remark
  plugins. This improves build times and give us more control over the whole
  process. For example there is no need anymore for running `npx hyperbook
setup`.

  I also added a new pagelist directive, which can be used to list pages based
  on user-defined criteria. This directive also replaces the included glossary
  page. Therefore, you need to create on yourself. This can be easily done by
  creating a page `glossary.md` with the following content:

  ```md
  ---
  name: Glossary
  ---

  ::pagelist{format="glossary" source="href(/glossary/)"}
  ```

  Additionally, I added the ability to use custom JavaScript and CSS-files - see
  the documentation under Advanced Features - in addition to using HTML in your
  hyperbook, when the `allowDangerousHtml` option is enabled in your config.

  I also improved the appearance of custom links, by moving them to the
  footer on mobile devices.

## 0.13.1

### Patch Changes

- [`2bfe682`](https://github.com/openpatch/hyperbook/commit/2bfe6828e578399c405bf4fc52fb1845efe2fb6a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update packages

## 0.13.0

### Minor Changes

- [`c500196`](https://github.com/openpatch/hyperbook/commit/c500196fe68bd9af55086fd16f74b202f53b23ec) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add elements to vfile. In the future this can be used only include elements which are needed for a given page.

## 0.12.1

### Patch Changes

- [`4a3a21f`](https://github.com/openpatch/hyperbook/commit/4a3a21f40c0355c308e8dcb723234c0434aced23) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update dependencies

## 0.12.0

### Minor Changes

- [`90c99bd`](https://github.com/openpatch/hyperbook/commit/90c99bd0edc9ea8da5e1c6376e09d1977f881870) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add prev and next properties to pages. This will allow you to set the prev and next buttons to an individual page by using the absolute path to the page.

## 0.11.3

### Patch Changes

- [`d723aaf`](https://github.com/openpatch/hyperbook/commit/d723aafed2eab1ebef7eda5055ba59f2d4e16a9b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix fs module for windows. This should also fix the vscode extension on windows.

## 0.11.2

### Patch Changes

- [`5792288`](https://github.com/openpatch/hyperbook/commit/57922883e159929aba257f8411fd122f0e804daf) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix snippets not respecting whitespace

## 0.11.1

### Patch Changes

- [`cfdb112`](https://github.com/openpatch/hyperbook/commit/cfdb112f3c845db5607f681e4bb2ac521523d292) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix drawer in hyperbook-studio

## 0.11.0

### Minor Changes

- [`2e67754`](https://github.com/openpatch/hyperbook/commit/2e67754670a45ce19d4974c80294bff18713f433) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Disable caching, which caused problems. Enable the dev server to serve libraries aswell as individual book.

## 0.10.0

### Minor Changes

- [`9bb80bb`](https://github.com/openpatch/hyperbook/commit/9bb80bbd711a2ec11d84f2263c581d42e92fd7de) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Move to pure ESM packages

## 0.9.0

### Minor Changes

- [`ff0e867`](https://github.com/openpatch/hyperbook/commit/ff0e86788d967194d442026b49d23082960c66da) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve the build of hyperbooks and the generation of the toc.

## 0.8.1

### Patch Changes

- [`832678b`](https://github.com/openpatch/hyperbook/commit/832678b39f6a1a6e5cdd361c9c384d341762c09e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update packages

## 0.8.0

### Minor Changes

- [`511f497`](https://github.com/openpatch/hyperbook/commit/511f497e3e19c4294ddacb4e2b98cb47f35901d9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add single use templates. Every page can now be a template, where you can use all the helper functions defined in the snippets documentation (https://hyperbook.openpatch.org/elements/snippets#helpers). You only have to use the file extension `.md.hbs`.

### Patch Changes

- [`13bfad5`](https://github.com/openpatch/hyperbook/commit/13bfad58f5a16d2d54b4043ce855cf6c3bc397a0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix .md.hbs not in allowed file extensions.

## 0.7.5

### Patch Changes

- [`cf58c13`](https://github.com/openpatch/hyperbook/commit/cf58c13ca19aaba8e20e6e1cb27ab3ebbfb74d37) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update dependencies

## 0.7.4

### Patch Changes

- [`e581f06`](https://github.com/openpatch/hyperbook/commit/e581f06ddb5291528d46ba8c797f5cf8f54072e1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix bug index not found when no other sibling directories are present.

## 0.7.3

### Patch Changes

- [`17ad5eb`](https://github.com/openpatch/hyperbook/commit/17ad5eb263ce6c45a04482483d2efa3fc1697f76) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix extension did not find the .git folder.

## 0.7.2

### Patch Changes

- [`c6414c8`](https://github.com/openpatch/hyperbook/commit/c6414c8e4c32ec96143a8da4fe8fb0e611ec8c7a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - When getting the markdown content of a vfile, an empty string will be returned and a waring will be display on the console. This should lead to a better experience, when developing a hyperbook.

## 0.7.1

### Patch Changes

- [`6fa6eba`](https://github.com/openpatch/hyperbook/commit/6fa6eba7b6753ed434c3aa94c713bb9486189c1a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix rbase and rfile including .git in the path, which lead to files not found.

## 0.7.0

### Minor Changes

- [`ff21264`](https://github.com/openpatch/hyperbook/commit/ff2126432223b7abefd44c711c42c915ab839d94) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add helpers for accesing the root of your project. rbase64 and rfile work find you .git directory and work from there. In contrast base64 and file work relative to your hyperbook. So rbase64 and rfile are helpful, when working in a mono-repo.

## 0.6.3

### Patch Changes

- [`6e3fcd5`](https://github.com/openpatch/hyperbook/commit/6e3fcd5616af81f41fb1ff412066f94660ea5cfd) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Remove console.log statement

## 0.6.2

### Patch Changes

- [`1614352`](https://github.com/openpatch/hyperbook/commit/16143528449b1bfd2d70ab781df66f945b14f3ea) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix hyperbook not buidling when an unsupported file is present in the book or glossary folder.

## 0.6.1

### Patch Changes

- [`e4712b2`](https://github.com/openpatch/hyperbook/commit/e4712b20601a96e8e6c2c748a3bd3c9719a6d523) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix bug when no repo is defined.

- [`cad9962`](https://github.com/openpatch/hyperbook/commit/cad99629cae32de462f1145b082f6cc11cbf3cb3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix pages not in navigation

## 0.6.0

### Minor Changes

- [`56a42f6`](https://github.com/openpatch/hyperbook/commit/56a42f6a4b67de082fc90b812a248c5b7e004c31) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add ability to extract lines based on a regex.

## 0.5.0

### Minor Changes

- [`b134e02`](https://github.com/openpatch/hyperbook/commit/b134e027db1b11cbd0a7e46858dfa60b93c05653) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add more helpers for templates and snippets. See documentation of snippets for more details.

## 0.4.0

### Minor Changes

- [`0c58ad8`](https://github.com/openpatch/hyperbook/commit/0c58ad80c3c8b145868d2c0303d42478ec0a9978) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Implement use a virtual file system. This allow for an abstraction layer, which enables us to implement a template system.

- [`0c58ad8`](https://github.com/openpatch/hyperbook/commit/0c58ad80c3c8b145868d2c0303d42478ec0a9978) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add templates to Hyperbook. Templates allow for resuing a layout. See the documentation for more details.

## 0.3.0

### Minor Changes

- [`9298af0`](https://github.com/openpatch/hyperbook/commit/9298af040b16836c632e234f6ccbb61d67e1246d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add the snippet element. Snippets are helpful for making the handling of repeated blocks easiert. For example you can define a protect-block, which uses the same password across your hyperbook in a snippet. If you want to change the password, you can just change it in the snippet. See the documentation for snippets to get a more in detail view on snippets.

## 0.2.0

### Minor Changes

- [`104f2de`](https://github.com/openpatch/hyperbook/commit/104f2de6fa054ecadaf19811c5f8c3c560ca5a64) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Repo can now be configured. So you can customize the label of the edit button on a page and you can insert the current path anywhere in the link, by using "%path%" placeholder.

## 0.1.3

### Patch Changes

- [`40ec0fd`](https://github.com/openpatch/hyperbook/commit/40ec0fde2cbb2ef823bf11be2b2db365f8c37d9c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Empty section index pages now correctly link to the first non-empty subpage.

## 0.1.2

### Patch Changes

- [`af4964b`](https://github.com/openpatch/hyperbook/commit/af4964b7c1c12134a1d08f74d387e8b42844b4a5) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix hyperbook not building when glossary folder is not present.

## 0.1.1

### Patch Changes

- [`f906c50`](https://github.com/openpatch/hyperbook/commit/f906c5075ec26263f90fabfa2a8ad556619c86da) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - We fixed links to pages on a glossary page are not relative to book, but relative to the root of the hyperbook, which caused unresolved links.

## 0.1.0

### Minor Changes

- [#392](https://github.com/openpatch/hyperbook/pull/392) [`8d53899`](https://github.com/openpatch/hyperbook/commit/8d538999fc924f7b3e3115416cba4978c9589b68) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Extract core funcationality from platfrom web into separate packages. This helps us to support more platforms.

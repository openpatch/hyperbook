# @hyperbook/types

## 0.35.0

### Minor Changes

- [`a3e0c9e`](https://github.com/openpatch/hyperbook/commit/a3e0c9ee71f27e2b41d846195d9250b01cd92e43) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Codebude: new types `calliope` (Calliope mini), `blockflow` (sprites with the blocks of Scratch) and `assembler` (a mini PC). `layout="page"` shows the whole IDE with file tree, panels and editors, for one element or the whole book. `project="/folder"` takes a project from a folder of the book, and `asset-library="/folder"` offers readers pictures, sounds and other files that they can copy into their project.

## 0.34.0

### Minor Changes

- [`ea24247`](https://github.com/openpatch/hyperbook/commit/ea24247b7fac3bcc0a217d51a2d3a2889909da95) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - New element `codebude`: one IDE for Java, Python, websites, SQL, p5.js, Typst, OpenSCAD, PythonSCAD and EV3 robots. It runs in the browser, with hidden tests, drawings to copy and a debugger. A build takes along only the parts a book uses; with `cdn`, readers load them from a CDN.

  `hyperbook migrate --codebude` converts the other IDEs of a book to it. Readers keep their saved work.

- [`d308a73`](https://github.com/openpatch/hyperbook/commit/d308a73f5656f89e70b5e610b00fe5a74c9e0c21) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Codebude replaces the Online IDE, PyIDE, SQL IDE, Web IDE, p5, OpenSCAD and Typst directives. Run `hyperbook migrate --codebude --dry-run` to preview the conversion, then `hyperbook migrate --codebude` to update your book. Review any blocks the command could not convert before publishing. The old directives no longer render.

  The migration pins project IDs so Codebude can adopt readers' saved work. Changes readers made to examples generated from data templates do not carry over. See [Migrating to Codebude](https://hyperbook.openpatch.org/elements/codebude#in-place-of-the-other-ides) for details. PDF generation and Typst source downloads remain available.

## 0.33.0

### Minor Changes

- [`af1e3c7`](https://github.com/openpatch/hyperbook/commit/af1e3c703f9b10151bfeed8fbdbfe55454ca8074) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Books in several languages. List them in `hyperbook.json` (`"languages": ["en", "de"]`, the first being the source) and put a translation next to its page with the language before the extension: `setup.de.md` next to `setup.md`. The translation's frontmatter is merged over the page's and its text replaces the page's, so it keeps the page's index, permaid and scripts. A page made from data is translated with a data file of the same name (`api.de.md.json`) holding only the translated fields, merged over the page's data before the template runs; templates take their words from `templates/strings.json` and `templates/strings.de.json` through the new `{{t "key"}}` helper. Glossary entries, snippets and templates can be translated the same way, and `translations` in `hyperbook.json` holds the options that differ in a language.

  The source language is served as before and every other language below its code (`/de/setup`), with its own search index. A language menu leads to the same page in another language, pages link to each other with `hreflang`, and a page without a translation shows the source text with a notice (unless it has `translate: false`). A reader who opens a page of the source language is sent on to the language their browser prefers, unless they chose one in the menu before, which is remembered in their browser; `"detectLanguage": false` turns this off. `hyperbook dev` serves every language, `hyperbook render --language de` renders in one, and `hyperbook check` lists translations whose page changed since they were translated (`translationOf`), translations that do not say which version they translate, translation files without a page, and broken links in translations.

  Books in one language are built as before.

## 0.32.0

### Minor Changes

- [`4231a2c`](https://github.com/openpatch/hyperbook/commit/4231a2c96272d57c97f09f61740f88390f098af2) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The math fields of a multievent load MathLive and the Compute Engine as the
  new downloadable runtime `mathfield`, like the runtimes of the IDEs, Typst or
  pdf.js. The CLI and the VS Code extension ship without it; a build downloads
  it once, the first time a book with a math field is built, and books without
  math fields never do. `elements.mathfield.cdn` loads it from jsDelivr or an
  own server instead, Hyperbook Cloud serves it for the whole instance, and
  admins can choose its public CDN under Settings → Element runtimes. Of the
  Compute Engine package, only the browser build the math fields load is kept,
  5.8 MB instead of 19 MB.

## 0.31.0

### Minor Changes

- [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `hyperbook.json` has a new `exclude` setting: globs for files that must not be part of the built site, for example `["intern/**", "**/*.draft.*"]`. They are matched against the address a file would have in the site and apply to the files in `public/` and to everything in `book/` and `glossary/` that is not a page. The dev server does not serve such files either, and `hyperbook check` reports links that point at them.

- [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - New `::pdf[Title]{src="file.pdf"}` element: shows a PDF document on a page. pdf.js draws the pages in the browser, so documents also work on tablets and phones, and their text can be selected, searched and read aloud. `view` chooses between `pages` (all pages below each other, the default), `slides` (one page with previous/next, arrow keys, swipe and fullscreen), `thumb` (the first page beside title and download button), `embed` (the browser's own viewer) and `button` (only a download button). `pages="1-2"` limits the pages shown, `download="false"` hides the download button, `height` sets the height of `slides` and `embed`. The viewer is a downloadable element runtime like Typst or GeoGebra (`elements.pdf.cdn`), and Hyperbook Cloud can serve it for all books.

- [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `::pdf` builds Typst documents: `::pdf[Worksheet]{src="worksheet.typ"}` compiles the document into a PDF during the build and shows it like any other. `inputs="solution=true"` passes values to the document (each set of inputs is its own PDF). Documents are compiled with the official Typst compiler, which Hyperbook downloads and checks on first use; `typst.version` in `hyperbook.json` pins it (0.15.0 and newer are supported), `typst.packagePath` names a folder of the book's own packages (`@local/…`), and `typst.fontPath` a folder of fonts. `HYPERBOOK_TYPST_PACKAGE_PATH` adds packages shared by several books. The book's root is Typst's root, so imports and images work from anywhere in the book and nothing outside it is read. An unchanged document is not compiled again, a document with errors fails the build with Typst's message, and the dev server compiles documents as pages show them.

  **Behaviour change:** `.typ` files are no longer copied into the site. A page that offers one for download with `:download[…]{src="file.typ"}` still gets it; a plain Markdown link to a `.typ` file now breaks, and `hyperbook check` reports it. `:::typst` blocks are not affected.

## 0.30.0

### Minor Changes

- [`0a4ac64`](https://github.com/openpatch/hyperbook/commit/0a4ac646fd0c38f9e2d7e9d876837fd5fee222e0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Hyperbook Cloud no longer copies the element runtimes (Pyodide, Excalidraw, GeoGebra, ... — about 500 MB together) into every build of every book. It extracts them once per Hyperbook version and serves them to every book at `/_hyperbook/assets/<version>/`, with a year of immutable caching. Books whose `elements.*.cdn` is unset or `true` link there instead of a public CDN; `false` (a local copy) and custom URLs keep their meaning. Under Settings → Element runtimes, admins choose per element whether books load its runtime from the instance or from the element's public CDN. Hosts other than Hyperbook Cloud get the same mechanism through `HYPERBOOK_SHARED_ASSETS_BASE` and `HYPERBOOK_CDN_ELEMENTS`; builds without them are unchanged. The build sandbox also keeps an asset cache between builds now, so books that ask for local runtimes are not unpacked again for every build.

## 0.29.0

### Minor Changes

- [#1219](https://github.com/openpatch/hyperbook/pull/1219) [`436ee13`](https://github.com/openpatch/hyperbook/commit/436ee131e2784f83be3cafd7e3c7d7f9274bf6e7) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Books connect to the new Hyperbook Cloud. A book the platform hosts gets `"cloud": { "sameOrigin": true }` and logs students in with a cookie on its own address; a book hosted elsewhere sets `cloud.url` to its address on the platform (for example `https://physics.example.page`) and uses a token. The login form has a "shared device" option, a scanned QR code logs a student in directly, and a teacher's read-only view of a student's work is recognized from the platform's session instead of a token's contents. A refused save (403) no longer logs the student out. The API of the previous, retired cloud server is no longer supported.

## 0.28.0

### Minor Changes

- [#1200](https://github.com/openpatch/hyperbook/pull/1200) [`7eedebc`](https://github.com/openpatch/hyperbook/commit/7eedebc17c42ea4d27d643261698e5df5818acec) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Keep the Markdown npm package and the VS Code extension small by leaving out large element runtimes.

  The Markdown package no longer includes any of the eight large element runtimes; it keeps their integration scripts and styles. With `cdn: true`, Blockflow now loads from `blockflow.openpatch.org` and Excalidraw from its own packages on UNPKG. OpenSCAD, Online IDE and SQL IDE use independent, pinned releases on `cdn.openpatch.org`. Their owning repositories publish immutable runtime files to Cloudflare R2, and Hyperbook verifies the public CDN files before publishing a release.

  PyIDE now uses Pyodide's versioned jsDelivr CDN by default because its full local distribution is very large. Builds and asset prefetching skip downloading this runtime unless `elements.pyide.cdn` is explicitly `false`. Set it to `false` for self-hosted and offline books, and prefetch the runtime before an offline build. The documentation explains this default and how to cache runtime downloads in CI and assets on your hosting service.

  The VS Code extension no longer includes any of the eight large runtimes. Its preview resolves them like a Hyperbook build: elements with a `cdn` setting load from that CDN, and the others use the runtimes in the Hyperbook CLI's asset cache, which the extension now shares. Runtimes that are not downloaded yet load from their default CDN, and the preview offers to download them. The new commands "Download Element Runtimes..." and "Download All Element Runtimes" work like `hyperbook assets fetch` and `hyperbook assets fetch --all`.

  `@hyperbook/fs` now provides `AssetManager` and `assetCacheDir`, which the CLI and the VS Code extension share. `@hyperbook/types` exports `elementRuntimeFiles`, the files that show an element's runtime is available locally.

  The built Markdown ESM package also supports direct Node imports while remaining compatible with the CLI and extension bundles.

## 0.27.0

### Minor Changes

- [`9e24572`](https://github.com/openpatch/hyperbook/commit/9e24572f9b752cc2ac7d57d9c8acf459d8a1afb9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add per-element `cdn` settings under `elements` in hyperbook.json for Blockflow, Online IDE, SQL IDE, Excalidraw, OpenSCAD, GeoGebra, PyIDE and Typst. Set `cdn: true` to use the default versioned CDN or provide an HTTP(S) base URL for custom hosting. Local assets remain the default; builds, incremental previews and project asset prefetching skip local runtime bundles for CDN-enabled elements while retaining their small integration files.

## 0.26.0

### Minor Changes

- [`f81850c`](https://github.com/openpatch/hyperbook/commit/f81850cb70207b681a3f59a92fdc8a3a065049dd) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The `onlineide` element takes an `outputWidth` attribute (for example `outputWidth="60%"`) that sets the width of the output panel next to the editor. It can also be set for the whole book under `elements.onlineide.outputWidth`.

## 0.25.1

### Patch Changes

- [`faa4cdf`](https://github.com/openpatch/hyperbook/commit/faa4cdf8bd54cc324c28c1dcdb5fa69b8347ed9e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add grouped, navigation-ordered password lists with inferred and explicit
  solution labels, making it possible to generate learner-facing solution pages
  from protected blocks.

## 0.25.0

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

## 0.24.0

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

## 0.23.2

### Patch Changes

- [#1153](https://github.com/openpatch/hyperbook/pull/1153) [`20de8fe`](https://github.com/openpatch/hyperbook/commit/20de8fe89fdb753246c8f15b713a40b6f3682b1f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix `mailto:` and `tel:` links in markdown. `makeUrl` only passed through URLs
  containing `://` or starting with `data:`, so `[Write us](mailto:a@b.c)` was
  resolved against the base path and became `href="/mailto:a@b.c"`. Any URL with
  a scheme is now passed through untouched.

- [#1153](https://github.com/openpatch/hyperbook/pull/1153) [`20de8fe`](https://github.com/openpatch/hyperbook/commit/20de8fe89fdb753246c8f15b713a40b6f3682b1f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add `elements.emoji.style`. Emojis are drawn by the reader's operating system,
  so the same emoji looks different on Windows, macOS, Android and Linux. Setting
  the style to `twemoji` replaces them with Twemoji images at build time, so a
  hyperbook looks the same on every platform. This covers emojis in the content
  as well as icons from the config, leaves code untouched, and only copies the
  emojis a book actually uses into its output. The default stays `native`.

## 0.23.1

### Patch Changes

- [`8c766ec`](https://github.com/openpatch/hyperbook/commit/8c766ec08e154114dc2b1bd5103eda7b29948c5e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **dev**: The dev server now tracks which files each page inlines, so a change rebuilds exactly the pages that used it.

  Editing a file referenced by a directive's `src=` attribute previously reloaded the browser without rebuilding anything, so the page came back showing the old content — and for a file under `book/` nothing happened at all. Snippets and templates are now mapped to the pages that use them instead of forcing a full rebuild of the book.

  Two related fixes: renaming a page or changing its order rebuilds every page, because the navigation is baked into all of them and the rest were left showing the old title; and the search index is regenerated after an incremental build instead of going stale until the next full build.

## 0.23.0

### Minor Changes

- [`dcff5a6`](https://github.com/openpatch/hyperbook/commit/dcff5a6f67fe9536f7a039f89b272c13a9c4bf73) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Show version of hyperbook

## 0.22.1

### Patch Changes

- [`3d77fd8`](https://github.com/openpatch/hyperbook/commit/3d77fd83942ccb9e8fe7fae86b03689ee739bae0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - sqlide and onlineide now using the dexie store.

## 0.22.0

### Minor Changes

- [`4b64ec3`](https://github.com/openpatch/hyperbook/commit/4b64ec3be33fcda363e5cc724adcfadfc3c42649) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add hyperbook cloud support.

## 0.21.0

### Minor Changes

- [`78a5ff3`](https://github.com/openpatch/hyperbook/commit/78a5ff37534742ee79f2f7422914d4a091a805f6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Use local files for online-ide and for sql-ide.

## 0.20.0

### Minor Changes

- [`a51613f`](https://github.com/openpatch/hyperbook/commit/a51613fe7a8a0ac2b8f521bdae1405e18193f62f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add new `navigation` field for pages and sections, and improve styling coherence.

## 0.19.0

### Minor Changes

- [`8f3efe1`](https://github.com/openpatch/hyperbook/commit/8f3efe19ff44fde0b174cc50c0904b8bd09b753f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add `title` as an alternative to `name` in page and section frontmatter for better compatibility with other documentation tools like MkDocs. When both are present, `name` takes precedence.

### Patch Changes

- [`6fb2e9a`](https://github.com/openpatch/hyperbook/commit/6fb2e9a117ed251aeacbe16ffb3cae3d838bbf27) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix various typos and bugs:
  - Fix "Buildung" typo in build progress messages (should be "Building")
  - Fix "lanuage" typo in error message (should be "language")
  - Fix incorrect MIME type "plain/text" to "text/plain" in dev server
  - Fix "aspectRation" typo to "aspectRatio" in types and VSCode schema
  - Fix CSS property "aspectRatio:" to "aspect-ratio:" in embed directive
  - Fix incorrect repository URL in README (openpath → openpatch)
  - Update minimum Node.js version from 12.22.0 to 18

## 0.18.0

### Minor Changes

- [#1023](https://github.com/openpatch/hyperbook/pull/1023) [`ffe7e4b`](https://github.com/openpatch/hyperbook/commit/ffe7e4b037b6d50e13e52d555e81a599e0ab3bb7) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add llms.txt file generation feature. When the `llms` property is set to `true` in hyperbook.json, a `llms.txt` file will be generated during build that combines all markdown files in order. The file includes the book name and version in the header. Pages and sections with `hide: true` are automatically excluded from the generated file.

## 0.17.0

### Minor Changes

- [#1017](https://github.com/openpatch/hyperbook/pull/1017) [`ae25b60`](https://github.com/openpatch/hyperbook/commit/ae25b605ab2b4945c62d4d9e83955af57fa50b00) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add page layout options with automatic iframe detection

  - Added three layout options: default, wide, and standalone
  - Wide layout provides full-width content with drawer-only navigation, ideal for tables, galleries, and code examples
  - Standalone layout displays content only (no header, sidebar, footer) for clean iframe embedding
  - Standalone mode can be activated via frontmatter (`layout: standalone`), URL parameter (`?standalone=true`), or automatic iframe detection
  - Automatically hides TOC toggle and QR code buttons when in standalone mode
  - Zero-configuration embedding: pages automatically switch to standalone mode when embedded in iframes
  - Added comprehensive documentation in Advanced Features section with usage examples and demos
  - All changes are backward compatible with existing pages

## 0.16.0

### Minor Changes

- [#1011](https://github.com/openpatch/hyperbook/pull/1011) [`f6f1b25`](https://github.com/openpatch/hyperbook/commit/f6f1b25f7a07e2cfcd8c2cfeb1807788aaa6c307) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Vastly improved learningmap element

## 0.15.2

### Patch Changes

- [`29a1464`](https://github.com/openpatch/hyperbook/commit/29a146441bf28fe85c2e755c7119da1a7d39340e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix toc and qrcode configurations not working correct.

## 0.15.1

### Patch Changes

- [`c18ba75`](https://github.com/openpatch/hyperbook/commit/c18ba75d415e3d23eb1fafb7ebe69eac082457e0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix colons in headings not working. Fix spaces in filenames causing trouble. Add option to disable code highlighting and copy button for inline code blocks.

## 0.15.0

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

## 0.14.0

### Minor Changes

- [`b5a41e0`](https://github.com/openpatch/hyperbook/commit/b5a41e00a014a77dd13a5e8d13009c5c2462cb15) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - - Save every state of the hyperbook and make it available for download. To enable this feature, set `importExport` to `true` in the configuration file. The buttons for importing and exporting will be at the bottom of the page. The state of the hyperbook will be saved as a JSON file. The file can be imported again to restore the state of the hyperbook.
  - The code of the editor for the elements P5, Pyide, ABC-Music can now be copied, download or resetted.

## 0.13.0

### Minor Changes

- [`cd6535e`](https://github.com/openpatch/hyperbook/commit/cd6535e236f8ae64b28003dd196f37413a50e5a3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add trailingSlash back

## 0.12.0

### Minor Changes

- [#907](https://github.com/openpatch/hyperbook/pull/907) [`eaeaf29`](https://github.com/openpatch/hyperbook/commit/eaeaf293532494607385f4e8d927ffb3716dcc6f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add option to enable search. Just set the search key to true in your hyperbook config and a search icon will be visible in the top right hand corner.

## 0.11.0

### Minor Changes

- [`d9f0b71`](https://github.com/openpatch/hyperbook/commit/d9f0b711775195fc56d9706dc196edf577591b2e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Allow permaids to be set in the frontmatter of a page. The permaids can be use in links and in the frontmatter for next and prev. See the page configuration documentation for details. All pages with permaids are available at /@/[permaid].

## 0.10.0

### Minor Changes

- [#894](https://github.com/openpatch/hyperbook/pull/894) [`8536870`](https://github.com/openpatch/hyperbook/commit/8536870623eb21bfaeffc0c65022584c26ea75c9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - add option to show a qr code to the current page

## 0.9.0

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

## 0.8.1

### Patch Changes

- [`4a3a21f`](https://github.com/openpatch/hyperbook/commit/4a3a21f40c0355c308e8dcb723234c0434aced23) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update dependencies

## 0.8.0

### Minor Changes

- [`90c99bd`](https://github.com/openpatch/hyperbook/commit/90c99bd0edc9ea8da5e1c6376e09d1977f881870) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add prev and next properties to pages. This will allow you to set the prev and next buttons to an individual page by using the absolute path to the page.

## 0.7.0

### Minor Changes

- [`9bb80bb`](https://github.com/openpatch/hyperbook/commit/9bb80bbd711a2ec11d84f2263c581d42e92fd7de) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Move to pure ESM packages

## 0.6.1

### Patch Changes

- [`832678b`](https://github.com/openpatch/hyperbook/commit/832678b39f6a1a6e5cdd361c9c384d341762c09e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update packages

## 0.6.0

### Minor Changes

- [`4221fe1`](https://github.com/openpatch/hyperbook/commit/4221fe145a6dfffd9f97459fa2d2694da4b5d78e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - add global configuration options for onlineide and sqlide

## 0.5.0

### Minor Changes

- [`104f2de`](https://github.com/openpatch/hyperbook/commit/104f2de6fa054ecadaf19811c5f8c3c560ca5a64) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Repo can now be configured. So you can customize the label of the edit button on a page and you can insert the current path anywhere in the link, by using "%path%" placeholder.

## 0.4.0

### Minor Changes

- [#392](https://github.com/openpatch/hyperbook/pull/392) [`8d53899`](https://github.com/openpatch/hyperbook/commit/8d538999fc924f7b3e3115416cba4978c9589b68) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Extract core funcationality from platfrom web into separate packages. This helps us to support more platforms.

## 0.3.0

### Minor Changes

- [#371](https://github.com/openpatch/hyperbook/pull/371) [`5a287b2`](https://github.com/openpatch/hyperbook/commit/5a287b25a24c027f65c7b2817f180c1ec395dff9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - # Introducing Hyperlibrary

  A Hyperlibrary is a way to connect multiple Hyperbooks and Hyperlibraries with
  each other. Hyperlibraries are a super flexible way to develop connected
  Hyperbooks.

  A Hyperlibrary is nothing more than a `hyperlibrary.json` files.
  Here is an example for connecting different versions.

  ```json
  {
    "name": "Versions",
    "library": [
      { "src": "v1", "name": "1.0.0", "basePath": "v1" },
      { "src": "v2", "name": "2.0.0", "basePath": "/" }
    ]
  }
  ```

  The folder structure in this case would look like this:

  ```bas
  documention
  | v1
  | | ...
  | | hyperbook.json
  | v2
  | | ...
  | | hyperbook.json
  | hyperlibrary.json
  ```

  As for a Hyperbook, you also have to run the `hyperbook setup` first.
  Afterwards you can use the `hyperbook build` command for building your
  Hyperlibrary.

  The `hyperbook dev` command is not supported with this release. As a workaround you have to start the Hyperbooks as standalones. For example

  ```bash
  user ~/documention $ cd v1
  user ~/v1 $ npx hyperbook dev
  ```

  # CLI Changes
  - `hyperbook setup` does not download the template any more from the GitHub repo, but bundles it. This should decrease bandwidth and improve setup speed.
  - `hyperbook build` and `hyperbook setup` received new command line outputs. This was necessary for not getting lost when using the CLI with a Hyperlibrary.

## 0.2.0

### Minor Changes

- [#363](https://github.com/openpatch/hyperbook/pull/363) [`5ca2ccf`](https://github.com/openpatch/hyperbook/commit/5ca2ccfec72a841ec9c4e43a03ceb2be68710541) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add custom links support. Custom links can now be configured in your `hyperbook.json`. See the book configuration documentation for more information on how to set them up.

## 0.1.0

### Minor Changes

- [#326](https://github.com/openpatch/hyperbook/pull/326) [`9472583`](https://github.com/openpatch/hyperbook/commit/947258359e33a39362c070f6c7128f214a79c4c5) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add configuration options to the hyperbook.json for the element bookmarks and excalidraw.

## 0.0.1

### Patch Changes

- [#316](https://github.com/openpatch/hyperbook/pull/316) [`cedb551`](https://github.com/openpatch/hyperbook/commit/cedb55191fd025b5a214df406a53cbab5d1b1bc1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Extract Hyperbook types into a separate package

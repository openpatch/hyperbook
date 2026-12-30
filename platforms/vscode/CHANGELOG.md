# @hyperbook/vscode-extension

## 0.62.4

### Patch Changes

- [`6dc4e27`](https://github.com/openpatch/hyperbook/commit/6dc4e27d5cf1cf5785770d2420a634358243e198) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Links, bold text and the icon of an alert can be read in every colour, in light and dark mode. In code, comments of the dark theme and parameters of the light theme have more contrast.
- Updated dependencies [[`6dc4e27`](https://github.com/openpatch/hyperbook/commit/6dc4e27d5cf1cf5785770d2420a634358243e198)]:
  - @hyperbook/markdown@0.103.4

## 0.62.3

### Patch Changes

- [`af04dd0`](https://github.com/openpatch/hyperbook/commit/af04dd09e0956504ea0e6744c9991a15c08b9a35) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - In dark mode, text on brand-coloured buttons of Codebude, tiles, the share dialog and the account menu can be read, also in books whose `brandDark` and `brandText` are the same colour.

  `/` can be typed in Codebude's editor. It opened the search of the book instead.

- Updated dependencies [[`af04dd0`](https://github.com/openpatch/hyperbook/commit/af04dd09e0956504ea0e6744c9991a15c08b9a35)]:
  - @hyperbook/markdown@0.103.3

## 0.62.2

### Patch Changes

- [`0da3390`](https://github.com/openpatch/hyperbook/commit/0da3390a3d4921497d8c952e061580ef9883247e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Codebude with `layout="page"` has buttons to open and export a project as a ZIP file, to start over and for full screen. It no longer has a grey frame, which came from the style of the navigation.
- Updated dependencies [[`0da3390`](https://github.com/openpatch/hyperbook/commit/0da3390a3d4921497d8c952e061580ef9883247e)]:
  - @hyperbook/markdown@0.103.2

## 0.62.1

### Patch Changes

- [`bea221a`](https://github.com/openpatch/hyperbook/commit/bea221a8b69cffe2109fa43783cfc54f3dbb456a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Pages no longer scroll sideways on phones because of long web addresses, long inline code, wide formulas, embeds with a fixed width, or quiz fields with long answers. The address in the consent box of an embed stays inside the box.

  Codebude 0.4.2: assembler, EV3, Blockflow and Calliope mini are readable in dark mode.

- Updated dependencies [[`bea221a`](https://github.com/openpatch/hyperbook/commit/bea221a8b69cffe2109fa43783cfc54f3dbb456a)]:
  - @hyperbook/markdown@0.103.1

## 0.62.0

### Minor Changes

- [`a3e0c9e`](https://github.com/openpatch/hyperbook/commit/a3e0c9ee71f27e2b41d846195d9250b01cd92e43) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Codebude: new types `calliope` (Calliope mini), `blockflow` (sprites with the blocks of Scratch) and `assembler` (a mini PC). `layout="page"` shows the whole IDE with file tree, panels and editors, for one element or the whole book. `project="/folder"` takes a project from a folder of the book, and `asset-library="/folder"` offers readers pictures, sounds and other files that they can copy into their project.

### Patch Changes

- [`e5c102f`](https://github.com/openpatch/hyperbook/commit/e5c102f178f35f9b54ba10eaa2ee581041b48895) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Codebude is no longer cut off on screens between 760 and 792 pixels wide.
- Updated dependencies [[`e5c102f`](https://github.com/openpatch/hyperbook/commit/e5c102f178f35f9b54ba10eaa2ee581041b48895), [`a3e0c9e`](https://github.com/openpatch/hyperbook/commit/a3e0c9ee71f27e2b41d846195d9250b01cd92e43)]:
  - @hyperbook/markdown@0.103.0
  - create-hyperbook@0.4.12
  - @hyperbook/fs@0.33.0

## 0.61.2

### Patch Changes

- Updated dependencies [[`eda1beb`](https://github.com/openpatch/hyperbook/commit/eda1beb4748a1f0184474f35295bd876921b9791)]:
  - @hyperbook/markdown@0.102.2

## 0.61.1

### Patch Changes

- Updated dependencies [[`964b803`](https://github.com/openpatch/hyperbook/commit/964b803031a4ea0594c34e1271f00aa13e8a12d0)]:
  - @hyperbook/markdown@0.102.1

## 0.61.0

### Minor Changes

- [`ea24247`](https://github.com/openpatch/hyperbook/commit/ea24247b7fac3bcc0a217d51a2d3a2889909da95) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - New element `codebude`: one IDE for Java, Python, websites, SQL, p5.js, Typst, OpenSCAD, PythonSCAD and EV3 robots. It runs in the browser, with hidden tests, drawings to copy and a debugger. A build takes along only the parts a book uses; with `cdn`, readers load them from a CDN.

  `hyperbook migrate --codebude` converts the other IDEs of a book to it. Readers keep their saved work.

- [`d308a73`](https://github.com/openpatch/hyperbook/commit/d308a73f5656f89e70b5e610b00fe5a74c9e0c21) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Codebude replaces the Online IDE, PyIDE, SQL IDE, Web IDE, p5, OpenSCAD and Typst directives. Run `hyperbook migrate --codebude --dry-run` to preview the conversion, then `hyperbook migrate --codebude` to update your book. Review any blocks the command could not convert before publishing. The old directives no longer render.

  The migration pins project IDs so Codebude can adopt readers' saved work. Changes readers made to examples generated from data templates do not carry over. See [Migrating to Codebude](https://hyperbook.openpatch.org/elements/codebude#in-place-of-the-other-ides) for details. PDF generation and Typst source downloads remain available.

### Patch Changes

- Updated dependencies [[`ea24247`](https://github.com/openpatch/hyperbook/commit/ea24247b7fac3bcc0a217d51a2d3a2889909da95), [`bbe02b0`](https://github.com/openpatch/hyperbook/commit/bbe02b029d1930d4e40b003863620a8d77a12e39), [`d308a73`](https://github.com/openpatch/hyperbook/commit/d308a73f5656f89e70b5e610b00fe5a74c9e0c21), [`900a68d`](https://github.com/openpatch/hyperbook/commit/900a68d904f8da43ab8a4348a53681c0834a2a94)]:
  - @hyperbook/markdown@0.102.0
  - @hyperbook/fs@0.33.0
  - create-hyperbook@0.4.11

## 0.60.10

### Patch Changes

- Updated dependencies [[`02da205`](https://github.com/openpatch/hyperbook/commit/02da2055a9c35ce528071e4d99e32b7c845ae706)]:
  - @hyperbook/markdown@0.101.3

## 0.60.9

### Patch Changes

- Updated dependencies [[`59a8661`](https://github.com/openpatch/hyperbook/commit/59a86613e2aa8a75f97d9615e8b0802824de5ae9)]:
  - @hyperbook/markdown@0.101.2

## 0.60.8

### Patch Changes

- Updated dependencies [[`a82677f`](https://github.com/openpatch/hyperbook/commit/a82677ffba33161b2eb3f21865d9f086a0670f05)]:
  - @hyperbook/markdown@0.101.1

## 0.60.7

### Patch Changes

- Updated dependencies [[`f7ca2f0`](https://github.com/openpatch/hyperbook/commit/f7ca2f0ef08e1ca9e7ab82b8e913ab427022150c), [`94ea113`](https://github.com/openpatch/hyperbook/commit/94ea1133689e216100b8ae7d6e474547b494d7e7)]:
  - @hyperbook/markdown@0.101.0

## 0.60.6

### Patch Changes

- Updated dependencies [[`c212429`](https://github.com/openpatch/hyperbook/commit/c2124294a66c493b9510032a930242a748d9eafa)]:
  - @hyperbook/markdown@0.100.5

## 0.60.5

### Patch Changes

- Updated dependencies [[`a4645d7`](https://github.com/openpatch/hyperbook/commit/a4645d7c922730d5889449b5ed24363439348a9d), [`b436bfa`](https://github.com/openpatch/hyperbook/commit/b436bfa3ce53f3249c1560e0d55e82e8ec3a1a8a), [`b436bfa`](https://github.com/openpatch/hyperbook/commit/b436bfa3ce53f3249c1560e0d55e82e8ec3a1a8a)]:
  - @hyperbook/markdown@0.100.4

## 0.60.4

### Patch Changes

- Updated dependencies [[`127e3fe`](https://github.com/openpatch/hyperbook/commit/127e3fe29407e64b4cbde0609e6e79b715f9cf17), [`0935060`](https://github.com/openpatch/hyperbook/commit/093506062ce0439a252c4b6391f1a8d18f77fb47), [`c28665d`](https://github.com/openpatch/hyperbook/commit/c28665dd5453abf76d8525279c0b57b5dc986a6b)]:
  - @hyperbook/markdown@0.100.3

## 0.60.3

### Patch Changes

- Updated dependencies [[`ff2734e`](https://github.com/openpatch/hyperbook/commit/ff2734ef08de37993eb3e654256792f5581b142b)]:
  - @hyperbook/markdown@0.100.2

## 0.60.2

### Patch Changes

- Updated dependencies [[`92bfd91`](https://github.com/openpatch/hyperbook/commit/92bfd91818564dcbfd9013d7a19510c82cb36e9d)]:
  - @hyperbook/markdown@0.100.1

## 0.60.1

### Patch Changes

- Updated dependencies [[`3a6f502`](https://github.com/openpatch/hyperbook/commit/3a6f502b553ed20564d5af3663cfe696d24691aa), [`17b4797`](https://github.com/openpatch/hyperbook/commit/17b47975b2c40f6f88bb78bfac024ddcdebffb33)]:
  - @hyperbook/markdown@0.100.0

## 0.60.0

### Minor Changes

- [`af1e3c7`](https://github.com/openpatch/hyperbook/commit/af1e3c703f9b10151bfeed8fbdbfe55454ca8074) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Books in several languages. List them in `hyperbook.json` (`"languages": ["en", "de"]`, the first being the source) and put a translation next to its page with the language before the extension: `setup.de.md` next to `setup.md`. The translation's frontmatter is merged over the page's and its text replaces the page's, so it keeps the page's index, permaid and scripts. A page made from data is translated with a data file of the same name (`api.de.md.json`) holding only the translated fields, merged over the page's data before the template runs; templates take their words from `templates/strings.json` and `templates/strings.de.json` through the new `{{t "key"}}` helper. Glossary entries, snippets and templates can be translated the same way, and `translations` in `hyperbook.json` holds the options that differ in a language.

  The source language is served as before and every other language below its code (`/de/setup`), with its own search index. A language menu leads to the same page in another language, pages link to each other with `hreflang`, and a page without a translation shows the source text with a notice (unless it has `translate: false`). A reader who opens a page of the source language is sent on to the language their browser prefers, unless they chose one in the menu before, which is remembered in their browser; `"detectLanguage": false` turns this off. `hyperbook dev` serves every language, `hyperbook render --language de` renders in one, and `hyperbook check` lists translations whose page changed since they were translated (`translationOf`), translations that do not say which version they translate, translation files without a page, and broken links in translations.

  Books in one language are built as before.

### Patch Changes

- Updated dependencies [[`af1e3c7`](https://github.com/openpatch/hyperbook/commit/af1e3c703f9b10151bfeed8fbdbfe55454ca8074), [`c7f00b4`](https://github.com/openpatch/hyperbook/commit/c7f00b4457238d85f3ce5692af392d45c8a368f5)]:
  - @hyperbook/fs@0.32.0
  - @hyperbook/markdown@0.99.0
  - create-hyperbook@0.4.10

## 0.59.10

### Patch Changes

- Updated dependencies [[`046a147`](https://github.com/openpatch/hyperbook/commit/046a147cf24e708cd446a91edf1985355c126849)]:
  - @hyperbook/markdown@0.98.1

## 0.59.9

### Patch Changes

- [`4231a2c`](https://github.com/openpatch/hyperbook/commit/4231a2c96272d57c97f09f61740f88390f098af2) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The math fields of a multievent load MathLive and the Compute Engine as the
  new downloadable runtime `mathfield`, like the runtimes of the IDEs, Typst or
  pdf.js. The CLI and the VS Code extension ship without it; a build downloads
  it once, the first time a book with a math field is built, and books without
  math fields never do. `elements.mathfield.cdn` loads it from jsDelivr or an
  own server instead, Hyperbook Cloud serves it for the whole instance, and
  admins can choose its public CDN under Settings → Element runtimes. Of the
  Compute Engine package, only the browser build the math fields load is kept,
  5.8 MB instead of 19 MB.
- Updated dependencies [[`bf17172`](https://github.com/openpatch/hyperbook/commit/bf1717232983b6e8d562ad67accb2416641bf733), [`bf17172`](https://github.com/openpatch/hyperbook/commit/bf1717232983b6e8d562ad67accb2416641bf733), [`ae6f8ef`](https://github.com/openpatch/hyperbook/commit/ae6f8efce3d9cf494838c45310e89f4d5e2ee469)]:
  - @hyperbook/markdown@0.98.0
  - create-hyperbook@0.4.9
  - @hyperbook/fs@0.31.1

## 0.59.8

### Patch Changes

- Updated dependencies [[`65c033c`](https://github.com/openpatch/hyperbook/commit/65c033c023feaa7be7a07f98cc906d77e03f892c), [`b0f37ae`](https://github.com/openpatch/hyperbook/commit/b0f37ae2c23c3484ef46d2d9e6b71b5a5abc8420), [`d4aae39`](https://github.com/openpatch/hyperbook/commit/d4aae39d303a8641ade53dc5e79bca380c60228e), [`afc2639`](https://github.com/openpatch/hyperbook/commit/afc263901d3d94ca6b4a2e42035e5b0ada5f78e2), [`3f54a6b`](https://github.com/openpatch/hyperbook/commit/3f54a6bfecfc00d968c07fe7778e0e97397f1464), [`3f54a6b`](https://github.com/openpatch/hyperbook/commit/3f54a6bfecfc00d968c07fe7778e0e97397f1464), [`c19ec9c`](https://github.com/openpatch/hyperbook/commit/c19ec9cf7226217a28eb095b4e195ba2dcc29361), [`d7775f6`](https://github.com/openpatch/hyperbook/commit/d7775f644c4060fdc78fb492195554b18f511353), [`258bdfd`](https://github.com/openpatch/hyperbook/commit/258bdfd4d485eec663a84b7515204fa65b2d5bfb), [`ecbc339`](https://github.com/openpatch/hyperbook/commit/ecbc3392b6fc25a69855475696a8109a205e4c46), [`58bc5e8`](https://github.com/openpatch/hyperbook/commit/58bc5e8cba57a69902fa93ca3103489ec6680445)]:
  - @hyperbook/markdown@0.97.0
  - @hyperbook/fs@0.31.1

## 0.59.7

### Patch Changes

- Updated dependencies [[`b1900bd`](https://github.com/openpatch/hyperbook/commit/b1900bd6f1024c91a5e16970a0d4b17035cde352), [`1386cd2`](https://github.com/openpatch/hyperbook/commit/1386cd20dc279ddeac7462fe2663be1001af2c4d)]:
  - @hyperbook/markdown@0.96.1

## 0.59.6

### Patch Changes

- [`281201e`](https://github.com/openpatch/hyperbook/commit/281201e8d964cfca9bd9fb241c2e247d6bfbd6c3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The editors know the new `dock` attribute. In the Cloud editor, completion and hover help offer `dock` on `pyide`, `webide`, `p5`, `openscad`, `typst`, `onlineide`, `sqlide`, `excalidraw`, `textinput`, `struktolab`, `blockflow-editor` and `jmp`, and the AI assistant knows it too: a `dock` topic in its documentation and a line in each of these elements' docs tell it when to use it. The VS Code extension has a docked variant of each of their snippets: `:pyide-dock`, `:webide-dock`, `:p5-dock`, `:openscad-dock`, `:typst-dock`, `:onlineide-dock`, `:sqlide-dock`, `:excalidraw-dock`, `:textinput-dock`, `:struktolab-dock`, `:blockflow-editor-dock` and `:jmp-dock`.
- Updated dependencies [[`91b7241`](https://github.com/openpatch/hyperbook/commit/91b72413b86c90561e16f9777a0bbd74e610cce4)]:
  - @hyperbook/markdown@0.96.0

## 0.59.5

### Patch Changes

- [`3da8ce6`](https://github.com/openpatch/hyperbook/commit/3da8ce66373c70a1713fd7c92697615b4c325fc0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Snippets for every element: new ones for `struktolab` (`:struktolab`, and `:struktolab-code` for Java, Python or JavaScript with `hideCode`), `pyide`, `typst`, `openscad`, `pdf`, `bitflow`, `tile`, `file`, `passwordlist`, `scratchblock`, `blockflow-player`, `blockflow-editor`, `step` and `kirimoto`. Fixed snippets: `:sqlide` inserted an online IDE; `:onlineide`, `:sqlide` and `:webide` start with their code fence (`java Main.java, `mysql Statements.sql, ```html); `:qr` offers its sizes again; `:embed` no longer puts a `#` before the address; `:excalidraw` drops `center`, which the element does not have.

  Every element's attributes are highlighted, whatever their name — before, only a few listed ones per element were, and some of those (`url` on the IDEs) no longer exist — including flags like `hideCode` or `readonly`, numbers with units and unquoted values.

- Updated dependencies [[`6a640c1`](https://github.com/openpatch/hyperbook/commit/6a640c18eef0c10930cb4cf0a6eb868c3623d7d1)]:
  - @hyperbook/markdown@0.95.0

## 0.59.4

### Patch Changes

- Updated dependencies [[`7e1f6db`](https://github.com/openpatch/hyperbook/commit/7e1f6db25968503bb828037df4bfc61738546cc6)]:
  - @hyperbook/markdown@0.94.2

## 0.59.3

### Patch Changes

- Updated dependencies [[`044e3d9`](https://github.com/openpatch/hyperbook/commit/044e3d9cdf0605b4b70a3f0f11ab8418e41ee373)]:
  - @hyperbook/markdown@0.94.1

## 0.59.2

### Patch Changes

- Updated dependencies [[`34f3d92`](https://github.com/openpatch/hyperbook/commit/34f3d92a3e1ff23fa2b213062e2703396f5376cf), [`87e7061`](https://github.com/openpatch/hyperbook/commit/87e7061ab55fa954942be3563fb8467313f413c2), [`18f5e28`](https://github.com/openpatch/hyperbook/commit/18f5e2895379936702e4226a27480aa5952e3394)]:
  - @hyperbook/markdown@0.94.0

## 0.59.1

### Patch Changes

- Updated dependencies [[`44379a9`](https://github.com/openpatch/hyperbook/commit/44379a9b47cfbc95831633c3338b251ecbf6e6e2)]:
  - @hyperbook/markdown@0.93.1

## 0.59.0

### Minor Changes

- [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - New `::pdf[Title]{src="file.pdf"}` element: shows a PDF document on a page. pdf.js draws the pages in the browser, so documents also work on tablets and phones, and their text can be selected, searched and read aloud. `view` chooses between `pages` (all pages below each other, the default), `slides` (one page with previous/next, arrow keys, swipe and fullscreen), `thumb` (the first page beside title and download button), `embed` (the browser's own viewer) and `button` (only a download button). `pages="1-2"` limits the pages shown, `download="false"` hides the download button, `height` sets the height of `slides` and `embed`. The viewer is a downloadable element runtime like Typst or GeoGebra (`elements.pdf.cdn`), and Hyperbook Cloud can serve it for all books.

### Patch Changes

- [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `hyperbook.json` has a new `exclude` setting: globs for files that must not be part of the built site, for example `["intern/**", "**/*.draft.*"]`. They are matched against the address a file would have in the site and apply to the files in `public/` and to everything in `book/` and `glossary/` that is not a page. The dev server does not serve such files either, and `hyperbook check` reports links that point at them.

- [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `::pdf` builds Typst documents: `::pdf[Worksheet]{src="worksheet.typ"}` compiles the document into a PDF during the build and shows it like any other. `inputs="solution=true"` passes values to the document (each set of inputs is its own PDF). Documents are compiled with the official Typst compiler, which Hyperbook downloads and checks on first use; `typst.version` in `hyperbook.json` pins it (0.15.0 and newer are supported), `typst.packagePath` names a folder of the book's own packages (`@local/…`), and `typst.fontPath` a folder of fonts. `HYPERBOOK_TYPST_PACKAGE_PATH` adds packages shared by several books. The book's root is Typst's root, so imports and images work from anywhere in the book and nothing outside it is read. An unchanged document is not compiled again, a document with errors fails the build with Typst's message, and the dev server compiles documents as pages show them.

  **Behaviour change:** `.typ` files are no longer copied into the site. A page that offers one for download with `:download[…]{src="file.typ"}` still gets it; a plain Markdown link to a `.typ` file now breaks, and `hyperbook check` reports it. `:::typst` blocks are not affected.

- Updated dependencies [[`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe), [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe), [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe), [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe)]:
  - @hyperbook/fs@0.31.0
  - @hyperbook/markdown@0.93.0
  - create-hyperbook@0.4.8

## 0.58.19

### Patch Changes

- Updated dependencies [[`4f4a43b`](https://github.com/openpatch/hyperbook/commit/4f4a43be6d0cf941f6e170a35c405993f1a9c844)]:
  - @hyperbook/markdown@0.92.0

## 0.58.18

### Patch Changes

- Updated dependencies [[`eb94de3`](https://github.com/openpatch/hyperbook/commit/eb94de382fdc1a06202cc603e37f6628bc649c14)]:
  - @hyperbook/fs@0.30.5
  - @hyperbook/markdown@0.91.4

## 0.58.17

### Patch Changes

- Updated dependencies [[`5cb00c8`](https://github.com/openpatch/hyperbook/commit/5cb00c8e850c35d716f38a89e287dd6e72feb0f2)]:
  - @hyperbook/markdown@0.91.4

## 0.58.16

### Patch Changes

- Updated dependencies [[`af63ead`](https://github.com/openpatch/hyperbook/commit/af63ead5e59982909b2ffc6db6c83f02bfbbf66b)]:
  - @hyperbook/markdown@0.91.3

## 0.58.15

### Patch Changes

- Updated dependencies [[`75a1c23`](https://github.com/openpatch/hyperbook/commit/75a1c23d4065230839359d038ca5d70c751da4bb), [`f632484`](https://github.com/openpatch/hyperbook/commit/f6324847d97180b8431d9c8840df799c7dac2f4e), [`a4d18fb`](https://github.com/openpatch/hyperbook/commit/a4d18fb2c503770c1c0b611ec86b71e2a4db5b60)]:
  - @hyperbook/fs@0.30.4
  - @hyperbook/markdown@0.91.2

## 0.58.14

### Patch Changes

- Updated dependencies [[`30c5d56`](https://github.com/openpatch/hyperbook/commit/30c5d5655fda2927b402bc51846f7c27f2297a1b), [`aed7a3c`](https://github.com/openpatch/hyperbook/commit/aed7a3cf741df232d2f7ee6a98d4efaf70e349ce)]:
  - @hyperbook/markdown@0.91.1
  - @hyperbook/fs@0.30.3

## 0.58.13

### Patch Changes

- [`1378921`](https://github.com/openpatch/hyperbook/commit/1378921d7d71c32ac8b892c958ee9cb68357d16d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The VS Code preview now renders pages through the same single-page builders as `hyperbook render` (the command Hyperbook Cloud's editor preview runs), instead of calling the markdown pipeline with its own hand-rolled context. The preview therefore shows exactly what a build produces — same shell, navigation, version footer and diagnostics — while keeping its webview-friendly URLs (assets as webview URIs, page links opening the file in the editor). `SinglePageResult` additionally exposes the raw pipeline messages (`rawMessages`) so the preview can map them onto editor squiggles.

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

- Updated dependencies [[`a67cf2b`](https://github.com/openpatch/hyperbook/commit/a67cf2b06b81f6e529f3b278d44965d5d270df47), [`b61fdb4`](https://github.com/openpatch/hyperbook/commit/b61fdb4792c69f3c89154fdb90e30f2a8fb71b2d), [`be511a3`](https://github.com/openpatch/hyperbook/commit/be511a3555376747c42d726397f0dc32e41e09d0), [`8b12f4d`](https://github.com/openpatch/hyperbook/commit/8b12f4d95be2333ac7af6e5eb03ee035454e8df3), [`2985e75`](https://github.com/openpatch/hyperbook/commit/2985e75ed0569aa02e428854e13253036d40e064), [`cad2b9d`](https://github.com/openpatch/hyperbook/commit/cad2b9d4ebfbe3a2d396430f848a4a87c3969b6c), [`0a4ac64`](https://github.com/openpatch/hyperbook/commit/0a4ac646fd0c38f9e2d7e9d876837fd5fee222e0), [`1cb7980`](https://github.com/openpatch/hyperbook/commit/1cb7980d32073d4840c783b0dc58d78db003a152)]:
  - @hyperbook/markdown@0.91.0
  - create-hyperbook@0.4.7
  - @hyperbook/fs@0.30.2

## 0.58.12

### Patch Changes

- Updated dependencies [[`7d942a6`](https://github.com/openpatch/hyperbook/commit/7d942a6bbf5ea92cb9db3c71da45a525157caf27), [`c6c6d06`](https://github.com/openpatch/hyperbook/commit/c6c6d0619da85af4460bd87bbe84187a5063740a), [`6173ca1`](https://github.com/openpatch/hyperbook/commit/6173ca1ee473fd36003106d2d818fce9e42d4e11)]:
  - @hyperbook/markdown@0.90.0

## 0.58.11

### Patch Changes

- Updated dependencies [[`70869ef`](https://github.com/openpatch/hyperbook/commit/70869efdd0631e6efe294d6905f4f04ca9f2108e), [`436ee13`](https://github.com/openpatch/hyperbook/commit/436ee131e2784f83be3cafd7e3c7d7f9274bf6e7), [`f15b415`](https://github.com/openpatch/hyperbook/commit/f15b415a6103552c27f3e08ddcc68d85740b8187)]:
  - @hyperbook/fs@0.30.1
  - @hyperbook/markdown@0.89.0
  - create-hyperbook@0.4.6

## 0.58.10

### Patch Changes

- Updated dependencies [[`5c53167`](https://github.com/openpatch/hyperbook/commit/5c531671f1ce9c01f9703a0a0426646b64a3b6a7)]:
  - @hyperbook/markdown@0.88.3

## 0.58.9

### Patch Changes

- Updated dependencies [[`208d713`](https://github.com/openpatch/hyperbook/commit/208d713b00f106926aacd5c4316f16637e979637)]:
  - @hyperbook/markdown@0.88.2

## 0.58.8

### Patch Changes

- Updated dependencies [[`85c8419`](https://github.com/openpatch/hyperbook/commit/85c841926a7ddf7568cdb216b87f368ba4388171)]:
  - @hyperbook/markdown@0.88.1

## 0.58.7

### Patch Changes

- Updated dependencies [[`49484e5`](https://github.com/openpatch/hyperbook/commit/49484e5fbed5e6b9e77597fac93cc8eb2fd2a370), [`435a8ef`](https://github.com/openpatch/hyperbook/commit/435a8ef70b8be9554683bcff15a32a72b7537176)]:
  - @hyperbook/markdown@0.88.0

## 0.58.6

### Patch Changes

- Updated dependencies [[`ea58eae`](https://github.com/openpatch/hyperbook/commit/ea58eae90dcd4d4f06d732574980f29348786207)]:
  - @hyperbook/markdown@0.87.6

## 0.58.5

### Patch Changes

- Updated dependencies []:
  - @hyperbook/markdown@0.87.5

## 0.58.4

### Patch Changes

- Updated dependencies [[`05b3733`](https://github.com/openpatch/hyperbook/commit/05b373306f39bbf7d695d95c94b8ec5db1c39304)]:
  - @hyperbook/markdown@0.87.4

## 0.58.3

### Patch Changes

- Updated dependencies [[`7e904ec`](https://github.com/openpatch/hyperbook/commit/7e904ece8c786373682ebcb2a4ff17717064c781)]:
  - @hyperbook/markdown@0.87.3

## 0.58.2

### Patch Changes

- Updated dependencies [[`ebe2617`](https://github.com/openpatch/hyperbook/commit/ebe261738451d9bf39f65207e860a6714155df72)]:
  - @hyperbook/markdown@0.87.2

## 0.58.1

### Patch Changes

- Updated dependencies [[`cbe2cdf`](https://github.com/openpatch/hyperbook/commit/cbe2cdff191a584f251fb868df77ae2a035d7dca)]:
  - @hyperbook/markdown@0.87.1

## 0.58.0

### Minor Changes

- [`cd80cb9`](https://github.com/openpatch/hyperbook/commit/cd80cb968cd9d47dfb711171b3029777547a1bb9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Rework the turtle of the pyide element: `import turtle` is now Python's own turtle module (from Python 3.14), drawing on the canvas of the page. Turtle programs behave as they do with Python installed on a computer.

  This fixes several bugs of the previous implementation:

  - Lines drawn after a large `dot()` (for example with `goto()` and `forward()`) showed up while the turtle moved and then disappeared behind the dot.
  - `clear()` did not work reliably: depending on the animation, it removed lines drawn after it, or text and dots drawn before it came back.
  - Functions registered with `onkey()`, `onkeypress()`, `onscreenclick()` and `ontimer()` were never called. Keys can now also be given with their Python names (`"Up"`, `"space"`), and errors inside these functions are shown in the output.
  - `circle(radius, extent=...)` and other keyword arguments were ignored, and `pos() == (0, 0)` or `abs(pos())` did not work.
  - Lines with a pen size of 1 were drawn blurry.

  New: `undo()`, `clone()`, `teleport()`, `onclick()`, `ondrag()` and `onrelease()` on turtles, `begin_poly()`/`get_poly()`, `setworldcoordinates()`, image shapes, Tk colour names such as `"SpringGreen2"`, and the `fill()` and `no_animation()` context managers. In browsers that can pause Python (for example Chrome and Edge), a program now runs in step with its drawing, so `print()` and `input()` happen at the right moment. The **Stop** button stops the drawing and the event functions, and a turtle program stops even when the page cannot interrupt Python.

  Changed to match Python: `onclick()` reacts to clicks on the turtle (use `onscreenclick()` for clicks on the canvas), fills follow the even-odd rule, an unknown colour raises an error, and pen changes take a short animation step.

- [`2515c5c`](https://github.com/openpatch/hyperbook/commit/2515c5c6f79669c357a2404118c0900fe6ba2b65) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Stop a running pyide program without reloading the page. Stop now cancels the program where it waits — in a game loop, at `input()`, or while the turtle draws — so learners keep their place on the page, and pages no longer need the `Cross-Origin-Embedder-Policy` and `Cross-Origin-Opener-Policy` headers for it. The button is always labelled "Stop". Only a program that ignores the stop is ended by reloading the page; the page then scrolls back to the same IDE and shows "Execution stopped." in its output.

### Patch Changes

- [`16bf390`](https://github.com/openpatch/hyperbook/commit/16bf39015de4131edaa6f64e2582587b980ffbd4) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Show indentation guides in the pyide editor. Thin vertical lines mark where each indented block begins and ends, so learners can see which `if`, loop or function a line belongs to. The guide of the block around the cursor is drawn stronger; on a line that opens a block (e.g. `for i in range(3):`), it is the block that line opens. The guides follow the indentation the code actually uses, so two spaces, four spaces and tabs all line up.

- Updated dependencies [[`cd80cb9`](https://github.com/openpatch/hyperbook/commit/cd80cb968cd9d47dfb711171b3029777547a1bb9), [`16bf390`](https://github.com/openpatch/hyperbook/commit/16bf39015de4131edaa6f64e2582587b980ffbd4), [`2515c5c`](https://github.com/openpatch/hyperbook/commit/2515c5c6f79669c357a2404118c0900fe6ba2b65)]:
  - @hyperbook/markdown@0.87.0

## 0.57.4

### Patch Changes

- Updated dependencies [[`208a0af`](https://github.com/openpatch/hyperbook/commit/208a0af4b2f6dffc2db9018408400d0648406f0a)]:
  - @hyperbook/markdown@0.86.4

## 0.57.3

### Patch Changes

- [`7238254`](https://github.com/openpatch/hyperbook/commit/72382546f2a2de1c40be3971edbaacbdc440b933) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Make the text inputs in the multievent element bigger. On iPads, fields for short answers were barely wider than a single character. Text and number inputs (`{t{…}}`, `{T{…}}`, `{l{…}}`, `{L{…}}`, `{y{…}}`, `{Y{…}}`, `{z{…}}`, `{Z{…}}`) are now at least three characters wide, number inputs get one extra character so answers written differently from the solution still fit (e.g. `3.50` instead of `3.5`), and the hangman input is wider as well.

- Updated dependencies [[`7238254`](https://github.com/openpatch/hyperbook/commit/72382546f2a2de1c40be3971edbaacbdc440b933)]:
  - @hyperbook/markdown@0.86.3

## 0.57.2

### Patch Changes

- [`4c8d4e9`](https://github.com/openpatch/hyperbook/commit/4c8d4e97d9beba83cbe4f9aa4837a93d29c97d7c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update bitflow to 0.3.1. Long flows with hint loops no longer freeze the page while the progress line works out how many steps are left.

- Updated dependencies [[`4c8d4e9`](https://github.com/openpatch/hyperbook/commit/4c8d4e97d9beba83cbe4f9aa4837a93d29c97d7c)]:
  - @hyperbook/markdown@0.86.2

## 0.57.1

### Patch Changes

- [`643c321`](https://github.com/openpatch/hyperbook/commit/643c321fe2b2c4f9fe64f77ad1ae48aa0c9a393e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update bitflow to 0.3.0. Maths in a flow's Markdown is typeset with KaTeX, `task-math` accepts a decimal comma in comma locales such as German, and `task-pixel-grid` can number its cells from 0.

- Updated dependencies [[`643c321`](https://github.com/openpatch/hyperbook/commit/643c321fe2b2c4f9fe64f77ad1ae48aa0c9a393e)]:
  - @hyperbook/markdown@0.86.1

## 0.57.0

### Minor Changes

- [#1200](https://github.com/openpatch/hyperbook/pull/1200) [`7eedebc`](https://github.com/openpatch/hyperbook/commit/7eedebc17c42ea4d27d643261698e5df5818acec) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Keep the Markdown npm package and the VS Code extension small by leaving out large element runtimes.

  The Markdown package no longer includes any of the eight large element runtimes; it keeps their integration scripts and styles. With `cdn: true`, Blockflow now loads from `blockflow.openpatch.org` and Excalidraw from its own packages on UNPKG. OpenSCAD, Online IDE and SQL IDE use independent, pinned releases on `cdn.openpatch.org`. Their owning repositories publish immutable runtime files to Cloudflare R2, and Hyperbook verifies the public CDN files before publishing a release.

  PyIDE now uses Pyodide's versioned jsDelivr CDN by default because its full local distribution is very large. Builds and asset prefetching skip downloading this runtime unless `elements.pyide.cdn` is explicitly `false`. Set it to `false` for self-hosted and offline books, and prefetch the runtime before an offline build. The documentation explains this default and how to cache runtime downloads in CI and assets on your hosting service.

  The VS Code extension no longer includes any of the eight large runtimes. Its preview resolves them like a Hyperbook build: elements with a `cdn` setting load from that CDN, and the others use the runtimes in the Hyperbook CLI's asset cache, which the extension now shares. Runtimes that are not downloaded yet load from their default CDN, and the preview offers to download them. The new commands "Download Element Runtimes..." and "Download All Element Runtimes" work like `hyperbook assets fetch` and `hyperbook assets fetch --all`.

  `@hyperbook/fs` now provides `AssetManager` and `assetCacheDir`, which the CLI and the VS Code extension share. `@hyperbook/types` exports `elementRuntimeFiles`, the files that show an element's runtime is available locally.

  The built Markdown ESM package also supports direct Node imports while remaining compatible with the CLI and extension bundles.

### Patch Changes

- Updated dependencies [[`7eedebc`](https://github.com/openpatch/hyperbook/commit/7eedebc17c42ea4d27d643261698e5df5818acec)]:
  - @hyperbook/fs@0.30.0
  - @hyperbook/markdown@0.86.0
  - create-hyperbook@0.4.5

## 0.56.0

### Minor Changes

- [`b1907cf`](https://github.com/openpatch/hyperbook/commit/b1907cf41adb77c6e1d8d0a509c58a0e2b417adb) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Bundle Blockflow 0.1.1 with Hyperbook and the VS Code extension. Editor and player directives
  load a shared local bundle, which is copied into generated books only when Blockflow is used.

### Patch Changes

- [`9e24572`](https://github.com/openpatch/hyperbook/commit/9e24572f9b752cc2ac7d57d9c8acf459d8a1afb9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add per-element `cdn` settings under `elements` in hyperbook.json for Blockflow, Online IDE, SQL IDE, Excalidraw, OpenSCAD, GeoGebra, PyIDE and Typst. Set `cdn: true` to use the default versioned CDN or provide an HTTP(S) base URL for custom hosting. Local assets remain the default; builds, incremental previews and project asset prefetching skip local runtime bundles for CDN-enabled elements while retaining their small integration files.

- Updated dependencies [[`b1907cf`](https://github.com/openpatch/hyperbook/commit/b1907cf41adb77c6e1d8d0a509c58a0e2b417adb), [`b1907cf`](https://github.com/openpatch/hyperbook/commit/b1907cf41adb77c6e1d8d0a509c58a0e2b417adb), [`9e24572`](https://github.com/openpatch/hyperbook/commit/9e24572f9b752cc2ac7d57d9c8acf459d8a1afb9)]:
  - @hyperbook/markdown@0.85.0
  - create-hyperbook@0.4.4
  - @hyperbook/fs@0.29.2

## 0.55.20

### Patch Changes

- Updated dependencies [[`8ac39cd`](https://github.com/openpatch/hyperbook/commit/8ac39cdda9977c9ed37c30548468f5870c564b5e)]:
  - @hyperbook/markdown@0.84.2

## 0.55.19

### Patch Changes

- Updated dependencies [[`e777e57`](https://github.com/openpatch/hyperbook/commit/e777e57ff204412046bba3120f086f631b3dfe8d)]:
  - @hyperbook/markdown@0.84.1

## 0.55.18

### Patch Changes

- Updated dependencies [[`a74fd31`](https://github.com/openpatch/hyperbook/commit/a74fd317ab3d540036d169ec6d4bdb4994f57733)]:
  - @hyperbook/markdown@0.84.0

## 0.55.17

### Patch Changes

- Updated dependencies [[`79d4bcd`](https://github.com/openpatch/hyperbook/commit/79d4bcd29712ef60f49033b8e61ceb6302fe1b80)]:
  - @hyperbook/markdown@0.83.2

## 0.55.16

### Patch Changes

- Updated dependencies [[`bd7998f`](https://github.com/openpatch/hyperbook/commit/bd7998f37e9d6371ff8fcd2bda53e03f7b35a722)]:
  - @hyperbook/markdown@0.83.1

## 0.55.15

### Patch Changes

- Updated dependencies [[`1b0f204`](https://github.com/openpatch/hyperbook/commit/1b0f2040051f891a9cd0cbe35307e28fd75a6aae), [`10b35d7`](https://github.com/openpatch/hyperbook/commit/10b35d7f405558a251cb744bc5fa8d4e23d588db)]:
  - @hyperbook/markdown@0.83.0

## 0.55.14

### Patch Changes

- Updated dependencies [[`acd1978`](https://github.com/openpatch/hyperbook/commit/acd19782192559e270778449f488ce89278cf5a0), [`f81850c`](https://github.com/openpatch/hyperbook/commit/f81850cb70207b681a3f59a92fdc8a3a065049dd)]:
  - @hyperbook/markdown@0.82.0
  - create-hyperbook@0.4.3
  - @hyperbook/fs@0.29.2

## 0.55.13

### Patch Changes

- Updated dependencies [[`ede4776`](https://github.com/openpatch/hyperbook/commit/ede4776675d5c4086a96d5cc987f26405f495cc6)]:
  - @hyperbook/markdown@0.81.3

## 0.55.12

### Patch Changes

- Updated dependencies [[`20f3c54`](https://github.com/openpatch/hyperbook/commit/20f3c54a8ed0e4ccefaf7d4680cd420d23098713)]:
  - @hyperbook/fs@0.29.2
  - @hyperbook/markdown@0.81.2

## 0.55.11

### Patch Changes

- Updated dependencies [[`078c6b5`](https://github.com/openpatch/hyperbook/commit/078c6b5250b1a94cf483d0862af6c7cccc976ff3), [`078c6b5`](https://github.com/openpatch/hyperbook/commit/078c6b5250b1a94cf483d0862af6c7cccc976ff3)]:
  - @hyperbook/markdown@0.81.2

## 0.55.10

### Patch Changes

- Updated dependencies [[`478ecaf`](https://github.com/openpatch/hyperbook/commit/478ecafd719e6910a84b54929249e63f9db6964b)]:
  - @hyperbook/markdown@0.81.1

## 0.55.9

### Patch Changes

- Updated dependencies [[`99ab629`](https://github.com/openpatch/hyperbook/commit/99ab6295062e86189a72d2bb960478bc8c8bc184), [`99ab629`](https://github.com/openpatch/hyperbook/commit/99ab6295062e86189a72d2bb960478bc8c8bc184), [`99ab629`](https://github.com/openpatch/hyperbook/commit/99ab6295062e86189a72d2bb960478bc8c8bc184)]:
  - @hyperbook/markdown@0.81.0

## 0.55.8

### Patch Changes

- Updated dependencies [[`faa4cdf`](https://github.com/openpatch/hyperbook/commit/faa4cdf8bd54cc324c28c1dcdb5fa69b8347ed9e)]:
  - @hyperbook/markdown@0.80.0
  - create-hyperbook@0.4.2
  - @hyperbook/fs@0.29.1

## 0.55.7

### Patch Changes

- Updated dependencies [[`5d1bc3b`](https://github.com/openpatch/hyperbook/commit/5d1bc3bcf717930b13583bde0758f0b9b209359c)]:
  - @hyperbook/markdown@0.79.7

## 0.55.6

### Patch Changes

- Updated dependencies [[`37e19eb`](https://github.com/openpatch/hyperbook/commit/37e19eb160449723e7ffe49fa5ba4f985c51ca80)]:
  - @hyperbook/markdown@0.79.6

## 0.55.5

### Patch Changes

- Updated dependencies [[`9cee0b6`](https://github.com/openpatch/hyperbook/commit/9cee0b63d5922ed68e4acbffa21be006af7cebcc), [`706325b`](https://github.com/openpatch/hyperbook/commit/706325bd0edf95f77934f054e506fc932523bf24)]:
  - @hyperbook/fs@0.29.1
  - @hyperbook/markdown@0.79.5

## 0.55.4

### Patch Changes

- Updated dependencies [[`eae4590`](https://github.com/openpatch/hyperbook/commit/eae45909fcc9889d40f66c3e5e86f58c47ea206c), [`d35a75f`](https://github.com/openpatch/hyperbook/commit/d35a75f7db10ff218443f81d42614d97e35a73bb)]:
  - @hyperbook/markdown@0.79.4

## 0.55.3

### Patch Changes

- Updated dependencies [[`601bb4b`](https://github.com/openpatch/hyperbook/commit/601bb4b1e11c3ce2e46c00de1914fd32172b6f26)]:
  - @hyperbook/markdown@0.79.3

## 0.55.2

### Patch Changes

- Updated dependencies [[`4860a12`](https://github.com/openpatch/hyperbook/commit/4860a12682725eabaf087bde405ebdde59adb506), [`25fa98c`](https://github.com/openpatch/hyperbook/commit/25fa98c5a56a98e670d2a784515099a1585d692c)]:
  - @hyperbook/markdown@0.79.2

## 0.55.1

### Patch Changes

- Updated dependencies [[`f104673`](https://github.com/openpatch/hyperbook/commit/f1046731cc3a4fd64ab5491bb0cdaaecd05ecd7c)]:
  - @hyperbook/markdown@0.79.1

## 0.55.0

### Minor Changes

- [`37194d2`](https://github.com/openpatch/hyperbook/commit/37194d2df9a766a885c8cc3f81cc27e82c0fb8ad) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add the `bitflow` element, which embeds a [bitflow](https://bitflow.openpatch.org) assessment:

  ```markdown
  ::bitflow{src="quiz.json"}
  ```

  The flow is read from `src` when the book is built and inlined into the page, so a missing or
  malformed file is reported as a build warning and a built book opens an assessment without a network.
  Answers are saved as the reader goes and restored on their next visit; a button starts a fresh
  attempt.

  Only the learner-facing flow is embedded — bitflow's authoring canvas is not part of a book — and a
  flow downloads only the task types it actually uses.

  bitflow's own theme is light-only, so a dark book supplies the dark half itself, including both
  halves of each feedback pair — a marked answer takes its background from `--bitflow-color-*-surface`
  and its label from the general text colour, so re-tinting only one of them leaves the answer
  unreadable.

### Patch Changes

- Updated dependencies [[`37194d2`](https://github.com/openpatch/hyperbook/commit/37194d2df9a766a885c8cc3f81cc27e82c0fb8ad), [`37194d2`](https://github.com/openpatch/hyperbook/commit/37194d2df9a766a885c8cc3f81cc27e82c0fb8ad)]:
  - @hyperbook/markdown@0.79.0

## 0.54.8

### Patch Changes

- Updated dependencies [[`befbd5e`](https://github.com/openpatch/hyperbook/commit/befbd5e6d5a0b7ecd967eea4f3773192469f6383)]:
  - @hyperbook/markdown@0.78.1

## 0.54.7

### Patch Changes

- Updated dependencies [[`a23edf2`](https://github.com/openpatch/hyperbook/commit/a23edf25f92f7b03741569f3d6706e72fb8f6019)]:
  - @hyperbook/markdown@0.78.0

## 0.54.6

### Patch Changes

- Updated dependencies [[`b389c0b`](https://github.com/openpatch/hyperbook/commit/b389c0bc3dcc8846a86a21d7c727d053061f5cbf)]:
  - @hyperbook/markdown@0.77.1

## 0.54.5

### Patch Changes

- Updated dependencies [[`5a07f01`](https://github.com/openpatch/hyperbook/commit/5a07f01af134279d6cccb03f5c6da41d7bacb19c)]:
  - @hyperbook/markdown@0.77.0
  - @hyperbook/fs@0.29.0

## 0.54.4

### Patch Changes

- Updated dependencies [[`a126ba6`](https://github.com/openpatch/hyperbook/commit/a126ba63ac90a3521a741d0966d74726e9547824), [`32fa025`](https://github.com/openpatch/hyperbook/commit/32fa025254d395dfdf63637578c3f4fe636af500)]:
  - @hyperbook/markdown@0.76.0
  - @hyperbook/fs@0.28.0
  - create-hyperbook@0.4.1

## 0.54.3

### Patch Changes

- Updated dependencies [[`d9f1634`](https://github.com/openpatch/hyperbook/commit/d9f163474a0d9c309df3b87f2f7cece7379c9b41)]:
  - @hyperbook/markdown@0.75.3

## 0.54.2

### Patch Changes

- Updated dependencies [[`87d73dc`](https://github.com/openpatch/hyperbook/commit/87d73dc808f0802d1571edb18891b2fdd2f9ef73)]:
  - @hyperbook/markdown@0.75.2

## 0.54.1

### Patch Changes

- Updated dependencies [[`0dc1ee3`](https://github.com/openpatch/hyperbook/commit/0dc1ee3f75a1e05d0c994b16f3876388908c0b85)]:
  - @hyperbook/markdown@0.75.1

## 0.54.0

### Minor Changes

- [#1164](https://github.com/openpatch/hyperbook/pull/1164) [`87e7042`](https://github.com/openpatch/hyperbook/commit/87e7042b06523cbff6cddbd8ceb60c85075dea2a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update all dependencies to their latest versions

  Notable upgrades: Shiki 4, Mermaid 11.16, three.js 0.185, p5 2.3, Excalidraw 0.18.1, React 19.2, Express 5, TypeScript 6, ESLint 10 and Vite 8. Rendered output is unchanged.

  hyperbook-studio now requires VS Code 1.125.0 or newer.

### Patch Changes

- Updated dependencies [[`87e7042`](https://github.com/openpatch/hyperbook/commit/87e7042b06523cbff6cddbd8ceb60c85075dea2a)]:
  - @hyperbook/markdown@0.75.0
  - create-hyperbook@0.4.0
  - @hyperbook/fs@0.27.0

## 0.53.2

### Patch Changes

- Updated dependencies [[`be999ea`](https://github.com/openpatch/hyperbook/commit/be999ea2ea36518ca41dec63a0a6fba1564eabe1), [`9304880`](https://github.com/openpatch/hyperbook/commit/9304880b99cfb9f55db54e43b77889771c101f1a)]:
  - @hyperbook/markdown@0.74.0

## 0.53.1

### Patch Changes

- Updated dependencies [[`4c0477d`](https://github.com/openpatch/hyperbook/commit/4c0477d65f4327db4ceb39778eaf99deb864f801)]:
  - @hyperbook/markdown@0.73.1

## 0.53.0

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

### Patch Changes

- [#1159](https://github.com/openpatch/hyperbook/pull/1159) [`9bdb389`](https://github.com/openpatch/hyperbook/commit/9bdb389501ec7cbf96abaf8c6acbeededd311535) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Inline the script that loads the light and dark stylesheets. It was a file, and
  nothing can paint before the stylesheets it writes are there, so every first
  paint waited for a round trip to fetch 1.5 kB and then another for the
  stylesheets themselves. It is part of the page now, which measured about 140 ms
  off the first contentful paint of the documentation on a throttled connection.

- [#1159](https://github.com/openpatch/hyperbook/pull/1159) [`9bdb389`](https://github.com/openpatch/hyperbook/commit/9bdb389501ec7cbf96abaf8c6acbeededd311535) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix the drawers flashing over the page while it loads. A custom element renders
  its children until it is upgraded, and a side drawer is only hidden by its
  shadow root, so the search drawer and the table of contents drawer painted over
  the header and the article until `side-drawer.js` had run.

- [#1159](https://github.com/openpatch/hyperbook/pull/1159) [`9bdb389`](https://github.com/openpatch/hyperbook/commit/9bdb389501ec7cbf96abaf8c6acbeededd311535) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Order the pages and the subsections of a section together too. Only the top
  level of the navigation shared one order, so inside a section a subsection was
  still rendered after every page of that section, and the sidebar disagreed with
  the previous and next buttons, which already followed the index.

- [#1159](https://github.com/openpatch/hyperbook/pull/1159) [`9bdb389`](https://github.com/openpatch/hyperbook/commit/9bdb389501ec7cbf96abaf8c6acbeededd311535) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Indent the pages of a section in the navigation. They sat one pixel to the
  right of a page of the level above, so only a hairline told the two levels
  apart. That was harmless while every page came before every section, but a page
  can sit after a section now, and it has to be readable as a page of the level
  above.
- Updated dependencies [[`9bdb389`](https://github.com/openpatch/hyperbook/commit/9bdb389501ec7cbf96abaf8c6acbeededd311535), [`9bdb389`](https://github.com/openpatch/hyperbook/commit/9bdb389501ec7cbf96abaf8c6acbeededd311535), [`9bdb389`](https://github.com/openpatch/hyperbook/commit/9bdb389501ec7cbf96abaf8c6acbeededd311535), [`9bdb389`](https://github.com/openpatch/hyperbook/commit/9bdb389501ec7cbf96abaf8c6acbeededd311535), [`9bdb389`](https://github.com/openpatch/hyperbook/commit/9bdb389501ec7cbf96abaf8c6acbeededd311535)]:
  - @hyperbook/markdown@0.73.0
  - @hyperbook/fs@0.26.0
  - create-hyperbook@0.3.10

## 0.52.0

### Minor Changes

- [#1153](https://github.com/openpatch/hyperbook/pull/1153) [`20de8fe`](https://github.com/openpatch/hyperbook/commit/20de8fe89fdb753246c8f15b713a40b6f3682b1f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Rework how bookmarks store their label, so bookmarks show what the page shows.

  A bookmark label used to be baked into an `onclick` attribute of the bookmark
  button and rendered with `innerHTML`. Labels are now read from the rendered
  heading when a bookmark is saved, and stored as parts instead of markup:

  ```js
  [{ text: "Getting started " }, { text: "🐧", emoji: "1f427" }];
  ```

  The bookmark list builds its entries from those parts with the DOM, so nothing
  that was stored is parsed as HTML, and an emoji that is rendered as an image
  stays an image in the bookmark list. Emojis are stored by id, never by URL, so
  bookmarks survive a change of the `basePath`.

  This also fixes bookmarking a heading that contains a quote or a backslash.
  Those characters ended up inside a JavaScript string in the `onclick`
  attribute and made the button throw a syntax error.

  The bookmark indicator is no longer the 🔖 emoji. Both the button on a heading
  and the marker in the bookmark list are drawn from the stylesheet with a mask,
  so the control looks the same on every platform, takes the color of the
  heading it belongs to in light and dark mode, and does not change when the
  emoji style changes. A bookmarked heading now shows a filled icon instead of only a less
  transparent one.

  Breaking:

  - `hyperbook.ui.toggleBookmark(key, label)` no longer takes a label:
    `hyperbook.ui.toggleBookmark(key)`. The label comes from the heading.
  - Bookmark buttons no longer carry an inline `onclick`. They are handled by a
    delegated listener and carry `data-key`, `data-label`, `aria-label` and
    `aria-pressed`.
  - Bookmark buttons are empty. The icon comes from `.bookmark` in the
    stylesheet, so a custom style that replaced the emoji has to be updated.
  - The store moves to version 6. Labels of existing bookmarks are migrated to
    the new shape, and a plain label is still rendered, so nothing is lost.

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
- Updated dependencies [[`20de8fe`](https://github.com/openpatch/hyperbook/commit/20de8fe89fdb753246c8f15b713a40b6f3682b1f), [`20de8fe`](https://github.com/openpatch/hyperbook/commit/20de8fe89fdb753246c8f15b713a40b6f3682b1f)]:
  - @hyperbook/markdown@0.72.0
  - create-hyperbook@0.3.9
  - @hyperbook/fs@0.25.1

## 0.51.9

### Patch Changes

- Updated dependencies [[`354df02`](https://github.com/openpatch/hyperbook/commit/354df02e9f7070c2ed4557e961efac688fb2b202)]:
  - @hyperbook/markdown@0.71.6

## 0.51.8

### Patch Changes

- Updated dependencies [[`7250d29`](https://github.com/openpatch/hyperbook/commit/7250d29322d03a001a1d5547f47e3419b600a5e4)]:
  - @hyperbook/markdown@0.71.5

## 0.51.7

### Patch Changes

- Updated dependencies [[`d91255b`](https://github.com/openpatch/hyperbook/commit/d91255bb77ce954056c8caa7780a1e7048e60b9d), [`d91255b`](https://github.com/openpatch/hyperbook/commit/d91255bb77ce954056c8caa7780a1e7048e60b9d)]:
  - @hyperbook/markdown@0.71.4

## 0.51.6

### Patch Changes

- Updated dependencies [[`84834ea`](https://github.com/openpatch/hyperbook/commit/84834ea6b5fdc4b2cf47f618e1f5f16ba74a7f26)]:
  - @hyperbook/markdown@0.71.3

## 0.51.5

### Patch Changes

- Updated dependencies [[`63442c2`](https://github.com/openpatch/hyperbook/commit/63442c25193f01b70ebbcc3ea5c42574c9dea497)]:
  - @hyperbook/markdown@0.71.2

## 0.51.4

### Patch Changes

- Updated dependencies [[`5997865`](https://github.com/openpatch/hyperbook/commit/59978656bf9c152d78c133e66a46fea38356ec55)]:
  - create-hyperbook@0.3.8

## 0.51.3

### Patch Changes

- Updated dependencies [[`07a360c`](https://github.com/openpatch/hyperbook/commit/07a360cdc0d9172656b061680aa1d34fa318a622)]:
  - @hyperbook/markdown@0.71.1

## 0.51.2

### Patch Changes

- Updated dependencies [[`8c766ec`](https://github.com/openpatch/hyperbook/commit/8c766ec08e154114dc2b1bd5103eda7b29948c5e), [`0797f76`](https://github.com/openpatch/hyperbook/commit/0797f767b5366e809a2dc7e777745150dcd4eb09), [`8f5daae`](https://github.com/openpatch/hyperbook/commit/8f5daaed186e1e787d3c98a8440e71c14fb1795f), [`e82362d`](https://github.com/openpatch/hyperbook/commit/e82362d9e0546ebb68140902143c7dcdd65d3f2f)]:
  - @hyperbook/markdown@0.71.0
  - @hyperbook/fs@0.25.1
  - create-hyperbook@0.3.7

## 0.51.1

### Patch Changes

- Updated dependencies [[`5c544bc`](https://github.com/openpatch/hyperbook/commit/5c544bc48a6fd3dab130715caf01f4ce2952987f)]:
  - @hyperbook/markdown@0.70.1

## 0.51.0

### Minor Changes

- [`698f41f`](https://github.com/openpatch/hyperbook/commit/698f41f14b2b0607f210fb9784f94db6751695c6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Support new link behaviour and improve autocomplete.

### Patch Changes

- Updated dependencies [[`5bbb078`](https://github.com/openpatch/hyperbook/commit/5bbb078fb8deaa1087c3b0a1f34cb90021282721)]:
  - @hyperbook/markdown@0.70.0

## 0.50.14

### Patch Changes

- Updated dependencies [[`e8ab000`](https://github.com/openpatch/hyperbook/commit/e8ab0009fd20bbd687f1dec15632ff4e117beac7)]:
  - @hyperbook/markdown@0.69.2

## 0.50.13

### Patch Changes

- Updated dependencies [[`305837b`](https://github.com/openpatch/hyperbook/commit/305837b000be0ada1438d856a507ba4521ab76fb)]:
  - @hyperbook/markdown@0.69.1

## 0.50.12

### Patch Changes

- Updated dependencies [[`f7a5e13`](https://github.com/openpatch/hyperbook/commit/f7a5e13427dc08030e714b5bab3bf8e48b1fc211)]:
  - @hyperbook/markdown@0.69.0

## 0.50.11

### Patch Changes

- Updated dependencies [[`f43374a`](https://github.com/openpatch/hyperbook/commit/f43374a7c3ced353f9d7dedf18fc76de14f12150), [`a683870`](https://github.com/openpatch/hyperbook/commit/a6838701d14fa66dd16e7258b0299fcf2de4083a)]:
  - @hyperbook/markdown@0.68.0

## 0.50.10

### Patch Changes

- Updated dependencies [[`4ec0a52`](https://github.com/openpatch/hyperbook/commit/4ec0a528a2851b2f854927ef6bad0f655bf98840)]:
  - @hyperbook/markdown@0.67.2

## 0.50.9

### Patch Changes

- Updated dependencies [[`90d3f0b`](https://github.com/openpatch/hyperbook/commit/90d3f0bcf778703ae3327170299afc43e53e23ee)]:
  - @hyperbook/markdown@0.67.1

## 0.50.8

### Patch Changes

- Updated dependencies [[`42d258e`](https://github.com/openpatch/hyperbook/commit/42d258e69dd57975908f70ea3d47edff12602302)]:
  - @hyperbook/markdown@0.67.0

## 0.50.7

### Patch Changes

- Updated dependencies [[`c267b74`](https://github.com/openpatch/hyperbook/commit/c267b7429a962f7b6a7af6c893918780c52762ee)]:
  - @hyperbook/markdown@0.66.1

## 0.50.6

### Patch Changes

- Updated dependencies [[`6f4443f`](https://github.com/openpatch/hyperbook/commit/6f4443fb72e9120a7719cf6138290ee86fc357e7)]:
  - @hyperbook/markdown@0.66.0

## 0.50.5

### Patch Changes

- Updated dependencies [[`b60ab5f`](https://github.com/openpatch/hyperbook/commit/b60ab5f3f31875811bcd9a63121a6557af232cb6)]:
  - @hyperbook/markdown@0.65.0

## 0.50.4

### Patch Changes

- Updated dependencies [[`4c0e47b`](https://github.com/openpatch/hyperbook/commit/4c0e47b90c4253fd70ad0e7d1a256f31667ef31a)]:
  - @hyperbook/markdown@0.64.1

## 0.50.3

### Patch Changes

- Updated dependencies [[`9af5f79`](https://github.com/openpatch/hyperbook/commit/9af5f79a6a2179f5bc8aa398f7c0fb4f021d479a)]:
  - @hyperbook/markdown@0.64.0

## 0.50.2

### Patch Changes

- Updated dependencies [[`ad132d6`](https://github.com/openpatch/hyperbook/commit/ad132d616d2a771d3e596c1e006d427e84005c89)]:
  - @hyperbook/markdown@0.63.0

## 0.50.1

### Patch Changes

- Updated dependencies [[`894f47b`](https://github.com/openpatch/hyperbook/commit/894f47ba98ea7e1057ec6b7ffbd905a2a2f7be1b)]:
  - @hyperbook/markdown@0.62.1

## 0.50.0

### Minor Changes

- [#1123](https://github.com/openpatch/hyperbook/pull/1123) [`5607041`](https://github.com/openpatch/hyperbook/commit/56070412972900fc3c76978297875ce7cde43a25) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add graphical output support to pyide. For example for pygame.

### Patch Changes

- Updated dependencies [[`5607041`](https://github.com/openpatch/hyperbook/commit/56070412972900fc3c76978297875ce7cde43a25), [`5607041`](https://github.com/openpatch/hyperbook/commit/56070412972900fc3c76978297875ce7cde43a25)]:
  - @hyperbook/markdown@0.62.0

## 0.49.39

### Patch Changes

- Updated dependencies [[`37f1650`](https://github.com/openpatch/hyperbook/commit/37f1650f735612bb3684197862939ccd114f05f7)]:
  - @hyperbook/markdown@0.61.1

## 0.49.38

### Patch Changes

- Updated dependencies [[`d463ac7`](https://github.com/openpatch/hyperbook/commit/d463ac76faa65fe0d69dec955f3e0bc3baf3ed85)]:
  - @hyperbook/markdown@0.61.0

## 0.49.37

### Patch Changes

- [`0cbed55`](https://github.com/openpatch/hyperbook/commit/0cbed558b39c266920a0dda521192d20d416415d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix syntax highlighting for snippet and other directives

- Updated dependencies [[`39cf0ed`](https://github.com/openpatch/hyperbook/commit/39cf0edefa4ddafce806c8a1172099cb092ef710)]:
  - @hyperbook/markdown@0.60.3

## 0.49.36

### Patch Changes

- Updated dependencies [[`1b84619`](https://github.com/openpatch/hyperbook/commit/1b84619ead4f6f7661c2a3b04b69fb6b89d47504)]:
  - @hyperbook/markdown@0.60.2

## 0.49.35

### Patch Changes

- Updated dependencies [[`87f8c55`](https://github.com/openpatch/hyperbook/commit/87f8c5506431f1b44e34026b142c415ab2d5ac04)]:
  - @hyperbook/markdown@0.60.1

## 0.49.34

### Patch Changes

- Updated dependencies [[`dcff5a6`](https://github.com/openpatch/hyperbook/commit/dcff5a6f67fe9536f7a039f89b272c13a9c4bf73), [`0f0748c`](https://github.com/openpatch/hyperbook/commit/0f0748cc1ee56a536d07d95f3a630a3a917909a5)]:
  - @hyperbook/markdown@0.60.0
  - create-hyperbook@0.3.6
  - @hyperbook/fs@0.25.0

## 0.49.33

### Patch Changes

- Updated dependencies [[`2e0b614`](https://github.com/openpatch/hyperbook/commit/2e0b614996e72057e3237ccbc2fdd04752b534c3)]:
  - @hyperbook/markdown@0.59.4

## 0.49.32

### Patch Changes

- Updated dependencies [[`63a7dfe`](https://github.com/openpatch/hyperbook/commit/63a7dfea04aa26c2b5c840f0000fee25ebd6a05c)]:
  - @hyperbook/markdown@0.59.3

## 0.49.31

### Patch Changes

- Updated dependencies [[`6fb9623`](https://github.com/openpatch/hyperbook/commit/6fb9623db85eccc4cdb023c1b168e696908cfc5e)]:
  - @hyperbook/markdown@0.59.2

## 0.49.30

### Patch Changes

- Updated dependencies [[`816309a`](https://github.com/openpatch/hyperbook/commit/816309a4c43ef69fb9a12434cbf3f1c6a2d813c2)]:
  - @hyperbook/markdown@0.59.1

## 0.49.29

### Patch Changes

- Updated dependencies [[`d474152`](https://github.com/openpatch/hyperbook/commit/d47415218d4ceadff26395d957d274aeaa315689)]:
  - @hyperbook/markdown@0.59.0
  - @hyperbook/fs@0.25.0

## 0.49.28

### Patch Changes

- Updated dependencies [[`2e0f062`](https://github.com/openpatch/hyperbook/commit/2e0f062e7368bacecd063e32f6060c1431bc6631)]:
  - @hyperbook/markdown@0.58.4

## 0.49.27

### Patch Changes

- Updated dependencies [[`146b7e2`](https://github.com/openpatch/hyperbook/commit/146b7e2bd3df8dbd66a835152f555e9ad45e90eb)]:
  - @hyperbook/markdown@0.58.3

## 0.49.26

### Patch Changes

- Updated dependencies [[`a0e379b`](https://github.com/openpatch/hyperbook/commit/a0e379bb0be20dd2c8e582d32b3481a463d48e6f)]:
  - @hyperbook/markdown@0.58.2

## 0.49.25

### Patch Changes

- Updated dependencies [[`bd5620b`](https://github.com/openpatch/hyperbook/commit/bd5620bd54d51cd05759bb894a4624e5d1175854)]:
  - @hyperbook/markdown@0.58.1

## 0.49.24

### Patch Changes

- Updated dependencies [[`7aa3666`](https://github.com/openpatch/hyperbook/commit/7aa3666ffc93f22c496254c64dbf3ee2641a1c97)]:
  - @hyperbook/markdown@0.58.0

## 0.49.23

### Patch Changes

- Updated dependencies [[`bb3a336`](https://github.com/openpatch/hyperbook/commit/bb3a3365f9b10d5f56e2e3c38b655ad5777f7618)]:
  - @hyperbook/markdown@0.57.0

## 0.49.22

### Patch Changes

- Updated dependencies [[`b39a52a`](https://github.com/openpatch/hyperbook/commit/b39a52a0b1b1a37cb0b5b256ba7f43093e2ee946)]:
  - @hyperbook/markdown@0.56.0

## 0.49.21

### Patch Changes

- [`d98c9ca`](https://github.com/openpatch/hyperbook/commit/d98c9cac95017c0bfa098929218bc94ff758a906) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Move to an event driven architecture for hyperbook cloud

- Updated dependencies [[`d98c9ca`](https://github.com/openpatch/hyperbook/commit/d98c9cac95017c0bfa098929218bc94ff758a906), [`3d77fd8`](https://github.com/openpatch/hyperbook/commit/3d77fd83942ccb9e8fe7fae86b03689ee739bae0)]:
  - @hyperbook/markdown@0.55.4
  - create-hyperbook@0.3.5
  - @hyperbook/fs@0.24.2

## 0.49.20

### Patch Changes

- Updated dependencies [[`0332c62`](https://github.com/openpatch/hyperbook/commit/0332c62c717900b73746a631d2293b946d80b44a)]:
  - @hyperbook/markdown@0.55.3

## 0.49.19

### Patch Changes

- Updated dependencies [[`74f520c`](https://github.com/openpatch/hyperbook/commit/74f520c92b5fda0eb72b536c7ba91b52bf0b97e9)]:
  - @hyperbook/markdown@0.55.2

## 0.49.18

### Patch Changes

- Updated dependencies [[`0d029e3`](https://github.com/openpatch/hyperbook/commit/0d029e3d4287e7054c25f40d42aadb4eb308f740)]:
  - @hyperbook/markdown@0.55.1

## 0.49.17

### Patch Changes

- Updated dependencies [[`4b64ec3`](https://github.com/openpatch/hyperbook/commit/4b64ec3be33fcda363e5cc724adcfadfc3c42649)]:
  - @hyperbook/markdown@0.55.0
  - create-hyperbook@0.3.4
  - @hyperbook/fs@0.24.2

## 0.49.16

### Patch Changes

- Updated dependencies [[`78a5ff3`](https://github.com/openpatch/hyperbook/commit/78a5ff37534742ee79f2f7422914d4a091a805f6)]:
  - @hyperbook/markdown@0.54.0
  - create-hyperbook@0.3.3
  - @hyperbook/fs@0.24.2

## 0.49.15

### Patch Changes

- Updated dependencies [[`2f3a35d`](https://github.com/openpatch/hyperbook/commit/2f3a35dd37cddc190b81ec8cfa3682aaba77a1d7)]:
  - @hyperbook/markdown@0.53.0

## 0.49.14

### Patch Changes

- Updated dependencies [[`75dfa0d`](https://github.com/openpatch/hyperbook/commit/75dfa0d202c1245ece7fb088e23047fdf31c6568)]:
  - @hyperbook/markdown@0.52.1

## 0.49.13

### Patch Changes

- Updated dependencies [[`25fabdf`](https://github.com/openpatch/hyperbook/commit/25fabdfe4a6af538f41041b233c3e5a02cf1b7f4), [`f81de0c`](https://github.com/openpatch/hyperbook/commit/f81de0c24a93a7a126f5358b7f1ed94139e8ee4f)]:
  - @hyperbook/markdown@0.52.0

## 0.49.12

### Patch Changes

- Updated dependencies [[`b28ca89`](https://github.com/openpatch/hyperbook/commit/b28ca894f26084fdf2e644e33d546efd7e55434f)]:
  - @hyperbook/markdown@0.51.0

## 0.49.11

### Patch Changes

- Updated dependencies [[`aca86a0`](https://github.com/openpatch/hyperbook/commit/aca86a0be14cc351a27ba998ac86e52dc9332a43)]:
  - @hyperbook/markdown@0.50.1

## 0.49.10

### Patch Changes

- Updated dependencies [[`291f477`](https://github.com/openpatch/hyperbook/commit/291f4772664aabaf5d5cd8a553ba1b1757855641)]:
  - @hyperbook/markdown@0.50.0

## 0.49.9

### Patch Changes

- Updated dependencies [[`54963f2`](https://github.com/openpatch/hyperbook/commit/54963f2e022cb90de6c74d1d28b80e34b51cb2bd)]:
  - @hyperbook/markdown@0.49.0

## 0.49.8

### Patch Changes

- Updated dependencies [[`3e9f9a9`](https://github.com/openpatch/hyperbook/commit/3e9f9a9a7b6dc48222ee10cb07ba4fa20fae5cb3)]:
  - @hyperbook/markdown@0.48.7

## 0.49.7

### Patch Changes

- Updated dependencies [[`28097df`](https://github.com/openpatch/hyperbook/commit/28097dfc6f7544d363789aa6368cd43935225886)]:
  - @hyperbook/fs@0.24.2
  - @hyperbook/markdown@0.48.6

## 0.49.6

### Patch Changes

- Updated dependencies [[`2298714`](https://github.com/openpatch/hyperbook/commit/22987149f801f5e1372ad0aaf89aea601172238f)]:
  - @hyperbook/markdown@0.48.6

## 0.49.5

### Patch Changes

- Updated dependencies [[`1d4f6df`](https://github.com/openpatch/hyperbook/commit/1d4f6df7e35ebc54b56dee024249e969da3856fe)]:
  - @hyperbook/markdown@0.48.5

## 0.49.4

### Patch Changes

- Updated dependencies [[`f8d67df`](https://github.com/openpatch/hyperbook/commit/f8d67df980e25ed17c88d80d0ffb36ef71f0b633)]:
  - @hyperbook/markdown@0.48.4
  - @hyperbook/fs@0.24.1

## 0.49.3

### Patch Changes

- Updated dependencies [[`503080e`](https://github.com/openpatch/hyperbook/commit/503080e0a8f1ede496e000e59802fcfad9d9ebc1)]:
  - @hyperbook/markdown@0.48.3

## 0.49.2

### Patch Changes

- Updated dependencies [[`9857116`](https://github.com/openpatch/hyperbook/commit/9857116239e8e0ccef14979605b937f17620cd1b)]:
  - @hyperbook/markdown@0.48.2

## 0.49.1

### Patch Changes

- Updated dependencies [[`ca5d844`](https://github.com/openpatch/hyperbook/commit/ca5d8441084ed4adf295f19556a5cc5d29a0e07f)]:
  - @hyperbook/markdown@0.48.1

## 0.49.0

### Minor Changes

- [`a51613f`](https://github.com/openpatch/hyperbook/commit/a51613fe7a8a0ac2b8f521bdae1405e18193f62f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add new `navigation` field for pages and sections, and improve styling coherence.

### Patch Changes

- Updated dependencies [[`a51613f`](https://github.com/openpatch/hyperbook/commit/a51613fe7a8a0ac2b8f521bdae1405e18193f62f)]:
  - @hyperbook/fs@0.24.0
  - @hyperbook/markdown@0.48.0
  - create-hyperbook@0.3.2

## 0.48.16

### Patch Changes

- [`7bc2a65`](https://github.com/openpatch/hyperbook/commit/7bc2a655f3dc4c9766fa29bb71cc6349f735f198) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Bump versions

- Updated dependencies [[`7bc2a65`](https://github.com/openpatch/hyperbook/commit/7bc2a655f3dc4c9766fa29bb71cc6349f735f198)]:
  - @hyperbook/markdown@0.47.2

## 0.48.15

### Patch Changes

- [`6fb2e9a`](https://github.com/openpatch/hyperbook/commit/6fb2e9a117ed251aeacbe16ffb3cae3d838bbf27) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix various typos and bugs:
  - Fix "Buildung" typo in build progress messages (should be "Building")
  - Fix "lanuage" typo in error message (should be "language")
  - Fix incorrect MIME type "plain/text" to "text/plain" in dev server
  - Fix "aspectRation" typo to "aspectRatio" in types and VSCode schema
  - Fix CSS property "aspectRatio:" to "aspect-ratio:" in embed directive
  - Fix incorrect repository URL in README (openpath → openpatch)
  - Update minimum Node.js version from 12.22.0 to 18
- Updated dependencies [[`8f3efe1`](https://github.com/openpatch/hyperbook/commit/8f3efe19ff44fde0b174cc50c0904b8bd09b753f), [`db806c9`](https://github.com/openpatch/hyperbook/commit/db806c9f23fbac79bb23c14629efce74cfd8f08f), [`6fb2e9a`](https://github.com/openpatch/hyperbook/commit/6fb2e9a117ed251aeacbe16ffb3cae3d838bbf27)]:
  - @hyperbook/fs@0.23.0
  - @hyperbook/markdown@0.47.1
  - create-hyperbook@0.3.1

## 0.48.14

### Patch Changes

- Updated dependencies [[`285212a`](https://github.com/openpatch/hyperbook/commit/285212a9ebc8aca431881d74e76528bdf4f2dc75)]:
  - @hyperbook/fs@0.22.0

## 0.48.13

### Patch Changes

- Updated dependencies [[`04ca48e`](https://github.com/openpatch/hyperbook/commit/04ca48e607d799c770c3b69708549f0206d9c58d)]:
  - @hyperbook/markdown@0.47.0

## 0.48.12

### Patch Changes

- Updated dependencies [[`47310d3`](https://github.com/openpatch/hyperbook/commit/47310d3406aff746924e498d3197db76a73d8826)]:
  - @hyperbook/markdown@0.46.2

## 0.48.11

### Patch Changes

- Updated dependencies [[`b0ebc52`](https://github.com/openpatch/hyperbook/commit/b0ebc52bccd63ced735757709013ed6c37adca0a)]:
  - @hyperbook/fs@0.21.2

## 0.48.10

### Patch Changes

- [`c5ae1cc`](https://github.com/openpatch/hyperbook/commit/c5ae1cc46e8b552e8c85725f94f197999da4fe5f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix path resolving when having an index.md in a directory.

- Updated dependencies [[`c5ae1cc`](https://github.com/openpatch/hyperbook/commit/c5ae1cc46e8b552e8c85725f94f197999da4fe5f)]:
  - @hyperbook/fs@0.21.1

## 0.48.9

### Patch Changes

- Updated dependencies [[`0cc1647`](https://github.com/openpatch/hyperbook/commit/0cc164760073bc95656e76c647fdeba7a187f3f0)]:
  - @hyperbook/markdown@0.46.1

## 0.48.8

### Patch Changes

- Updated dependencies [[`66a7234`](https://github.com/openpatch/hyperbook/commit/66a72340b367920e12349c988104fda6ebbcf3fc)]:
  - @hyperbook/markdown@0.46.0

## 0.48.7

### Patch Changes

- Updated dependencies [[`f01224f`](https://github.com/openpatch/hyperbook/commit/f01224f0a16deff51271fec740d0001eef544c39)]:
  - @hyperbook/markdown@0.45.0

## 0.48.6

### Patch Changes

- Updated dependencies [[`d2b1c7c`](https://github.com/openpatch/hyperbook/commit/d2b1c7c453c8c81486727aa8b2f07cb0f0d268ef)]:
  - @hyperbook/markdown@0.44.1

## 0.48.5

### Patch Changes

- Updated dependencies [[`28ec20e`](https://github.com/openpatch/hyperbook/commit/28ec20ee0da8d31ca166023b9fc645c047bb0a1a), [`5c6def7`](https://github.com/openpatch/hyperbook/commit/5c6def7d6a740fac7a0dc75b1172fd71b1de57c9)]:
  - @hyperbook/markdown@0.44.0

## 0.48.4

### Patch Changes

- [`208b695`](https://github.com/openpatch/hyperbook/commit/208b695f7a8eab8def611f7b94ffaf5b9988aded) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update pyodide to version 0.29.0

- Updated dependencies [[`208b695`](https://github.com/openpatch/hyperbook/commit/208b695f7a8eab8def611f7b94ffaf5b9988aded)]:
  - @hyperbook/markdown@0.43.5

## 0.48.3

### Patch Changes

- [`ed1497c`](https://github.com/openpatch/hyperbook/commit/ed1497cd7fe00bf542300380a9db62f98bc2a4b9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update learningmap

- Updated dependencies [[`ed1497c`](https://github.com/openpatch/hyperbook/commit/ed1497cd7fe00bf542300380a9db62f98bc2a4b9)]:
  - @hyperbook/markdown@0.43.4

## 0.48.2

### Patch Changes

- [`cfcd5da`](https://github.com/openpatch/hyperbook/commit/cfcd5da9e82099ea8169ba7ec95099d3eafbc93a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update learningmap

- Updated dependencies [[`cfcd5da`](https://github.com/openpatch/hyperbook/commit/cfcd5da9e82099ea8169ba7ec95099d3eafbc93a)]:
  - @hyperbook/markdown@0.43.3

## 0.48.1

### Patch Changes

- Updated dependencies [[`0888090`](https://github.com/openpatch/hyperbook/commit/088809075420a86cf14ade8f162eaf2cd99c9012)]:
  - create-hyperbook@0.3.0

## 0.48.0

### Minor Changes

- [`c6fcba4`](https://github.com/openpatch/hyperbook/commit/c6fcba4e8e87e12dbaaaf4d83a322d6fe0541462) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add create-hyperbook package for using `npx create hyperbook`

- [`9f93524`](https://github.com/openpatch/hyperbook/commit/9f935246904d22b73393fe9d7b2f4aae49011e78) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve the new command and make it accessible in the vs code extension.

### Patch Changes

- Updated dependencies [[`c6fcba4`](https://github.com/openpatch/hyperbook/commit/c6fcba4e8e87e12dbaaaf4d83a322d6fe0541462), [`9f93524`](https://github.com/openpatch/hyperbook/commit/9f935246904d22b73393fe9d7b2f4aae49011e78)]:
  - create-hyperbook@0.2.0

## 0.47.2

### Patch Changes

- [`129dd60`](https://github.com/openpatch/hyperbook/commit/129dd60eb5a871de0d5ed9b4610e9b342c459a98) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update learningmap

- Updated dependencies [[`129dd60`](https://github.com/openpatch/hyperbook/commit/129dd60eb5a871de0d5ed9b4610e9b342c459a98)]:
  - @hyperbook/markdown@0.43.2

## 0.47.1

### Patch Changes

- [`9a36558`](https://github.com/openpatch/hyperbook/commit/9a36558b0f90b05c972071953ce5f36203e93016) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update dependencies

- Updated dependencies [[`9a36558`](https://github.com/openpatch/hyperbook/commit/9a36558b0f90b05c972071953ce5f36203e93016)]:
  - @hyperbook/markdown@0.43.1

## 0.47.0

### Minor Changes

- [`159473a`](https://github.com/openpatch/hyperbook/commit/159473aa378de2596eb0f0d493a3a6a48dc007f1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Support relative links in next and prev of the frontmatter

### Patch Changes

- Updated dependencies [[`159473a`](https://github.com/openpatch/hyperbook/commit/159473aa378de2596eb0f0d493a3a6a48dc007f1)]:
  - @hyperbook/fs@0.21.0

## 0.46.0

### Minor Changes

- [`64f904b`](https://github.com/openpatch/hyperbook/commit/64f904b59afe0cd480887fc88205676fa45bef1d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Prev and next buttons are now visible even in if hide is true. You have to manually disable them with prev: and next: .

### Patch Changes

- Updated dependencies [[`64f904b`](https://github.com/openpatch/hyperbook/commit/64f904b59afe0cd480887fc88205676fa45bef1d)]:
  - @hyperbook/markdown@0.43.0

## 0.45.3

### Patch Changes

- [`3b9cef9`](https://github.com/openpatch/hyperbook/commit/3b9cef9fb15c3be43fbc967736f9cbfec0e67e25) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix scripts and styles not working in vs code

- Updated dependencies [[`3b9cef9`](https://github.com/openpatch/hyperbook/commit/3b9cef9fb15c3be43fbc967736f9cbfec0e67e25)]:
  - @hyperbook/markdown@0.42.3

## 0.45.2

### Patch Changes

- [`93f4966`](https://github.com/openpatch/hyperbook/commit/93f496654b2730d955ce2ddb766dfd98fefd9c68) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix glossary pages not using custom scripts and styles

## 0.45.1

### Patch Changes

- [`39f323c`](https://github.com/openpatch/hyperbook/commit/39f323c88062ec28700c659aa44d2766232f8d38) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix completion including duplicated beginning

## 0.45.0

### Minor Changes

- [`79edf2d`](https://github.com/openpatch/hyperbook/commit/79edf2d6593a68f801d274e84113fa13be002d4e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve completion providers and preview rendering

## 0.44.3

### Patch Changes

- [`8766f62`](https://github.com/openpatch/hyperbook/commit/8766f62c2450b8fc3fa1dae49323ec9cb2ae2a12) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix images have doubled base paths

- [`8766f62`](https://github.com/openpatch/hyperbook/commit/8766f62c2450b8fc3fa1dae49323ec9cb2ae2a12) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix vscode always showing pages in standalone mode.

- Updated dependencies [[`8766f62`](https://github.com/openpatch/hyperbook/commit/8766f62c2450b8fc3fa1dae49323ec9cb2ae2a12)]:
  - @hyperbook/markdown@0.42.2

## 0.44.2

### Patch Changes

- [`ec71ba3`](https://github.com/openpatch/hyperbook/commit/ec71ba3916fdb690203e471a5568643a9ff95cb7) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix learningmap with relative src not loading in VSCode extension

## 0.44.1

### Patch Changes

- [`601c959`](https://github.com/openpatch/hyperbook/commit/601c959da43b7437378f590e6e92fb8b7a6a3baa) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix learningmap not learning from relative path

- Updated dependencies [[`601c959`](https://github.com/openpatch/hyperbook/commit/601c959da43b7437378f590e6e92fb8b7a6a3baa)]:
  - @hyperbook/markdown@0.42.1

## 0.44.0

### Minor Changes

- [`1846430`](https://github.com/openpatch/hyperbook/commit/1846430dc148766c210104ab8ccbc9aca0bc71b8) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add complete state persistence to multievent directive with visual feedback restoration

  The multievent directive now saves and restores its complete state, including all visual feedback from evaluations. When users reload the page, they can see whether their task was evaluated as correct or incorrect.

  Features:

  - New `multievent` table in Dexie store with schema `id, state`
  - Automatic state saving on all user interactions (input changes, button clicks, evaluations)
  - Complete restoration of visual feedback including:
    - Green highlighting (#9f0) for correct answers
    - Orange striped backgrounds (#f90) for incorrect answers
    - Error indicators (🔍/🔎) next to items needing attention
    - Evaluation button state with green border when completed
    - Success/failure hint visibility
    - HangMan (word puzzle) progress and error display
    - Word search button states and highlighting
  - State is saved per multievent instance and per page URL
  - Seamless integration with existing export/import functionality

### Patch Changes

- Updated dependencies [[`1846430`](https://github.com/openpatch/hyperbook/commit/1846430dc148766c210104ab8ccbc9aca0bc71b8)]:
  - @hyperbook/markdown@0.42.0

## 0.43.0

### Minor Changes

- [#1035](https://github.com/openpatch/hyperbook/pull/1035) [`c4fddb6`](https://github.com/openpatch/hyperbook/commit/c4fddb66b15ab2808998296a0e7aa51a6e565193) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add custom data table to Dexie store for user-managed state persistence

  This adds a new `custom` table to the Hyperbook Dexie store, enabling users to persist arbitrary JSON data in the browser's IndexedDB.

  Features:

  - New `custom` table with schema `id, payload` for storing user-defined data
  - Comprehensive documentation in the advanced section showing how to use the API
  - Automatic inclusion in existing export/import functionality
  - Full support for storing and retrieving JSON data using `store.custom.put()` and `store.custom.get()`

### Patch Changes

- Updated dependencies [[`c4fddb6`](https://github.com/openpatch/hyperbook/commit/c4fddb66b15ab2808998296a0e7aa51a6e565193)]:
  - @hyperbook/markdown@0.41.0

## 0.42.0

### Minor Changes

- Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add custom data table to Dexie store for user-managed state persistence

  This adds a new `custom` table to the Hyperbook Dexie store, enabling users to persist arbitrary JSON data in the browser's IndexedDB.

  Features:

  - New `custom` table with schema `id, payload` for storing user-defined data
  - Comprehensive documentation in the advanced section showing how to use the API
  - Automatic inclusion in existing export/import functionality
  - Full support for storing and retrieving JSON data using `store.custom.put()` and `store.custom.get()`

### Patch Changes

- Updated dependencies:
  - @hyperbook/markdown@0.40.0

## 0.41.0

### Minor Changes

- [`4a94df7`](https://github.com/openpatch/hyperbook/commit/4a94df7c951e8dc0e4bbaf0cbfff03a87decd230) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Open external links in a new tab

### Patch Changes

- Updated dependencies [[`4a94df7`](https://github.com/openpatch/hyperbook/commit/4a94df7c951e8dc0e4bbaf0cbfff03a87decd230)]:
  - @hyperbook/markdown@0.39.0

## 0.40.0

### Minor Changes

- [#1027](https://github.com/openpatch/hyperbook/pull/1027) [`cf0b13a`](https://github.com/openpatch/hyperbook/commit/cf0b13abb37ead597a3b7b961fd9a347b2e89bd6) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add new textinput directive for persistent text input with Dexie store integration

  This adds a new `::textinput` markdown directive that creates interactive text input areas with automatic persistence to the browser's Dexie database.

  Features:

  - Customizable placeholder and height attributes
  - Automatic save with debouncing for performance
  - Multiple independent inputs via custom IDs
  - Full light and dark mode support
  - Responsive design with error handling

### Patch Changes

- Updated dependencies [[`cf0b13a`](https://github.com/openpatch/hyperbook/commit/cf0b13abb37ead597a3b7b961fd9a347b2e89bd6)]:
  - @hyperbook/markdown@0.38.0

## 0.39.2

### Patch Changes

- [`08b5a56`](https://github.com/openpatch/hyperbook/commit/08b5a56a3a34f55af81b0094070f8760de7fcc88) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix favicon path

- Fix relative path

- Updated dependencies [[`08b5a56`](https://github.com/openpatch/hyperbook/commit/08b5a56a3a34f55af81b0094070f8760de7fcc88)]:
  - @hyperbook/markdown@0.37.2

## 0.39.1

### Patch Changes

- [`4048965`](https://github.com/openpatch/hyperbook/commit/4048965a0071ccf874c31c99375ec549a7170a3f) Thanks [@github-actions[bot]](https://github.com/github-actions%5Bbot%5D)! - Fix sqlide custom db not using the correct url

- Updated dependencies [[`4048965`](https://github.com/openpatch/hyperbook/commit/4048965a0071ccf874c31c99375ec549a7170a3f)]:
  - @hyperbook/markdown@0.37.1

## 0.39.0

### Minor Changes

- [`5373ec3`](https://github.com/openpatch/hyperbook/commit/5373ec312c2ede462422003300e325d3d8439dad) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Use learningmap web component for the real project

### Patch Changes

- Updated dependencies [[`5373ec3`](https://github.com/openpatch/hyperbook/commit/5373ec312c2ede462422003300e325d3d8439dad)]:
  - @hyperbook/markdown@0.37.0

## 0.38.5

### Patch Changes

- [`18ef87a`](https://github.com/openpatch/hyperbook/commit/18ef87abfa7e98ed93e6c174040b4954add08cfc) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Change last fix to keep backward-compatability

- Updated dependencies [[`18ef87a`](https://github.com/openpatch/hyperbook/commit/18ef87abfa7e98ed93e6c174040b4954add08cfc)]:
  - @hyperbook/markdown@0.36.2

## 0.38.4

### Patch Changes

- [`0bfb0bd`](https://github.com/openpatch/hyperbook/commit/0bfb0bdfc3a2f4b8d5645765953784373de55ebf) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix GeoGebra not loading the correct file

- Updated dependencies [[`0bfb0bd`](https://github.com/openpatch/hyperbook/commit/0bfb0bdfc3a2f4b8d5645765953784373de55ebf)]:
  - @hyperbook/markdown@0.36.1

## 0.38.3

### Patch Changes

- [`e7fa21c`](https://github.com/openpatch/hyperbook/commit/e7fa21c76bc94b80542141daae2e0b83ce1074c4) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix saving width and height in learningmaps

- Updated dependencies []:
  - @hyperbook/markdown@0.36.0

## 0.38.2

### Patch Changes

- Updated dependencies [[`ae25b60`](https://github.com/openpatch/hyperbook/commit/ae25b605ab2b4945c62d4d9e83955af57fa50b00)]:
  - @hyperbook/markdown@0.36.0
  - @hyperbook/fs@0.20.0

## 0.38.1

### Patch Changes

- Updated dependencies [[`9c96045`](https://github.com/openpatch/hyperbook/commit/9c96045020c45dc06cc2da8e86de2fa6c2ba2a32)]:
  - @hyperbook/markdown@0.35.1

## 0.38.0

### Minor Changes

- [#1011](https://github.com/openpatch/hyperbook/pull/1011) [`f6f1b25`](https://github.com/openpatch/hyperbook/commit/f6f1b25f7a07e2cfcd8c2cfeb1807788aaa6c307) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Vastly improved learningmap element

### Patch Changes

- Updated dependencies [[`f6f1b25`](https://github.com/openpatch/hyperbook/commit/f6f1b25f7a07e2cfcd8c2cfeb1807788aaa6c307)]:
  - @hyperbook/markdown@0.35.0
  - @hyperbook/fs@0.20.0

## 0.37.2

### Patch Changes

- [`fa3ecfa`](https://github.com/openpatch/hyperbook/commit/fa3ecfa082f6f13c292f504d4260910a0425c3bb) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Retain scroll position in dev-mode when the page reloads.

## 0.37.1

### Patch Changes

- [`44f6627`](https://github.com/openpatch/hyperbook/commit/44f6627748f55bc49d10a59455a500c006334c93) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix url not prefixed correctly in learningmaps

- Updated dependencies [[`44f6627`](https://github.com/openpatch/hyperbook/commit/44f6627748f55bc49d10a59455a500c006334c93)]:
  - @hyperbook/markdown@0.34.1

## 0.37.0

### Minor Changes

- [`25a216f`](https://github.com/openpatch/hyperbook/commit/25a216f4f3d4b63f2c1db89880e7e0ee29d84da8) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add learningmap element

### Patch Changes

- Updated dependencies [[`25a216f`](https://github.com/openpatch/hyperbook/commit/25a216f4f3d4b63f2c1db89880e7e0ee29d84da8)]:
  - @hyperbook/markdown@0.34.0

## 0.36.3

### Patch Changes

- [`5c65176`](https://github.com/openpatch/hyperbook/commit/5c65176472e27865696574ec398d5480899b96df) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix all IDEs not showing the correct code

- Updated dependencies [[`5c65176`](https://github.com/openpatch/hyperbook/commit/5c65176472e27865696574ec398d5480899b96df)]:
  - @hyperbook/markdown@0.33.3

## 0.36.2

### Patch Changes

- [`6f41f96`](https://github.com/openpatch/hyperbook/commit/6f41f963ad592c2aa45e122a7c4fd89c3f596a75) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix alert not working correctly in other container elements

- Updated dependencies [[`6f41f96`](https://github.com/openpatch/hyperbook/commit/6f41f963ad592c2aa45e122a7c4fd89c3f596a75)]:
  - @hyperbook/markdown@0.33.2

## 0.36.1

### Patch Changes

- [`b585d55`](https://github.com/openpatch/hyperbook/commit/b585d55638e4efb97ef71def8619dd8fd979845d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix alignment when using a block element after an image.

- Updated dependencies [[`b585d55`](https://github.com/openpatch/hyperbook/commit/b585d55638e4efb97ef71def8619dd8fd979845d)]:
  - @hyperbook/markdown@0.33.1

## 0.36.0

### Minor Changes

- [`287dd41`](https://github.com/openpatch/hyperbook/commit/287dd41e1bece7b5ba1295c4f9db19934c34b611) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Autoload math display libraries in all h5p elements.

- [`7ef905d`](https://github.com/openpatch/hyperbook/commit/7ef905d4f19828034d57af230a0ab2335689d9a3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add c and l variables to snippets to allow for dynamic amount of colons.

### Patch Changes

- Updated dependencies [[`287dd41`](https://github.com/openpatch/hyperbook/commit/287dd41e1bece7b5ba1295c4f9db19934c34b611), [`7ef905d`](https://github.com/openpatch/hyperbook/commit/7ef905d4f19828034d57af230a0ab2335689d9a3)]:
  - @hyperbook/markdown@0.33.0
  - @hyperbook/fs@0.19.0

## 0.35.0

### Minor Changes

- [`f9e5bb7`](https://github.com/openpatch/hyperbook/commit/f9e5bb7be1970a6e1fb9fa444f4b6063dfa5fbd6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Use alert color for headings, links and bold text

### Patch Changes

- Updated dependencies [[`f9e5bb7`](https://github.com/openpatch/hyperbook/commit/f9e5bb7be1970a6e1fb9fa444f4b6063dfa5fbd6)]:
  - @hyperbook/markdown@0.32.0

## 0.34.0

### Minor Changes

- [`e6dabb8`](https://github.com/openpatch/hyperbook/commit/e6dabb8e4a47930c21ae479cabc25c6727215206) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add custom alerts

### Patch Changes

- Updated dependencies [[`e6dabb8`](https://github.com/openpatch/hyperbook/commit/e6dabb8e4a47930c21ae479cabc25c6727215206)]:
  - @hyperbook/markdown@0.31.0

## 0.33.0

### Minor Changes

- [`3f6ac8c`](https://github.com/openpatch/hyperbook/commit/3f6ac8cc3009d5eb7a1085119d046a5602b277b9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add image positioning and styling options

### Patch Changes

- Updated dependencies [[`3f6ac8c`](https://github.com/openpatch/hyperbook/commit/3f6ac8cc3009d5eb7a1085119d046a5602b277b9)]:
  - @hyperbook/markdown@0.30.0

## 0.32.7

### Patch Changes

- [`e3d104d`](https://github.com/openpatch/hyperbook/commit/e3d104d8d6154ef35474a919e7d995bdc579ad67) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Use js extension instead of mjs to improve compatability with common servers.

- [`bfd5fd0`](https://github.com/openpatch/hyperbook/commit/bfd5fd0a58f7a19a4a3b22e82fc0e2b16c43fe73) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix sub and superscript interfering with links.

- Updated dependencies [[`e3d104d`](https://github.com/openpatch/hyperbook/commit/e3d104d8d6154ef35474a919e7d995bdc579ad67), [`bfd5fd0`](https://github.com/openpatch/hyperbook/commit/bfd5fd0a58f7a19a4a3b22e82fc0e2b16c43fe73)]:
  - @hyperbook/markdown@0.29.5

## 0.32.6

### Patch Changes

- [`cc0aad9`](https://github.com/openpatch/hyperbook/commit/cc0aad93558dfce8072c31549bd7c8d9e5a927b6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix toc configuration one more time

- Updated dependencies [[`cc0aad9`](https://github.com/openpatch/hyperbook/commit/cc0aad93558dfce8072c31549bd7c8d9e5a927b6)]:
  - @hyperbook/markdown@0.29.4

## 0.32.5

### Patch Changes

- [`29a1464`](https://github.com/openpatch/hyperbook/commit/29a146441bf28fe85c2e755c7119da1a7d39340e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix toc and qrcode configurations not working correct.

- Updated dependencies [[`29a1464`](https://github.com/openpatch/hyperbook/commit/29a146441bf28fe85c2e755c7119da1a7d39340e)]:
  - @hyperbook/markdown@0.29.3
  - @hyperbook/fs@0.18.3

## 0.32.4

### Patch Changes

- [#992](https://github.com/openpatch/hyperbook/pull/992) [`a30a565`](https://github.com/openpatch/hyperbook/commit/a30a565778ae53b377d7da5c85f2d22f949d4a92) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update emoji shortcodes.

- Updated dependencies [[`a30a565`](https://github.com/openpatch/hyperbook/commit/a30a565778ae53b377d7da5c85f2d22f949d4a92)]:
  - @hyperbook/markdown@0.29.2

## 0.32.3

### Patch Changes

- [`c18ba75`](https://github.com/openpatch/hyperbook/commit/c18ba75d415e3d23eb1fafb7ebe69eac082457e0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix colons in headings not working. Fix spaces in filenames causing trouble. Add option to disable code highlighting and copy button for inline code blocks.

- Updated dependencies [[`c18ba75`](https://github.com/openpatch/hyperbook/commit/c18ba75d415e3d23eb1fafb7ebe69eac082457e0)]:
  - @hyperbook/fs@0.18.3
  - @hyperbook/markdown@0.29.1

## 0.32.2

### Patch Changes

- [`91587c4`](https://github.com/openpatch/hyperbook/commit/91587c465412956142c0798a65258ebbfb8986bf) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix build crashes if index.md is empty

- Updated dependencies [[`91587c4`](https://github.com/openpatch/hyperbook/commit/91587c465412956142c0798a65258ebbfb8986bf)]:
  - @hyperbook/fs@0.18.2

## 0.32.1

### Patch Changes

- [`e93c807`](https://github.com/openpatch/hyperbook/commit/e93c807db31d22bdc1b30d88bece90f1f7360912) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix sections need a index.md

- Updated dependencies [[`e93c807`](https://github.com/openpatch/hyperbook/commit/e93c807db31d22bdc1b30d88bece90f1f7360912)]:
  - @hyperbook/fs@0.18.1

## 0.32.0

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

### Patch Changes

- Updated dependencies [[`b914f85`](https://github.com/openpatch/hyperbook/commit/b914f8580aaae9969cb2be97b5ab6f1e7ce8564f)]:
  - @hyperbook/fs@0.18.0
  - @hyperbook/markdown@0.29.0

## 0.31.5

### Patch Changes

- [`829d71d`](https://github.com/openpatch/hyperbook/commit/829d71dc228d2fd4ba1d75d0c58095326afcfaa6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Do not parse e.g. :1 as a element. Only parse the documented elements.

- Updated dependencies [[`829d71d`](https://github.com/openpatch/hyperbook/commit/829d71dc228d2fd4ba1d75d0c58095326afcfaa6)]:
  - @hyperbook/markdown@0.28.5

## 0.31.4

### Patch Changes

- [`d2a02f5`](https://github.com/openpatch/hyperbook/commit/d2a02f502f69f1f216750ffd33ef84bcbab72d94) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix qr codes not showing correctly

- Updated dependencies [[`d2a02f5`](https://github.com/openpatch/hyperbook/commit/d2a02f502f69f1f216750ffd33ef84bcbab72d94)]:
  - @hyperbook/markdown@0.28.4

## 0.31.3

### Patch Changes

- [`5544ee7`](https://github.com/openpatch/hyperbook/commit/5544ee723a8b3b201509480718aa55c4868c9cf3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Default to youtube-nocookie

- Updated dependencies [[`5544ee7`](https://github.com/openpatch/hyperbook/commit/5544ee723a8b3b201509480718aa55c4868c9cf3)]:
  - @hyperbook/markdown@0.28.3

## 0.31.2

### Patch Changes

- [`7910a8e`](https://github.com/openpatch/hyperbook/commit/7910a8ee4a002c54dafc1d5d29d0e5f0b49b04e8) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve table responsive design.

- Updated dependencies [[`7910a8e`](https://github.com/openpatch/hyperbook/commit/7910a8ee4a002c54dafc1d5d29d0e5f0b49b04e8)]:
  - @hyperbook/markdown@0.28.2

## 0.31.1

### Patch Changes

- [`38fb9b5`](https://github.com/openpatch/hyperbook/commit/38fb9b565ec8eb865507401d07cd04eee4909a53) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix syntax for multievent

- [`b4b9593`](https://github.com/openpatch/hyperbook/commit/b4b9593aa46c33b47aa311e6aa7c8d0117bd753b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update dependencies

- Updated dependencies [[`b4b9593`](https://github.com/openpatch/hyperbook/commit/b4b9593aa46c33b47aa311e6aa7c8d0117bd753b)]:
  - @hyperbook/markdown@0.28.1
  - @hyperbook/fs@0.17.3

## 0.31.0

### Minor Changes

- [`9938ddd`](https://github.com/openpatch/hyperbook/commit/9938ddd3fe0876f7e69507593349d8f6d090934e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add multievent element

### Patch Changes

- Updated dependencies [[`9938ddd`](https://github.com/openpatch/hyperbook/commit/9938ddd3fe0876f7e69507593349d8f6d090934e)]:
  - @hyperbook/markdown@0.28.0

## 0.30.1

### Patch Changes

- [`8545973`](https://github.com/openpatch/hyperbook/commit/8545973ded8a8da94bda1485f5560a5f62c64153) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Styling Improvements:
  - Increased the width of the navigation to utilize more horizontal space.
  - Reduced base font size to 14px for improved readability and a more compact layout.
  - Decreased header height to 60px to maximize vertical content space.
- Updated dependencies [[`8545973`](https://github.com/openpatch/hyperbook/commit/8545973ded8a8da94bda1485f5560a5f62c64153)]:
  - @hyperbook/markdown@0.27.0

## 0.30.0

### Minor Changes

- [`ff50422`](https://github.com/openpatch/hyperbook/commit/ff504220e5c57607d51f858e5c9a46dde252f8fc) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add jsxgraph element

### Patch Changes

- Updated dependencies [[`ff50422`](https://github.com/openpatch/hyperbook/commit/ff504220e5c57607d51f858e5c9a46dde252f8fc)]:
  - @hyperbook/markdown@0.26.0

## 0.29.5

### Patch Changes

- [`9671fff`](https://github.com/openpatch/hyperbook/commit/9671fffd2f52d272e346a70f2727ed7ad9c894f7) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The development server does not crash anymore, when an error occurs.

- Updated dependencies [[`9671fff`](https://github.com/openpatch/hyperbook/commit/9671fffd2f52d272e346a70f2727ed7ad9c894f7)]:
  - @hyperbook/fs@0.17.2

## 0.29.4

### Patch Changes

- [`660d949`](https://github.com/openpatch/hyperbook/commit/660d9491198ffaeeda9141f4d634bfda202a8963) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The reset button for GeoGebra did not rerun the initial commands.

- Updated dependencies [[`660d949`](https://github.com/openpatch/hyperbook/commit/660d9491198ffaeeda9141f4d634bfda202a8963)]:
  - @hyperbook/markdown@0.25.4

## 0.29.3

### Patch Changes

- [`86714e6`](https://github.com/openpatch/hyperbook/commit/86714e6838547ccb1e779fb9ba765168c93bd37f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fire resize event after the collapsible is expanded.

- Updated dependencies [[`86714e6`](https://github.com/openpatch/hyperbook/commit/86714e6838547ccb1e779fb9ba765168c93bd37f)]:
  - @hyperbook/markdown@0.25.3

## 0.29.2

### Patch Changes

- [`8712ab5`](https://github.com/openpatch/hyperbook/commit/8712ab5557f00ef85a782f9219829e1f1eba5973) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fire resize event when a collapsible is opened. This is need for GeoGebra to resize the applet.

- Updated dependencies [[`8712ab5`](https://github.com/openpatch/hyperbook/commit/8712ab5557f00ef85a782f9219829e1f1eba5973)]:
  - @hyperbook/markdown@0.25.2

## 0.29.1

### Patch Changes

- [`ba25548`](https://github.com/openpatch/hyperbook/commit/ba255486bb005b5c1836354e8ca9292b4f3a859d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve responsive scaling of the geogebra element and save/load its current state.

- Updated dependencies [[`549b9d8`](https://github.com/openpatch/hyperbook/commit/549b9d8947a5c860bf8029a6c20a1ab86d2549df), [`ba25548`](https://github.com/openpatch/hyperbook/commit/ba255486bb005b5c1836354e8ca9292b4f3a859d)]:
  - @hyperbook/markdown@0.25.1

## 0.29.0

### Minor Changes

- [#964](https://github.com/openpatch/hyperbook/pull/964) [`6557bb3`](https://github.com/openpatch/hyperbook/commit/6557bb3116aff3c2091922998c34d7559fa3c863) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add h5p element

### Patch Changes

- Updated dependencies [[`6557bb3`](https://github.com/openpatch/hyperbook/commit/6557bb3116aff3c2091922998c34d7559fa3c863)]:
  - @hyperbook/markdown@0.25.0

## 0.28.19

### Patch Changes

- [`e1720b5`](https://github.com/openpatch/hyperbook/commit/e1720b5eec08da070bd76881e47c23b6850bb880) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update dependencies

- Updated dependencies [[`e1720b5`](https://github.com/openpatch/hyperbook/commit/e1720b5eec08da070bd76881e47c23b6850bb880)]:
  - @hyperbook/markdown@0.24.13
  - @hyperbook/fs@0.17.1

## 0.28.18

### Patch Changes

- Updated dependencies [[`2641bc4`](https://github.com/openpatch/hyperbook/commit/2641bc4a15b3b93d33ded59f3983847943bd1b81)]:
  - @hyperbook/markdown@0.24.12

## 0.28.17

### Patch Changes

- Updated dependencies [[`08bde20`](https://github.com/openpatch/hyperbook/commit/08bde20e5a832f6777963fc478a8987b86ee2921)]:
  - @hyperbook/markdown@0.24.11

## 0.28.16

### Patch Changes

- Updated dependencies [[`e2e97e7`](https://github.com/openpatch/hyperbook/commit/e2e97e7cc602da2fd8bb3bfba22c0ec7a1dd4cc9)]:
  - @hyperbook/markdown@0.24.10

## 0.28.15

### Patch Changes

- Updated dependencies [[`69328bb`](https://github.com/openpatch/hyperbook/commit/69328bb8b52cb683246a0d553941e249d89a7bf6)]:
  - @hyperbook/fs@0.17.0

## 0.28.14

### Patch Changes

- Updated dependencies [[`9139c65`](https://github.com/openpatch/hyperbook/commit/9139c6543491ee3295981985e523bf6757b7bf76)]:
  - @hyperbook/markdown@0.24.9

## 0.28.13

### Patch Changes

- Updated dependencies [[`b28e9d5`](https://github.com/openpatch/hyperbook/commit/b28e9d5359b22bae30df0fb0665a03da3f889653)]:
  - @hyperbook/markdown@0.24.8

## 0.28.12

### Patch Changes

- Updated dependencies [[`e9bfec9`](https://github.com/openpatch/hyperbook/commit/e9bfec9f06eccabb119f8800274c69d14b2c0211), [`de22a0c`](https://github.com/openpatch/hyperbook/commit/de22a0cad0cad1b8ae9ff216b1c710a03f4a3b5b)]:
  - @hyperbook/fs@0.16.1
  - @hyperbook/markdown@0.24.7

## 0.28.11

### Patch Changes

- Updated dependencies [[`8adce9d`](https://github.com/openpatch/hyperbook/commit/8adce9d3dc345886f0b3e7a2fd3e4d848b00e183)]:
  - @hyperbook/markdown@0.24.6

## 0.28.10

### Patch Changes

- Updated dependencies [[`dcda048`](https://github.com/openpatch/hyperbook/commit/dcda048737044f38ec7a6c5a64e122acd0932a28)]:
  - @hyperbook/markdown@0.24.5

## 0.28.9

### Patch Changes

- Updated dependencies [[`f36eb85`](https://github.com/openpatch/hyperbook/commit/f36eb85b025b654dd2e217f40b7d598ae2b9c2d3)]:
  - @hyperbook/markdown@0.24.4

## 0.28.8

### Patch Changes

- Updated dependencies [[`327a4e9`](https://github.com/openpatch/hyperbook/commit/327a4e98cc52c0ac073a3a0b0c13ce5d4cecc6c8)]:
  - @hyperbook/markdown@0.24.3

## 0.28.7

### Patch Changes

- Updated dependencies [[`049053a`](https://github.com/openpatch/hyperbook/commit/049053ab19afac0d6379b33e49a7290a2e5132a2), [`e9ffcd2`](https://github.com/openpatch/hyperbook/commit/e9ffcd2b190fce63a9db7d15519201cd8cb8ef55)]:
  - @hyperbook/markdown@0.24.2

## 0.28.6

### Patch Changes

- [`c0f47d9`](https://github.com/openpatch/hyperbook/commit/c0f47d9a55c696740bb10c2e99270369d6feabe5) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix collapsible button selector not bleeding into other buttons

- Updated dependencies [[`c0f47d9`](https://github.com/openpatch/hyperbook/commit/c0f47d9a55c696740bb10c2e99270369d6feabe5)]:
  - @hyperbook/markdown@0.24.1

## 0.28.5

### Patch Changes

- Updated dependencies [[`79ea7bb`](https://github.com/openpatch/hyperbook/commit/79ea7bb3c8a80776aa7a9aef1698d87145d8cc09)]:
  - @hyperbook/markdown@0.24.0

## 0.28.4

### Patch Changes

- Updated dependencies [[`8019a88`](https://github.com/openpatch/hyperbook/commit/8019a88ce03f80a8e8a8bbce6671f6589da38442)]:
  - @hyperbook/markdown@0.23.2

## 0.28.3

### Patch Changes

- Updated dependencies [[`e46f8ae`](https://github.com/openpatch/hyperbook/commit/e46f8ae9fce8915a08de3f3c5a880dbe1bfa1150)]:
  - @hyperbook/markdown@0.23.1

## 0.28.2

### Patch Changes

- Updated dependencies [[`b5a41e0`](https://github.com/openpatch/hyperbook/commit/b5a41e00a014a77dd13a5e8d13009c5c2462cb15), [`b5a41e0`](https://github.com/openpatch/hyperbook/commit/b5a41e00a014a77dd13a5e8d13009c5c2462cb15)]:
  - @hyperbook/markdown@0.23.0
  - @hyperbook/fs@0.16.0

## 0.28.1

### Patch Changes

- Updated dependencies [[`2ed165e`](https://github.com/openpatch/hyperbook/commit/2ed165ef62341d7dd4fa073a4f913dd352da809e)]:
  - @hyperbook/markdown@0.22.1

## 0.28.0

### Minor Changes

- [`cd6535e`](https://github.com/openpatch/hyperbook/commit/cd6535e236f8ae64b28003dd196f37413a50e5a3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add trailingSlash back

### Patch Changes

- Updated dependencies []:
  - @hyperbook/fs@0.16.0
  - @hyperbook/markdown@0.22.0

## 0.27.12

### Patch Changes

- Updated dependencies [[`b0a1d3e`](https://github.com/openpatch/hyperbook/commit/b0a1d3e08118a3c3ba6406ec8bf9aec0683a3df5), [`b0a1d3e`](https://github.com/openpatch/hyperbook/commit/b0a1d3e08118a3c3ba6406ec8bf9aec0683a3df5)]:
  - @hyperbook/markdown@0.22.0

## 0.27.11

### Patch Changes

- Updated dependencies [[`3da49ba`](https://github.com/openpatch/hyperbook/commit/3da49baf31f414d8c1de7e4c4fcdac6b8556674f)]:
  - @hyperbook/markdown@0.21.0

## 0.27.10

### Patch Changes

- Updated dependencies [[`33724b8`](https://github.com/openpatch/hyperbook/commit/33724b8c46c588d30bce661c32244fc34896209f)]:
  - @hyperbook/markdown@0.20.0

## 0.27.9

### Patch Changes

- Updated dependencies [[`8d23c1a`](https://github.com/openpatch/hyperbook/commit/8d23c1a80c1f344a7c5bf2a43d7ebaf90d816d0c)]:
  - @hyperbook/markdown@0.19.0

## 0.27.8

### Patch Changes

- Updated dependencies [[`7af5dd0`](https://github.com/openpatch/hyperbook/commit/7af5dd0c41bf47f0bbd2ff4f4d16a5411e7ccccb)]:
  - @hyperbook/markdown@0.18.0

## 0.27.7

### Patch Changes

- Updated dependencies [[`124f573`](https://github.com/openpatch/hyperbook/commit/124f573acddab763617f6bdfd261d64aca516f26)]:
  - @hyperbook/markdown@0.17.1

## 0.27.6

### Patch Changes

- Updated dependencies [[`05b262a`](https://github.com/openpatch/hyperbook/commit/05b262af61d920ed4b0dc4d3b3e88c85424e74cf), [`7126cb7`](https://github.com/openpatch/hyperbook/commit/7126cb7349b3ad54d1593bce72dc364b14a27e68), [`769228e`](https://github.com/openpatch/hyperbook/commit/769228eea963ba58147747362aa50ffc4c8fba3c)]:
  - @hyperbook/markdown@0.17.0

## 0.27.5

### Patch Changes

- Updated dependencies [[`27d2f47`](https://github.com/openpatch/hyperbook/commit/27d2f47e0e669b3738f62206bed767d29abce18a)]:
  - @hyperbook/fs@0.16.0

## 0.27.4

### Patch Changes

- Updated dependencies [[`28d5912`](https://github.com/openpatch/hyperbook/commit/28d5912d977c6eb4eb57d5f222a96d3fc5387282)]:
  - @hyperbook/markdown@0.16.0

## 0.27.3

### Patch Changes

- Updated dependencies [[`d4876f7`](https://github.com/openpatch/hyperbook/commit/d4876f7db102a98da1d37f10a3e15633f396ce1f)]:
  - @hyperbook/markdown@0.15.3

## 0.27.2

### Patch Changes

- Updated dependencies [[`a63ee6b`](https://github.com/openpatch/hyperbook/commit/a63ee6b3cefac39f90ba6f368886a7ed73d9f40c)]:
  - @hyperbook/markdown@0.15.2

## 0.27.1

### Patch Changes

- [`3cdf623`](https://github.com/openpatch/hyperbook/commit/3cdf6235fc52061977e856f5df99df1f68a25742) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix searchEl not found

- Updated dependencies [[`3cdf623`](https://github.com/openpatch/hyperbook/commit/3cdf6235fc52061977e856f5df99df1f68a25742)]:
  - @hyperbook/markdown@0.15.1

## 0.27.0

### Minor Changes

- [#909](https://github.com/openpatch/hyperbook/pull/909) [`88071bd`](https://github.com/openpatch/hyperbook/commit/88071bd13ca297a32f110e322e7142e7b0406736) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add GeoGebra element.

### Patch Changes

- Updated dependencies [[`88071bd`](https://github.com/openpatch/hyperbook/commit/88071bd13ca297a32f110e322e7142e7b0406736)]:
  - @hyperbook/markdown@0.15.0

## 0.26.0

### Minor Changes

- [#907](https://github.com/openpatch/hyperbook/pull/907) [`eaeaf29`](https://github.com/openpatch/hyperbook/commit/eaeaf293532494607385f4e8d927ffb3716dcc6f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add option to enable search. Just set the search key to true in your hyperbook config and a search icon will be visible in the top right hand corner.

### Patch Changes

- Updated dependencies [[`eaeaf29`](https://github.com/openpatch/hyperbook/commit/eaeaf293532494607385f4e8d927ffb3716dcc6f)]:
  - @hyperbook/markdown@0.14.0
  - @hyperbook/fs@0.15.0

## 0.25.11

### Patch Changes

- Updated dependencies [[`2ab94ae`](https://github.com/openpatch/hyperbook/commit/2ab94aea525c2b67c156313f13d9662efad5d8a6)]:
  - @hyperbook/markdown@0.13.2

## 0.25.10

### Patch Changes

- Updated dependencies [[`300e589`](https://github.com/openpatch/hyperbook/commit/300e589f9de4fa6dc5ed76e4649240c93a8eae6c)]:
  - @hyperbook/markdown@0.13.1

## 0.25.9

### Patch Changes

- Updated dependencies [[`d9f0b71`](https://github.com/openpatch/hyperbook/commit/d9f0b711775195fc56d9706dc196edf577591b2e)]:
  - @hyperbook/markdown@0.13.0
  - @hyperbook/fs@0.15.0

## 0.25.8

### Patch Changes

- Updated dependencies [[`d5bcb38`](https://github.com/openpatch/hyperbook/commit/d5bcb38e2b641a292bae161ee3b1893d80b14360)]:
  - @hyperbook/markdown@0.12.2

## 0.25.7

### Patch Changes

- [`eb6c5a3`](https://github.com/openpatch/hyperbook/commit/eb6c5a3ae05721fee0a657ccb63124d6e1194d22) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - move qr code generation to the client

- Updated dependencies [[`eb6c5a3`](https://github.com/openpatch/hyperbook/commit/eb6c5a3ae05721fee0a657ccb63124d6e1194d22)]:
  - @hyperbook/markdown@0.12.1

## 0.25.6

### Patch Changes

- Updated dependencies [[`8536870`](https://github.com/openpatch/hyperbook/commit/8536870623eb21bfaeffc0c65022584c26ea75c9)]:
  - @hyperbook/markdown@0.12.0
  - @hyperbook/fs@0.14.1

## 0.25.5

### Patch Changes

- Updated dependencies [[`2074212`](https://github.com/openpatch/hyperbook/commit/20742126a69229186a01ed7384b7c9ff5af483bd)]:
  - @hyperbook/fs@0.14.1

## 0.25.4

### Patch Changes

- Updated dependencies [[`6347d43`](https://github.com/openpatch/hyperbook/commit/6347d4392318e6bc8f52c4543fc65da7317f7d13)]:
  - @hyperbook/markdown@0.11.2

## 0.25.3

### Patch Changes

- Updated dependencies [[`440abf8`](https://github.com/openpatch/hyperbook/commit/440abf80ffcbcf70a0aed053ce58e0a36034eec1)]:
  - @hyperbook/markdown@0.11.1

## 0.25.2

### Patch Changes

- Updated dependencies [[`4fe7d11`](https://github.com/openpatch/hyperbook/commit/4fe7d1127f79936a9479877d264f4988073f8859), [`cfb27a1`](https://github.com/openpatch/hyperbook/commit/cfb27a112ede0ac7850bddd10474d23485f9f052), [`e73a321`](https://github.com/openpatch/hyperbook/commit/e73a321f46eb8de4002361e259de8080266f35c1)]:
  - @hyperbook/markdown@0.11.0

## 0.25.1

### Patch Changes

- Updated dependencies [[`5588011`](https://github.com/openpatch/hyperbook/commit/5588011c3819816de125a3bea3513f8539f650f8)]:
  - @hyperbook/markdown@0.10.1

## 0.25.0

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

### Patch Changes

- Updated dependencies [[`26ae87e`](https://github.com/openpatch/hyperbook/commit/26ae87e19b01b6c2f45590ade4d681c5a27c932a)]:
  - @hyperbook/markdown@0.10.0
  - @hyperbook/fs@0.14.0

## 0.24.3

### Patch Changes

- Updated dependencies [[`2bfe682`](https://github.com/openpatch/hyperbook/commit/2bfe6828e578399c405bf4fc52fb1845efe2fb6a)]:
  - @hyperbook/element-bitflow@0.2.3
  - @hyperbook/element-mermaid@0.3.7
  - @hyperbook/element-audio@0.2.3
  - @hyperbook/element-video@0.2.4
  - @hyperbook/element-qr@0.3.3
  - @hyperbook/markdown@0.9.7
  - @hyperbook/shell@0.7.6
  - @hyperbook/fs@0.13.1

## 0.24.2

### Patch Changes

- Updated dependencies []:
  - @hyperbook/markdown@0.9.6

## 0.24.1

### Patch Changes

- [`e9359e1`](https://github.com/openpatch/hyperbook/commit/e9359e1e8d51be1d2a71d76e74940e0eb844a74c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix peer dependencies

- Updated dependencies [[`e9359e1`](https://github.com/openpatch/hyperbook/commit/e9359e1e8d51be1d2a71d76e74940e0eb844a74c), [`c500196`](https://github.com/openpatch/hyperbook/commit/c500196fe68bd9af55086fd16f74b202f53b23ec)]:
  - @hyperbook/element-bookmarks@0.3.3
  - @hyperbook/element-dl@0.2.3
  - @hyperbook/fs@0.13.0

## 0.24.0

### Minor Changes

- [`147be5e`](https://github.com/openpatch/hyperbook/commit/147be5ee75becec9d7d790cf9ab6ddf23b6ca455) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update lock file

### Patch Changes

- [`32848c3`](https://github.com/openpatch/hyperbook/commit/32848c3ce55c5eee41ad77ea16040d7f38838621) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - use correct vscode version

- [`4a3a21f`](https://github.com/openpatch/hyperbook/commit/4a3a21f40c0355c308e8dcb723234c0434aced23) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update dependencies

- Updated dependencies [[`4a3a21f`](https://github.com/openpatch/hyperbook/commit/4a3a21f40c0355c308e8dcb723234c0434aced23), [`8da55e5`](https://github.com/openpatch/hyperbook/commit/8da55e5d20f8b924e016b60ff36c461f7be1e2c2)]:
  - @hyperbook/drawer@0.1.2
  - @hyperbook/element-alert@0.2.2
  - @hyperbook/element-audio@0.2.2
  - @hyperbook/element-bitflow@0.2.2
  - @hyperbook/element-bookmarks@0.3.2
  - @hyperbook/element-collapsible@0.4.2
  - @hyperbook/element-dl@0.2.2
  - @hyperbook/element-embed@0.2.2
  - @hyperbook/element-excalidraw@0.6.2
  - @hyperbook/element-mermaid@0.3.6
  - @hyperbook/element-online-ide@0.6.2
  - @hyperbook/element-plantuml@0.2.2
  - @hyperbook/element-protect@0.4.2
  - @hyperbook/element-qr@0.3.2
  - @hyperbook/element-scratchblock@0.2.2
  - @hyperbook/element-slideshow@0.0.2
  - @hyperbook/element-sql-ide@0.5.2
  - @hyperbook/element-struktog@0.2.2
  - @hyperbook/element-tabs@0.2.2
  - @hyperbook/element-term@0.2.2
  - @hyperbook/element-tiles@0.1.4
  - @hyperbook/element-video@0.2.3
  - @hyperbook/element-youtube@0.2.2
  - @hyperbook/fs@0.12.1
  - @hyperbook/markdown@0.9.5
  - @hyperbook/provider@0.4.2
  - @hyperbook/shell@0.7.5
  - @hyperbook/store@0.2.1
  - @hyperbook/styles@0.4.0

## 0.23.1

### Patch Changes

- Updated dependencies [[`90c99bd`](https://github.com/openpatch/hyperbook/commit/90c99bd0edc9ea8da5e1c6376e09d1977f881870)]:
  - @hyperbook/fs@0.12.0
  - @hyperbook/provider@0.4.1
  - @hyperbook/shell@0.7.4
  - @hyperbook/element-alert@0.2.1
  - @hyperbook/element-audio@0.2.1
  - @hyperbook/element-bitflow@0.2.1
  - @hyperbook/element-bookmarks@0.3.1
  - @hyperbook/element-collapsible@0.4.1
  - @hyperbook/element-dl@0.2.1
  - @hyperbook/element-embed@0.2.1
  - @hyperbook/element-excalidraw@0.6.1
  - @hyperbook/element-mermaid@0.3.5
  - @hyperbook/element-online-ide@0.6.1
  - @hyperbook/element-plantuml@0.2.1
  - @hyperbook/element-protect@0.4.1
  - @hyperbook/element-qr@0.3.1
  - @hyperbook/element-scratchblock@0.2.1
  - @hyperbook/element-slideshow@0.0.1
  - @hyperbook/element-sql-ide@0.5.1
  - @hyperbook/element-struktog@0.2.1
  - @hyperbook/element-tabs@0.2.1
  - @hyperbook/element-term@0.2.1
  - @hyperbook/element-tiles@0.1.3
  - @hyperbook/element-video@0.2.2
  - @hyperbook/element-youtube@0.2.1
  - @hyperbook/markdown@0.9.4
  - @hyperbook/styles@0.3.1

## 0.23.0

### Minor Changes

- [`bc1849c`](https://github.com/openpatch/hyperbook/commit/bc1849c54b13f714f10171dfcec53c5f6fb20047) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Bring VS Code extension inline with the web platfrom.

## 0.22.4

### Patch Changes

- [`d723aaf`](https://github.com/openpatch/hyperbook/commit/d723aafed2eab1ebef7eda5055ba59f2d4e16a9b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix fs module for windows. This should also fix the vscode extension on windows.

- Updated dependencies [[`d723aaf`](https://github.com/openpatch/hyperbook/commit/d723aafed2eab1ebef7eda5055ba59f2d4e16a9b)]:
  - @hyperbook/markdown@0.9.3
  - @hyperbook/fs@0.11.3

## 0.22.3

### Patch Changes

- Updated dependencies [[`919e9a5`](https://github.com/openpatch/hyperbook/commit/919e9a534bc34a31085fb7cb6c472fe686dbfe51)]:
  - @hyperbook/element-mermaid@0.3.4

## 0.22.2

### Patch Changes

- Updated dependencies [[`3905268`](https://github.com/openpatch/hyperbook/commit/390526881c0c74763ca791f225bb01edbe5ab959)]:
  - @hyperbook/element-mermaid@0.3.3

## 0.22.1

### Patch Changes

- Updated dependencies [[`a4284b6`](https://github.com/openpatch/hyperbook/commit/a4284b63b13fc3ce8b57cc3d9ce11f0d075c2c7d)]:
  - @hyperbook/element-mermaid@0.3.2

## 0.22.0

### Minor Changes

- [`5c90434`](https://github.com/openpatch/hyperbook/commit/5c90434bd37a4067cdc400a394f7caea2b18a33f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add slideshow element

## 0.21.3

### Patch Changes

- Updated dependencies [[`5792288`](https://github.com/openpatch/hyperbook/commit/57922883e159929aba257f8411fd122f0e804daf)]:
  - @hyperbook/fs@0.11.2

## 0.21.2

### Patch Changes

- [`cfdb112`](https://github.com/openpatch/hyperbook/commit/cfdb112f3c845db5607f681e4bb2ac521523d292) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix drawer in hyperbook-studio

- Updated dependencies [[`cfdb112`](https://github.com/openpatch/hyperbook/commit/cfdb112f3c845db5607f681e4bb2ac521523d292)]:
  - @hyperbook/fs@0.11.1

## 0.21.1

### Patch Changes

- Updated dependencies [[`2eca214`](https://github.com/openpatch/hyperbook/commit/2eca214b355e3cdfec59f21cc067539666cdf5f7)]:
  - @hyperbook/element-tiles@0.1.2
  - @hyperbook/element-video@0.2.1

## 0.21.0

### Minor Changes

- [#847](https://github.com/openpatch/hyperbook/pull/847) [`0b893a3`](https://github.com/openpatch/hyperbook/commit/0b893a39ba9f5e3fffa40fc3ce115bd379f43313) Thanks [@elielmartinsbr](https://github.com/elielmartinsbr)! - add video element

### Patch Changes

- Updated dependencies [[`0b893a3`](https://github.com/openpatch/hyperbook/commit/0b893a39ba9f5e3fffa40fc3ce115bd379f43313)]:
  - @hyperbook/element-video@0.2.0

## 0.20.1

### Patch Changes

- [`add7313`](https://github.com/openpatch/hyperbook/commit/add7313099754952f27a5de4534607b55043f898) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - use type module for tiles package

- Updated dependencies [[`add7313`](https://github.com/openpatch/hyperbook/commit/add7313099754952f27a5de4534607b55043f898)]:
  - @hyperbook/element-tiles@0.1.1

## 0.20.0

### Minor Changes

- [`1e92522`](https://github.com/openpatch/hyperbook/commit/1e925225fb8329ddc7b26317ec7779ee008da6a2) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - add tiles

### Patch Changes

- Updated dependencies [[`1e92522`](https://github.com/openpatch/hyperbook/commit/1e925225fb8329ddc7b26317ec7779ee008da6a2)]:
  - @hyperbook/element-tiles@0.1.0

## 0.19.12

### Patch Changes

- [`4042bc1`](https://github.com/openpatch/hyperbook/commit/4042bc1d1e54f6c81d76243b96e8a933d40fea7d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix mermaid bug, which lead to showing an error banner.

- Updated dependencies [[`52b7fad`](https://github.com/openpatch/hyperbook/commit/52b7fad9129bbf1c0f3f192eddfb7c7ed07dc561), [`4042bc1`](https://github.com/openpatch/hyperbook/commit/4042bc1d1e54f6c81d76243b96e8a933d40fea7d)]:
  - @hyperbook/element-mermaid@0.3.1

## 0.19.11

### Patch Changes

- Updated dependencies [[`2b94605`](https://github.com/openpatch/hyperbook/commit/2b9460574a23fcecc66c0a187a56d236891482fe)]:
  - @hyperbook/element-excalidraw@0.6.0
  - @hyperbook/element-mermaid@0.3.0

## 0.19.10

### Patch Changes

- [`1d65ed9`](https://github.com/openpatch/hyperbook/commit/1d65ed954ca8405c8d2102ef423c38731aac07ac) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - use the updated packages

- Updated dependencies [[`183bb32`](https://github.com/openpatch/hyperbook/commit/183bb3253256342882a167332a1ac7209740ab43)]:
  - @hyperbook/shell@0.7.3

## 0.19.9

### Patch Changes

- Updated dependencies [[`f5ddc0c`](https://github.com/openpatch/hyperbook/commit/f5ddc0c53564ea426d31aff69695e8fc91dfa0e9)]:
  - @hyperbook/element-excalidraw@0.5.2

## 0.19.8

### Patch Changes

- Updated dependencies [[`2e67754`](https://github.com/openpatch/hyperbook/commit/2e67754670a45ce19d4974c80294bff18713f433)]:
  - @hyperbook/fs@0.11.0

## 0.19.7

### Patch Changes

- Updated dependencies [[`9cf8f9c`](https://github.com/openpatch/hyperbook/commit/9cf8f9c028c315b63770495b97d0567da0f69c1b)]:
  - @hyperbook/element-online-ide@0.6.0
  - @hyperbook/element-sql-ide@0.5.0

## 0.19.6

### Patch Changes

- Updated dependencies [[`81c6d9e`](https://github.com/openpatch/hyperbook/commit/81c6d9e7b5df239db6fc240b7d75221f88587f31)]:
  - @hyperbook/element-online-ide@0.5.0

## 0.19.5

### Patch Changes

- Updated dependencies [[`bfa3016`](https://github.com/openpatch/hyperbook/commit/bfa30169bf2e6377385c6a1adb5aa625db7d1b68), [`e84275a`](https://github.com/openpatch/hyperbook/commit/e84275a11949e455be4a00742528541b969d52f1), [`42ab56f`](https://github.com/openpatch/hyperbook/commit/42ab56f0e07a5adca5e7485a61d21d59d41ad100)]:
  - @hyperbook/markdown@0.9.2
  - @hyperbook/element-excalidraw@0.5.1
  - @hyperbook/element-mermaid@0.2.1
  - @hyperbook/shell@0.7.2

## 0.19.4

### Patch Changes

- Updated dependencies []:
  - @hyperbook/markdown@0.9.1
  - @hyperbook/shell@0.7.1

## 0.19.3

### Patch Changes

- Updated dependencies [[`9bb80bb`](https://github.com/openpatch/hyperbook/commit/9bb80bbd711a2ec11d84f2263c581d42e92fd7de)]:
  - @hyperbook/element-scratchblock@0.2.0
  - @hyperbook/element-collapsible@0.4.0
  - @hyperbook/element-excalidraw@0.5.0
  - @hyperbook/element-online-ide@0.4.0
  - @hyperbook/element-bookmarks@0.3.0
  - @hyperbook/element-plantuml@0.2.0
  - @hyperbook/element-struktog@0.2.0
  - @hyperbook/element-bitflow@0.2.0
  - @hyperbook/element-mermaid@0.2.0
  - @hyperbook/element-protect@0.4.0
  - @hyperbook/element-sql-ide@0.4.0
  - @hyperbook/element-youtube@0.2.0
  - @hyperbook/element-alert@0.2.0
  - @hyperbook/element-audio@0.2.0
  - @hyperbook/element-embed@0.2.0
  - @hyperbook/element-tabs@0.2.0
  - @hyperbook/element-term@0.2.0
  - @hyperbook/element-dl@0.2.0
  - @hyperbook/element-qr@0.3.0
  - @hyperbook/markdown@0.9.0
  - @hyperbook/provider@0.4.0
  - @hyperbook/styles@0.3.0
  - @hyperbook/shell@0.7.0
  - @hyperbook/store@0.2.0
  - @hyperbook/fs@0.10.0

## 0.19.2

### Patch Changes

- Updated dependencies [[`c6c7d1f`](https://github.com/openpatch/hyperbook/commit/c6c7d1f3dda16879166398916792025545e344ea), [`9851b21`](https://github.com/openpatch/hyperbook/commit/9851b21db8d19c849110eca623bfc450c76e06b9)]:
  - @hyperbook/markdown@0.8.1

## 0.19.1

### Patch Changes

- Updated dependencies [[`19af1f3`](https://github.com/openpatch/hyperbook/commit/19af1f3baae82508091b2f49541449464d88bb28)]:
  - @hyperbook/element-qr@0.2.1

## 0.19.0

### Minor Changes

- [`ff0e867`](https://github.com/openpatch/hyperbook/commit/ff0e86788d967194d442026b49d23082960c66da) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve the build of hyperbooks and the generation of the toc.

### Patch Changes

- Updated dependencies [[`ff0e867`](https://github.com/openpatch/hyperbook/commit/ff0e86788d967194d442026b49d23082960c66da)]:
  - @hyperbook/markdown@0.8.0
  - @hyperbook/shell@0.6.0
  - @hyperbook/fs@0.9.0

## 0.18.3

### Patch Changes

- Updated dependencies [[`77c5ef4`](https://github.com/openpatch/hyperbook/commit/77c5ef42ecdb693c27b3eeeca098c712e0bf05b6)]:
  - @hyperbook/toc@0.3.0

## 0.18.2

### Patch Changes

- Updated dependencies [[`4e264d1`](https://github.com/openpatch/hyperbook/commit/4e264d166684ba476460fd48fedfae2f7e2a3195), [`902c0b3`](https://github.com/openpatch/hyperbook/commit/902c0b30a0aa97984350cfd58ad88d38ef7b4cd6)]:
  - @hyperbook/markdown@0.7.0
  - @hyperbook/element-qr@0.2.0
  - @hyperbook/provider@0.3.0
  - @hyperbook/styles@0.2.0
  - @hyperbook/shell@0.5.0
  - @hyperbook/element-alert@0.1.14
  - @hyperbook/element-audio@0.1.2
  - @hyperbook/element-bitflow@0.1.15
  - @hyperbook/element-bookmarks@0.2.9
  - @hyperbook/element-collapsible@0.3.5
  - @hyperbook/element-dl@0.1.15
  - @hyperbook/element-embed@0.1.5
  - @hyperbook/element-excalidraw@0.4.5
  - @hyperbook/element-mermaid@0.1.14
  - @hyperbook/element-online-ide@0.3.3
  - @hyperbook/element-plantuml@0.1.1
  - @hyperbook/element-protect@0.3.5
  - @hyperbook/element-scratchblock@0.1.5
  - @hyperbook/element-sql-ide@0.3.3
  - @hyperbook/element-struktog@0.1.14
  - @hyperbook/element-tabs@0.1.15
  - @hyperbook/element-term@0.1.14
  - @hyperbook/element-youtube@0.1.14

## 0.18.1

### Patch Changes

- [`fe60a2e`](https://github.com/openpatch/hyperbook/commit/fe60a2e8dcb41270b0095e80fce7e2cf516f9101) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - add missing css for the new audio element

- Updated dependencies [[`b6f842d`](https://github.com/openpatch/hyperbook/commit/b6f842d222af821346382feff5c5f698a1d93e7e)]:
  - @hyperbook/element-audio@0.1.1

## 0.18.0

### Minor Changes

- [`a9d0900`](https://github.com/openpatch/hyperbook/commit/a9d09005a21e87e663a3a5cd2d94cfceb9b7e728) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add audio element for playing audio files and showing information about the audio file.

### Patch Changes

- Updated dependencies [[`fcc3033`](https://github.com/openpatch/hyperbook/commit/fcc30337f4ef68842e25b5a914de46af38d5e196), [`a9d0900`](https://github.com/openpatch/hyperbook/commit/a9d09005a21e87e663a3a5cd2d94cfceb9b7e728)]:
  - @hyperbook/element-embed@0.1.4
  - @hyperbook/element-audio@0.1.0

## 0.17.0

### Minor Changes

- [`035cd2a`](https://github.com/openpatch/hyperbook/commit/035cd2ac6eae9beadb5c899d971019d99ec1bbb1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add the PlantUML element. This element uses the external service Kroki to render PlantUML code to images.

### Patch Changes

- Updated dependencies [[`035cd2a`](https://github.com/openpatch/hyperbook/commit/035cd2ac6eae9beadb5c899d971019d99ec1bbb1)]:
  - @hyperbook/element-plantuml@0.1.0

## 0.16.3

### Patch Changes

- Updated dependencies [[`a3496b4`](https://github.com/openpatch/hyperbook/commit/a3496b4676376f16697306869733a780f9d15a56)]:
  - @hyperbook/element-embed@0.1.3

## 0.16.2

### Patch Changes

- Updated dependencies [[`9977ab2`](https://github.com/openpatch/hyperbook/commit/9977ab26b3e75727acfc33e969ca70df544ad183)]:
  - @hyperbook/element-embed@0.1.2

## 0.16.1

### Patch Changes

- [`edf8e94`](https://github.com/openpatch/hyperbook/commit/edf8e943e9b9c393121cfc1d859dc91e44af30c1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix data not defined

- Updated dependencies [[`aa0d719`](https://github.com/openpatch/hyperbook/commit/aa0d7197aa78e7d42b2393d8850c6983c3681f07), [`edf8e94`](https://github.com/openpatch/hyperbook/commit/edf8e943e9b9c393121cfc1d859dc91e44af30c1), [`ed5a41d`](https://github.com/openpatch/hyperbook/commit/ed5a41d3c324e55e932a3c375d9daf89ebd6b675)]:
  - @hyperbook/element-embed@0.1.1
  - @hyperbook/element-scratchblock@0.1.4
  - @hyperbook/element-collapsible@0.3.4
  - @hyperbook/element-excalidraw@0.4.4
  - @hyperbook/element-online-ide@0.3.2
  - @hyperbook/element-bookmarks@0.2.8
  - @hyperbook/element-struktog@0.1.13
  - @hyperbook/element-bitflow@0.1.14
  - @hyperbook/element-mermaid@0.1.13
  - @hyperbook/element-protect@0.3.4
  - @hyperbook/element-sql-ide@0.3.2
  - @hyperbook/element-youtube@0.1.13
  - @hyperbook/element-alert@0.1.13
  - @hyperbook/element-tabs@0.1.14
  - @hyperbook/element-term@0.1.13
  - @hyperbook/element-dl@0.1.14
  - @hyperbook/element-qr@0.1.14
  - @hyperbook/markdown@0.6.4
  - @hyperbook/provider@0.2.5
  - @hyperbook/styles@0.1.13
  - @hyperbook/shell@0.4.6
  - @hyperbook/store@0.1.5
  - @hyperbook/toc@0.2.3

## 0.16.0

### Minor Changes

- [`f98c89e`](https://github.com/openpatch/hyperbook/commit/f98c89ed582a155d5b005ec72a04ae2619c35c47) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add element embed. This elements allow embedding content like GeoGebra Applets, LearningApps etc.

### Patch Changes

- [`832678b`](https://github.com/openpatch/hyperbook/commit/832678b39f6a1a6e5cdd361c9c384d341762c09e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update packages

- Updated dependencies [[`f98c89e`](https://github.com/openpatch/hyperbook/commit/f98c89ed582a155d5b005ec72a04ae2619c35c47), [`832678b`](https://github.com/openpatch/hyperbook/commit/832678b39f6a1a6e5cdd361c9c384d341762c09e)]:
  - @hyperbook/element-embed@0.1.0
  - @hyperbook/element-alert@0.1.12
  - @hyperbook/element-bitflow@0.1.13
  - @hyperbook/element-bookmarks@0.2.7
  - @hyperbook/element-collapsible@0.3.3
  - @hyperbook/element-dl@0.1.13
  - @hyperbook/element-excalidraw@0.4.3
  - @hyperbook/element-mermaid@0.1.12
  - @hyperbook/element-online-ide@0.3.1
  - @hyperbook/element-protect@0.3.3
  - @hyperbook/element-qr@0.1.13
  - @hyperbook/element-scratchblock@0.1.3
  - @hyperbook/element-sql-ide@0.3.1
  - @hyperbook/element-struktog@0.1.12
  - @hyperbook/element-tabs@0.1.13
  - @hyperbook/element-term@0.1.12
  - @hyperbook/element-youtube@0.1.12
  - @hyperbook/fs@0.8.1
  - @hyperbook/markdown@0.6.3
  - @hyperbook/provider@0.2.4
  - @hyperbook/shell@0.4.5
  - @hyperbook/store@0.1.4
  - @hyperbook/styles@0.1.12
  - @hyperbook/toc@0.2.2

## 0.15.3

### Patch Changes

- [`c9792c8`](https://github.com/openpatch/hyperbook/commit/c9792c873b1e435deb238829ce08ff017e7949e4) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix handlebars not in allow file types

## 0.15.2

### Patch Changes

- Updated dependencies [[`13bfad5`](https://github.com/openpatch/hyperbook/commit/13bfad58f5a16d2d54b4043ce855cf6c3bc397a0), [`511f497`](https://github.com/openpatch/hyperbook/commit/511f497e3e19c4294ddacb4e2b98cb47f35901d9)]:
  - @hyperbook/fs@0.8.0

## 0.15.1

### Patch Changes

- Updated dependencies [[`4221fe1`](https://github.com/openpatch/hyperbook/commit/4221fe145a6dfffd9f97459fa2d2694da4b5d78e)]:
  - @hyperbook/element-online-ide@0.3.0
  - @hyperbook/element-sql-ide@0.3.0
  - @hyperbook/fs@0.7.5
  - @hyperbook/provider@0.2.3
  - @hyperbook/shell@0.4.4
  - @hyperbook/element-alert@0.1.11
  - @hyperbook/element-bitflow@0.1.12
  - @hyperbook/element-bookmarks@0.2.6
  - @hyperbook/element-collapsible@0.3.2
  - @hyperbook/element-dl@0.1.12
  - @hyperbook/element-excalidraw@0.4.2
  - @hyperbook/element-mermaid@0.1.11
  - @hyperbook/element-protect@0.3.2
  - @hyperbook/element-qr@0.1.12
  - @hyperbook/element-scratchblock@0.1.2
  - @hyperbook/element-struktog@0.1.11
  - @hyperbook/element-tabs@0.1.12
  - @hyperbook/element-term@0.1.11
  - @hyperbook/element-youtube@0.1.11
  - @hyperbook/markdown@0.6.2
  - @hyperbook/styles@0.1.11

## 0.15.0

### Minor Changes

- [`f3ee6cd`](https://github.com/openpatch/hyperbook/commit/f3ee6cd24cadf4856c72403cb76c53d5b1973006) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Allow all external content. This is necessary for the Online IDE and SQL IDE elements

## 0.14.0

### Minor Changes

- [`3efd112`](https://github.com/openpatch/hyperbook/commit/3efd1121fe4052fcff083b17ecb9cc6f716e33aa) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - allow all external scripts

## 0.13.0

### Minor Changes

- [`cb65222`](https://github.com/openpatch/hyperbook/commit/cb652224860a718149be4c34234eeb8dcdfbfc91) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - add element sql ide

### Patch Changes

- Updated dependencies [[`cb65222`](https://github.com/openpatch/hyperbook/commit/cb652224860a718149be4c34234eeb8dcdfbfc91)]:
  - @hyperbook/element-sql-ide@0.2.0

## 0.12.1

### Patch Changes

- Updated dependencies [[`8da1b46`](https://github.com/openpatch/hyperbook/commit/8da1b46c9462aee8432e8697aee88628b0531ed8)]:
  - @hyperbook/element-online-ide@0.2.0

## 0.12.0

### Minor Changes

- [`086019c`](https://github.com/openpatch/hyperbook/commit/086019c276dc42d1262dc104c894065b89203b24) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add element online ide for java

### Patch Changes

- [`cf58c13`](https://github.com/openpatch/hyperbook/commit/cf58c13ca19aaba8e20e6e1cb27ab3ebbfb74d37) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update dependencies

- Updated dependencies [[`086019c`](https://github.com/openpatch/hyperbook/commit/086019c276dc42d1262dc104c894065b89203b24), [`cf58c13`](https://github.com/openpatch/hyperbook/commit/cf58c13ca19aaba8e20e6e1cb27ab3ebbfb74d37), [`bf7d452`](https://github.com/openpatch/hyperbook/commit/bf7d452cc1608507166a9e0c499d2db42740a307)]:
  - @hyperbook/element-online-ide@0.1.0
  - @hyperbook/element-scratchblock@0.1.1
  - @hyperbook/element-collapsible@0.3.1
  - @hyperbook/element-excalidraw@0.4.1
  - @hyperbook/element-bookmarks@0.2.5
  - @hyperbook/element-struktog@0.1.10
  - @hyperbook/element-bitflow@0.1.11
  - @hyperbook/element-mermaid@0.1.10
  - @hyperbook/element-protect@0.3.1
  - @hyperbook/element-youtube@0.1.10
  - @hyperbook/element-alert@0.1.10
  - @hyperbook/element-tabs@0.1.11
  - @hyperbook/element-term@0.1.10
  - @hyperbook/element-dl@0.1.11
  - @hyperbook/element-qr@0.1.11
  - @hyperbook/markdown@0.6.1
  - @hyperbook/provider@0.2.2
  - @hyperbook/styles@0.1.10
  - @hyperbook/shell@0.4.3
  - @hyperbook/store@0.1.3
  - @hyperbook/toc@0.2.1
  - @hyperbook/fs@0.7.5

## 0.11.16

### Patch Changes

- Updated dependencies [[`e087609`](https://github.com/openpatch/hyperbook/commit/e087609de23c4d2868793fec65deee8beb144a78)]:
  - @hyperbook/element-excalidraw@0.4.0

## 0.11.15

### Patch Changes

- Updated dependencies [[`f1d2219`](https://github.com/openpatch/hyperbook/commit/f1d2219791491e6ae7579503864b3795f5bf7dc9)]:
  - @hyperbook/element-dl@0.1.10

## 0.11.14

### Patch Changes

- Updated dependencies [[`e581f06`](https://github.com/openpatch/hyperbook/commit/e581f06ddb5291528d46ba8c797f5cf8f54072e1)]:
  - @hyperbook/fs@0.7.4

## 0.11.13

### Patch Changes

- [`0e8778a`](https://github.com/openpatch/hyperbook/commit/0e8778a069615ca133f8476d05ae27a425ece036) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Change fsPath to platform independent path

## 0.11.12

### Patch Changes

- [`80b90df`](https://github.com/openpatch/hyperbook/commit/80b90df51f37e67a6296c79b379f3bb5910f161c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix: Link to glossary not working

## 0.11.11

### Patch Changes

- [`dcdbfef`](https://github.com/openpatch/hyperbook/commit/dcdbfef0927b224c25392083e078d6c226e2bca1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Reduce unnecessary updates

## 0.11.10

### Patch Changes

- Updated dependencies [[`764a681`](https://github.com/openpatch/hyperbook/commit/764a681e4a8b0135ffa83f0a30c4cda23b79babd), [`fa2719e`](https://github.com/openpatch/hyperbook/commit/fa2719ebb2bd535aa09a9358ebb53c5c277ad630)]:
  - @hyperbook/markdown@0.6.0

## 0.11.9

### Patch Changes

- Updated dependencies [[`70e4131`](https://github.com/openpatch/hyperbook/commit/70e4131de7d3e2c81061dba8afe87c16e80372b4)]:
  - @hyperbook/shell@0.4.2

## 0.11.8

### Patch Changes

- [`17ad5eb`](https://github.com/openpatch/hyperbook/commit/17ad5eb263ce6c45a04482483d2efa3fc1697f76) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix extension did not find the .git folder.

- Updated dependencies [[`17ad5eb`](https://github.com/openpatch/hyperbook/commit/17ad5eb263ce6c45a04482483d2efa3fc1697f76)]:
  - @hyperbook/fs@0.7.3

## 0.11.7

### Patch Changes

- Updated dependencies [[`c6414c8`](https://github.com/openpatch/hyperbook/commit/c6414c8e4c32ec96143a8da4fe8fb0e611ec8c7a)]:
  - @hyperbook/fs@0.7.2

## 0.11.6

### Patch Changes

- Updated dependencies [[`6fa6eba`](https://github.com/openpatch/hyperbook/commit/6fa6eba7b6753ed434c3aa94c713bb9486189c1a)]:
  - @hyperbook/fs@0.7.1

## 0.11.5

### Patch Changes

- Updated dependencies [[`ff21264`](https://github.com/openpatch/hyperbook/commit/ff2126432223b7abefd44c711c42c915ab839d94)]:
  - @hyperbook/fs@0.7.0

## 0.11.4

### Patch Changes

- Updated dependencies [[`6e3fcd5`](https://github.com/openpatch/hyperbook/commit/6e3fcd5616af81f41fb1ff412066f94660ea5cfd)]:
  - @hyperbook/fs@0.6.3

## 0.11.3

### Patch Changes

- Updated dependencies [[`1614352`](https://github.com/openpatch/hyperbook/commit/16143528449b1bfd2d70ab781df66f945b14f3ea)]:
  - @hyperbook/fs@0.6.2

## 0.11.2

### Patch Changes

- Updated dependencies [[`e4712b2`](https://github.com/openpatch/hyperbook/commit/e4712b20601a96e8e6c2c748a3bd3c9719a6d523), [`cad9962`](https://github.com/openpatch/hyperbook/commit/cad99629cae32de462f1145b082f6cc11cbf3cb3)]:
  - @hyperbook/fs@0.6.1

## 0.11.1

### Patch Changes

- Updated dependencies [[`56a42f6`](https://github.com/openpatch/hyperbook/commit/56a42f6a4b67de082fc90b812a248c5b7e004c31)]:
  - @hyperbook/fs@0.6.0

## 0.11.0

### Minor Changes

- [`b134e02`](https://github.com/openpatch/hyperbook/commit/b134e027db1b11cbd0a7e46858dfa60b93c05653) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add more helpers for templates and snippets. See documentation of snippets for more details.

### Patch Changes

- Updated dependencies [[`b134e02`](https://github.com/openpatch/hyperbook/commit/b134e027db1b11cbd0a7e46858dfa60b93c05653)]:
  - @hyperbook/fs@0.5.0

## 0.10.0

### Minor Changes

- [`0c58ad8`](https://github.com/openpatch/hyperbook/commit/0c58ad80c3c8b145868d2c0303d42478ec0a9978) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add syntax highlighting for scratchblock.

- [`0c58ad8`](https://github.com/openpatch/hyperbook/commit/0c58ad80c3c8b145868d2c0303d42478ec0a9978) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add templates to Hyperbook. Templates allow for resuing a layout. See the documentation for more details.

### Patch Changes

- [`0c58ad8`](https://github.com/openpatch/hyperbook/commit/0c58ad80c3c8b145868d2c0303d42478ec0a9978) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - When opening a hyperbook.json file the logo and the fonts now load correctly.

- Updated dependencies [[`0c58ad8`](https://github.com/openpatch/hyperbook/commit/0c58ad80c3c8b145868d2c0303d42478ec0a9978), [`0c58ad8`](https://github.com/openpatch/hyperbook/commit/0c58ad80c3c8b145868d2c0303d42478ec0a9978), [`0c58ad8`](https://github.com/openpatch/hyperbook/commit/0c58ad80c3c8b145868d2c0303d42478ec0a9978), [`0c58ad8`](https://github.com/openpatch/hyperbook/commit/0c58ad80c3c8b145868d2c0303d42478ec0a9978)]:
  - @hyperbook/markdown@0.5.3
  - @hyperbook/fs@0.4.0
  - @hyperbook/shell@0.4.1

## 0.9.0

### Minor Changes

- [`dfe9200`](https://github.com/openpatch/hyperbook/commit/dfe9200ff5a05cdc81328e2ba8317ab5f5363424) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add element scratchblock for rendering scratch blocks.

### Patch Changes

- Updated dependencies [[`dfe9200`](https://github.com/openpatch/hyperbook/commit/dfe9200ff5a05cdc81328e2ba8317ab5f5363424)]:
  - @hyperbook/element-scratchblock@0.1.0

## 0.8.0

### Minor Changes

- [`9298af0`](https://github.com/openpatch/hyperbook/commit/9298af040b16836c632e234f6ccbb61d67e1246d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add the snippet element. Snippets are helpful for making the handling of repeated blocks easiert. For example you can define a protect-block, which uses the same password across your hyperbook in a snippet. If you want to change the password, you can just change it in the snippet. See the documentation for snippets to get a more in detail view on snippets.

### Patch Changes

- Updated dependencies [[`ac262ca`](https://github.com/openpatch/hyperbook/commit/ac262ca4a60b313dafbce33e5c0d753fd504f012), [`9298af0`](https://github.com/openpatch/hyperbook/commit/9298af040b16836c632e234f6ccbb61d67e1246d), [`9298af0`](https://github.com/openpatch/hyperbook/commit/9298af040b16836c632e234f6ccbb61d67e1246d), [`ac262ca`](https://github.com/openpatch/hyperbook/commit/ac262ca4a60b313dafbce33e5c0d753fd504f012)]:
  - @hyperbook/markdown@0.5.2
  - @hyperbook/element-protect@0.3.0
  - @hyperbook/fs@0.3.0
  - @hyperbook/element-collapsible@0.3.0
  - @hyperbook/shell@0.4.0

## 0.7.0

### Minor Changes

- [`104f2de`](https://github.com/openpatch/hyperbook/commit/104f2de6fa054ecadaf19811c5f8c3c560ca5a64) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Repo can now be configured. So you can customize the label of the edit button on a page and you can insert the current path anywhere in the link, by using "%path%" placeholder.

### Patch Changes

- Updated dependencies [[`104f2de`](https://github.com/openpatch/hyperbook/commit/104f2de6fa054ecadaf19811c5f8c3c560ca5a64)]:
  - @hyperbook/fs@0.2.0
  - @hyperbook/shell@0.3.0
  - @hyperbook/provider@0.2.1
  - @hyperbook/element-alert@0.1.9
  - @hyperbook/element-bitflow@0.1.10
  - @hyperbook/element-bookmarks@0.2.4
  - @hyperbook/element-collapsible@0.2.5
  - @hyperbook/element-dl@0.1.9
  - @hyperbook/element-excalidraw@0.3.1
  - @hyperbook/element-mermaid@0.1.9
  - @hyperbook/element-protect@0.2.4
  - @hyperbook/element-qr@0.1.10
  - @hyperbook/element-struktog@0.1.9
  - @hyperbook/element-tabs@0.1.10
  - @hyperbook/element-term@0.1.9
  - @hyperbook/element-youtube@0.1.9
  - @hyperbook/markdown@0.5.1
  - @hyperbook/styles@0.1.9

## 0.6.0

### Minor Changes

- [`1b0b6e7`](https://github.com/openpatch/hyperbook/commit/1b0b6e702aacbb39ec8b03e39754f041fe6b35a3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add option for setting a root path. This allows hyperbook projects to be in a subfolder of the main workspace.

## 0.5.13

### Patch Changes

- Updated dependencies [[`60e8fb1`](https://github.com/openpatch/hyperbook/commit/60e8fb1a3a95d7797234a0ba4f64adba65b74792), [`2562e84`](https://github.com/openpatch/hyperbook/commit/2562e847152902cc72d155d760ee87c0a8aff11c), [`40ec0fd`](https://github.com/openpatch/hyperbook/commit/40ec0fde2cbb2ef823bf11be2b2db365f8c37d9c)]:
  - @hyperbook/markdown@0.5.0
  - @hyperbook/shell@0.2.0
  - @hyperbook/fs@0.1.3

## 0.5.12

### Patch Changes

- Updated dependencies [[`af4964b`](https://github.com/openpatch/hyperbook/commit/af4964b7c1c12134a1d08f74d387e8b42844b4a5)]:
  - @hyperbook/fs@0.1.2

## 0.5.11

### Patch Changes

- Updated dependencies [[`fc4b3fd`](https://github.com/openpatch/hyperbook/commit/fc4b3fd5a56ab69a885299c0d41601cf936a81f7)]:
  - @hyperbook/toc@0.2.0

## 0.5.10

### Patch Changes

- Updated dependencies [[`5758cf0`](https://github.com/openpatch/hyperbook/commit/5758cf025f81b3ec6e5c33d6309ca47166e6db3a)]:
  - @hyperbook/markdown@0.4.3

## 0.5.9

### Patch Changes

- Updated dependencies [[`23413c7`](https://github.com/openpatch/hyperbook/commit/23413c74ae0338c063d13f98a78b08ffb8d7f065)]:
  - @hyperbook/markdown@0.4.2

## 0.5.8

### Patch Changes

- Updated dependencies [[`f906c50`](https://github.com/openpatch/hyperbook/commit/f906c5075ec26263f90fabfa2a8ad556619c86da)]:
  - @hyperbook/fs@0.1.1

## 0.5.7

### Patch Changes

- [#458](https://github.com/openpatch/hyperbook/pull/458) [`27032d1`](https://github.com/openpatch/hyperbook/commit/27032d1d76a07b590c18094139ba4a4bf74780c3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Optimize line breaks. We now insert an optional word break point into links. So the browser knows when to break it. For this we follow this guide: https://css-tricks.com/better-line-breaks-for-long-urls/. This does also fix issue #451

- Updated dependencies [[`27032d1`](https://github.com/openpatch/hyperbook/commit/27032d1d76a07b590c18094139ba4a4bf74780c3)]:
  - @hyperbook/markdown@0.4.1

## 0.5.6

### Patch Changes

- Updated dependencies [[`28b803e`](https://github.com/openpatch/hyperbook/commit/28b803efbeac6835afc0040b7f1fb03c210cc72d), [`13a8313`](https://github.com/openpatch/hyperbook/commit/13a8313f60a89b697f638845327bbd4ddbae4af8), [`42cf26c`](https://github.com/openpatch/hyperbook/commit/42cf26cacd32026fa95ab850c4d5e8f2b96b9c37), [`c526071`](https://github.com/openpatch/hyperbook/commit/c526071d11e9c248c933bade1ac1298a0fcbeefb)]:
  - @hyperbook/markdown@0.4.0
  - @hyperbook/shell@0.1.3

## 0.5.5

### Patch Changes

- Updated dependencies [[`2e61eef`](https://github.com/openpatch/hyperbook/commit/2e61eef5ca40446ae28046659cb1eac96fd6ccf1)]:
  - @hyperbook/shell@0.1.2

## 0.5.4

### Patch Changes

- [`71ae6d0`](https://github.com/openpatch/hyperbook/commit/71ae6d07271e151ebed4ad33f927a9a67a604199) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix completion when using a hyperlibrary.

- Updated dependencies [[`2e92be1`](https://github.com/openpatch/hyperbook/commit/2e92be1fb5b1128cc43fbf0451aa4a493c6bafd7), [`b1415aa`](https://github.com/openpatch/hyperbook/commit/b1415aaf8905a0fa7d119074e3b6731167023671)]:
  - @hyperbook/shell@0.1.1
  - @hyperbook/element-excalidraw@0.3.0

## 0.5.3

### Patch Changes

- [`5caaf3a`](https://github.com/openpatch/hyperbook/commit/5caaf3aa596ad305b7778ffe588eeea4d07dd266) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Only generate link when hyperlibrary.json is in the root of the workspace.

## 0.5.2

### Patch Changes

- [`c2d0f6c`](https://github.com/openpatch/hyperbook/commit/c2d0f6c26a157d87ff2bc1a4c859d15780f4d519) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Highlight current page in navigation drawer in preview.

- [`89a23ed`](https://github.com/openpatch/hyperbook/commit/89a23edd783af4d14f223c3f22a32577901812c0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix clicking on a section does not open the corresponding file.

## 0.5.1

### Patch Changes

- [`93c7bd9`](https://github.com/openpatch/hyperbook/commit/93c7bd963ff99af555af2d4112dded50cc6cb759) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix link to Changelog

## 0.5.0

### Minor Changes

- [#392](https://github.com/openpatch/hyperbook/pull/392) [`8d53899`](https://github.com/openpatch/hyperbook/commit/8d538999fc924f7b3e3115416cba4978c9589b68) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Show a full preview of a Hyperbook and a Hyperlibrary. This uses the new packages under the hood.

### Patch Changes

- Updated dependencies [[`8d53899`](https://github.com/openpatch/hyperbook/commit/8d538999fc924f7b3e3115416cba4978c9589b68)]:
  - @hyperbook/fs@0.1.0
  - @hyperbook/provider@0.2.0
  - @hyperbook/shell@0.1.0
  - @hyperbook/toc@0.1.0
  - @hyperbook/element-alert@0.1.8
  - @hyperbook/element-bitflow@0.1.9
  - @hyperbook/element-bookmarks@0.2.3
  - @hyperbook/element-collapsible@0.2.4
  - @hyperbook/element-dl@0.1.8
  - @hyperbook/element-excalidraw@0.2.3
  - @hyperbook/element-mermaid@0.1.8
  - @hyperbook/element-protect@0.2.3
  - @hyperbook/element-qr@0.1.9
  - @hyperbook/element-struktog@0.1.8
  - @hyperbook/element-tabs@0.1.9
  - @hyperbook/element-term@0.1.8
  - @hyperbook/element-youtube@0.1.8
  - @hyperbook/markdown@0.3.4
  - @hyperbook/styles@0.1.8

## 0.4.4

### Patch Changes

- Updated dependencies [[`e526943`](https://github.com/openpatch/hyperbook/commit/e526943fec3ef91cfce853af6a0c5cdaf3f22eef)]:
  - @hyperbook/markdown@0.3.3

## 0.4.3

### Patch Changes

- Updated dependencies []:
  - @hyperbook/provider@0.1.7
  - @hyperbook/element-alert@0.1.7
  - @hyperbook/element-bitflow@0.1.8
  - @hyperbook/element-bookmarks@0.2.2
  - @hyperbook/element-collapsible@0.2.3
  - @hyperbook/element-dl@0.1.7
  - @hyperbook/element-excalidraw@0.2.2
  - @hyperbook/element-mermaid@0.1.7
  - @hyperbook/element-protect@0.2.2
  - @hyperbook/element-qr@0.1.8
  - @hyperbook/element-struktog@0.1.7
  - @hyperbook/element-tabs@0.1.8
  - @hyperbook/element-term@0.1.7
  - @hyperbook/element-youtube@0.1.7
  - @hyperbook/markdown@0.3.2
  - @hyperbook/styles@0.1.7

## 0.4.2

### Patch Changes

- Updated dependencies []:
  - @hyperbook/provider@0.1.6
  - @hyperbook/element-alert@0.1.6
  - @hyperbook/element-bitflow@0.1.7
  - @hyperbook/element-bookmarks@0.2.1
  - @hyperbook/element-collapsible@0.2.2
  - @hyperbook/element-dl@0.1.6
  - @hyperbook/element-excalidraw@0.2.1
  - @hyperbook/element-mermaid@0.1.6
  - @hyperbook/element-protect@0.2.1
  - @hyperbook/element-qr@0.1.7
  - @hyperbook/element-struktog@0.1.6
  - @hyperbook/element-tabs@0.1.7
  - @hyperbook/element-term@0.1.6
  - @hyperbook/element-youtube@0.1.6
  - @hyperbook/markdown@0.3.1
  - @hyperbook/styles@0.1.6

## 0.4.1

### Patch Changes

- Updated dependencies [[`2574ee6`](https://github.com/openpatch/hyperbook/commit/2574ee6f0f4c70b1f05a70bbd8b1d5ba0eba013f)]:
  - @hyperbook/element-protect@0.2.0

## 0.4.0

### Minor Changes

- [#354](https://github.com/openpatch/hyperbook/pull/354) [`8d4067c`](https://github.com/openpatch/hyperbook/commit/8d4067c244fddd54e005688429973c33af144fcb) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Make vscode extension compatible with vscode web like vscode.dev or github.dev

## 0.3.3

### Patch Changes

- Updated dependencies [[`69e76ae`](https://github.com/openpatch/hyperbook/commit/69e76aec46f3b83ecd4dc9e7e5fceb0fe7fb8148)]:
  - @hyperbook/element-collapsible@0.2.1

## 0.3.2

### Patch Changes

- Updated dependencies [[`b1d976c`](https://github.com/openpatch/hyperbook/commit/b1d976cfcad7d9be760c595d23becc48187d641e)]:
  - @hyperbook/element-collapsible@0.2.0

## 0.3.1

### Patch Changes

- Updated dependencies [[`774405b`](https://github.com/openpatch/hyperbook/commit/774405b936b10bf90e884ec7201cb38c734db8c3)]:
  - @hyperbook/markdown@0.3.0

## 0.3.0

### Minor Changes

- [#326](https://github.com/openpatch/hyperbook/pull/326) [`9472583`](https://github.com/openpatch/hyperbook/commit/947258359e33a39362c070f6c7128f214a79c4c5) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add configuration options to the hyperbook.json for the element bookmarks and excalidraw.

### Patch Changes

- Updated dependencies [[`9472583`](https://github.com/openpatch/hyperbook/commit/947258359e33a39362c070f6c7128f214a79c4c5)]:
  - @hyperbook/element-bookmarks@0.2.0
  - @hyperbook/element-excalidraw@0.2.0
  - @hyperbook/markdown@0.2.0
  - @hyperbook/provider@0.1.5
  - @hyperbook/element-alert@0.1.5
  - @hyperbook/element-bitflow@0.1.6
  - @hyperbook/element-collapsible@0.1.5
  - @hyperbook/element-dl@0.1.5
  - @hyperbook/element-mermaid@0.1.5
  - @hyperbook/element-protect@0.1.5
  - @hyperbook/element-qr@0.1.6
  - @hyperbook/element-struktog@0.1.5
  - @hyperbook/element-tabs@0.1.6
  - @hyperbook/element-term@0.1.5
  - @hyperbook/element-youtube@0.1.5
  - @hyperbook/styles@0.1.5

## 0.2.16

### Patch Changes

- use urls for images since vs code marketplace does not load local images

## 0.2.15

### Patch Changes

- add screenshots to README

## 0.2.14

### Patch Changes

- Fix error when no tab is present.

- Updated dependencies []:
  - @hyperbook/element-tabs@0.1.5

## 0.2.13

### Patch Changes

- Catch errors when rendering

## 0.2.12

### Patch Changes

- Fix tabs snippet and syntax

## 0.2.11

### Patch Changes

- Remove trigger character from completion

## 0.2.10

### Patch Changes

- Fix aspectRatio in snippet for excalidraw

## 0.2.9

### Patch Changes

- Updated dependencies []:
  - @hyperbook/markdown@0.1.6

## 0.2.8

### Patch Changes

- [#318](https://github.com/openpatch/hyperbook/pull/318) [`1a6d9cb`](https://github.com/openpatch/hyperbook/commit/1a6d9cbd0799292a65e262b7e81aad8009d585c0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add trigger character

## 0.2.7

### Patch Changes

- [#316](https://github.com/openpatch/hyperbook/pull/316) [`cedb551`](https://github.com/openpatch/hyperbook/commit/cedb55191fd025b5a214df406a53cbab5d1b1bc1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Extract Hyperbook types into a separate package

- Updated dependencies [[`cedb551`](https://github.com/openpatch/hyperbook/commit/cedb55191fd025b5a214df406a53cbab5d1b1bc1)]:
  - @hyperbook/provider@0.1.4
  - @hyperbook/element-alert@0.1.4
  - @hyperbook/element-bitflow@0.1.5
  - @hyperbook/element-bookmarks@0.1.4
  - @hyperbook/element-collapsible@0.1.4
  - @hyperbook/element-dl@0.1.4
  - @hyperbook/element-excalidraw@0.1.4
  - @hyperbook/element-mermaid@0.1.4
  - @hyperbook/element-protect@0.1.4
  - @hyperbook/element-qr@0.1.5
  - @hyperbook/element-struktog@0.1.4
  - @hyperbook/element-tabs@0.1.4
  - @hyperbook/element-term@0.1.4
  - @hyperbook/element-youtube@0.1.4
  - @hyperbook/markdown@0.1.5
  - @hyperbook/styles@0.1.4

## 0.2.6

### Patch Changes

- [`1d486f8`](https://github.com/openpatch/hyperbook/commit/1d486f887914bcd01d726d32575b498ef1ea4e22) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update README

## 0.2.5

### Patch Changes

- [`c3e747a`](https://github.com/openpatch/hyperbook/commit/c3e747ab7b95c3e526b3800b169aa8f505f9b9a2) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Do not rely on process.env.NODE_ENV and use env prodivded by the provider.

- Updated dependencies [[`9b2b71b`](https://github.com/openpatch/hyperbook/commit/9b2b71b8bbd728294ff4c4c97502e58e99619300), [`c3e747a`](https://github.com/openpatch/hyperbook/commit/c3e747ab7b95c3e526b3800b169aa8f505f9b9a2)]:
  - @hyperbook/element-qr@0.1.4
  - @hyperbook/element-excalidraw@0.1.3
  - @hyperbook/provider@0.1.3
  - @hyperbook/element-alert@0.1.3
  - @hyperbook/element-bitflow@0.1.4
  - @hyperbook/element-bookmarks@0.1.3
  - @hyperbook/element-collapsible@0.1.3
  - @hyperbook/element-dl@0.1.3
  - @hyperbook/element-mermaid@0.1.3
  - @hyperbook/element-protect@0.1.3
  - @hyperbook/element-struktog@0.1.3
  - @hyperbook/element-tabs@0.1.3
  - @hyperbook/element-term@0.1.3
  - @hyperbook/element-youtube@0.1.3
  - @hyperbook/markdown@0.1.4
  - @hyperbook/styles@0.1.3

## 0.2.4

### Patch Changes

- Updated dependencies [[`a7be20c`](https://github.com/openpatch/hyperbook/commit/a7be20c426ee96cefdc198e843b30eda32e96c75)]:
  - @hyperbook/markdown@0.1.3

## 0.2.3

### Patch Changes

- Updated dependencies [[`2459c34`](https://github.com/openpatch/hyperbook/commit/2459c343e89f890c10132cfb36bb466b5800133d)]:
  - @hyperbook/element-bitflow@0.1.3
  - @hyperbook/element-qr@0.1.3

## 0.2.2

### Patch Changes

- Updated dependencies [[`2c34554`](https://github.com/openpatch/hyperbook/commit/2c34554f64359fb995190b1465daddfa3e0101c0)]:
  - @hyperbook/element-collapsible@0.1.2
  - @hyperbook/element-protect@0.1.2
  - @hyperbook/element-tabs@0.1.2
  - @hyperbook/provider@0.1.2
  - @hyperbook/store@0.1.2
  - @hyperbook/element-alert@0.1.2
  - @hyperbook/element-bitflow@0.1.2
  - @hyperbook/element-bookmarks@0.1.2
  - @hyperbook/element-dl@0.1.2
  - @hyperbook/element-excalidraw@0.1.2
  - @hyperbook/element-mermaid@0.1.2
  - @hyperbook/element-qr@0.1.2
  - @hyperbook/element-struktog@0.1.2
  - @hyperbook/element-term@0.1.2
  - @hyperbook/element-youtube@0.1.2
  - @hyperbook/markdown@0.1.2
  - @hyperbook/styles@0.1.2

## 0.2.1

### Patch Changes

- [`9ea5483`](https://github.com/openpatch/hyperbook/commit/9ea5483512fd5134f6823104a68fecea2c50cb00) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Force package update due to failed pipeline

- Updated dependencies [[`9ea5483`](https://github.com/openpatch/hyperbook/commit/9ea5483512fd5134f6823104a68fecea2c50cb00)]:
  - @hyperbook/element-alert@0.1.1
  - @hyperbook/element-bitflow@0.1.1
  - @hyperbook/element-bookmarks@0.1.1
  - @hyperbook/element-collapsible@0.1.1
  - @hyperbook/element-excalidraw@0.1.1
  - @hyperbook/element-mermaid@0.1.1
  - @hyperbook/element-protect@0.1.1
  - @hyperbook/element-qr@0.1.1
  - @hyperbook/element-struktog@0.1.1
  - @hyperbook/element-tabs@0.1.1
  - @hyperbook/element-term@0.1.1
  - @hyperbook/element-youtube@0.1.1
  - @hyperbook/markdown@0.1.1
  - @hyperbook/provider@0.1.1
  - @hyperbook/store@0.1.1
  - @hyperbook/styles@0.1.1
  - @hyperbook/element-dl@0.1.1

## 0.2.0

### Minor Changes

- [`09af0c5`](https://github.com/openpatch/hyperbook/commit/09af0c5bee8fc95f04138a660e4a7c2e0e963f17) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - rename download element to dl, since npm does not allow download in the package name.

### Patch Changes

- Updated dependencies [[`09af0c5`](https://github.com/openpatch/hyperbook/commit/09af0c5bee8fc95f04138a660e4a7c2e0e963f17)]:
  - @hyperbook/element-dl@0.1.0

## 0.1.0

### Minor Changes

- [`4d6de5f`](https://github.com/openpatch/hyperbook/commit/4d6de5f39b06d976119067b59e901670cc5836fe) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - First release of our VS Code extension

### Patch Changes

- Updated dependencies [[`6c1bd51`](https://github.com/openpatch/hyperbook/commit/6c1bd51e7ded1b2094ba590e5d8ddc5c0f6254b8)]:
  - @hyperbook/element-alert@0.1.0
  - @hyperbook/element-bitflow@0.1.0
  - @hyperbook/element-bookmarks@0.1.0
  - @hyperbook/element-collapsible@0.1.0
  - @hyperbook/element-download@0.1.0
  - @hyperbook/element-excalidraw@0.1.0
  - @hyperbook/element-mermaid@0.1.0
  - @hyperbook/element-protect@0.1.0
  - @hyperbook/element-qr@0.1.0
  - @hyperbook/element-struktog@0.1.0
  - @hyperbook/element-tabs@0.1.0
  - @hyperbook/element-term@0.1.0
  - @hyperbook/element-youtube@0.1.0
  - @hyperbook/markdown@0.1.0
  - @hyperbook/provider@0.1.0
  - @hyperbook/store@0.1.0
  - @hyperbook/styles@0.1.0

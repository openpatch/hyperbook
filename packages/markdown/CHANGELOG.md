# @hyperbook/markdown

## 0.103.4

### Patch Changes

- [`6dc4e27`](https://github.com/openpatch/hyperbook/commit/6dc4e27d5cf1cf5785770d2420a634358243e198) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Links, bold text and the icon of an alert can be read in every colour, in light and dark mode. In code, comments of the dark theme and parameters of the light theme have more contrast.

## 0.103.3

### Patch Changes

- [`af04dd0`](https://github.com/openpatch/hyperbook/commit/af04dd09e0956504ea0e6744c9991a15c08b9a35) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - In dark mode, text on brand-coloured buttons of Codebude, tiles, the share dialog and the account menu can be read, also in books whose `brandDark` and `brandText` are the same colour.

  `/` can be typed in Codebude's editor. It opened the search of the book instead.

## 0.103.2

### Patch Changes

- [`0da3390`](https://github.com/openpatch/hyperbook/commit/0da3390a3d4921497d8c952e061580ef9883247e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Codebude with `layout="page"` has buttons to open and export a project as a ZIP file, to start over and for full screen. It no longer has a grey frame, which came from the style of the navigation.

## 0.103.1

### Patch Changes

- [`bea221a`](https://github.com/openpatch/hyperbook/commit/bea221a8b69cffe2109fa43783cfc54f3dbb456a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Pages no longer scroll sideways on phones because of long web addresses, long inline code, wide formulas, embeds with a fixed width, or quiz fields with long answers. The address in the consent box of an embed stays inside the box.

  Codebude 0.4.2: assembler, EV3, Blockflow and Calliope mini are readable in dark mode.

## 0.103.0

### Minor Changes

- [`a3e0c9e`](https://github.com/openpatch/hyperbook/commit/a3e0c9ee71f27e2b41d846195d9250b01cd92e43) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Codebude: new types `calliope` (Calliope mini), `blockflow` (sprites with the blocks of Scratch) and `assembler` (a mini PC). `layout="page"` shows the whole IDE with file tree, panels and editors, for one element or the whole book. `project="/folder"` takes a project from a folder of the book, and `asset-library="/folder"` offers readers pictures, sounds and other files that they can copy into their project.

### Patch Changes

- [`e5c102f`](https://github.com/openpatch/hyperbook/commit/e5c102f178f35f9b54ba10eaa2ee581041b48895) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Codebude is no longer cut off on screens between 760 and 792 pixels wide.

## 0.102.2

### Patch Changes

- [`eda1beb`](https://github.com/openpatch/hyperbook/commit/eda1beb4748a1f0184474f35295bd876921b9791) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update codebude to 0.3.1.

## 0.102.1

### Patch Changes

- [`964b803`](https://github.com/openpatch/hyperbook/commit/964b803031a4ea0594c34e1271f00aa13e8a12d0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Updates the Codebude runtime to v0.2.0. In the embedded IDE the tabs are the open files, as on a full page: the x on a tab closes it instead of deleting the file, and renaming happens in the file tree, not on the tab. The file tree is always available, even without folders, and its bar holds new, upload, rename and remove. The mouse wheel scrolls the tabs sideways without Shift; at an end the page scrolls on. A file with `data-open` opens as a tab at once, and the main file always does. Java books also get the opt-in Zeichnen library with examples for drawing.

## 0.102.0

### Minor Changes

- [`ea24247`](https://github.com/openpatch/hyperbook/commit/ea24247b7fac3bcc0a217d51a2d3a2889909da95) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - New element `codebude`: one IDE for Java, Python, websites, SQL, p5.js, Typst, OpenSCAD, PythonSCAD and EV3 robots. It runs in the browser, with hidden tests, drawings to copy and a debugger. A build takes along only the parts a book uses; with `cdn`, readers load them from a CDN.

  `hyperbook migrate --codebude` converts the other IDEs of a book to it. Readers keep their saved work.

- [`d308a73`](https://github.com/openpatch/hyperbook/commit/d308a73f5656f89e70b5e610b00fe5a74c9e0c21) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Codebude replaces the Online IDE, PyIDE, SQL IDE, Web IDE, p5, OpenSCAD and Typst directives. Run `hyperbook migrate --codebude --dry-run` to preview the conversion, then `hyperbook migrate --codebude` to update your book. Review any blocks the command could not convert before publishing. The old directives no longer render.

  The migration pins project IDs so Codebude can adopt readers' saved work. Changes readers made to examples generated from data templates do not carry over. See [Migrating to Codebude](https://hyperbook.openpatch.org/elements/codebude#in-place-of-the-other-ides) for details. PDF generation and Typst source downloads remain available.

### Patch Changes

- [`bbe02b0`](https://github.com/openpatch/hyperbook/commit/bbe02b029d1930d4e40b003863620a8d77a12e39) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix GeoGebra fullscreen overflowing the page when the browser refuses native fullscreen. The applet is now pinned to the viewport instead, and the fullscreen button and Escape leave this mode again.

## 0.101.3

### Patch Changes

- [`02da205`](https://github.com/openpatch/hyperbook/commit/02da2055a9c35ce528071e4d99e32b7c845ae706) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Updates the Online IDE runtime to build 54. It brings Scratch for Java 7.4.0: groups, snapshots of the world, pen canvases of their own, measuring texts, the brightness effect, clicks with a particular mouse button, costumes from pixels and a text field in the ui extension.

## 0.101.2

### Patch Changes

- [`59a8661`](https://github.com/openpatch/hyperbook/commit/59a86613e2aa8a75f97d9615e8b0802824de5ae9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Updates the Online IDE runtime to build 52, on version 2.3.1 of the Online-IDE: generics that follow the JLS, class diagrams that lay themselves out, and a new look for the console and dialogs. It brings Scratch for Java 7.3.0: drag and drop, mouse releases, typed characters, a clipboard, screenshots and pens that draw into the world.

## 0.101.1

### Patch Changes

- [`a82677f`](https://github.com/openpatch/hyperbook/commit/a82677ffba33161b2eb3f21865d9f086a0670f05) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Updates the Online IDE runtime to build 51. The spacebar types into the editor again while a program runs on the page: in Chrome the IDE took the editor for something other than a text field and swallowed the space so the page would not scroll. It also brings the Scratch for Java 7.2.1 catalogs.

## 0.101.0

### Minor Changes

- [`94ea113`](https://github.com/openpatch/hyperbook/commit/94ea1133689e216100b8ae7d6e474547b494d7e7) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The Online IDE takes a new attribute `assets`, for example `assets="assets"`: the files of that folder next to the page appear in the IDE's file list, in their folders, and the project export takes all of them along, not just the ones the program already loads. The list is written into the page once, however many IDEs on the page share the folder, and a file is only downloaded when it is opened. Needs an Online IDE runtime that reads `assetFilesFrom`.

### Patch Changes

- [`f7ca2f0`](https://github.com/openpatch/hyperbook/commit/f7ca2f0ef08e1ca9e7ab82b8e913ab427022150c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Updates the Online IDE runtime to build 50. It reads the file list the new `assets` attribute writes into the page, so the folder's files appear in the IDE's file list and go into the export. Inside a string the editor now completes the paths of pictures, sounds and maps, and Scratch for Java programs get a warning when a named picture or sound does not exist.

## 0.100.5

### Patch Changes

- [#1262](https://github.com/openpatch/hyperbook/pull/1262) [`c212429`](https://github.com/openpatch/hyperbook/commit/c2124294a66c493b9510032a930242a748d9eafa) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Keep the virtual keyboard of multievent math fields on screen on phones. When anything on a page was wider than the screen, Chrome on Android placed the keyboard partly below the bottom of the screen, so only its top row of keys showed. The keyboard now stays within the part of the page that is on screen.

## 0.100.4

### Patch Changes

- [`a4645d7`](https://github.com/openpatch/hyperbook/commit/a4645d7c922730d5889449b5ed24363439348a9d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Updates the Online IDE runtime to build 49. A short tap of Escape, Enter, Backspace or an arrow key reaches Scratch for Java's actions again, so Escape opens and closes a pause menu every time and menus no longer miss arrow and Enter presses.

- [`b436bfa`](https://github.com/openpatch/hyperbook/commit/b436bfa3ce53f3249c1560e0d55e82e8ec3a1a8a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Give multievent one look that follows the book's colours in light and dark mode. Text, number, dropdown, free-text and math fields share the same border, height and background, and math fields set their formulas at the size of the text around them. The evaluate and new-round buttons, the words to mark, the radio buttons and checkboxes, the hangman, word search and crossword grids, and the results box all take the book's colours. A wrong answer gets a light orange tint with faint stripes and an orange border, so the answer stays readable. A right answer gets a light green tint and a green border in place of the bright green fill.

- [`b436bfa`](https://github.com/openpatch/hyperbook/commit/b436bfa3ce53f3249c1560e0d55e82e8ec3a1a8a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Make the multievent word search and crossword easier to use.

  Word search (`{w{…}}`): letters are marked by tapping or dragging with a mouse, a finger or a pen, and with the keyboard. A drag marks or unmarks every letter it passes, depending on the letter it starts on, instead of flipping each one. Marked letters are filled in the book's brand colour. On evaluation, letters marked wrong are shown as wrong instead of a blocking alert, letters marked right are locked, and once the puzzle is solved the letters left over fade.

  Crossword (`{W{…}}`): typing into a filled cell replaces its letter, and focus moves on along the word, which is highlighted. The arrow keys move between cells, Backspace goes back, and clicking the cell in focus switches between across and down. Cells answered right are skipped, and the mobile keyboard no longer autocorrects or lowercases.

## 0.100.3

### Patch Changes

- [`127e3fe`](https://github.com/openpatch/hyperbook/commit/127e3fe29407e64b4cbde0609e6e79b715f9cf17) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Updates the Online IDE runtime to build 48. Buttons, toggles, sliders and choices of Scratch for Java react to the mouse again and show their panels: a sprite without a costume keeps the size set on it.

- [`0935060`](https://github.com/openpatch/hyperbook/commit/093506062ce0439a252c4b6391f1a8d18f77fb47) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix the eye toggle of a multievent hint (`{b{...}}`) throwing "Auge.nextSibling.style is undefined" instead of showing the hint.

- [`c28665d`](https://github.com/openpatch/hyperbook/commit/c28665dd5453abf76d8525279c0b57b5dc986a6b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix the text of a multievent math field (`{m{...}}`) staying black in dark mode: the field now takes the book's text colour and the dark colour scheme.

## 0.100.2

### Patch Changes

- [`ff2734e`](https://github.com/openpatch/hyperbook/commit/ff2734ef08de37993eb3e654256792f5581b142b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Updates the Online IDE runtime to build 47. An anonymous class with constructor arguments, such as `new Slider("Music", 0, 100, 50) { … }` in a stage, gets its arguments again instead of the surrounding object, so menus no longer show "[object Object]".

## 0.100.1

### Patch Changes

- [`92bfd91`](https://github.com/openpatch/hyperbook/commit/92bfd91818564dcbfd9013d7a19510c82cb36e9d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `:::scratchblock` passes its scripts to scratchblocks as they are written. A blank line between two scripts used to turn them into two Markdown paragraphs, which scratchblocks read as one line, so the second script's hat block showed up as an unknown block.

## 0.100.0

### Minor Changes

- [`17b4797`](https://github.com/openpatch/hyperbook/commit/17b47975b2c40f6f88bb78bfac024ddcdebffb33) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `:scratchblock[move (10) steps]` draws a single Scratch block inside a sentence or a table cell, for example in a table that puts Scratch blocks next to their Java code. The text between the brackets is read as scratchblocks code, not as Markdown.

### Patch Changes

- [`3a6f502`](https://github.com/openpatch/hyperbook/commit/3a6f502b553ed20564d5af3663cfe696d24691aa) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Updates the Online IDE runtime to build 46.

  - Scratch for Java 7.2.0 runs in the browser: music with crossfades and music and sound volumes, input actions players can rebind, menus (buttons, sliders, toggles, choices) and pause menus.
  - `this` inside a lambda is the enclosing object, as in Java, so `showVariable("score", () -> this.score)` compiles. A lambda may use its class's private fields and methods.
  - Type arguments may close with `>>` or `>>>` in a local variable declaration, such as `List<List<String>> lists`.
  - `() -> count = 7` works where nothing is returned, and a lambda returned from a method or another lambda no longer crashes when it runs.

## 0.99.0

### Minor Changes

- [`af1e3c7`](https://github.com/openpatch/hyperbook/commit/af1e3c703f9b10151bfeed8fbdbfe55454ca8074) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Books in several languages. List them in `hyperbook.json` (`"languages": ["en", "de"]`, the first being the source) and put a translation next to its page with the language before the extension: `setup.de.md` next to `setup.md`. The translation's frontmatter is merged over the page's and its text replaces the page's, so it keeps the page's index, permaid and scripts. A page made from data is translated with a data file of the same name (`api.de.md.json`) holding only the translated fields, merged over the page's data before the template runs; templates take their words from `templates/strings.json` and `templates/strings.de.json` through the new `{{t "key"}}` helper. Glossary entries, snippets and templates can be translated the same way, and `translations` in `hyperbook.json` holds the options that differ in a language.

  The source language is served as before and every other language below its code (`/de/setup`), with its own search index. A language menu leads to the same page in another language, pages link to each other with `hreflang`, and a page without a translation shows the source text with a notice (unless it has `translate: false`). A reader who opens a page of the source language is sent on to the language their browser prefers, unless they chose one in the menu before, which is remembered in their browser; `"detectLanguage": false` turns this off. `hyperbook dev` serves every language, `hyperbook render --language de` renders in one, and `hyperbook check` lists translations whose page changed since they were translated (`translationOf`), translations that do not say which version they translate, translation files without a page, and broken links in translations.

  Books in one language are built as before.

### Patch Changes

- [`c7f00b4`](https://github.com/openpatch/hyperbook/commit/c7f00b4457238d85f3ce5692af392d45c8a368f5) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fixes the main navigation: sections a reader opened now stay open when the page is refreshed. The open state was still saved on every toggle, but the restore step skipped all navigation entries, so after a reload the menus fell back to the server-rendered default.

## 0.98.1

### Patch Changes

- [`046a147`](https://github.com/openpatch/hyperbook/commit/046a147cf24e708cd446a91edf1985355c126849) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `::passwordlist` is much faster on large books. Pages without a `:::protect` block are no longer parsed, and each page's blocks are kept until its text changes, so a list rendered again (in the dev server or Hyperbook Cloud's preview) only reads the pages that changed: on a book with 728 pages it renders in under a second instead of 9 to 13. A block without a heading or task before it no longer gets the page's frontmatter as its context.

## 0.98.0

### Minor Changes

- [`bf17172`](https://github.com/openpatch/hyperbook/commit/bf1717232983b6e8d562ad67accb2416641bf733) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Math is now rendered in headings. A heading like `## Cost of $x^2$` used to lose the delimiters and show the TeX source as plain text, because a heading is rendered from a single label. The math survives into the heading and is rendered by KaTeX, so `$…$` and `$$…$$` both work next to the heading text. The anchor, the bookmark label and the table of contents keep plain text, as they have no math rendering.

- [`ae6f8ef`](https://github.com/openpatch/hyperbook/commit/ae6f8efce3d9cf494838c45310e89f4d5e2ee469) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Multievent markers are compiled when the page is built, a new `{m{…}}`
  format is a math field, also with blanks to fill in, and markers now work
  inside markdown tables.

  The `{x{…}}` markers of a multievent are turned into their inputs, dropdowns and
  grids by a rehype compiler, instead of by a regex pass over the page's
  serialized HTML at runtime. The author-facing syntax stays exactly
  `{r1{…}}`, `{a{…|!…}}` and so on, read as the old pass read it: whitespace
  around an answer is ignored, also before the `!` of a dropdown option
  (`{a{cat| !dog}}`) or of a marker without a group number, while
  `{r1{ !=}}` stays the option `!=`; and a marker may sit inside another
  (`{b{Tip: {t{x}}}}`). A URL as an answer (`{r1{https://example.org}}`) no
  longer takes the closing braces into its link. The classes, data
  attributes and inline styles the compile emits are the ones the runtime always
  expected, so evaluation and saved state keep working, and the ids readers'
  work is saved under do not change. Labels may now hold formatted content — a
  checkbox answer can be a rendered formula — and answers no longer break out of
  an attribute: the serializer escapes them. Marked code inside a multievent is
  shown as written, not turned into elements.

  Because the compiler sees the parsed table, the option pipes of a marker no
  longer split its cell. They are protected while the page is parsed, without
  moving any position in the source.

  The new `{m{…}}` event is a [MathLive](https://mathlive.io) math field, like
  Bitflow's task-math: solutions are LaTeX, taken verbatim (braces, backslashes,
  `_` and `^` are not read as markdown), several accepted answers separated by
  `|`, checked by the Compute Engine — `2x+3`, `3+2x` and `2\cdot x+3` all
  count for `{m{2x+3}}`. With `\placeholder{answer}` in it, the formula becomes
  a fill-in-the-blank task: it is shown read-only, only its blanks take input,
  and each blank is checked, marked and locked on its own. MathLive (0.111.4) and
  the Compute Engine (0.198.1) are a downloadable runtime of their own,
  `mathfield`, which only pages with a math field ask for; MathLive draws with
  the KaTeX fonts the book ships anyway, and its localized decimal comma
  follows the page's language.

  Sub- and superscripts `_{…}` and `^{…}` now end at their matching brace, so
  `2^{{a{2|3|!4|8}}}=16` raises a whole dropdown.

### Patch Changes

- [`bf17172`](https://github.com/openpatch/hyperbook/commit/bf1717232983b6e8d562ad67accb2416641bf733) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Custom heading ids are applied again. `# Stable H1 {#stable}` rendered `id="stable-h1"` and linked to the generated anchor, so the id the documentation promises never reached the page. The heading anchor, the bookmark key, the table of contents, the search index and the share dialog now use the id as written, which is what makes a link survive a change of the heading text. Whitespace in a custom id is joined with `-`, because an id cannot contain a space.

## 0.97.0

### Minor Changes

- [`b0f37ae`](https://github.com/openpatch/hyperbook/commit/b0f37ae2c23c3484ef46d2d9e6b71b5a5abc8420) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The class view also shows Excalidraw drawings, the web IDE, the Online-IDE (Java) and the SQL-IDE. The element index says how the embedded IDEs key their rows (one per file, id + file name), and the answer view shows each file of such an IDE.

- [`d4aae39`](https://github.com/openpatch/hyperbook/commit/d4aae39d303a8641ade53dc5e79bca380c60228e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Class view fixes after a review. Checklist items and ABC editors count as tasks instead of "Other". ABC editors get their own id: before, every editor of a book shared one saved tune. A remembered section the book no longer has falls back to the whole book. "Other" sits next to the totals and is hidden while nothing is published. The answer view names a single IDE file and shows ticked checklist items and tunes as such. The overview no longer sends a book's pages again every 30 seconds, is never cached, and reads an index it partly does not understand. The CSV keeps formulas and line breaks out of its cells and accepts `worked=0`. The cloud documentation describes what teachers see.

- [`afc2639`](https://github.com/openpatch/hyperbook/commit/afc263901d3d94ca6b4a2e42035e5b0ada5f78e2) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Books with `cloud` get `_hyperbook/elements.json` when they are built: every page with elements that keep a reader's work (text inputs, IDEs, structograms, learning maps, …), in the book's order, with each element's id and store table. Hyperbook Cloud uses it to show teachers what their students worked on. `@hyperbook/markdown` exports `storedElements()` for a processed page.

- [`3f54a6b`](https://github.com/openpatch/hyperbook/commit/3f54a6bfecfc00d968c07fe7778e0e97397f1464) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - New `hyperbook lint` command finds problems in a book's pages without building it, so authors and AI agents can check what they wrote. It reports unknown elements (with a "did you mean"), elements that are never closed, element lines that could not be read (like `:: youtube`), stray `:::`, attributes an element does not read (`titel=` instead of `title=`) or values it does not know, files that `src`, `poster` and the like point at but that are not in the book, broken links and everything the elements report themselves. Every finding has a rule id. `--json` prints the findings for scripts and agents, and paths limit it to the pages you changed. `hyperbook build` and `hyperbook dev` now warn about all of these too. Before, an unknown element like `:::alret` quietly dropped its content from the page.

- [`d7775f6`](https://github.com/openpatch/hyperbook/commit/d7775f644c4060fdc78fb492195554b18f511353) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Multievent saves a reader's state under its directive id (from `id=` or derived from its content) instead of its position on the page, like the other elements. Adding a multievent above another no longer moves saved state to the wrong one, and Hyperbook Cloud's class view shows multievents. A state saved the old way is moved to the new key the first time the page is opened.

- [`258bdfd`](https://github.com/openpatch/hyperbook/commit/258bdfd4d485eec663a84b7515204fa65b2d5bfb) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Hyperbook Cloud sync is redesigned. Every change is marked on the device the moment it happens and uploaded row by row; the marks survive leaving the page, closing the tab and going offline, and the next page uploads what is left. Leaving a page no longer asks about unsaved changes, a page load no longer overwrites work that was not uploaded yet, and changes from another device no longer cause a merge and a forced reload. When two devices change the same row, the change made later wins, so a device that kept an old change offline no longer overwrites newer work. Several tabs of a book share their unsent changes and take turns uploading. Large backlogs are uploaded in batches, and a row the server refuses no longer holds up the others. Logging out uploads what is left and empties the device. Uploads over 8 KB are gzip-compressed. `hyperbook.cloud.sendSnapshot()` is replaced by `hyperbook.cloud.replaceAll()`.

### Patch Changes

- [`65c033c`](https://github.com/openpatch/hyperbook/commit/65c033c023feaa7be7a07f98cc906d77e03f892c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The class view shows H5P content as tasks; students' H5P answers no longer land under "Other". A section or toggle remembered in the browser with a wrong type no longer breaks the Overview tab.

- [`3f54a6b`](https://github.com/openpatch/hyperbook/commit/3f54a6bfecfc00d968c07fe7778e0e97397f1464) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `keepaspectratio` on `:::jsxgraph` now works. The element read a misspelled attribute (`keepaspetcratio`) and passed it to JSXGraph under a misspelled name, so the option never had an effect. The old spelling still works but warns.

- [`c19ec9c`](https://github.com/openpatch/hyperbook/commit/c19ec9cf7226217a28eb095b4e195ba2dcc29361) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The student login (the platform's login page and the login form in a book) says that the student's work is saved to their account and that their teacher can see it.

- [`58bc5e8`](https://github.com/openpatch/hyperbook/commit/58bc5e8cba57a69902fa93ca3103489ec6680445) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Cloud sync fixes from a review. Work done before a student's first login is uploaded when nothing is saved yet, instead of being cleared (another student's data on the device is never uploaded). Two tabs logging in at once no longer clear each other's work. Rows the server refuses during an import or reset wait to be retried instead of being lost. After a session ends, changes keep being kept for upload until the same student logs in again. A full store answers 507 and the book says the saved work has reached its limit, instead of retrying with ever smaller requests; changes that do not make it larger still go through, and the limit counts bytes.

## 0.96.1

### Patch Changes

- [`b1900bd`](https://github.com/openpatch/hyperbook/commit/b1900bd6f1024c91a5e16970a0d4b17035cde352) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - A docked element inside a `:::tab` or a closed `:::collapsible` stays in the dock when another tab is chosen or the collapsible is closed. Before, its tab in the dock stayed but showed nothing until its tab on the page was chosen again.

- [`1386cd2`](https://github.com/openpatch/hyperbook/commit/1386cd20dc279ddeac7462fe2663be1001af2c4d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `struktolab` fits a narrow column or the dock: the editor's toolbar shows only icons when the editor is narrow (the block palette keeps its labels), and the structogram is drawn again when the editor or renderer changes width, so `fontSize` stays the size it says instead of shrinking with a smaller dock. Updates struktolab to 0.10.2.

## 0.96.0

### Minor Changes

- [`91b7241`](https://github.com/openpatch/hyperbook/commit/91b72413b86c90561e16f9777a0bbd74e610cce4) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - New dock: a working element can be kept in view while reading the tasks around it. Add `dock` to a `pyide`, `webide`, `p5`, `openscad`, `typst`, `onlineide`, `sqlide`, `excalidraw`, `textinput`, `struktolab`, `blockflow-editor` or `jmp` (`dock="Label"` names its tab; without `dock` nothing changes) and readers get a **Dock** tab under the element. It moves the element into the dock at the right edge of the screen, on phones at the bottom, and the text makes room for it. Several docked elements share the dock as tabs, each with × to send it back. A rail on the dock's edge slides it in and out, dragging the rail resizes it, and where an element was, a line shows it in the dock when clicked, ↩ brings it back. Elements keep their state while docked: they are never re-created, only placed on screen differently. What is docked is remembered per page.

  The page's table of contents and QR code buttons sit in the header next to search instead of floating over the content, where they covered text on phones. On phones the header icons move closer together and a long book title ends with "…".

  On wide screens ☰ shows in the header as on phones and folds the menu away to the left and back; the menu starts out shown, and a folded menu stays folded on the next page. Below 1280px the window's scrollbar uses the book's colours instead of the browser's light default.

  `struktolab` in edit mode has a **Reset** button beside Undo/Redo, as the IDEs have: after asking, it throws the student's changes away and loads the structogram the page started with (its code block, else its `src` file). Updates struktolab to 0.10.0, whose editor brings the button.

## 0.95.0

### Minor Changes

- [`6a640c1`](https://github.com/openpatch/hyperbook/commit/6a640c18eef0c10930cb4cf0a6eb868c3623d7d1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Updates struktolab to 0.9.0. `struktolab` takes `hideCode`: in edit mode the diagram alone, without the code under it, while `code` (or the fence's language) keeps saying which language it is written in, so Java's function headers stay Java's and the editor's _Show code_ brings the code back in that language. `code="none"` still hides the code. The structogram editor draws its own colours, so it is readable on a dark page, and its View menu opens into the editor instead of being cut off. The Cloud editor completes `hideCode`.

## 0.94.2

### Patch Changes

- [`7e1f6db`](https://github.com/openpatch/hyperbook/commit/7e1f6db25968503bb828037df4bfc61738546cc6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Updates struktolab to 0.8.1: resized branch and case columns in a structogram written in Java, Python or JavaScript stay resized when the code is edited.

## 0.94.1

### Patch Changes

- [`044e3d9`](https://github.com/openpatch/hyperbook/commit/044e3d9cdf0605b4b70a3f0f11ab8418e41ee373) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Struktolab structograms can be written in Java, Python or JavaScript. Give the code block its language (` ```java `, ` ```python `, ` ```js `) or set `code="java"` on the directive; the structogram is built from the code, and in edit mode students write their algorithm in the code box under the diagram. `code="none"` hides that box. Students' code is now saved with their structogram, so it comes back as they wrote it. Updates struktolab to 0.8.0, which also makes dragging blocks calmer: the diagram stays still and one line shows where a block lands. In the cloud editor, "Edit visually" is offered for pseudocode blocks only.

## 0.94.0

### Minor Changes

- [`34f3d92`](https://github.com/openpatch/hyperbook/commit/34f3d92a3e1ff23fa2b213062e2703396f5376cf) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - onlineide and sqlide can hide files, and lock them for reading only: `hidden` and `readonly` as flags after a code block's file name (```java BeispielTest.java hidden`) or as attributes on a `::file` (`::file{src="BeispielTest.java" hidden}`). A hidden file stays in the workspace — it still compiles, so tests against a solution keep running — but never shows in the IDE's file list, so readers cannot open, edit or delete it. Useful for test files.

### Patch Changes

- [`87e7061`](https://github.com/openpatch/hyperbook/commit/87e7061ab55fa954942be3563fb8467313f413c2) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the Online IDE runtime to build 44 and the SQL IDE to build 5: a file marked `hidden` now stays out of the IDE's file explorer, also after cached reader edits come back, so readers cannot open, edit or delete it. It stays in the workspace, so tests against a hidden solution keep running.

- [`18f5e28`](https://github.com/openpatch/hyperbook/commit/18f5e2895379936702e4226a27480aa5952e3394) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update struktolab to 0.7.0: the editor reworks how nodes are added. A block palette under the toolbar offers every block; a picked or dragged block shows a "+" gap at exactly the places it can go, also with pen, touch and keyboard. Empty branches, cases and loop bodies keep a "+" at all times, a new node opens its text editor right away, and every node gets a "+" to insert after it.

## 0.93.1

### Patch Changes

- [`44379a9`](https://github.com/openpatch/hyperbook/commit/44379a9b47cfbc95831633c3338b251ecbf6e6e2) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the Online IDE runtime to build 43: the catalogs are synchronized with Scratch for Java 7.1.1, and clearing the pen removes it from the screen.

## 0.93.0

### Minor Changes

- [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - New `::pdf[Title]{src="file.pdf"}` element: shows a PDF document on a page. pdf.js draws the pages in the browser, so documents also work on tablets and phones, and their text can be selected, searched and read aloud. `view` chooses between `pages` (all pages below each other, the default), `slides` (one page with previous/next, arrow keys, swipe and fullscreen), `thumb` (the first page beside title and download button), `embed` (the browser's own viewer) and `button` (only a download button). `pages="1-2"` limits the pages shown, `download="false"` hides the download button, `height` sets the height of `slides` and `embed`. The viewer is a downloadable element runtime like Typst or GeoGebra (`elements.pdf.cdn`), and Hyperbook Cloud can serve it for all books.

- [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `::pdf` builds Typst documents: `::pdf[Worksheet]{src="worksheet.typ"}` compiles the document into a PDF during the build and shows it like any other. `inputs="solution=true"` passes values to the document (each set of inputs is its own PDF). Documents are compiled with the official Typst compiler, which Hyperbook downloads and checks on first use; `typst.version` in `hyperbook.json` pins it (0.15.0 and newer are supported), `typst.packagePath` names a folder of the book's own packages (`@local/…`), and `typst.fontPath` a folder of fonts. `HYPERBOOK_TYPST_PACKAGE_PATH` adds packages shared by several books. The book's root is Typst's root, so imports and images work from anywhere in the book and nothing outside it is read. An unchanged document is not compiled again, a document with errors fails the build with Typst's message, and the dev server compiles documents as pages show them.

  **Behaviour change:** `.typ` files are no longer copied into the site. A page that offers one for download with `:download[…]{src="file.typ"}` still gets it; a plain Markdown link to a `.typ` file now breaks, and `hyperbook check` reports it. `:::typst` blocks are not affected.

- [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - `:::typst` blocks compile with Typst 0.15.1 (typst.ts 0.8.0-rc4, up from 0.7.0 with Typst 0.14.2), and they can import packages: from Typst Universe as before, and now also the book's own packages (`typst.packagePath`, e.g. `#import "@local/template:1.0.0": *`), shared ones from `HYPERBOOK_TYPST_PACKAGE_PATH`, and on Hyperbook Cloud the instance's packages under Settings → Typst packages. The build packs every package a block imports, and the packages those import, into the site at `/__hyperbook_typst/`; readers' browsers load them from there. A new `packages` attribute offers packages that no file imports yet, for edit mode. A package the book's `exclude` matches stops the build instead of being published.

  **Note:** a document that uses something Typst 0.15 removed or changed may need an update. typst.ts 0.8.0 is still a release candidate; it is pinned by checksum.

## 0.92.0

### Minor Changes

- [`4f4a43b`](https://github.com/openpatch/hyperbook/commit/4f4a43be6d0cf941f6e170a35c405993f1a9c844) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The java-memory-playground directive now uses `@java-memory-playground/web-component` 0.4.0. Exercises are checked by walking the reader's diagram and the solution from each variable, so extra temporary variables no longer count as wrong, shared references have to really be shared, and the feedback says where the answer goes wrong. The interface is more consistent, with an undo/redo + ☰ toolbar, and it has a compact layout for phones and small embeds. In that compact layout the step bar is lifted clear of the directive's reset and fullscreen buttons. The new toolbar options are available as directive attributes: `hide-undo-redo`, `hide-download-png`, `hide-download-all-png`, `hide-print-mode`, `hide-help` and `hide-save`. The cloud editor's pin of `@java-memory-playground/java-memory-playground` moves to 0.3.0, the core version books render with.

## 0.91.4

### Patch Changes

- [`5cb00c8`](https://github.com/openpatch/hyperbook/commit/5cb00c8e850c35d716f38a89e287dd6e72feb0f2) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Excalidraw: strokes, text and images land where the reader clicks, and double-clicking no longer scrolls the page up. Excalidraw measured the canvas position only on scrolls, so when content above a drawing changed height (an image loading late, a collapsible opening) it mapped clicks with an outdated offset; a text box then opened above the visible area and its focus scrolled the page. The position is now measured again before each interaction and when the page changes size or scrolls. Every drawing also gets a fullscreen button in the top-right corner, editable or not.

## 0.91.3

### Patch Changes

- [`af63ead`](https://github.com/openpatch/hyperbook/commit/af63ead5e59982909b2ffc6db6c83f02bfbbf66b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Excalidraw: an editable drawing keeps its view settings after a reload, and two drawings with the same `src` no longer share one saved copy. The directive passes its `id` (from the attribute or generated) to the element; before, every drawing was saved under its `src`. The app state is saved as `appState`, which is the field the element reads; before, it was saved as `state` and dropped on load. Drawings saved by older versions still load. Editable drawings with a `src` get **Reset to template** in the Excalidraw menu, which discards the reader's changes and loads the template again. The element also gets the book's language, so Excalidraw no longer shows English in German books.

## 0.91.2

### Patch Changes

- [`f632484`](https://github.com/openpatch/hyperbook/commit/f6324847d97180b8431d9c8840df799c7dac2f4e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The java-memory-playground directive now follows the book's dark theme instead of staying light: `dark.css` sets `color-scheme: dark` on `.directive-jmp` and maps the playground's raised surfaces (`--jmp-surface-sunken`, `--jmp-panel`) to the book's author background, the same mapping bitflow gets, and the fullscreen/reset buttons and fullscreen backdrop in `directive-jmp/style.css` use the book's colour tokens with the old light values as fallbacks, so they stay visible in dark books. The floor for `@java-memory-playground/web-component` is raised to `^0.3.5`, whose own tokens provide the dark values; the cloud editor's pin of `@java-memory-playground/java-memory-playground` follows to `0.2.6`, the core version books render with.

- [`a4d18fb`](https://github.com/openpatch/hyperbook/commit/a4d18fb2c503770c1c0b611ec86b71e2a4db5b60) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fixed the OpenSCAD runtime failing to load on Hyperbook Cloud previews and published books with the error `error loading dynamically imported module: /_hyperbook/assets/<version>/openscad.js`. The element's runtime base (`data-runtime-base`/`data-asset-base`, requested with an empty file) was emitted without a trailing slash, so the client's `new URL("openscad.js", base)` dropped the `directive-openscad` segment and asked the host for a path it does not serve. A base now keeps its trailing slash, and the worker loads `…/directive-openscad/openscad.js` as on a local build.

## 0.91.1

### Patch Changes

- [`30c5d56`](https://github.com/openpatch/hyperbook/commit/30c5d5655fda2927b402bc51846f7c27f2297a1b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fixed element runtimes a host serves itself (Hyperbook Cloud's shared assets under `/_hyperbook/assets/<version>/`) failing to load on preview and published pages. Their root-relative addresses were buried under the directive's assets folder — a page asked for `/__hyperbook_assets/directive-onlineide/_hyperbook/assets/…/online-ide-embedded.js`, which 404s; browsers refuse the HTML error page as a module ("disallowed MIME type") and the IDE never appears. Directive scripts and styles whose address is already resolved (external or root-relative) now go into the page unchanged.

## 0.91.0

### Minor Changes

- [`a67cf2b`](https://github.com/openpatch/hyperbook/commit/a67cf2b06b81f6e529f3b278d44965d5d270df47) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The `archive` directive gained an `include` attribute for pulling extra files or folders into a zipped archive at build time, without symbolic links: `:::archive[Projekt: Spielwerkstatt]{name="spielwerkstatt" include="/book/projekte/spielwerkstatt/assets=assets"}` zips `archives/spielwerkstatt/` plus the folder `book/projekte/spielwerkstatt/assets` as `assets` inside the zip. Sources are book-root-relative paths (files or folders, folders recursively including dotfiles), destinations are relative paths inside the zip; both may be given as a comma-separated list. Missing sources, sources outside the book root and destinations that collide with existing archive entries fail the build with an error naming the declaring page. Hyperbook Cloud strips symlink entries from zip uploads, so `include=` is the portable way to share a folder between the book and an archive.

- [`2985e75`](https://github.com/openpatch/hyperbook/commit/2985e75ed0569aa02e428854e13253036d40e064) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Blockflow projects get visual editors in Hyperbook Cloud, on the blockflow v0.2.0 runtime. A `.sb3` file opens in blockflow's embed editor (`embed-editor.html`) and a `.blockflow` project file in the embed generator (`embed-generator.html`); both are served on the admin origin at `/blockflow/*` from the runtime bundle extracted per Hyperbook version (the same bytes the books render with), under their own Content-Security-Policy, and the editor frame talks blockflow's embed protocol (`ready`/`load`/`change`/`save`/`saved`/`error`) instead of touching the editor's VM. "Edit visually" in a page now also works on `::blockflow-player{src=…}` and `::::blockflow-editor{src=…}`/`{project=…}`. A `.sb3` travels base64-encoded and saves with `encoding: "base64"`, a `.blockflow` is plain JSON; both validate before saving, and "New file" offers starters for them. `@hyperbook/markdown` pins `blockflow-v0.2.0`, whose bundle adds the embed entries and a `manifest.json` (version, commit, entries) that a test asserts.

- [`0a4ac64`](https://github.com/openpatch/hyperbook/commit/0a4ac646fd0c38f9e2d7e9d876837fd5fee222e0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Hyperbook Cloud no longer copies the element runtimes (Pyodide, Excalidraw, GeoGebra, ... — about 500 MB together) into every build of every book. It extracts them once per Hyperbook version and serves them to every book at `/_hyperbook/assets/<version>/`, with a year of immutable caching. Books whose `elements.*.cdn` is unset or `true` link there instead of a public CDN; `false` (a local copy) and custom URLs keep their meaning. Under Settings → Element runtimes, admins choose per element whether books load its runtime from the instance or from the element's public CDN. Hosts other than Hyperbook Cloud get the same mechanism through `HYPERBOOK_SHARED_ASSETS_BASE` and `HYPERBOOK_CDN_ELEMENTS`; builds without them are unchanged. The build sandbox also keeps an asset cache between builds now, so books that ask for local runtimes are not unpacked again for every build.

### Patch Changes

- [`b61fdb4`](https://github.com/openpatch/hyperbook/commit/b61fdb4792c69f3c89154fdb90e30f2a8fb71b2d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update `@bitflow/web-component` to 0.4.0 (from 0.3.1), which builds on
  `@bitflow/core` 0.9.0. The public element surface is unchanged —
  `<bitflow-flow>`, `<bitflow-flow-editor>`, `<bitflow-report>`,
  `<bitflow-group-report>` and the `bitflow-*` events — so the bundled
  `directive-bitflow` assets are refreshed with the new chunks and no
  integration code changes were needed.

- [`be511a3`](https://github.com/openpatch/hyperbook/commit/be511a3555376747c42d726397f0dc32e41e09d0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update `@bitflow/web-component` to 0.4.1 (from 0.4.0). The editor's graph chrome — React Flow's zoom buttons, minimap, dotted background and edges — now derives its `colorMode` from the container's used `color-scheme`, the same one bitflow's own `light-dark()` palette resolves against, and follows the host's theme changes. Before, the chrome stayed light whatever the host, so a dark page or a dark editor frame had light zoom buttons and a white minimap on the dark canvas. The element and event surface is unchanged, so no integration code changes were needed.

- [`8b12f4d`](https://github.com/openpatch/hyperbook/commit/8b12f4d95be2333ac7af6e5eb03ee035454e8df3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Bitflow: use the book's body font instead of the browser default, and drop the
  colour mappings that `@bitflow/web-component` now covers by reading
  `--color-brand`, `--color-background`, `--color-text` and
  `--color-text-deactivated` itself.

- [`cad2b9d`](https://github.com/openpatch/hyperbook/commit/cad2b9d4ebfbe3a2d396430f848a4a87c3969b6c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fixed the Online IDE runtime download in `postbuild.mjs` pinning a stale release (`v2.2.1-hyperbook.12`) instead of the version declared in `ide-releases.json`. Builds now download `dist-embedded.zip` from the pinned `ideReleases.onlineide` release, matching the `sqlide` flow, so `scripts/verify-default-cdns.mjs` compares the published CDN manifest against the same runtime the CDN was published from.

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

## 0.90.0

### Minor Changes

- [`6173ca1`](https://github.com/openpatch/hyperbook/commit/6173ca1ee473fd36003106d2d818fce9e42d4e11) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The Online IDE and the SQL IDE read `::file{path="…" src="…"}` like the other IDEs: it adds a file from the book to the IDE. The Online IDE links the source, so images and other files its Java code opens work as before; the SQL IDE reads the source at build time and shows an `.sql` file as another editor tab and a Markdown file as a hint. The `@file` lines the Online IDE read before keep working.

### Patch Changes

- [`7d942a6`](https://github.com/openpatch/hyperbook/commit/7d942a6bbf5ea92cb9db3c71da45a525157caf27) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The editor's preview pane shows the whole page — header, navigation and footer — like readers will see it. Pages in an iframe used to switch to standalone (content-only) mode automatically; a new `standalone=false` URL parameter keeps the shell, and the preview pane adds it to every page it frames.

- [`c6c6d06`](https://github.com/openpatch/hyperbook/commit/c6c6d0619da85af4460bd87bbe84187a5063740a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Relative paths work in every directive's file attributes, resolved from the page's folder like links: `::kirimoto{model}`, `::embed{src}`, tile icons and learning map videos now resolve them too. Files a directive inlines (`::learningmap`, `::bitflow`, `::jmp`, the IDEs' `::file`) read `./` and `../` from the page's folder, and never from outside the book.

## 0.89.0

### Minor Changes

- [#1219](https://github.com/openpatch/hyperbook/pull/1219) [`436ee13`](https://github.com/openpatch/hyperbook/commit/436ee131e2784f83be3cafd7e3c7d7f9274bf6e7) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Books connect to the new Hyperbook Cloud. A book the platform hosts gets `"cloud": { "sameOrigin": true }` and logs students in with a cookie on its own address; a book hosted elsewhere sets `cloud.url` to its address on the platform (for example `https://physics.example.page`) and uses a token. The login form has a "shared device" option, a scanned QR code logs a student in directly, and a teacher's read-only view of a student's work is recognized from the platform's session instead of a token's contents. A refused save (403) no longer logs the student out. The API of the previous, retired cloud server is no longer supported.

### Patch Changes

- [#1219](https://github.com/openpatch/hyperbook/pull/1219) [`f15b415`](https://github.com/openpatch/hyperbook/commit/f15b415a6103552c27f3e08ddcc68d85740b8187) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update learningmap (0.7.1) and struktolab (0.6.2). Struktolab keeps the indented lines under a line it does not recognise instead of dropping them, and translates its editor's menus.

## 0.88.3

### Patch Changes

- [`5c53167`](https://github.com/openpatch/hyperbook/commit/5c531671f1ce9c01f9703a0a0426646b64a3b6a7) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the Online IDE runtime to build 41: Scratch for Java code blocks run on the Scratch for Java 7.1.0 runtime (`TiledMap.spawn` takes the sprite classes to make, `File`'s XML methods are gone), the catalogs are synchronized with 7.1.0, and "Open in Scratch for Java Studio" saves a project as a `.scratch4j` file that Studio opens with a double-click.

## 0.88.2

### Patch Changes

- [`208d713`](https://github.com/openpatch/hyperbook/commit/208d713b00f106926aacd5c4316f16637e979637) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the Online IDE runtime to build 39: Scratch for Java code blocks run on the Scratch for Java 7.0 runtime (graphics aligned with the new renderer, the 7.0 shader format, stage transitions that build their stage lazily), and the catalogs are synchronized with 7.0.0.

## 0.88.1

### Patch Changes

- [#1215](https://github.com/openpatch/hyperbook/pull/1215) [`85c8419`](https://github.com/openpatch/hyperbook/commit/85c841926a7ddf7568cdb216b87f368ba4388171) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Runtime asset archives for GeoGebra and the OpenSCAD libraries and fonts now download from cdn.openpatch.org under `runtime-archives/<element>/<version>/` instead of download.geogebra.org and ochafik.com. A release is published once per version: publishing again while that version is already on the CDN is a no-op, and downloads retry transient failures. The mirrors are published with the new `scripts/publish-runtime-archive.mjs`.

## 0.88.0

### Minor Changes

- [`435a8ef`](https://github.com/openpatch/hyperbook/commit/435a8ef70b8be9554683bcff15a32a72b7537176) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The IDEs (PyIDE, Web IDE, p5, OpenSCAD and Typst) share one editor with several files. A code block without `file="…"` is the main file; further files get a name with `file="…"` and show up as tabs. `::file{path src}` adds files from the book, such as data files, images, meshes or (with `font`) Typst fonts. Files can be `readonly` or `hidden`. `files="create,upload,rename,delete"` (or `open` for all) decides what readers may do with files in every IDE, and clicking a binary file's tab shows a preview of images, audio, video, PDFs, fonts and 3D models (STL, OBJ). The download button saves all files as a ZIP.

  - **PyIDE**: the main file can import the other files, and programs can open data files. **Test** shows a report: how many tests passed, and each test with its status (passed, failed, error) and what it printed. A failed `assert`, or a printed line starting with `Fail` or `Nicht bestanden`, fails a test. Friendly explanations of Python errors show again. `packages="pytamaro"` is turned off for now: pytamaro needs a version of pillow that Pyodide does not provide, so it cannot be installed. The build reports it, and the rest of the packages still load.
  - **Web IDE**: `index.html` links its CSS, JavaScript and images like on a web server, and the page updates while you type.
  - **p5**: further JavaScript files are loaded before the sketch. The editor completes p5's functions, system variables and constants with their parameters and a short description, and a vector's members after `v.`.
  - **OpenSCAD**: models can `include` and `use` the other files; uploads show up as files.
  - **Typst**: relative `#include`s work, and saving the document works again.

  p5, PyIDE's turtle and the Web IDE can compare a drawing or page with a solution, like CSSBattle: with `compare` and a `role="solution"` file, the picture to draw lies over the reader's own output, at the same size and place, and covers it at first. A line divides the reader's drawing (left, "Yours") from the target (right, "Target"); it moves to the middle after the first change and is dragged by its handle or with a slider. The drawing is scored on every change, without a button: in p5 on **Update**, in PyIDE on every **Run** that ends without an error, in the Web IDE as the reader types. A panel below shows the score, the target's colours to copy, and switches between the split view, an overlay of the target and the differences; holding **Target** shows all of it. A solved task is outlined in green. The score has three parts, shown on hovering it: colour (half: every pixel, the background too, with partial credit for close colours), outline (30 %) and area (20 %), the last two looking only at the drawing, so an empty canvas scores at most half. `pass` sets the score that counts as solved, for the total and each part. In the Web IDE, the page is shown in a frame of the compared size: 400×300, or what `compare="WxH"` gives.

  All five IDEs share one layout: output and editor side by side at the same width (stacked on small screens), and every output panel has a header as tall as the bar above the editor. PyIDE shows its output and canvas as tabs, styled like the buttons above the editor; an error switches to the output.

  **Breaking:** the old syntax is gone: `src="…"` on the directives, PyIDE's ` ```python test ` blocks (now `file="test_1.py" role="test" hidden`), the Web IDE's fixed template and `html template` blocks, p5's `editor=true` (now `mode="editor"`), and the `@file`, `@source` and `@font` lines of OpenSCAD and Typst. Run `npx hyperbook migrate` to convert a book, snippets included. It also pins the `id` of every IDE it changes, so readers keep the code they saved. Saved code moves into a new store table the first time a reader opens the updated book; nothing is lost. Web IDE code saved before is not carried over.

### Patch Changes

- [`49484e5`](https://github.com/openpatch/hyperbook/commit/49484e5fbed5e6b9e77597fac93cc8eb2fd2a370) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the Online IDE runtime to build 38: a code block without a file name no longer makes the IDE report "The project could not be transferred: Invalid project path" on the next visit, and the Scratch for Java catalogs are synchronized with 6.5.0.

## 0.87.6

### Patch Changes

- [`ea58eae`](https://github.com/openpatch/hyperbook/commit/ea58eae90dcd4d4f06d732574980f29348786207) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the Online IDE runtime to build 37 for Scratch for Java 6.4.0: a stage can draw with several shaders at once (`getShaders().activate(name)`), and the existing shader methods behave as before.

## 0.87.5

### Patch Changes

- Update the Online IDE runtime to build 36 for Scratch for Java 6.3.0, with lazy stage transitions, correct Tiled tile flags, reusable rendering caches, and garbage collection of discarded stages. Use the same pinned runtime for local bundles and the default CDN.

## 0.87.4

### Patch Changes

- [`05b3733`](https://github.com/openpatch/hyperbook/commit/05b373306f39bbf7d695d95c94b8ec5db1c39304) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update online-ide

## 0.87.3

### Patch Changes

- [`7e904ec`](https://github.com/openpatch/hyperbook/commit/7e904ece8c786373682ebcb2a4ff17717064c781) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the embedded Online IDE to v2.2.1-hyperbook.33. The runtime reuses audio resources across stage switches and sprite clones while preserving independent overlapping playback and volume controls, and includes Scratch for Java 6.2.1 compatibility metadata.

## 0.87.2

### Patch Changes

- [`ebe2617`](https://github.com/openpatch/hyperbook/commit/ebe261738451d9bf39f65207e860a6714155df72) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - onlineide: pick the workspace file's data-type (image, asset or plain text) from the @file's extension, so .frag, .vert and .json files reach the Online-IDE in the form it expects.

## 0.87.1

### Patch Changes

- [`cbe2cdf`](https://github.com/openpatch/hyperbook/commit/cbe2cdff191a584f251fb868df77ae2a035d7dca) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the embedded Online IDE to v2.2.1-hyperbook.32. Shader assets (`.frag`,
  `.vert`, and `.glsl`) now open as editable source with GLSL highlighting.
  Shader edits survive browser reloads and are used on the next run instead of
  reusing an older cached shader.

## 0.87.0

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

## 0.86.4

### Patch Changes

- [`208a0af`](https://github.com/openpatch/hyperbook/commit/208a0af4b2f6dffc2db9018408400d0648406f0a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the embedded Online IDE to v2.2.1-hyperbook.31. Scratch for Java programs
  now support library version 6.2.0 (including 6.0.0–6.1.3 compatibility), and
  `SaveData` is persisted in IndexedDB.

## 0.86.3

### Patch Changes

- [`7238254`](https://github.com/openpatch/hyperbook/commit/72382546f2a2de1c40be3971edbaacbdc440b933) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Make the text inputs in the multievent element bigger. On iPads, fields for short answers were barely wider than a single character. Text and number inputs (`{t{…}}`, `{T{…}}`, `{l{…}}`, `{L{…}}`, `{y{…}}`, `{Y{…}}`, `{z{…}}`, `{Z{…}}`) are now at least three characters wide, number inputs get one extra character so answers written differently from the solution still fit (e.g. `3.50` instead of `3.5`), and the hangman input is wider as well.

## 0.86.2

### Patch Changes

- [`4c8d4e9`](https://github.com/openpatch/hyperbook/commit/4c8d4e97d9beba83cbe4f9aa4837a93d29c97d7c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update bitflow to 0.3.1. Long flows with hint loops no longer freeze the page while the progress line works out how many steps are left.

## 0.86.1

### Patch Changes

- [`643c321`](https://github.com/openpatch/hyperbook/commit/643c321fe2b2c4f9fe64f77ad1ae48aa0c9a393e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update bitflow to 0.3.0. Maths in a flow's Markdown is typeset with KaTeX, `task-math` accepts a decimal comma in comma locales such as German, and `task-pixel-grid` can number its cells from 0.

## 0.86.0

### Minor Changes

- [#1200](https://github.com/openpatch/hyperbook/pull/1200) [`7eedebc`](https://github.com/openpatch/hyperbook/commit/7eedebc17c42ea4d27d643261698e5df5818acec) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Keep the Markdown npm package and the VS Code extension small by leaving out large element runtimes.

  The Markdown package no longer includes any of the eight large element runtimes; it keeps their integration scripts and styles. With `cdn: true`, Blockflow now loads from `blockflow.openpatch.org` and Excalidraw from its own packages on UNPKG. OpenSCAD, Online IDE and SQL IDE use independent, pinned releases on `cdn.openpatch.org`. Their owning repositories publish immutable runtime files to Cloudflare R2, and Hyperbook verifies the public CDN files before publishing a release.

  PyIDE now uses Pyodide's versioned jsDelivr CDN by default because its full local distribution is very large. Builds and asset prefetching skip downloading this runtime unless `elements.pyide.cdn` is explicitly `false`. Set it to `false` for self-hosted and offline books, and prefetch the runtime before an offline build. The documentation explains this default and how to cache runtime downloads in CI and assets on your hosting service.

  The VS Code extension no longer includes any of the eight large runtimes. Its preview resolves them like a Hyperbook build: elements with a `cdn` setting load from that CDN, and the others use the runtimes in the Hyperbook CLI's asset cache, which the extension now shares. Runtimes that are not downloaded yet load from their default CDN, and the preview offers to download them. The new commands "Download Element Runtimes..." and "Download All Element Runtimes" work like `hyperbook assets fetch` and `hyperbook assets fetch --all`.

  `@hyperbook/fs` now provides `AssetManager` and `assetCacheDir`, which the CLI and the VS Code extension share. `@hyperbook/types` exports `elementRuntimeFiles`, the files that show an element's runtime is available locally.

  The built Markdown ESM package also supports direct Node imports while remaining compatible with the CLI and extension bundles.

## 0.85.0

### Minor Changes

- [`b1907cf`](https://github.com/openpatch/hyperbook/commit/b1907cf41adb77c6e1d8d0a509c58a0e2b417adb) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Bundle Blockflow 0.1.1 with Hyperbook and the VS Code extension. Editor and player directives
  load a shared local bundle, which is copied into generated books only when Blockflow is used.

- [`b1907cf`](https://github.com/openpatch/hyperbook/commit/b1907cf41adb77c6e1d8d0a509c58a0e2b417adb) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Download Blockflow, Online IDE, SQL IDE, Excalidraw, OpenSCAD, GeoGebra, Pyodide and Typst assets when a build first uses them instead of including them in the CLI package. Cache verified bundles across builds, support `hyperbook assets fetch` and `hyperbook assets fetch --all` for prefetching, and add `--offline` to build and dev.

  Serve GeoGebra's Math Apps bundle, Pyodide's runtime and vendored packages, Typst's compiler, renderer and standard fonts, and OpenSCAD's optional libraries and font locally in exported books. Kiri:Moto, external media and materials, arbitrary PyPI packages, and Typst preview packages still use their external services.

  Update Pyodide to 314.0.7 (Python 3.14), Typst browser packages to 0.7.0, and OpenSCAD to the 2026.10.08 WebAssembly snapshot. Adapt cancelled turtle numeric input to Pyodide’s current JavaScript-to-Python conversions.

- [`9e24572`](https://github.com/openpatch/hyperbook/commit/9e24572f9b752cc2ac7d57d9c8acf459d8a1afb9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add per-element `cdn` settings under `elements` in hyperbook.json for Blockflow, Online IDE, SQL IDE, Excalidraw, OpenSCAD, GeoGebra, PyIDE and Typst. Set `cdn: true` to use the default versioned CDN or provide an HTTP(S) base URL for custom hosting. Local assets remain the default; builds, incremental previews and project asset prefetching skip local runtime bundles for CDN-enabled elements while retaining their small integration files.

## 0.84.2

### Patch Changes

- [`8ac39cd`](https://github.com/openpatch/hyperbook/commit/8ac39cdda9977c9ed37c30548468f5870c564b5e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the embedded Online IDE to v2.2.1-hyperbook.28. Adds the "Zeichnen mit
  Java" class library (`libraries="zeichnen"`), `import static`, `java.util.Scanner`
  on `System.in` and `java.util.*` imports.

## 0.84.1

### Patch Changes

- [`e777e57`](https://github.com/openpatch/hyperbook/commit/e777e57ff204412046bba3120f086f631b3dfe8d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the embedded Online IDE to v2.2.1-hyperbook.27. Project ZIP exports for
  Scratch for Java Studio now include the assets a program loads from next to the
  page (e.g. a chapter's `assets` folder), not only the files handed over with
  `@file`.

## 0.84.0

### Minor Changes

- [`a74fd31`](https://github.com/openpatch/hyperbook/commit/a74fd317ab3d540036d169ec6d4bdb4994f57733) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the embedded Online IDE to v2.2.1-hyperbook.26. Scratch for Java lessons
  can import and export portable project ZIPs to continue in Scratch for Java
  Studio, retain assets and teaching checks, and use the new cat atlas. The browser
  runtime includes clone lifecycle, variable monitors, pause, stepping and game
  speed support, with shared API and asset catalogs for Scratch for Java 5.8.0.

## 0.83.2

### Patch Changes

- [`79d4bcd`](https://github.com/openpatch/hyperbook/commit/79d4bcd29712ef60f49033b8e61ceb6302fe1b80) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update online-ide

## 0.83.1

### Patch Changes

- [`bd7998f`](https://github.com/openpatch/hyperbook/commit/bd7998f37e9d6371ff8fcd2bda53e03f7b35a722) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update online-ide

## 0.83.0

### Minor Changes

- [`10b35d7`](https://github.com/openpatch/hyperbook/commit/10b35d7f405558a251cb744bc5fa8d4e23d588db) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The `onlineide` element tells the Online-IDE where relative paths start: the folder of the page's Markdown file. `addCostume("hero", "assets/hero.png")` then loads `assets/` next to the page, as it would next to the project on the desktop.

### Patch Changes

- [`1b0f204`](https://github.com/openpatch/hyperbook/commit/1b0f2040051f891a9cd0cbe35307e28fd75a6aae) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update online-ide to version 23: relative asset paths start from the folder given by the page.

## 0.82.0

### Minor Changes

- [`f81850c`](https://github.com/openpatch/hyperbook/commit/f81850cb70207b681a3f59a92fdc8a3a065049dd) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The `onlineide` element takes an `outputWidth` attribute (for example `outputWidth="60%"`) that sets the width of the output panel next to the editor. It can also be set for the whole book under `elements.onlineide.outputWidth`.

### Patch Changes

- [`acd1978`](https://github.com/openpatch/hyperbook/commit/acd19782192559e270778449f488ce89278cf5a0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update online-ide to version 22: sharp pixel art with `Window.useTextureSampling(TextureSampling.POINT)`, sprite sheets from URLs, and working NRW `Graph`, `Edge` and `BinarySearchTree`.

## 0.81.3

### Patch Changes

- [`ede4776`](https://github.com/openpatch/hyperbook/commit/ede4776675d5c4086a96d5cc987f26405f495cc6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update online-ide

## 0.81.2

### Patch Changes

- [`078c6b5`](https://github.com/openpatch/hyperbook/commit/078c6b5250b1a94cf483d0862af6c7cccc976ff3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Bitflow assessments use the book's brand colour for their buttons, selections and focus rings, in light and dark mode.

- [`078c6b5`](https://github.com/openpatch/hyperbook/commit/078c6b5250b1a94cf483d0862af6c7cccc976ff3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix several layout problems with embedded bitflow assessments: the reset button no longer covers the Check/Back/Next bar, the book's own paragraph, list, heading, blockquote, code and `<pre>` styling no longer leaks into a flow's steps, a fixed `height`/`maxHeight` is now capped to fit under the book's header on a phone instead of running off screen, and printing a page (including from a flow's own `end-certificate` step) prints every step of the flow instead of clipping it to what fit on screen.

## 0.81.1

### Patch Changes

- [`478ecaf`](https://github.com/openpatch/hyperbook/commit/478ecafd719e6910a84b54929249e63f9db6964b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add image uploads to the online IDE.

## 0.81.0

### Minor Changes

- [`99ab629`](https://github.com/openpatch/hyperbook/commit/99ab6295062e86189a72d2bb960478bc8c8bc184) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Expand `passwordlist` grouping to support nested navigation sections, arbitrary
  entry fields, composable grouping levels, and grouped list output.

- [`99ab629`](https://github.com/openpatch/hyperbook/commit/99ab6295062e86189a72d2bb960478bc8c8bc184) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Make Markdown checklists interactive, persist their checked state in the Hyperbook store, and show
  completed items with an accessible themed checkbox and struck-through label.

- [`99ab629`](https://github.com/openpatch/hyperbook/commit/99ab6295062e86189a72d2bb960478bc8c8bc184) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add an opt-in `export` attribute to H5P directives. It displays H5P's Reuse button and retains the
  original `.h5p` package in built books so readers can download it. An optional `download-url`
  attribute can point the button at a separately hosted package.

## 0.80.0

### Minor Changes

- [`faa4cdf`](https://github.com/openpatch/hyperbook/commit/faa4cdf8bd54cc324c28c1dcdb5fa69b8347ed9e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add grouped, navigation-ordered password lists with inferred and explicit
  solution labels, making it possible to generate learner-facing solution pages
  from protected blocks.

## 0.79.7

### Patch Changes

- [`5d1bc3b`](https://github.com/openpatch/hyperbook/commit/5d1bc3bcf717930b13583bde0758f0b9b209359c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update online-ide

## 0.79.6

### Patch Changes

- [`37e19eb`](https://github.com/openpatch/hyperbook/commit/37e19eb160449723e7ffe49fa5ba4f985c51ca80) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update java memory playground

## 0.79.5

### Patch Changes

- [`706325b`](https://github.com/openpatch/hyperbook/commit/706325bd0edf95f77934f054e506fc932523bf24) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **mermaid / pyide**: Diagram labels and test code with non-ASCII characters are
  no longer mangled.

  A mermaid node labelled `Überwachtes Lernen` rendered as `Ãberwachtes Lernen`,
  and the same happened to every umlaut, accent, `ß` and emoji in a diagram. The
  text was stored correctly — the directives base64-encode it with `Buffer.from()`,
  which writes UTF-8 bytes — but the clients decoded it with a bare `atob()`, which
  hands those bytes back one character at a time. `Ü` (C3 9C) arrived as `Ã`
  followed by an invisible control character, and mermaid drew exactly that. Both
  clients now decode the bytes as UTF-8 before using them.

  `pyide` carried the identical bug in its `data-tests` attribute, where it hit
  the assertion messages a learner reads when a test fails: `Die Größe muss
größer als 0 sein` arrived as `Die GrÃ¶Ãe muss grÃ¶Ãer als 0 sein`.

  Authors who worked around the mermaid case by writing HTML entities
  (`vollj&auml;hrig`) can keep them — mermaid still resolves those — or switch
  back to plain characters.

  **mermaid**: A page with several diagrams no longer stops rendering at the first
  one that was already processed. The loop in `loadMermaid` used `return` where it
  meant `continue`, so one processed diagram skipped every diagram after it.

## 0.79.4

### Patch Changes

- [`eae4590`](https://github.com/openpatch/hyperbook/commit/eae45909fcc9889d40f66c3e5e86f58c47ea206c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix importing JSON exports from older Dexie database versions. The manual import now passes `acceptVersionDiff` and `acceptMissingTables` (matching the cloud import path) and re-applies v6/v7 data migrations to imported rows.

- [#1181](https://github.com/openpatch/hyperbook/pull/1181) [`d35a75f`](https://github.com/openpatch/hyperbook/commit/d35a75f7db10ff218443f81d42614d97e35a73bb) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **pyide turtle**: `speed()` now animates like CPython's `turtle` module.

  Previously `speed()` set the inter-command delay to `300 / speed`, so the turtle jumped a whole
  command at a time and only the pause between commands changed; `speed(10.2)` and `speed(10.4)` were
  indistinguishable from `speed(10)`, and `speed(11)` snapped to instant. Moves and turns are now
  split into sub-steps (hops) using CPython's formulas — `1 + int(distance / (3 * 1.1**speed * speed))`
  for moves and `1 + int(abs(angle) / (3 * speed))` for turns — so the line visibly crawls along its
  path and higher speeds draw in fewer, larger chunks. `delay()` / `tracer()` once again control the
  per-hop screen delay independently (default 10 ms, matching CPython), instead of being overwritten
  by `speed()`.

  As in CPython, the hops are transient: they animate the cursor and stretch a throwaway line from the
  start of the move, and only the move's endpoint becomes permanent geometry. Subdivision is also
  skipped entirely when `speed(0)` is set or `tracer()` is anything other than 1, matching CPython's
  `if self._speed and screen._tracing == 1` guard.

  `setheading()` (and `home()`, which uses it) now folds the turn into `[-180, 180)` before rotating,
  so it always takes the short way round — `left(270)` followed by `setheading(0)` turns 90° counter-
  clockwise, not 270° clockwise. `left()` / `right()` still sweep the raw angle they were given, so
  `left(360)` animates a full revolution.

  Because the default delay drops from 80 ms to CPython's 10 ms, existing books will draw noticeably
  faster at the default `speed(3)` for short moves, while long moves keep a comparable overall pace.

## 0.79.3

### Patch Changes

- [`601bb4b`](https://github.com/openpatch/hyperbook/commit/601bb4b1e11c3ce2e46c00de1914fd32172b6f26) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update java memory playground

## 0.79.2

### Patch Changes

- [`4860a12`](https://github.com/openpatch/hyperbook/commit/4860a12682725eabaf087bde405ebdde59adb506) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add a fullscreen button to the `jmp` element.

  A memory diagram is worked on rather than only looked at, and inside a book page there is rarely
  enough room to drag a node anywhere useful. The button sits next to reset in the figure's bottom
  right corner and puts the whole figure — the playground and both of those buttons — on the screen
  on its own.

  The whole figure goes fullscreen rather than the web component, so the reset and fullscreen
  buttons, which live beside the component rather than inside it, are not left behind on the page.
  The button reads its state back from the browser on `fullscreenchange`, so it still says the right
  thing after a reader leaves fullscreen with Escape or F11.

- [`25fa98c`](https://github.com/openpatch/hyperbook/commit/25fa98c5a56a98e670d2a784515099a1585d692c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update java-memory-playground

## 0.79.1

### Patch Changes

- [`f104673`](https://github.com/openpatch/hyperbook/commit/f1046731cc3a4fd64ab5491bb0cdaaecd05ecd7c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix `pyide`: a pygame script's canvas now takes the size from `pygame.display.set_mode`.

  SDL draws into the canvas element at the surface's own pixel size, but nothing resized that
  element, so it kept the HTML default of 300x150 and every frame was clipped to the top-left
  corner of the game. The failure was quiet: pygame itself reported the requested size, so
  `screen.get_size()` and `pygame.display.get_window_size()` both returned `(480, 360)` for a
  `set_mode((480, 360))` whose right half and bottom two thirds were nowhere on screen.

  `set_mode` now carries the surface size over to the canvas element, the way `screensize`
  already does for the turtle. The backing store matches the surface pixel for pixel rather
  than being scaled by the device pixel ratio, since SDL writes raw pixels into it.

  Scripts that do not import pygame are untouched, turtle scripts included.

## 0.79.0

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

- [`37194d2`](https://github.com/openpatch/hyperbook/commit/37194d2df9a766a885c8cc3f81cc27e82c0fb8ad) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update the Java Memory Playground to 0.3.1, which confines its stylesheet to the playground. The
  component's bundle is linked into any page carrying a `:jmp` directive, and its rules were unscoped
  — `.sidebar` in particular, which resized the book's own navigation on every page with a diagram.

## 0.78.1

### Patch Changes

- [`befbd5e`](https://github.com/openpatch/hyperbook/commit/befbd5e6d5a0b7ecd967eea4f3773192469f6383) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update struktolab

## 0.78.0

### Minor Changes

- [`a23edf2`](https://github.com/openpatch/hyperbook/commit/a23edf25f92f7b03741569f3d6706e72fb8f6019) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add a `jmp` directive, which embeds the Java Memory Playground.

  `::jmp{src="memory.jmp"}` renders a `.jmp` file — the same JSON the playground
  at jmp.openpatch.org shares in a link — as a diagram of the stack and the heap
  that a reader can take apart and rebuild. `height`, `step` and `language` set
  the frame, and the playground's display options are overridable per embed:
  `::jmp{src="memory.jmp" hide-sidebar disable-garbage-collector}` turns the same
  file into a figure to look at rather than a canvas to work on.

  What a reader builds is saved as they work, not only when they press **Save**,
  and comes back when they return to the page. A button in the corner of the
  frame throws that away and puts back the diagram the author shipped.

  `.jmp` files get path completion and the directive gets highlighting and a
  `:jmp` snippet in the VS Code extension.

## 0.77.1

### Patch Changes

- [#1172](https://github.com/openpatch/hyperbook/pull/1172) [`b389c0b`](https://github.com/openpatch/hyperbook/commit/b389c0bc3dcc8846a86a21d7c727d053061f5cbf) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Restore pull-to-refresh and the collapsing address bar on mobile

  On narrow screens the shell no longer pins itself to the viewport. It scrolled
  the article pane inside a fixed grid, which left the document scroller
  motionless — and a mobile browser drives both pull-to-refresh and the
  auto-hiding address bar off that scroller, so neither ever fired. Below 1280px
  the layout now flows normally with a sticky header, so the document scrolls and
  both gestures work again. The desktop layout, where the sidebar needs to stay
  put while the article moves, is unchanged.

## 0.77.0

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

## 0.76.0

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

### Patch Changes

- [`32fa025`](https://github.com/openpatch/hyperbook/commit/32fa025254d395dfdf63637578c3f4fe636af500) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix emoji shortcodes falling back to the reader's system font.

  With `elements.emoji.style` set to `twemoji`, 616 of the 1913 shortcodes were
  rendered by the operating system instead of as a Twemoji image, so a page mixed
  two different emoji styles. Flags, keycaps and text-presentation emoji such as
  `:comet:`, `:afghanistan:` and `:asterisk:` were all affected.

  The cause was the shortcode map, which was built from GitHub's emoji API. That
  API answers with image URLs like `unicode/1f1e6-1f1eb.png`, and those file names
  drop the zero width joiner and the variation selectors — so `1f9d1-1f3a8`
  (artist, which needs a ZWJ) and `1f1e6-1f1eb` (a flag, which must not have one)
  are indistinguishable. The generator inserted a ZWJ between every codepoint,
  which happened to be right for sequences and wrong for everything else, and left
  text-default emoji without the variation selector that marks them as emoji.

  The map is now built from `gemoji`, the same shortcode set, which carries the
  actual Unicode sequences. All 1913 shortcodes are unchanged in name, so nothing
  that worked before stops working — they now resolve to the correct characters.

  Also fixes emoji typed directly into a page: Twemoji keeps the variation
  selector in some sequences and drops it in others, so both spellings are tried
  rather than guessing the rule. 👁️‍🗨️ was one such case.

## 0.75.3

### Patch Changes

- [`d9f1634`](https://github.com/openpatch/hyperbook/commit/d9f163474a0d9c309df3b87f2f7cece7379c9b41) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update online-ide

## 0.75.2

### Patch Changes

- [`87d73dc`](https://github.com/openpatch/hyperbook/commit/87d73dc808f0802d1571edb18891b2fdd2f9ef73) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update online-ide

## 0.75.1

### Patch Changes

- [`0dc1ee3`](https://github.com/openpatch/hyperbook/commit/0dc1ee3f75a1e05d0c994b16f3876388908c0b85) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix the bottom of the webide preview being clipped

  The preview container holds a title bar and the iframe, but the iframe was
  sized with `height: 100%` of that container. It therefore overhung the
  container by the height of the title bar, and `overflow: hidden` cut that part
  off. Since the iframe itself had no overflow at that size, the hidden area was
  not reachable by scrolling either — the last ~40px of every preview were simply
  gone. The container is now a flex column and the iframe takes the remaining
  space, the same way the editor side already worked.

## 0.75.0

### Minor Changes

- [#1164](https://github.com/openpatch/hyperbook/pull/1164) [`87e7042`](https://github.com/openpatch/hyperbook/commit/87e7042b06523cbff6cddbd8ceb60c85075dea2a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update all dependencies to their latest versions

  Notable upgrades: Shiki 4, Mermaid 11.16, three.js 0.185, p5 2.3, Excalidraw 0.18.1, React 19.2, Express 5, TypeScript 6, ESLint 10 and Vite 8. Rendered output is unchanged.

  hyperbook-studio now requires VS Code 1.125.0 or newer.

## 0.74.0

### Minor Changes

- [`9304880`](https://github.com/openpatch/hyperbook/commit/9304880b99cfb9f55db54e43b77889771c101f1a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Online IDE follows the book's dark mode toggle and uses its own fullscreen buttons

### Patch Changes

- [`be999ea`](https://github.com/openpatch/hyperbook/commit/be999ea2ea36518ca41dec63a0a6fba1564eabe1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update sql-ide

## 0.73.1

### Patch Changes

- [`4c0477d`](https://github.com/openpatch/hyperbook/commit/4c0477d65f4327db4ceb39778eaf99deb864f801) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update online-ide to new version

## 0.73.0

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

## 0.72.0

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

- [#1153](https://github.com/openpatch/hyperbook/pull/1153) [`20de8fe`](https://github.com/openpatch/hyperbook/commit/20de8fe89fdb753246c8f15b713a40b6f3682b1f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add `elements.emoji.style`. Emojis are drawn by the reader's operating system,
  so the same emoji looks different on Windows, macOS, Android and Linux. Setting
  the style to `twemoji` replaces them with Twemoji images at build time, so a
  hyperbook looks the same on every platform. This covers emojis in the content
  as well as icons from the config, leaves code untouched, and only copies the
  emojis a book actually uses into its output. The default stays `native`.

## 0.71.6

### Patch Changes

- [`354df02`](https://github.com/openpatch/hyperbook/commit/354df02e9f7070c2ed4557e961efac688fb2b202) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update onlineide to fix pen bug.

## 0.71.5

### Patch Changes

- [`7250d29`](https://github.com/openpatch/hyperbook/commit/7250d29322d03a001a1d5547f47e3419b600a5e4) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update onlineide to support java 25 syntax.

## 0.71.4

### Patch Changes

- [`d91255b`](https://github.com/openpatch/hyperbook/commit/d91255bb77ce954056c8caa7780a1e7048e60b9d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve the cloud sync indicator:

  - Each sync state now has its own badge shape on the toolbar icon. Every state
    previously rendered the identical person glyph, distinguished only by fill
    color, so amber "unsynced" and green "synced" were indistinguishable to a
    red-green color blind reader.
  - Sync states a reader can act on are now surfaced outside the user drawer.
    Being offline or failing to save was only visible in a drawer most readers
    never open. The notice offers a retry when a save fails, and says how much is
    waiting while offline. Successful saves stay silent.
  - A sync conflict no longer reloads the page without warning. The merge is
    explained first, with a "Reload now" button, and the reload follows a few
    seconds later. Reloading is still necessary because directives read the store
    once at startup, but it is no longer a surprise.
  - The toolbar button carries an accessible name that tracks the sync state, and
    the status line is an `aria-live` region, so a change is announced rather than
    only shown.
  - The status line reports what it already knew but discarded: how long ago the
    last save landed, and how many batches are waiting while offline. "Saved
    locally" alone read as "you are all done".
  - The toolbar icon no longer stops updating when the shell is rendered without
    the user drawer.
  - Status colors meet WCAG AA contrast and follow the light/dark theme; they
    were fixed mid-tones at roughly 2-3:1 on white.
  - `hyperbook.i18n.get` honors its fallback argument. Ten call sites in the
    cloud UI passed one, but the parameter did not exist, so a missing key
    rendered the raw key id.
  - The impersonation banner offsets only the element after it, not every
    following sibling, and builds its markup as nodes instead of interpolating
    the username into `innerHTML`.

- [`d91255b`](https://github.com/openpatch/hyperbook/commit/d91255bb77ce954056c8caa7780a1e7048e60b9d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix several data-loss and corruption bugs in cloud sync:

  - Loading from the cloud no longer fails whenever the server has events but no
    snapshot. The reconstruction the server builds from an event log alone
    carries a placeholder database version, which `import` rejected outright —
    so a user's work synced up but never came back down, silently, until
    something happened to post a full snapshot.
  - The event watermark is now stored per hyperbook. Two hyperbooks served from
    the same origin shared one `localStorage` key, so each sent the other's
    `afterEventId` and got stuck in a permanent conflict loop.
  - A sync conflict no longer discards local work. The client now pulls the
    server state, replays its pending events on top of it locally and remotely,
    and only then reloads.
  - Offline batches now chain onto the watermark each one returns. Every batch
    after the first previously carried a watermark recorded before the flush and
    was rejected, discarding the whole queue.
  - Events now carry their Dexie primary-key schema, so the server can replay
    onto a table it has no snapshot for without assuming the key field is `id`.
  - Ephemeral `currentState` (cursor, scroll, window size) is no longer included
    in cloud snapshots; it was already excluded from events.
  - A batch rejected with a 4xx is dropped instead of being retried forever, and
    a 404 from the cloud no longer throws a `TypeError` that looked transient.
  - Concurrent `online` events can no longer start two overlapping queue flushes.
  - Closing the tab now flushes pending changes with a `keepalive` request
    instead of only warning. Anything changed inside the debounce window was
    lost when the tab closed, and `beforeunload` never fires at all on mobile
    Safari or when a background tab is discarded.

## 0.71.3

### Patch Changes

- [`84834ea`](https://github.com/openpatch/hyperbook/commit/84834ea6b5fdc4b2cf47f618e1f5f16ba74a7f26) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Bump to fetch new onlineide version

## 0.71.2

### Patch Changes

- [`63442c2`](https://github.com/openpatch/hyperbook/commit/63442c25193f01b70ebbcc3ea5c42574c9dea497) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update onlineide

## 0.71.1

### Patch Changes

- [`07a360c`](https://github.com/openpatch/hyperbook/commit/07a360cdc0d9172656b061680aa1d34fa318a622) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **onlineide**: `libraries="scratch"` loads [Scratch for Java](https://scratch4j.openpatch.org) — `Stage`, `Sprite`, `AnimatedSprite`, `UISprite`, `Pen`, `Text`, `Camera`, `Timer` and the rest of the library, with the 841 bundled costumes and 266 sounds. Programs written against the desktop library run unchanged in the browser; the only differences are that there is no `import org.openpatch.scratch.*;`, because the Online IDE has no packages, and that the desktop-only parts (shaders, pixel buffer, recording, file system, Tiled maps, fullscreen) compile but report in the output that they do nothing.

## 0.71.0

### Minor Changes

- [`e82362d`](https://github.com/openpatch/hyperbook/commit/e82362d9e0546ebb68140902143c7dcdd65d3f2f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **pyide**: `input()` no longer freezes the page. Python is suspended on a promise via WebAssembly JSPI and the answer is read from a field in the output panel, so the canvas keeps painting and queued turtle animation keeps draining while a script waits for input. Browsers without JSPI fall back to the previous blocking dialog. The transcript now matches a terminal: the prompt, the typed answer, then a newline. `turtle.numinput()` and `turtle.textinput()` use the same field, with CPython's re-ask and `minval`/`maxval` behaviour.

  **pyide**: The editor offers autocompletion for the `turtle` module — signatures and descriptions for every function it provides, for both `from turtle import *` and member access on `turtle`, a `Turtle()` or a `Screen()`. Completions only appear once a script imports turtle, and are suppressed inside comments and strings.

  **turtle**: Fixed `begin_fill()`/`end_fill()` producing nothing. Fill vertices were read when the deferred render ran rather than when the move was made, so every vertex collapsed onto the turtle's final position. Fills also painted over the lines drawn during them instead of underneath.

  **turtle**: Fixed accessors destroying the value they should return — `pensize()`, `pencolor()`, `fillcolor()`, `color()` and `speed()` called without arguments reset the pen to a default instead of reporting the current one.

  **turtle**: Fixed state that leaked or was lost — `clear()` during a fill left the turtle permanently unable to fill again, `clear()` reset the pen width, and `speed()` carried over between runs of a program.

  **turtle**: Fixed `circle()` ignoring `extent`; the signature is now `circle(radius, extent=None, steps=None)`, so arcs work and a negative radius curves to the right. Fixed `pencolor(r, g, b)` and `color(r, g, b)` producing black, `speed("slowest")` and the other named speeds selecting the fastest setting, the turtle cursor ignoring `fillcolor`, and `towards()` rejecting a coordinate pair. `shape()` now raises on an unknown shape name instead of silently ignoring it.

  **turtle**: Added the missing screen and turtle API: `done`, `mainloop`, `exitonclick`, `bye`, `Screen`, `getscreen`, `tracer`, `update`, `delay`, `undo`, `setundobuffer`, `undobufferentries`, `stamp`, `clearstamp`, `clearstamps`, `distance`, `mode` (standard and logo), `degrees`, `radians`, `filling`, `shapesize`/`turtlesize`, `tilt`, `tiltangle`, `settiltangle`, `setup`, `title`, `register_shape`/`addshape`, `clearscreen`, `resetscreen`, `window_width`, `window_height`, `numinput`, `textinput`, `listen`, `onkey`, `onkeypress`, `onkeyrelease`, `onclick`, `onscreenclick` and `ontimer`.

### Patch Changes

- [`8c766ec`](https://github.com/openpatch/hyperbook/commit/8c766ec08e154114dc2b1bd5103eda7b29948c5e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **dev**: The dev server now tracks which files each page inlines, so a change rebuilds exactly the pages that used it.

  Editing a file referenced by a directive's `src=` attribute previously reloaded the browser without rebuilding anything, so the page came back showing the old content — and for a file under `book/` nothing happened at all. Snippets and templates are now mapped to the pages that use them instead of forcing a full rebuild of the book.

  Two related fixes: renaming a page or changing its order rebuilds every page, because the navigation is baked into all of them and the rest were left showing the old title; and the search index is regenerated after an incremental build instead of going stale until the next full build.

- [`0797f76`](https://github.com/openpatch/hyperbook/commit/0797f767b5366e809a2dc7e777745150dcd4eb09) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **pyide**, **p5**, **openscad**: The reset, copy, download and fullscreen buttons in the editor toolbar are now inline SVG icons instead of written labels, which wrapped onto several lines in languages with long words. The wording moves to `title` and `aria-label`, so it still shows as a tooltip and is still announced by screen readers.

  The same applies to **webide**, **typst** and **abc-music**, and to the remaining directive icons: the download icons in **download** and **archive**, the lock in **protect**, typst's add-file button, and the expand arrows on the binary-file sections of **openscad** and **typst**. Typst's two download buttons now differ — a box for the whole project, a document for the PDF.

  This also fixes the fullscreen button rendering as an empty box for some readers: it used the glyph `⛶` (U+26F6), which ships in very few fonts. The icons inherit the button's colour, so they follow the light and dark themes.

- [`8f5daae`](https://github.com/openpatch/hyperbook/commit/8f5daaed186e1e787d3c98a8440e71c14fb1795f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **navigation**: A section that links to its own page is now distinguishable from one that only expands. Sections whose `index.md` is empty are set in italics, and the title of a section that does have a page underlines on hover to show it is a link. Each subsection is judged on its own content rather than inheriting its parent's styling.

  This also repairs the highlight of the section you are currently on. The stylesheet still looked for `active` and `empty` on the `<summary>` element, but they moved to the surrounding `<details>` when sections became collapsible, so those rules had stopped matching.

## 0.70.1

### Patch Changes

- [`5c544bc`](https://github.com/openpatch/hyperbook/commit/5c544bc48a6fd3dab130715caf01f4ce2952987f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix 3MF export in openscad directive to split geometry into separate objects by color, enabling proper multicolor prints in slicers like BambuStudio and PrusaSlicer.

## 0.70.0

### Minor Changes

- [`5bbb078`](https://github.com/openpatch/hyperbook/commit/5bbb078fb8deaa1087c3b0a1f34cb90021282721) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add Kiri:Moto directive for embedding the browser-based 3D slicer from grid.space. Supports `mode`, `model`, `workspace`, `settings`, and `height` attributes. Global defaults for `height` and `settings` can be set in `hyperbook.json`.

## 0.69.2

### Patch Changes

- [`e8ab000`](https://github.com/openpatch/hyperbook/commit/e8ab0009fd20bbd687f1dec15632ff4e117beac7) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **openscad**: Fix unclear error messages — empty files no longer show `[object Object]`, and line numbers in parser errors are now correctly adjusted to match the user's code (accounting for the preview mode prepend and OpenSCAD's parser-offset reporting).

## 0.69.1

### Patch Changes

- [`305837b`](https://github.com/openpatch/hyperbook/commit/305837b000be0ada1438d856a507ba4521ab76fb) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix axis in openscad

## 0.69.0

### Minor Changes

- [`f7a5e13`](https://github.com/openpatch/hyperbook/commit/f7a5e13427dc08030e714b5bab3bf8e48b1fc211) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - add gizmo and grid to openscad

## 0.68.0

### Minor Changes

- [`f43374a`](https://github.com/openpatch/hyperbook/commit/f43374a7c3ced353f9d7dedf18fc76de14f12150) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add binary file support to OpenSCAD

### Patch Changes

- [`a683870`](https://github.com/openpatch/hyperbook/commit/a6838701d14fa66dd16e7258b0299fcf2de4083a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update OpenSCAD to newest version

## 0.67.2

### Patch Changes

- [`4ec0a52`](https://github.com/openpatch/hyperbook/commit/4ec0a528a2851b2f854927ef6bad0f655bf98840) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **pyide**: Remove pytamaro canvas-mode rendering. `show_graphic()` and `show_animation()` now always render to the output panel, which correctly displays animated GIFs produced by `show_animation()`. The `canvas` attribute on `:::pyide` is no longer needed for pytamaro and has no effect on pytamaro output.

## 0.67.1

### Patch Changes

- [`90d3f0b`](https://github.com/openpatch/hyperbook/commit/90d3f0bcf778703ae3327170299afc43e53e23ee) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix several bugs in the pyide directive:

  - Fix MutationObserver never initializing dynamically added pyide elements (`node.type` → `node.nodeType`)
  - Fix error traceback trimming when `<exec>` is absent from the traceback (`findIndex` returning `-1` no longer silently drops all context)
  - Remove hardcoded `id="canvas"` from canvas elements, which caused duplicate HTML IDs on pages with multiple canvas pyides
  - Use the page language (`document.documentElement.lang`) for friendly Python error messages instead of always loading English
  - Avoid injecting redundant `import asyncio` / `import pygame` in the pygame auto-wrap when the user already imports them

## 0.67.0

### Minor Changes

- [`42d258e`](https://github.com/openpatch/hyperbook/commit/42d258e69dd57975908f70ea3d47edff12602302) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - **pyide**: Improve turtle and pytamaro support

  - Add `Turtle()` constructor support for multiple simultaneous turtles
  - Fix `write()` alignment — text no longer influences turtle position
  - Add all standard turtle shapes: `arrow`, `turtle`, `classic`, `triangle`, `square`, `circle` (default: `classic`)
  - Set default screen size to 640×480
  - Add checkered transparency pattern to the canvas wrapper background
  - Integrate `@raspberrypifoundation/python-friendly-error-messages` for clearer Python error output
  - Fix `js_svg_graphic` FFI for pytamaro 2.0.1 compatibility (`show_graphic`, `save_graphic_svg`)

## 0.66.1

### Patch Changes

- [`c267b74`](https://github.com/openpatch/hyperbook/commit/c267b7429a962f7b6a7af6c893918780c52762ee) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Show the Python `input()` prompt message in the browser dialog.

  When a Python script calls `input("Zahl eingeben: ")`, the prompt text is now passed through to the browser's `window.prompt()` dialog instead of always showing the generic "Input required:" message.

## 0.66.0

### Minor Changes

- [`6f4443f`](https://github.com/openpatch/hyperbook/commit/6f4443fb72e9120a7719cf6138290ee86fc357e7) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Migrate all code editors to CodeMirror 6 and improve OpenSCAD parameter panel

  **CodeMirror 6 migration**

  - Replace `@webcoder49/code-input` (Prism.js) with CodeMirror 6 across all interactive elements: `webide`, `pyide`, `p5`, `typst`, and `abc-music`.
  - Editors now feature syntax highlighting via CodeMirror language packages (HTML, CSS, JavaScript, Python, C++), GitHub Light/Dark themes, and proper bracket/indent handling.

  **OpenSCAD parameter panel**

  - Always show the parameters panel (no longer hidden when no parameters exist).
  - Support `/* [Tab Name] */` comment syntax to group parameters into collapsible accordions. Parameters in `/* [Global] */` are shown outside any accordion.
  - Accordion open/closed state is preserved across parameter rebuilds.
  - Parameter changes now auto-trigger a re-render of the preview.
  - Parameter changes are written back into the editor source code so the code stays in sync.
  - Editing the source code directly also triggers a re-render.

## 0.65.0

### Minor Changes

- [`b60ab5f`](https://github.com/openpatch/hyperbook/commit/b60ab5f3f31875811bcd9a63121a6557af232cb6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve the OpenSCAD directive with a non-blocking worker-based renderer and better color-aware outputs.

  - Move OpenSCAD rendering and parameter extraction to a Web Worker to keep the page responsive.
  - Align worker responses with an `OpenSCADInvocationResults`-style payload (`exitCode`, `error`, `outputs`, `mergedOutputs`, `elapsedMillis`).
  - Use OFF-based preview rendering with improved face-color parsing and material grouping.
  - Add STL/3MF download format selection in the OpenSCAD UI.
  - Add automatic 3MF generation from the indexed polyhedron, including base materials and paint-color mapping.

## 0.64.1

### Patch Changes

- [`4c0e47b`](https://github.com/openpatch/hyperbook/commit/4c0e47b90c4253fd70ad0e7d1a256f31667ef31a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix font rendering in turtle library

## 0.64.0

### Minor Changes

- [`9af5f79`](https://github.com/openpatch/hyperbook/commit/9af5f79a6a2179f5bc8aa398f7c0fb4f021d479a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add turtle library to pyide

## 0.63.0

### Minor Changes

- [#1127](https://github.com/openpatch/hyperbook/pull/1127) [`ad132d6`](https://github.com/openpatch/hyperbook/commit/ad132d616d2a771d3e596c1e006d427e84005c89) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add openscad element

## 0.62.1

### Patch Changes

- [`894f47b`](https://github.com/openpatch/hyperbook/commit/894f47ba98ea7e1057ec6b7ffbd905a2a2f7be1b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix pyide editors restoring saved code when the `code-input_load` event fires before the restore handler is attached.

## 0.62.0

### Minor Changes

- [#1123](https://github.com/openpatch/hyperbook/pull/1123) [`5607041`](https://github.com/openpatch/hyperbook/commit/56070412972900fc3c76978297875ce7cde43a25) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add graphical output support to pyide. For example for pygame.

### Patch Changes

- [#1123](https://github.com/openpatch/hyperbook/pull/1123) [`5607041`](https://github.com/openpatch/hyperbook/commit/56070412972900fc3c76978297875ce7cde43a25) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix pytamaro show_graphic not rendering images in pyide output. Parse `@@@PYTAMARO_DATA_URI_BEGIN@@@` / `@@@PYTAMARO_DATA_URI_END@@@` markers in stdout and render them as inline `<img>` elements.

## 0.61.1

### Patch Changes

- [`37f1650`](https://github.com/openpatch/hyperbook/commit/37f1650f735612bb3684197862939ccd114f05f7) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update pyodide

## 0.61.0

### Minor Changes

- [`d463ac7`](https://github.com/openpatch/hyperbook/commit/d463ac76faa65fe0d69dec955f3e0bc3baf3ed85) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add hyperbook highlighting for code blocks with lang hyperbook

## 0.60.3

### Patch Changes

- [`39cf0ed`](https://github.com/openpatch/hyperbook/commit/39cf0edefa4ddafce806c8a1172099cb092ef710) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix protect directive not revealing content when wrapping tabs or other directives containing input elements. The password input selector now scopes to the direct child `.password-input` container instead of selecting the first input in the entire subtree.

## 0.60.2

### Patch Changes

- [`1b84619`](https://github.com/openpatch/hyperbook/commit/1b84619ead4f6f7661c2a3b04b69fb6b89d47504) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix false constructor in the vertex class in nrw module of the online ide element

## 0.60.1

### Patch Changes

- [`87f8c55`](https://github.com/openpatch/hyperbook/commit/87f8c5506431f1b44e34026b142c415ab2d5ac04) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix missing basepath in db of sqlide

## 0.60.0

### Minor Changes

- [`dcff5a6`](https://github.com/openpatch/hyperbook/commit/dcff5a6f67fe9536f7a039f89b272c13a9c4bf73) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Show version of hyperbook

### Patch Changes

- [`0f0748c`](https://github.com/openpatch/hyperbook/commit/0f0748cc1ee56a536d07d95f3a630a3a917909a5) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Show the reuse button in h5p elements.

## 0.59.4

### Patch Changes

- [`2e0b614`](https://github.com/openpatch/hyperbook/commit/2e0b614996e72057e3237ccbc2fdd04752b534c3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix cloud integration

## 0.59.3

### Patch Changes

- [`63a7dfe`](https://github.com/openpatch/hyperbook/commit/63a7dfea04aa26c2b5c840f0000fee25ebd6a05c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update to blockflows new schema

## 0.59.2

### Patch Changes

- [`6fb9623`](https://github.com/openpatch/hyperbook/commit/6fb9623db85eccc4cdb023c1b168e696908cfc5e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix blockflow-editor prepending window.origin for base64 encoded urls.

## 0.59.1

### Patch Changes

- [`816309a`](https://github.com/openpatch/hyperbook/commit/816309a4c43ef69fb9a12434cbf3f1c6a2d813c2) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix url construction for blockflow

## 0.59.0

### Minor Changes

- [`d474152`](https://github.com/openpatch/hyperbook/commit/d47415218d4ceadff26395d957d274aeaa315689) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add blockflow element

## 0.58.4

### Patch Changes

- [`2e0f062`](https://github.com/openpatch/hyperbook/commit/2e0f062e7368bacecd063e32f6060c1431bc6631) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix variable overloading, leading to cloud not restoring data.

## 0.58.3

### Patch Changes

- [`146b7e2`](https://github.com/openpatch/hyperbook/commit/146b7e2bd3df8dbd66a835152f555e9ad45e90eb) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix global var hyperbook not found

## 0.58.2

### Patch Changes

- [`a0e379b`](https://github.com/openpatch/hyperbook/commit/a0e379bb0be20dd2c8e582d32b3481a463d48e6f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix typst not downloading the current code

## 0.58.1

### Patch Changes

- [`bd5620b`](https://github.com/openpatch/hyperbook/commit/bd5620bd54d51cd05759bb894a4624e5d1175854) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix dark mode and overflow for consent banners

## 0.58.0

### Minor Changes

- [`7aa3666`](https://github.com/openpatch/hyperbook/commit/7aa3666ffc93f22c496254c64dbf3ee2641a1c97) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add struktolab integration

## 0.57.0

### Minor Changes

- [`bb3a336`](https://github.com/openpatch/hyperbook/commit/bb3a3365f9b10d5f56e2e3c38b655ad5777f7618) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add consent banner to embeds and youtube

## 0.56.0

### Minor Changes

- [`b39a52a`](https://github.com/openpatch/hyperbook/commit/b39a52a0b1b1a37cb0b5b256ba7f43093e2ee946) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Standardize client-side scripts to use `hyperbook.*` namespace pattern.

  - All scripts now use `hyperbook.X = (function() { return {...} })()` IIFE pattern
  - Moved `var store` and `var i18n` globals under `hyperbook.store` and `hyperbook.i18n`
  - Split `client.js` into `bootstrap.js` (init logic) and `ui.js` (UI functions)
  - Grouped UI functions into sub-namespaces: `hyperbook.ui`, `hyperbook.qrcode`, `hyperbook.share`
  - All directives now auto-init with `DOMContentLoaded` and `MutationObserver`
  - Added JSDoc type definitions via `hyperbook.types.js` for IDE support
  - Resolved `hyperbook.download` naming collision (archive directive renamed to `hyperbook.archive`)

## 0.55.4

### Patch Changes

- [`d98c9ca`](https://github.com/openpatch/hyperbook/commit/d98c9cac95017c0bfa098929218bc94ff758a906) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Move to an event driven architecture for hyperbook cloud

- [`3d77fd8`](https://github.com/openpatch/hyperbook/commit/3d77fd83942ccb9e8fe7fae86b03689ee739bae0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - sqlide and onlineide now using the dexie store.

## 0.55.3

### Patch Changes

- [`0332c62`](https://github.com/openpatch/hyperbook/commit/0332c62c717900b73746a631d2293b946d80b44a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix processing of tabs and collapsibles

## 0.55.2

### Patch Changes

- [`74f520c`](https://github.com/openpatch/hyperbook/commit/74f520c92b5fda0eb72b536c7ba91b52bf0b97e9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix url path for relative links in tiles element.

## 0.55.1

### Patch Changes

- [`0d029e3`](https://github.com/openpatch/hyperbook/commit/0d029e3d4287e7054c25f40d42aadb4eb308f740) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix bug related to the new cloud feature.

## 0.55.0

### Minor Changes

- [`4b64ec3`](https://github.com/openpatch/hyperbook/commit/4b64ec3be33fcda363e5cc724adcfadfc3c42649) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add hyperbook cloud support.

## 0.54.0

### Minor Changes

- [`78a5ff3`](https://github.com/openpatch/hyperbook/commit/78a5ff37534742ee79f2f7422914d4a091a805f6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Use local files for online-ide and for sql-ide.

## 0.53.0

### Minor Changes

- [`2f3a35d`](https://github.com/openpatch/hyperbook/commit/2f3a35dd37cddc190b81ec8cfa3682aaba77a1d7) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update default online-ide url to onlineide2.openpatch.org which uses the new compiler.

## 0.52.1

### Patch Changes

- [`75dfa0d`](https://github.com/openpatch/hyperbook/commit/75dfa0d202c1245ece7fb088e23047fdf31c6568) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix Typst directive issues:
  - Fix preview not updating when editor content changes
  - Fix UTF-8 encoding for umlauts and special characters in base64 decoding
  - Fix CSV/JSON/YAML/XML file loading by inlining assets as bytes with proper UTF-8 handling
  - Add assets preamble to all source files to support `#include` with assets

## 0.52.0

### Minor Changes

- [`25fabdf`](https://github.com/openpatch/hyperbook/commit/25fabdfe4a6af538f41041b233c3e5a02cf1b7f4) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Allow to load custom fonts in typst.

### Patch Changes

- [`f81de0c`](https://github.com/openpatch/hyperbook/commit/f81de0c24a93a7a126f5358b7f1ed94139e8ee4f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve code structure in typst client.js

## 0.51.0

### Minor Changes

- [`b28ca89`](https://github.com/openpatch/hyperbook/commit/b28ca894f26084fdf2e644e33d546efd7e55434f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Support loading other files aswell in typst.

## 0.50.1

### Patch Changes

- [`aca86a0`](https://github.com/openpatch/hyperbook/commit/aca86a0be14cc351a27ba998ac86e52dc9332a43) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix side-drawer flashing on refresh / first load

## 0.50.0

### Minor Changes

- [`291f477`](https://github.com/openpatch/hyperbook/commit/291f4772664aabaf5d5cd8a553ba1b1757855641) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Automatic loading of images and other assets in Typst documents.

## 0.49.0

### Minor Changes

- [`54963f2`](https://github.com/openpatch/hyperbook/commit/54963f2e022cb90de6c74d1d28b80e34b51cb2bd) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update pagelist directive to match exactly as default.

## 0.48.7

### Patch Changes

- [`3e9f9a9`](https://github.com/openpatch/hyperbook/commit/3e9f9a9a7b6dc48222ee10cb07ba4fa20fae5cb3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update all dependencies

## 0.48.6

### Patch Changes

- [`2298714`](https://github.com/openpatch/hyperbook/commit/22987149f801f5e1372ad0aaf89aea601172238f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix input width of multievent input

## 0.48.5

### Patch Changes

- [`1d4f6df`](https://github.com/openpatch/hyperbook/commit/1d4f6df7e35ebc54b56dee024249e969da3856fe) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Normalize line-height for code blocks

## 0.48.4

### Patch Changes

- [`f8d67df`](https://github.com/openpatch/hyperbook/commit/f8d67df980e25ed17c88d80d0ffb36ef71f0b633) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix empty pages show up in prev and next navigation

## 0.48.3

### Patch Changes

- [`503080e`](https://github.com/openpatch/hyperbook/commit/503080e0a8f1ede496e000e59802fcfad9d9ebc1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Hide floating buttons in standalone mode

## 0.48.2

### Patch Changes

- [`9857116`](https://github.com/openpatch/hyperbook/commit/9857116239e8e0ccef14979605b937f17620cd1b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix wide styling and line-height

## 0.48.1

### Patch Changes

- [`ca5d844`](https://github.com/openpatch/hyperbook/commit/ca5d8441084ed4adf295f19556a5cc5d29a0e07f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix emojis not present. Switch to manual updates.

## 0.48.0

### Minor Changes

- [`a51613f`](https://github.com/openpatch/hyperbook/commit/a51613fe7a8a0ac2b8f521bdae1405e18193f62f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add new `navigation` field for pages and sections, and improve styling coherence.

## 0.47.2

### Patch Changes

- [`7bc2a65`](https://github.com/openpatch/hyperbook/commit/7bc2a655f3dc4c9766fa29bb71cc6349f735f198) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Bump versions

## 0.47.1

### Patch Changes

- [`db806c9`](https://github.com/openpatch/hyperbook/commit/db806c9f23fbac79bb23c14629efce74cfd8f08f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix missing handlebars helpers (like `dateformat`) in pagelist custom snippets. The basic helpers are now properly registered when using custom snippet templates with the pagelist directive.

- [`6fb2e9a`](https://github.com/openpatch/hyperbook/commit/6fb2e9a117ed251aeacbe16ffb3cae3d838bbf27) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix various typos and bugs:
  - Fix "Buildung" typo in build progress messages (should be "Building")
  - Fix "lanuage" typo in error message (should be "language")
  - Fix incorrect MIME type "plain/text" to "text/plain" in dev server
  - Fix "aspectRation" typo to "aspectRatio" in types and VSCode schema
  - Fix CSS property "aspectRatio:" to "aspect-ratio:" in embed directive
  - Fix incorrect repository URL in README (openpath → openpatch)
  - Update minimum Node.js version from 12.22.0 to 18

## 0.47.0

### Minor Changes

- [`04ca48e`](https://github.com/openpatch/hyperbook/commit/04ca48e607d799c770c3b69708549f0206d9c58d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Enhanced pagelist with powerful query language and improved Date handling.

  **New Query Language Features:**

  - Boolean operators: `AND`, `OR`, `NOT` for combining conditions
  - Parentheses for grouping: `(condition1 OR condition2) AND condition3`
  - Custom frontmatter field queries: `difficulty(beginner)`, `tags(tutorial)`
  - Operator precedence: `NOT` > `AND` > `OR`

  **New Parameters:**

  - `limit`: Limit the number of results returned
  - `orderBy`: Sort by any field including custom frontmatter (e.g., `date:desc`, `difficulty:asc`)

  **Date Handling:**

  - YAML date values without quotes (e.g., `date: 2025-01-09`) now work correctly for filtering and sorting

## 0.46.2

### Patch Changes

- [`47310d3`](https://github.com/openpatch/hyperbook/commit/47310d3406aff746924e498d3197db76a73d8826) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix duplicate entries in pagelist

## 0.46.1

### Patch Changes

- [`0cc1647`](https://github.com/openpatch/hyperbook/commit/0cc164760073bc95656e76c647fdeba7a187f3f0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix typst preview styling

## 0.46.0

### Minor Changes

- [#1063](https://github.com/openpatch/hyperbook/pull/1063) [`66a7234`](https://github.com/openpatch/hyperbook/commit/66a72340b367920e12349c988104fda6ebbcf3fc) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add Typst directive with interactive editor and improved error handling. The new Typst directive enables users to write and preview Typst documents directly in Hyperbook with support for multiple files, binary assets, and PDF export. Errors display as dismissible overlays preserving the last successful render, with clean error messages parsed from the Rust SourceDiagnostic format.

## 0.45.0

### Minor Changes

- [`f01224f`](https://github.com/openpatch/hyperbook/commit/f01224f0a16deff51271fec740d0001eef544c39) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Replace JavaScript-dependent UI elements with native HTML for better accessibility and no-JS support

  This major update converts collapsibles, navigation sections, and tabs to use native HTML elements, making core functionality work without JavaScript while maintaining progressive enhancement for state persistence and synchronization.

  **Navigation & Collapsibles:**

  - Navigation sections use native `<details>` and `<summary>` elements
  - Collapsible directive uses native HTML details/summary
  - Empty sections styled with italic text to indicate non-clickable headers
  - JavaScript provides progressive enhancement: state persistence and multi-element sync

  **Tabs Directive:**

  - Converted to CSS-only tabs using hidden radio buttons and labels
  - Works completely without JavaScript using native HTML form controls
  - JavaScript adds state persistence and multi-instance synchronization
  - Active tab indicator using `:has()` CSS selector
  - Supports up to 10 tabs per group
  - Multiple tab groups with same ID sync across the page when JavaScript is enabled

  **Progressive No-JS Support:**

  - Hide JavaScript-dependent UI elements when JS is disabled (search, share, QR, export/import/reset buttons)
  - Add `no-js` class to HTML element, removed immediately when JavaScript loads
  - All core content navigation and interaction works without JavaScript
  - Better SEO as all content is visible to search engines

  **Accessibility Improvements:**

  - Native HTML elements provide better keyboard navigation
  - Screen reader friendly with proper ARIA semantics
  - Browser-native focus management
  - Reduced complexity and improved compatibility

## 0.44.1

### Patch Changes

- [`d2b1c7c`](https://github.com/openpatch/hyperbook/commit/d2b1c7c453c8c81486727aa8b2f07cb0f0d268ef) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Performance and optimization improvements

  - Added `font-display: swap` to all font-face declarations for better page load performance
  - Added `defer` attribute to script tags to improve page load speed
  - Minified dexie-export-import.js bundle to reduce file size
  - Added explicit height attribute to logo image for better CLS scores

## 0.44.0

### Minor Changes

- [`28ec20e`](https://github.com/openpatch/hyperbook/commit/28ec20ee0da8d31ca166023b9fc645c047bb0a1a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add shareable URL builder with sections filter

  - Added share button (🔗 icon) in header that opens a dialog for creating shareable URLs
  - Implemented sections filter query parameter to show only specific content sections
  - Added live URL preview with standalone mode toggle and section selection checkboxes
  - QR code now includes all query parameters in the generated code
  - TOC toggle hides automatically when sections are filtered
  - Floating action buttons (TOC, QR code) now use dynamic flexbox positioning
  - Both share and QR dialogs moved outside content area to remain visible when filtering

### Patch Changes

- [`5c6def7`](https://github.com/openpatch/hyperbook/commit/5c6def7d6a740fac7a0dc75b1172fd71b1de57c9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Hide multieventy element on page load to not reveal the solutions.

## 0.43.5

### Patch Changes

- [`208b695`](https://github.com/openpatch/hyperbook/commit/208b695f7a8eab8def611f7b94ffaf5b9988aded) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update pyodide to version 0.29.0

## 0.43.4

### Patch Changes

- [`ed1497c`](https://github.com/openpatch/hyperbook/commit/ed1497cd7fe00bf542300380a9db62f98bc2a4b9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update learningmap

## 0.43.3

### Patch Changes

- [`cfcd5da`](https://github.com/openpatch/hyperbook/commit/cfcd5da9e82099ea8169ba7ec95099d3eafbc93a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update learningmap

## 0.43.2

### Patch Changes

- [`129dd60`](https://github.com/openpatch/hyperbook/commit/129dd60eb5a871de0d5ed9b4610e9b342c459a98) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update learningmap

## 0.43.1

### Patch Changes

- [`9a36558`](https://github.com/openpatch/hyperbook/commit/9a36558b0f90b05c972071953ce5f36203e93016) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update dependencies

## 0.43.0

### Minor Changes

- [`64f904b`](https://github.com/openpatch/hyperbook/commit/64f904b59afe0cd480887fc88205676fa45bef1d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Prev and next buttons are now visible even in if hide is true. You have to manually disable them with prev: and next: .

## 0.42.3

### Patch Changes

- [`3b9cef9`](https://github.com/openpatch/hyperbook/commit/3b9cef9fb15c3be43fbc967736f9cbfec0e67e25) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix scripts and styles not working in vs code

## 0.42.2

### Patch Changes

- [`8766f62`](https://github.com/openpatch/hyperbook/commit/8766f62c2450b8fc3fa1dae49323ec9cb2ae2a12) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix images have doubled base paths

## 0.42.1

### Patch Changes

- [`601c959`](https://github.com/openpatch/hyperbook/commit/601c959da43b7437378f590e6e92fb8b7a6a3baa) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix learningmap not learning from relative path

## 0.42.0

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

## 0.41.0

### Minor Changes

- [#1035](https://github.com/openpatch/hyperbook/pull/1035) [`c4fddb6`](https://github.com/openpatch/hyperbook/commit/c4fddb66b15ab2808998296a0e7aa51a6e565193) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add custom data table to Dexie store for user-managed state persistence

  This adds a new `custom` table to the Hyperbook Dexie store, enabling users to persist arbitrary JSON data in the browser's IndexedDB.

  Features:

  - New `custom` table with schema `id, payload` for storing user-defined data
  - Comprehensive documentation in the advanced section showing how to use the API
  - Automatic inclusion in existing export/import functionality
  - Full support for storing and retrieving JSON data using `store.custom.put()` and `store.custom.get()`

## 0.40.0

### Minor Changes

- Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add custom data table to Dexie store for user-managed state persistence

  This adds a new `custom` table to the Hyperbook Dexie store, enabling users to persist arbitrary JSON data in the browser's IndexedDB.

  Features:

  - New `custom` table with schema `id, payload` for storing user-defined data
  - Comprehensive documentation in the advanced section showing how to use the API
  - Automatic inclusion in existing export/import functionality
  - Full support for storing and retrieving JSON data using `store.custom.put()` and `store.custom.get()`

## 0.39.0

### Minor Changes

- [`4a94df7`](https://github.com/openpatch/hyperbook/commit/4a94df7c951e8dc0e4bbaf0cbfff03a87decd230) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Open external links in a new tab

## 0.38.0

### Minor Changes

- [#1027](https://github.com/openpatch/hyperbook/pull/1027) [`cf0b13a`](https://github.com/openpatch/hyperbook/commit/cf0b13abb37ead597a3b7b961fd9a347b2e89bd6) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add new textinput directive for persistent text input with Dexie store integration

  This adds a new `::textinput` markdown directive that creates interactive text input areas with automatic persistence to the browser's Dexie database.

  Features:

  - Customizable placeholder and height attributes
  - Automatic save with debouncing for performance
  - Multiple independent inputs via custom IDs
  - Full light and dark mode support
  - Responsive design with error handling

## 0.37.2

### Patch Changes

- [`08b5a56`](https://github.com/openpatch/hyperbook/commit/08b5a56a3a34f55af81b0094070f8760de7fcc88) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix favicon path

- Fix relative path

## 0.37.1

### Patch Changes

- [`4048965`](https://github.com/openpatch/hyperbook/commit/4048965a0071ccf874c31c99375ec549a7170a3f) Thanks [@github-actions[bot]](https://github.com/github-actions%5Bbot%5D)! - Fix sqlide custom db not using the correct url

## 0.37.0

### Minor Changes

- [`5373ec3`](https://github.com/openpatch/hyperbook/commit/5373ec312c2ede462422003300e325d3d8439dad) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Use learningmap web component for the real project

## 0.36.2

### Patch Changes

- [`18ef87a`](https://github.com/openpatch/hyperbook/commit/18ef87abfa7e98ed93e6c174040b4954add08cfc) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Change last fix to keep backward-compatability

## 0.36.1

### Patch Changes

- [`0bfb0bd`](https://github.com/openpatch/hyperbook/commit/0bfb0bdfc3a2f4b8d5645765953784373de55ebf) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix GeoGebra not loading the correct file

## 0.36.0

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

## 0.35.1

### Patch Changes

- [#1013](https://github.com/openpatch/hyperbook/pull/1013) [`9c96045`](https://github.com/openpatch/hyperbook/commit/9c96045020c45dc06cc2da8e86de2fa6c2ba2a32) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add automatic favicon and PWA icon generation from logo

  When building a Hyperbook project, if no favicon.ico exists and a logo is defined in hyperbook.json, a complete set of favicons and PWA assets are automatically generated:

  - Generates 60+ files including favicon.ico, Android icons, Apple touch icons, and Apple startup images
  - Creates web manifest with full PWA metadata (theme color, scope, language, developer info)
  - Smart logo path resolution: checks root folder, book folder, and public folder
  - Adds favicon, Apple touch icon, and manifest links to all HTML pages
  - Uses hyperbook.json metadata: name, description, colors.brand, basePath, language, author
  - Backward compatible: copies favicon.ico to root for browsers expecting it there

## 0.35.0

### Minor Changes

- [#1011](https://github.com/openpatch/hyperbook/pull/1011) [`f6f1b25`](https://github.com/openpatch/hyperbook/commit/f6f1b25f7a07e2cfcd8c2cfeb1807788aaa6c307) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Vastly improved learningmap element

## 0.34.1

### Patch Changes

- [`44f6627`](https://github.com/openpatch/hyperbook/commit/44f6627748f55bc49d10a59455a500c006334c93) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix url not prefixed correctly in learningmaps

## 0.34.0

### Minor Changes

- [`25a216f`](https://github.com/openpatch/hyperbook/commit/25a216f4f3d4b63f2c1db89880e7e0ee29d84da8) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add learningmap element

## 0.33.3

### Patch Changes

- [`5c65176`](https://github.com/openpatch/hyperbook/commit/5c65176472e27865696574ec398d5480899b96df) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix all IDEs not showing the correct code

## 0.33.2

### Patch Changes

- [`6f41f96`](https://github.com/openpatch/hyperbook/commit/6f41f963ad592c2aa45e122a7c4fd89c3f596a75) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix alert not working correctly in other container elements

## 0.33.1

### Patch Changes

- [`b585d55`](https://github.com/openpatch/hyperbook/commit/b585d55638e4efb97ef71def8619dd8fd979845d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix alignment when using a block element after an image.

## 0.33.0

### Minor Changes

- [`287dd41`](https://github.com/openpatch/hyperbook/commit/287dd41e1bece7b5ba1295c4f9db19934c34b611) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Autoload math display libraries in all h5p elements.

## 0.32.0

### Minor Changes

- [`f9e5bb7`](https://github.com/openpatch/hyperbook/commit/f9e5bb7be1970a6e1fb9fa444f4b6063dfa5fbd6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Use alert color for headings, links and bold text

## 0.31.0

### Minor Changes

- [`e6dabb8`](https://github.com/openpatch/hyperbook/commit/e6dabb8e4a47930c21ae479cabc25c6727215206) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add custom alerts

## 0.30.0

### Minor Changes

- [`3f6ac8c`](https://github.com/openpatch/hyperbook/commit/3f6ac8cc3009d5eb7a1085119d046a5602b277b9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add image positioning and styling options

## 0.29.5

### Patch Changes

- [`e3d104d`](https://github.com/openpatch/hyperbook/commit/e3d104d8d6154ef35474a919e7d995bdc579ad67) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Use js extension instead of mjs to improve compatability with common servers.

- [`bfd5fd0`](https://github.com/openpatch/hyperbook/commit/bfd5fd0a58f7a19a4a3b22e82fc0e2b16c43fe73) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix sub and superscript interfering with links.

## 0.29.4

### Patch Changes

- [`cc0aad9`](https://github.com/openpatch/hyperbook/commit/cc0aad93558dfce8072c31549bd7c8d9e5a927b6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix toc configuration one more time

## 0.29.3

### Patch Changes

- [`29a1464`](https://github.com/openpatch/hyperbook/commit/29a146441bf28fe85c2e755c7119da1a7d39340e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix toc and qrcode configurations not working correct.

## 0.29.2

### Patch Changes

- [#992](https://github.com/openpatch/hyperbook/pull/992) [`a30a565`](https://github.com/openpatch/hyperbook/commit/a30a565778ae53b377d7da5c85f2d22f949d4a92) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update emoji shortcodes.

## 0.29.1

### Patch Changes

- [`c18ba75`](https://github.com/openpatch/hyperbook/commit/c18ba75d415e3d23eb1fafb7ebe69eac082457e0) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix colons in headings not working. Fix spaces in filenames causing trouble. Add option to disable code highlighting and copy button for inline code blocks.

## 0.29.0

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

## 0.28.5

### Patch Changes

- [`829d71d`](https://github.com/openpatch/hyperbook/commit/829d71dc228d2fd4ba1d75d0c58095326afcfaa6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Do not parse e.g. :1 as a element. Only parse the documented elements.

## 0.28.4

### Patch Changes

- [`d2a02f5`](https://github.com/openpatch/hyperbook/commit/d2a02f502f69f1f216750ffd33ef84bcbab72d94) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix qr codes not showing correctly

## 0.28.3

### Patch Changes

- [`5544ee7`](https://github.com/openpatch/hyperbook/commit/5544ee723a8b3b201509480718aa55c4868c9cf3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Default to youtube-nocookie

## 0.28.2

### Patch Changes

- [`7910a8e`](https://github.com/openpatch/hyperbook/commit/7910a8ee4a002c54dafc1d5d29d0e5f0b49b04e8) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve table responsive design.

## 0.28.1

### Patch Changes

- [`b4b9593`](https://github.com/openpatch/hyperbook/commit/b4b9593aa46c33b47aa311e6aa7c8d0117bd753b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update dependencies

## 0.28.0

### Minor Changes

- [`9938ddd`](https://github.com/openpatch/hyperbook/commit/9938ddd3fe0876f7e69507593349d8f6d090934e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add multievent element

## 0.27.0

### Minor Changes

- [`8545973`](https://github.com/openpatch/hyperbook/commit/8545973ded8a8da94bda1485f5560a5f62c64153) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Styling Improvements:
  - Increased the width of the navigation to utilize more horizontal space.
  - Reduced base font size to 14px for improved readability and a more compact layout.
  - Decreased header height to 60px to maximize vertical content space.

## 0.26.0

### Minor Changes

- [`ff50422`](https://github.com/openpatch/hyperbook/commit/ff504220e5c57607d51f858e5c9a46dde252f8fc) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add jsxgraph element

## 0.25.4

### Patch Changes

- [`660d949`](https://github.com/openpatch/hyperbook/commit/660d9491198ffaeeda9141f4d634bfda202a8963) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - The reset button for GeoGebra did not rerun the initial commands.

## 0.25.3

### Patch Changes

- [`86714e6`](https://github.com/openpatch/hyperbook/commit/86714e6838547ccb1e779fb9ba765168c93bd37f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fire resize event after the collapsible is expanded.

## 0.25.2

### Patch Changes

- [`8712ab5`](https://github.com/openpatch/hyperbook/commit/8712ab5557f00ef85a782f9219829e1f1eba5973) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fire resize event when a collapsible is opened. This is need for GeoGebra to resize the applet.

## 0.25.1

### Patch Changes

- [`549b9d8`](https://github.com/openpatch/hyperbook/commit/549b9d8947a5c860bf8029a6c20a1ab86d2549df) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix geogebra styling

- [`ba25548`](https://github.com/openpatch/hyperbook/commit/ba255486bb005b5c1836354e8ca9292b4f3a859d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve responsive scaling of the geogebra element and save/load its current state.

## 0.25.0

### Minor Changes

- [#964](https://github.com/openpatch/hyperbook/pull/964) [`6557bb3`](https://github.com/openpatch/hyperbook/commit/6557bb3116aff3c2091922998c34d7559fa3c863) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add h5p element

## 0.24.13

### Patch Changes

- [`e1720b5`](https://github.com/openpatch/hyperbook/commit/e1720b5eec08da070bd76881e47c23b6850bb880) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update dependencies

## 0.24.12

### Patch Changes

- [`2641bc4`](https://github.com/openpatch/hyperbook/commit/2641bc4a15b3b93d33ded59f3983847943bd1b81) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix missing right border

## 0.24.11

### Patch Changes

- [`08bde20`](https://github.com/openpatch/hyperbook/commit/08bde20e5a832f6777963fc478a8987b86ee2921) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add footnote translation for german

## 0.24.10

### Patch Changes

- [`e2e97e7`](https://github.com/openpatch/hyperbook/commit/e2e97e7cc602da2fd8bb3bfba22c0ec7a1dd4cc9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix collapsibles not having an id

## 0.24.9

### Patch Changes

- [`9139c65`](https://github.com/openpatch/hyperbook/commit/9139c6543491ee3295981985e523bf6757b7bf76) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix p5 not accepting editor=false

## 0.24.8

### Patch Changes

- [`b28e9d5`](https://github.com/openpatch/hyperbook/commit/b28e9d5359b22bae30df0fb0665a03da3f889653) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix styling and collapsibles for the main navigation

## 0.24.7

### Patch Changes

- [`de22a0c`](https://github.com/openpatch/hyperbook/commit/de22a0cad0cad1b8ae9ff216b1c710a03f4a3b5b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Remove p5.sound. The library caused the p5-element to not load on Safari.

## 0.24.6

### Patch Changes

- [`8adce9d`](https://github.com/openpatch/hyperbook/commit/8adce9d3dc345886f0b3e7a2fd3e4d848b00e183) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix link to section not including the basePath

## 0.24.5

### Patch Changes

- [`dcda048`](https://github.com/openpatch/hyperbook/commit/dcda048737044f38ec7a6c5a64e122acd0932a28) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix heading in collapsible breaking the build

## 0.24.4

### Patch Changes

- [`f36eb85`](https://github.com/openpatch/hyperbook/commit/f36eb85b025b654dd2e217f40b7d598ae2b9c2d3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - remove unwanted console.log

## 0.24.3

### Patch Changes

- [`327a4e9`](https://github.com/openpatch/hyperbook/commit/327a4e98cc52c0ac073a3a0b0c13ce5d4cecc6c8) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - - fix section not expanded after reload
  - fix styling of sections

## 0.24.2

### Patch Changes

- [`049053a`](https://github.com/openpatch/hyperbook/commit/049053ab19afac0d6379b33e49a7290a2e5132a2) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - wrong query

- [`e9ffcd2`](https://github.com/openpatch/hyperbook/commit/e9ffcd2b190fce63a9db7d15519201cd8cb8ef55) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix search not working.

## 0.24.1

### Patch Changes

- [`c0f47d9`](https://github.com/openpatch/hyperbook/commit/c0f47d9a55c696740bb10c2e99270369d6feabe5) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix collapsible button selector not bleeding into other buttons

## 0.24.0

### Minor Changes

- [`79ea7bb`](https://github.com/openpatch/hyperbook/commit/79ea7bb3c8a80776aa7a9aef1698d87145d8cc09) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add webide element

## 0.23.2

### Patch Changes

- [`8019a88`](https://github.com/openpatch/hyperbook/commit/8019a88ce03f80a8e8a8bbce6671f6589da38442) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix tabs and collapsibles not rendering hyperbook elements

## 0.23.1

### Patch Changes

- [`e46f8ae`](https://github.com/openpatch/hyperbook/commit/e46f8ae9fce8915a08de3f3c5a880dbe1bfa1150) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix reload listener not being remove in pyide

## 0.23.0

### Minor Changes

- [`b5a41e0`](https://github.com/openpatch/hyperbook/commit/b5a41e00a014a77dd13a5e8d13009c5c2462cb15) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - - Save every state of the hyperbook and make it available for download. To enable this feature, set `importExport` to `true` in the configuration file. The buttons for importing and exporting will be at the bottom of the page. The state of the hyperbook will be saved as a JSON file. The file can be imported again to restore the state of the hyperbook.
  - The code of the editor for the elements P5, Pyide, ABC-Music can now be copied, download or resetted.

### Patch Changes

- [`b5a41e0`](https://github.com/openpatch/hyperbook/commit/b5a41e00a014a77dd13a5e8d13009c5c2462cb15) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix bug when protecting an interactive element. Now the elements are initialized after being reveled.
  Fix that collapsibles with the same id were not synced.

## 0.22.1

### Patch Changes

- [`2ed165e`](https://github.com/openpatch/hyperbook/commit/2ed165ef62341d7dd4fa073a4f913dd352da809e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix bug when protecting an interactive element. Now the elements are initialized after being reveled.
  Fix that collapsibles with the same id were not synced.

## 0.22.0

### Minor Changes

- [#925](https://github.com/openpatch/hyperbook/pull/925) [`b0a1d3e`](https://github.com/openpatch/hyperbook/commit/b0a1d3e08118a3c3ba6406ec8bf9aec0683a3df5) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add pyide

- [#925](https://github.com/openpatch/hyperbook/pull/925) [`b0a1d3e`](https://github.com/openpatch/hyperbook/commit/b0a1d3e08118a3c3ba6406ec8bf9aec0683a3df5) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add input and tests to pyide

## 0.21.0

### Minor Changes

- [#923](https://github.com/openpatch/hyperbook/pull/923) [`3da49ba`](https://github.com/openpatch/hyperbook/commit/3da49baf31f414d8c1de7e4c4fcdac6b8556674f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add pyide

## 0.20.0

### Minor Changes

- [#897](https://github.com/openpatch/hyperbook/pull/897) [`33724b8`](https://github.com/openpatch/hyperbook/commit/33724b8c46c588d30bce661c32244fc34896209f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add p5 element

## 0.19.0

### Minor Changes

- [`8d23c1a`](https://github.com/openpatch/hyperbook/commit/8d23c1a80c1f344a7c5bf2a43d7ebaf90d816d0c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add abc music element. For displaying and creating music with notes.

## 0.18.0

### Minor Changes

- [`7af5dd0`](https://github.com/openpatch/hyperbook/commit/7af5dd0c41bf47f0bbd2ff4f4d16a5411e7ccccb) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Allow emojis in tabs

## 0.17.1

### Patch Changes

- [`124f573`](https://github.com/openpatch/hyperbook/commit/124f573acddab763617f6bdfd261d64aca516f26) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix ios white box issue

## 0.17.0

### Minor Changes

- [`05b262a`](https://github.com/openpatch/hyperbook/commit/05b262af61d920ed4b0dc4d3b3e88c85424e74cf) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add dark mode toggle

### Patch Changes

- [`7126cb7`](https://github.com/openpatch/hyperbook/commit/7126cb7349b3ad54d1593bce72dc364b14a27e68) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - improve css

- [`769228e`](https://github.com/openpatch/hyperbook/commit/769228eea963ba58147747362aa50ffc4c8fba3c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix search results not visually pleasing in light mode

## 0.16.0

### Minor Changes

- [`28d5912`](https://github.com/openpatch/hyperbook/commit/28d5912d977c6eb4eb57d5f222a96d3fc5387282) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Remove menu animation for better experience

## 0.15.3

### Patch Changes

- [`d4876f7`](https://github.com/openpatch/hyperbook/commit/d4876f7db102a98da1d37f10a3e15633f396ce1f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix virtual section not rendering

## 0.15.2

### Patch Changes

- [`a63ee6b`](https://github.com/openpatch/hyperbook/commit/a63ee6b3cefac39f90ba6f368886a7ed73d9f40c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix virtual section is visible

## 0.15.1

### Patch Changes

- [`3cdf623`](https://github.com/openpatch/hyperbook/commit/3cdf6235fc52061977e856f5df99df1f68a25742) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix searchEl not found

## 0.15.0

### Minor Changes

- [#909](https://github.com/openpatch/hyperbook/pull/909) [`88071bd`](https://github.com/openpatch/hyperbook/commit/88071bd13ca297a32f110e322e7142e7b0406736) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add GeoGebra element.

## 0.14.0

### Minor Changes

- [#907](https://github.com/openpatch/hyperbook/pull/907) [`eaeaf29`](https://github.com/openpatch/hyperbook/commit/eaeaf293532494607385f4e8d927ffb3716dcc6f) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add option to enable search. Just set the search key to true in your hyperbook config and a search icon will be visible in the top right hand corner.

## 0.13.2

### Patch Changes

- [`2ab94ae`](https://github.com/openpatch/hyperbook/commit/2ab94aea525c2b67c156313f13d9662efad5d8a6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix pagelist snippets not parsed correctly

## 0.13.1

### Patch Changes

- [`300e589`](https://github.com/openpatch/hyperbook/commit/300e589f9de4fa6dc5ed76e4649240c93a8eae6c) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix online ide has wrong file names when using showLineNumbers in hyperbook config.

## 0.13.0

### Minor Changes

- [`d9f0b71`](https://github.com/openpatch/hyperbook/commit/d9f0b711775195fc56d9706dc196edf577591b2e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Allow permaids to be set in the frontmatter of a page. The permaids can be use in links and in the frontmatter for next and prev. See the page configuration documentation for details. All pages with permaids are available at /@/[permaid].

## 0.12.2

### Patch Changes

- [`d5bcb38`](https://github.com/openpatch/hyperbook/commit/d5bcb38e2b641a292bae161ee3b1893d80b14360) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix position of copy button in code blocks

## 0.12.1

### Patch Changes

- [`eb6c5a3`](https://github.com/openpatch/hyperbook/commit/eb6c5a3ae05721fee0a657ccb63124d6e1194d22) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - move qr code generation to the client

## 0.12.0

### Minor Changes

- [#894](https://github.com/openpatch/hyperbook/pull/894) [`8536870`](https://github.com/openpatch/hyperbook/commit/8536870623eb21bfaeffc0c65022584c26ea75c9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - add option to show a qr code to the current page

## 0.11.2

### Patch Changes

- [`6347d43`](https://github.com/openpatch/hyperbook/commit/6347d4392318e6bc8f52c4543fc65da7317f7d13) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix title showing undefined if page has no name

## 0.11.1

### Patch Changes

- [`440abf8`](https://github.com/openpatch/hyperbook/commit/440abf80ffcbcf70a0aed053ce58e0a36034eec1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix mermaid not rendering when using angled brackets

## 0.11.0

### Minor Changes

- [`cfb27a1`](https://github.com/openpatch/hyperbook/commit/cfb27a112ede0ac7850bddd10474d23485f9f052) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve ouput for CI environments and make failure message clearer.

### Patch Changes

- [`4fe7d11`](https://github.com/openpatch/hyperbook/commit/4fe7d1127f79936a9479877d264f4988073f8859) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix sections not expanded on reload

- [`e73a321`](https://github.com/openpatch/hyperbook/commit/e73a321f46eb8de4002361e259de8080266f35c1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix license not rendering as a link

## 0.10.1

### Patch Changes

- [`5588011`](https://github.com/openpatch/hyperbook/commit/5588011c3819816de125a3bea3513f8539f650f8) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix submenu not staying open on page reload

## 0.10.0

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

## 0.9.7

### Patch Changes

- [`2bfe682`](https://github.com/openpatch/hyperbook/commit/2bfe6828e578399c405bf4fc52fb1845efe2fb6a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update packages

## 0.9.6

### Patch Changes

- Fix wbr visible on page

## 0.9.5

### Patch Changes

- [`4a3a21f`](https://github.com/openpatch/hyperbook/commit/4a3a21f40c0355c308e8dcb723234c0434aced23) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update dependencies

- Updated dependencies [[`4a3a21f`](https://github.com/openpatch/hyperbook/commit/4a3a21f40c0355c308e8dcb723234c0434aced23)]:
  - @hyperbook/drawer@0.1.2
  - @hyperbook/provider@0.4.2

## 0.9.4

### Patch Changes

- Updated dependencies []:
  - @hyperbook/provider@0.4.1

## 0.9.3

### Patch Changes

- [`d723aaf`](https://github.com/openpatch/hyperbook/commit/d723aafed2eab1ebef7eda5055ba59f2d4e16a9b) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix fs module for windows. This should also fix the vscode extension on windows.

## 0.9.2

### Patch Changes

- [`bfa3016`](https://github.com/openpatch/hyperbook/commit/bfa30169bf2e6377385c6a1adb5aa625db7d1b68) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix bug with remark

- [`e84275a`](https://github.com/openpatch/hyperbook/commit/e84275a11949e455be4a00742528541b969d52f1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update dependencies

- [`42ab56f`](https://github.com/openpatch/hyperbook/commit/42ab56f0e07a5adca5e7485a61d21d59d41ad100) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix missing package

## 0.9.1

### Patch Changes

- Updated dependencies [[`75a3227`](https://github.com/openpatch/hyperbook/commit/75a322721e2e0af3c248ab12fb72cca357d6f4d8)]:
  - @hyperbook/drawer@0.1.1

## 0.9.0

### Minor Changes

- [`9bb80bb`](https://github.com/openpatch/hyperbook/commit/9bb80bbd711a2ec11d84f2263c581d42e92fd7de) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Move to pure ESM packages

### Patch Changes

- Updated dependencies [[`9bb80bb`](https://github.com/openpatch/hyperbook/commit/9bb80bbd711a2ec11d84f2263c581d42e92fd7de)]:
  - @hyperbook/provider@0.4.0
  - @hyperbook/drawer@0.1.0

## 0.8.1

### Patch Changes

- [`c6c7d1f`](https://github.com/openpatch/hyperbook/commit/c6c7d1f3dda16879166398916792025545e344ea) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix unified package wrong export error

- [`9851b21`](https://github.com/openpatch/hyperbook/commit/9851b21db8d19c849110eca623bfc450c76e06b9) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - bundle unified to handle wrong import

## 0.8.0

### Minor Changes

- [`ff0e867`](https://github.com/openpatch/hyperbook/commit/ff0e86788d967194d442026b49d23082960c66da) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve the build of hyperbooks and the generation of the toc.

## 0.7.0

### Minor Changes

- [`4e264d1`](https://github.com/openpatch/hyperbook/commit/4e264d166684ba476460fd48fedfae2f7e2a3195) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - open external links in a new window or tab

- [`902c0b3`](https://github.com/openpatch/hyperbook/commit/902c0b30a0aa97984350cfd58ad88d38ef7b4cd6) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve static site generation

### Patch Changes

- Updated dependencies [[`902c0b3`](https://github.com/openpatch/hyperbook/commit/902c0b30a0aa97984350cfd58ad88d38ef7b4cd6)]:
  - @hyperbook/provider@0.3.0

## 0.6.4

### Patch Changes

- [`edf8e94`](https://github.com/openpatch/hyperbook/commit/edf8e943e9b9c393121cfc1d859dc91e44af30c1) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - fix data not defined

- Updated dependencies [[`edf8e94`](https://github.com/openpatch/hyperbook/commit/edf8e943e9b9c393121cfc1d859dc91e44af30c1)]:
  - @hyperbook/provider@0.2.5

## 0.6.3

### Patch Changes

- [`832678b`](https://github.com/openpatch/hyperbook/commit/832678b39f6a1a6e5cdd361c9c384d341762c09e) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update packages

- Updated dependencies [[`832678b`](https://github.com/openpatch/hyperbook/commit/832678b39f6a1a6e5cdd361c9c384d341762c09e)]:
  - @hyperbook/provider@0.2.4

## 0.6.2

### Patch Changes

- Updated dependencies []:
  - @hyperbook/provider@0.2.3

## 0.6.1

### Patch Changes

- [`cf58c13`](https://github.com/openpatch/hyperbook/commit/cf58c13ca19aaba8e20e6e1cb27ab3ebbfb74d37) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - update dependencies

- Updated dependencies [[`cf58c13`](https://github.com/openpatch/hyperbook/commit/cf58c13ca19aaba8e20e6e1cb27ab3ebbfb74d37)]:
  - @hyperbook/provider@0.2.2

## 0.6.0

### Minor Changes

- [`764a681`](https://github.com/openpatch/hyperbook/commit/764a681e4a8b0135ffa83f0a30c4cda23b79babd) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - You can now add customs ids to headings. This allow for stable links even if the content of the heading changes.

### Patch Changes

- [`fa2719e`](https://github.com/openpatch/hyperbook/commit/fa2719ebb2bd535aa09a9358ebb53c5c277ad630) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix use custom id in heading component.

## 0.5.3

### Patch Changes

- [`0c58ad8`](https://github.com/openpatch/hyperbook/commit/0c58ad80c3c8b145868d2c0303d42478ec0a9978) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix type error in the remove comments plugin for rehype.

## 0.5.2

### Patch Changes

- [`ac262ca`](https://github.com/openpatch/hyperbook/commit/ac262ca4a60b313dafbce33e5c0d753fd504f012) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve the css for image lightboxes. The cursor now only changes when hovering the image and not the left and right border.

## 0.5.1

### Patch Changes

- Updated dependencies []:
  - @hyperbook/provider@0.2.1

## 0.5.0

### Minor Changes

- [`60e8fb1`](https://github.com/openpatch/hyperbook/commit/60e8fb1a3a95d7797234a0ba4f64adba65b74792) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve code copying behaviour on iOS and improve styling for inline code snippets on every platform.

## 0.4.3

### Patch Changes

- [`5758cf0`](https://github.com/openpatch/hyperbook/commit/5758cf025f81b3ec6e5c33d6309ca47166e6db3a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix: Move optional break to text instead of title

## 0.4.2

### Patch Changes

- [`23413c7`](https://github.com/openpatch/hyperbook/commit/23413c74ae0338c063d13f98a78b08ffb8d7f065) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix format title not url of a link.

## 0.4.1

### Patch Changes

- [#458](https://github.com/openpatch/hyperbook/pull/458) [`27032d1`](https://github.com/openpatch/hyperbook/commit/27032d1d76a07b590c18094139ba4a4bf74780c3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Optimize line breaks. We now insert an optional word break point into links. So the browser knows when to break it. For this we follow this guide: https://css-tricks.com/better-line-breaks-for-long-urls/. This does also fix issue #451

## 0.4.0

### Minor Changes

- [`c526071`](https://github.com/openpatch/hyperbook/commit/c526071d11e9c248c933bade1ac1298a0fcbeefb) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add lightbox for images. You can now click on an image to display a larger preview.

### Patch Changes

- [`28b803e`](https://github.com/openpatch/hyperbook/commit/28b803efbeac6835afc0040b7f1fb03c210cc72d) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix toc toggle misaligned bars on iPad

- [`42cf26c`](https://github.com/openpatch/hyperbook/commit/42cf26cacd32026fa95ab850c4d5e8f2b96b9c37) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix height on iOS

## 0.3.4

### Patch Changes

- Updated dependencies [[`8d53899`](https://github.com/openpatch/hyperbook/commit/8d538999fc924f7b3e3115416cba4978c9589b68)]:
  - @hyperbook/provider@0.2.0

## 0.3.3

### Patch Changes

- [`e526943`](https://github.com/openpatch/hyperbook/commit/e526943fec3ef91cfce853af6a0c5cdaf3f22eef) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Column headers of tables now have a margin in mobile view.

## 0.3.2

### Patch Changes

- Updated dependencies []:
  - @hyperbook/provider@0.1.7

## 0.3.1

### Patch Changes

- Updated dependencies []:
  - @hyperbook/provider@0.1.6

## 0.3.0

### Minor Changes

- [#338](https://github.com/openpatch/hyperbook/pull/338) [`774405b`](https://github.com/openpatch/hyperbook/commit/774405b936b10bf90e884ec7201cb38c734db8c3) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - We now remove HTML comments from your Markdown files. The comments will be
  completely removed from the HTML output. So you can use these for adding hints
  for your co-authors, or removing a section of your book from the output, but
  not from the source code.

  HTML comments also work across multiple lines. Here you can see an example:

  ```md
  <!-- This is a HTML comment -->

  <!--
    It
    also
    works
    across
    multiple
    lines
  -->
  ```

## 0.2.0

### Minor Changes

- [#326](https://github.com/openpatch/hyperbook/pull/326) [`9472583`](https://github.com/openpatch/hyperbook/commit/947258359e33a39362c070f6c7128f214a79c4c5) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add configuration options to the hyperbook.json for the element bookmarks and excalidraw.

### Patch Changes

- Updated dependencies []:
  - @hyperbook/provider@0.1.5

## 0.1.6

### Patch Changes

- Fix error when heading is empty. For example when writing a heading in our VS Code extension.

## 0.1.5

### Patch Changes

- Updated dependencies [[`cedb551`](https://github.com/openpatch/hyperbook/commit/cedb55191fd025b5a214df406a53cbab5d1b1bc1)]:
  - @hyperbook/provider@0.1.4

## 0.1.4

### Patch Changes

- Updated dependencies [[`c3e747a`](https://github.com/openpatch/hyperbook/commit/c3e747ab7b95c3e526b3800b169aa8f505f9b9a2)]:
  - @hyperbook/provider@0.1.3

## 0.1.3

### Patch Changes

- [`a7be20c`](https://github.com/openpatch/hyperbook/commit/a7be20c426ee96cefdc198e843b30eda32e96c75) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - remove react-icons

## 0.1.2

### Patch Changes

- Updated dependencies [[`2c34554`](https://github.com/openpatch/hyperbook/commit/2c34554f64359fb995190b1465daddfa3e0101c0)]:
  - @hyperbook/provider@0.1.2

## 0.1.1

### Patch Changes

- [`9ea5483`](https://github.com/openpatch/hyperbook/commit/9ea5483512fd5134f6823104a68fecea2c50cb00) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Force package update due to failed pipeline

- Updated dependencies [[`9ea5483`](https://github.com/openpatch/hyperbook/commit/9ea5483512fd5134f6823104a68fecea2c50cb00)]:
  - @hyperbook/provider@0.1.1

## 0.1.0

### Minor Changes

- [`6c1bd51`](https://github.com/openpatch/hyperbook/commit/6c1bd51e7ded1b2094ba590e5d8ddc5c0f6254b8) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Extract feature in separate packages. This allows for easier development of new templates and allows enables to make changes more transparent.

### Patch Changes

- Updated dependencies [[`6c1bd51`](https://github.com/openpatch/hyperbook/commit/6c1bd51e7ded1b2094ba590e5d8ddc5c0f6254b8)]:
  - @hyperbook/provider@0.1.0

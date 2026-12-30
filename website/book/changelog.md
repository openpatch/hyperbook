---
name: Changelog
translate: false
index: 1
---

# Changelog

The entire release archive of hyperbook is available on [NPM](https://www.npmjs.com/package/hyperbook)

:::alert{info}

If you need a new feature, open an [issue](https://github.com/openpatch/hyperbook/issues) and let's discuss.

:::

## v0.131.4

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

**alert**: Links, bold text and the icon can be read in every color. They are darker on a light page and lighter on a dark one; the border keeps the color as it is.

**code**: Comments in dark mode and parameters in light mode have more contrast. A `theme` of your own is not changed.

:::

::::

## v0.131.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

**codebude**: `/` can be typed in the editor again. It opened the search of the book instead.

**markdown**: In dark mode, text on buttons in the brand color can always be read, also if `brandDark` and `brandText` are the same color. This concerns [codebude](/elements/codebude), linked [tiles](/elements/tiles), the button to copy in the share dialog and the account menu.

:::

::::

## v0.131.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

**codebude**: [The whole IDE](/elements/codebude#the-whole-ide) with `layout="page"` has buttons in its header to open a ZIP file, export the project as one, start over and fill the screen. The grey frame around it is gone.

:::

::::

## v0.131.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

**markdown**: Pages no longer scroll sideways on phones. Long web addresses and long inline code wrap, wide formulas and tables inside [multievent](/elements/multievent) scroll in their own box, and embeds with a fixed width and quiz fields with long answers are never wider than the page.

**embed**: The address in the consent box stays inside the box.

**codebude**: updated to version 0.4.2. In dark mode, the mini PC of [`assembler`](/elements/codebude#assembler) can be read again, and the stages of `ev3`, `blockflow` and `calliope` are no longer on a light background.

:::

::::

## v0.131.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**codebude**: updated to version 0.4.1, with three new types of projects: [`blockflow`](/elements/codebude#sprites-with-blocks) has sprites and the blocks of Scratch, [`calliope`](/elements/codebude#calliope-mini-and-ev3) programs a Calliope mini with a simulator, and [`assembler`](/elements/codebude#assembler) is a mini PC whose memory can be watched.

**codebude**: [`layout="page"`](/elements/codebude#the-whole-ide) shows the whole IDE with file tree, panels, class diagram and editors for pictures and sounds, for one element or, in `hyperbook.json`, for the whole book.

**codebude**: [`asset-library="/folder"`](/elements/codebude#an-asset-library) offers readers pictures, sounds and other files that they can copy into their project. A folder of the book is enough, no list is needed.

**codebude**: [`project="/folder"`](/elements/codebude#a-project-in-a-folder) takes all files of a folder as the project.

**codebude**: a file `tutorial.md` in a project is [a card that shows one step at a time](/elements/codebude#a-tutorial).

:::

::::

## v0.130.2

::::tabs

:::tab{title="New :rocket:" id="new"}

**codebude**: updated to version 0.3.1

:::

::::


## v0.130.0

::::tabs

:::tab{title="Changed :warning:" id="changed"}

**Breaking change** — [Codebude](/elements/codebude) replaces the Online IDE, PyIDE, SQL IDE, Web IDE, p5, OpenSCAD and Typst editors. The old directives no longer render. PDF generation and Typst source downloads still work.

Run `npx hyperbook migrate --codebude --dry-run` to preview the changes, then `npx hyperbook migrate --codebude` to update your book. Review any blocks the command could not convert before publishing.

Codebude uses the existing project IDs to recover readers’ saved work. Changes readers made to examples generated from data templates do not carry over. See [Migrating to Codebude](/elements/codebude#in-place-of-the-other-ides) for details.

:::

::::

## v0.126.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**cloud**: The editor uses [`hyperbook lint`](/advanced/lint). While you type, it marks what a build would complain about on the open page: broken links and images, files that `src` points at but that are not in the book, and elements written wrong. The marks sit next to the editor's own instant checks and follow the text as you edit. They come with the preview's render, or on their own while the preview is closed.

**cloud**: "Check all pages" lists every error, warning and note lint finds, errors first, with its file and line. Each one opens the editor at that line. It also finds options in `hyperbook.json` that Hyperbook does not know and permaids that more than one page claims.

**hyperbook**: `hyperbook render` says what is wrong with a page, as `hyperbook lint` would, for hosts that show it in an editor: `"diagnostics": true` on a render request, `{"file": …, "lint": true}` without rendering, and `{"lint": "book"}` for the book as a whole.

:::

:::tab{title="Changed :warning:" id="changed"}

**cloud**: "Check all pages" runs on its own copy of the book, so the preview no longer waits behind a slow page while a check runs. It also checks only saved text, which is what gets published.

**markdown**: [Password lists](/elements/passwordlist) are much faster on large books. Pages without a `:::protect` block are skipped, and a page is only read again when it changed: on a book with 728 pages, a password list renders again in under a second instead of 9 to 13 seconds.

**hyperbook**: `hyperbook lint` reads each book once instead of twice, with the same results.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**cloud**: The books page no longer counts every save of a book as "not live" after an update of the platform rebuilt its live version.

**cloud**: The warning before publishing that students' work would be left without its task appears again. The check of all pages lost the tasks of each page, so it never had anything to warn about.

**markdown**: A protected block without a heading or task before it no longer shows the page's frontmatter as its context in a password list.

:::

::::

## v0.125.1

::::tabs

:::tab{title="New :rocket:" id="new"}

**markdown**: [Multievent](/elements/multievent) has a math field, `{m{…}}`, drawn by [MathLive](https://mathlive.io). The solution is LaTeX, several accepted answers are separated by `|`, and the Compute Engine checks the answer, so `2x+3`, `3+2x` and `2\cdot x+3` all count for `{m{2x+3}}`. The LaTeX is taken as written: braces, backslashes, `_` and `^` are not read as markdown. MathLive and the Compute Engine are the new downloadable runtime `mathfield`: a build downloads them only for books with a math field, and [`elements.mathfield.cdn`](/configuration/book#local-assets-and-cdns) loads them from a CDN instead.

**markdown**: A math field with `\placeholder{answer}` in it is a fill-in-the-blank task: `{m{\frac{\placeholder{3}}{\placeholder{4}} = 0.75}}` shows the formula, and only its blanks take input. Each blank is checked on its own, marked right or wrong, and locked once it is right.

**markdown**: Multievent markers work in markdown tables. The option pipes of `{a{cat|!dog}}` no longer split the cell.

**markdown**: Math is rendered in headings: `## Cost of $x^2$` shows the formula instead of its TeX source.

:::

:::tab{title="Changed :warning:" id="changed"}

**markdown**: Multievent markers are turned into their elements when the page is built, instead of by the browser. Pages look and work as before, and readers keep their saved work. Labels may hold formatted content, a checkbox answer can be a formula, and markers may sit inside one another, like `{b{Tip: {t{x}}}}`.

**markdown**: Sub- and superscripts `_{…}` and `^{…}` end at their matching brace, so `2^{{a{2|3|!4|8}}}=16` raises a whole dropdown.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**markdown**: A URL as a multievent answer, like `{r1{https://example.org/page.html}}`, links to the URL instead of to the URL with `}}` appended.

**markdown**: Marked code inside a multievent is shown as written instead of being turned into elements.

**markdown**: Custom heading ids are applied again. `# Stable H1 {#stable}` rendered `id="stable-h1"`, so links to the documented id did not work.

:::

::::

## v0.125.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**hyperbook**: New [`hyperbook lint`](/advanced/lint) finds problems in a book's pages without building it, so authors and AI agents can check what they wrote. It reports unknown elements with a "did you mean" (`:::alret` used to drop its content from the page without a word), elements that are never closed, element lines that could not be read (like `:: youtube`), stray `:::`, attributes an element does not read (`titel=` instead of `title=`) or values it does not know, files that `src`, `poster` and the like point at but that are not in the book, broken links, and everything the elements report themselves. Every finding has a rule. `--json` prints the findings for scripts and agents, and `hyperbook lint book/page.md` checks only the pages you changed.

**markdown**: `hyperbook build` and `hyperbook dev` warn about all of the above too, and every warning an element gives has a rule.

**hyperbook**: Books with `cloud` get `_hyperbook/elements.json` when they are built: every page with elements that keep a reader's work, in the book's order, with each element's id. Hyperbook Cloud uses it to show teachers what their students worked on.

**cloud**: A group has an **Overview** tab: students in rows, the tasks of the book's live version in columns, and a filled circle where a student has worked on a task. Clicking it shows the student's answer. It shows who is online now and how many tasks each student has worked on, refreshes on its own and downloads as CSV. Big books get one column per page that opens into its tasks, and a section picker narrows the view to a chapter. Text inputs, IDEs (also the web IDE, the Online-IDE and the SQL-IDE), structograms, Excalidraw drawings, H5P, checklists, ABC editors, multievents and learning maps count as tasks. The **Other** column opens saved work that belongs to no task of the live version, with the task's old id, so a changed task can be linked back to the work by giving it that `id`. Publish the book once more so its tasks appear.

**cloud**: Publishing warns before students' work is left without its task: the publish dialog lists the tasks of the live version that the new save no longer has (removed, or changed without an `id`) and how many students saved work in each.

**cloud**: Managing a class is safer and quicker. Deleting a student asks first. Students can be selected to print only their cards, get new QR codes, move to another group of the book (their work stays) or be deleted, and a student's menu has "Print card" for a lost card.

**cloud**: The books page shows whether a book is published, how many saved changes are not live yet, and how many groups and students it has. With more than six books, a search field finds a book.

**cloud**: Error messages come in the reader's language, like the rest of the platform.

**markdown**: The student login says that the student's work is saved to their account and that their teacher can see it.

:::

:::tab{title="Changed :warning:" id="changed"}

**markdown**: Hyperbook Cloud sync is redesigned. Every change is marked on the device the moment it happens and uploaded row by row, also after leaving the page, closing the tab or going offline. Leaving a page no longer asks about unsaved changes, a page load no longer overwrites work that was not uploaded yet, and changes from another device no longer cause a forced reload. When two devices change the same row, the later change wins. `hyperbook.cloud.sendSnapshot()` is replaced by `hyperbook.cloud.replaceAll()`.

**markdown**: [Multievent](/elements/multievent) saves a reader's state under its id (from `id=` or derived from its content) instead of its position on the page, like the other elements. Adding a multievent above another no longer moves saved state to the wrong one. State saved the old way is moved the first time the page is opened.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**hyperbook**: Snippets mentioned in code are no longer expanded. A page explaining snippets, like `` `:::snippet{#aufgabe}` `` in a sentence or a `:::snippet` example in a code block, had the mention replaced by the snippet, which swallowed the text up to the next `:::`.

**markdown**: `keepaspectratio` on [`jsxgraph`](/elements/jsxgraph) works. The element read a misspelled attribute and passed it on under a misspelled name, so the option never had an effect. The old spelling `keepaspetcratio` still works but warns.

**markdown**: ABC editors get their own id; before, every editor of a book shared one saved tune.

**markdown**: Cloud sync keeps work in more cases: work done before a student's first login is uploaded, two tabs logging in at once no longer clear each other's work, and refused rows wait to be retried instead of being lost. A full store says that the saved work has reached its limit.

**cloud**: "Online now" is right during a lesson; students working for a while no longer look offline.

:::

::::

## v0.124.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

**markdown**: A [docked](/advanced/dock) element inside a `:::tab` or a closed `:::collapsible` stays in the dock when another tab is chosen or the collapsible is closed. Before, its tab in the dock showed nothing until its tab on the page was chosen again.

:::

::::

## v0.124.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**markdown**: New [dock](/advanced/dock) for working elements. Add `dock` to a `pyide`, `webide`, `p5`, `openscad`, `typst`, `onlineide`, `sqlide`, `excalidraw`, `textinput`, `struktolab`, `blockflow-editor` or `jmp` and readers get a **Dock** tab under it. It moves the element into the dock at the right edge of the screen (on phones: at the bottom), so it stays in view while they scroll through the tasks; the text makes room for it. Several docked elements share the dock as tabs, a rail on its edge slides it in and out and resizes it, and where an element was, a line shows it in the dock or brings it back (↩). Elements keep their state while docked. `dock="Label"` names the tab; without `dock` nothing changes.

**markdown**: [`struktolab`](/elements/struktolab) in edit mode has a **Reset** button beside Undo/Redo, as the IDEs have: it throws the student's changes away and loads the structogram the page started with.

**markdown**: [`struktolab`](/elements/struktolab) fits a narrow column or the dock: the toolbar shows only icons when the editor is narrow, and the structogram is drawn again when its width changes, so `fontSize` no longer shrinks with a smaller dock.

**markdown**: On wide screens ☰ shows in the header as on phones and folds the menu away to the left and back. The menu starts out shown; a folded menu stays folded on the next page.

**cloud**: Completion and hover help offer `dock` on the elements that can be docked, and the AI assistant knows when to use it.

**vscode**: Docked variants of the snippets: `:pyide-dock`, `:webide-dock`, `:p5-dock`, `:openscad-dock`, `:typst-dock`, `:onlineide-dock`, `:sqlide-dock`, `:excalidraw-dock`, `:textinput-dock`, `:struktolab-dock`, `:blockflow-editor-dock` and `:jmp-dock`.

:::

:::tab{title="Changed :warning:" id="changed"}

**markdown**: The table of contents and QR code buttons sit in the header next to search instead of floating over the content, where they covered text on phones. Custom styles for `.floating-buttons-container` no longer apply.

:::

:::tab{title="Improved :+1:" id="improved"}

**markdown**: On phones the header icons move closer together and a long book title ends with "…" instead of pushing the icons off the screen. Below 1280px the window's scrollbar uses the book's colours instead of the browser's light default.

:::

::::

## v0.123.5

::::tabs

:::tab{title="New :rocket:" id="new"}

**markdown**: [`struktolab`](/elements/struktolab) takes `hideCode`: in edit mode the diagram alone, without the code under it, while `code` (or the fence's language) keeps the language it is written in. Updates struktolab to 0.9.0, whose editor is readable on a dark page.

**cloud**: Help for teachers new to Markdown and Typst. A formatting toolbar above pages and Typst files writes headings, bold, italic, lists, links, images, tables and code in the file's own syntax. On pages, _Element_ opens a searchable list of elements by what they do ("Quiz", "Hint or solution", "Python", "Drawing"), and typing `/` at the start of a line offers the same list. Elements kept in a file of their own are made next to the page and opened in their editor, pasted images are uploaded next to the page and linked relatively, and every error or warning offers _Explain with AI_.

**vscode**: Snippets for every element, among them `struktolab` (with `:struktolab-code` for Java, Python or JavaScript), `pyide`, `typst`, `openscad`, `pdf` and `bitflow`. Every element's attributes are highlighted, whatever their name.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**hyperbook**: Relative links on glossary pages resolve against the glossary page's folder, and the dev server copies a changed image in `book/` or `glossary/` to the site again.

**cloud**: Sheet music is inserted as an `abcjs` code fence instead of a `:::abc-music` directive that does nothing, and completion for `mermaid` and `scratchblock` no longer leaves `${…}` in the text. The structogram editor is readable in the dark theme.

**vscode**: `:sqlide` inserted an online IDE; the IDE snippets now start with their code fence.

:::

::::

## v0.123.4

::::tabs

:::tab{title="New :rocket:" id="new"}

**cloud**: The editor's AI assistant works like a full chat. Conversations are kept per teacher and book, listed in the pane's history, can be renamed and deleted, and a follow-up sees the whole conversation. A reasoning model's thinking streams into folding blocks in the order it happened, tool calls show their progress, and an answer cut off by the output cap goes on by itself. Messages can be edited and resent, answers regenerated, and images, PDFs and text files attached.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**markdown**: Updates struktolab to 0.8.1: resized branch and case columns in a structogram written in Java, Python or JavaScript stay resized when the code is edited.

:::

::::

## v0.123.3

::::tabs

:::tab{title="New :rocket:" id="new"}

**markdown**: [Struktolab](/elements/struktolab) structograms can be written in Java, Python or JavaScript. Give the code block its language or set `code="java"`; the structogram is built from the code, and in edit mode students write their algorithm in the code box under the diagram. `code="none"` hides that box. Students' code is saved with their structogram.

:::

:::tab{title="Improved :+1:" id="improved"}

**markdown**: Updates struktolab to 0.8.0: dragging blocks is calmer, the diagram stays still and one line shows where a block lands.

:::

::::

## v0.123.2

::::tabs

:::tab{title="New :rocket:" id="new"}

**cloud**: The editor remembers where you left off in a book: the open tabs, the shown file and the unfolded folders come back after a refresh.

:::

:::tab{title="Improved :+1:" id="improved"}

**markdown**: Updates struktolab to 0.7.0: a block palette under the toolbar offers every block, a picked or dragged block shows a "+" where it can go (also with pen, touch and keyboard), and a new node opens its text editor right away.

**cloud**: The AI assistant answers more reliably: transient provider failures are retried, a silent provider reports a timeout, and a heartbeat keeps proxies from cutting the connection while the model thinks.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**markdown**: Updates the Online IDE to build 44 and the SQL IDE to build 5: a file marked `hidden` stays out of the IDE's file explorer, also after cached edits come back. Tests against a hidden solution keep running.

:::

::::

## v0.123.1

::::tabs

:::tab{title="New :rocket:" id="new"}

**cloud**: Review in the editor: comments on the source with threads, replies, suggestions and email digests, a commenter role, and named access links that let people without an account comment on or edit a book.

**cloud**: The editor searches the whole book (Ctrl/Cmd+Shift+F), with match case, whole word and regular expressions, and replaces every match in one step. An activity bar down the left edge opens Files, Search, Outline, Comments, History and the AI assistant. Outline lists the open file's headings. The editor settings have Vim key bindings, and PDFs can be zoomed from 25% to 400%.

**cloud**: The file tree names files in place, knows the folder you are in, and selects several files to move, copy or delete together, also from the keyboard. Pictures dropped or pasted into a page are uploaded next to it and linked. Unsaved text is kept as a draft in the browser, and the editor saves by itself after a pause in typing.

**cloud**: Admins add fonts every book's Typst documents can use under Settings → Typst fonts.

:::

:::tab{title="Improved :+1:" id="improved"}

**markdown**: Updates the Online IDE to build 43: the catalogs are synchronized with Scratch for Java 7.1.1, and clearing the pen removes it from the screen.

**cloud**: Long lines wrap only in prose (pages, templates, Typst, plain text); code files keep their lines and scroll sideways. The History pane groups one person's saves in a row into one entry.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**cloud**: Tab indents and Shift+Tab dedents in the editor again. A double-click on the Typst preview finds the clicked line, not the first place its words occur.

:::

::::

## v0.123.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**markdown**: New [`::pdf`](/elements/pdf) element. `::pdf[Script]{src="script.pdf"}` shows a PDF on the page, drawn in the browser with pdf.js, so it also works on tablets and phones and its text can be selected, searched and read aloud. `view` picks `pages` (all pages below each other, the default), `slides` (one page, previous/next, arrow keys, swipe, fullscreen), `thumb` (the first page beside the title), `embed` (the browser's own viewer) or `button` (only a download button). `pages="1-2"` limits the pages shown, `download="false"` hides the download button, `height` sizes `slides` and `embed`.

**hyperbook**: `::pdf` builds Typst documents. `::pdf[Worksheet]{src="worksheet.typ"}` compiles the document into a PDF during the build; `inputs="solution=true"` passes values to it, and each set of inputs is its own PDF. The official Typst compiler is downloaded and checked on first use. `typst.version` in `hyperbook.json` pins it (0.15.0 and newer), `typst.packagePath` names a folder of the book's own packages (`@local/…`), `typst.fontPath` a folder of fonts, and `HYPERBOOK_TYPST_PACKAGE_PATH` adds packages shared by several books. Unchanged documents are not compiled again, a document with errors fails the build with Typst's message, and the dev server compiles documents as pages show them.

**markdown**: [`:::typst`](/elements/codebude) blocks can import packages: the book's own, the shared ones and, on Hyperbook Cloud, the instance's. The build packs each package a block imports into the site. A new `packages` attribute offers packages that no file imports yet, for edit mode.

**hyperbook**: New `exclude` setting in `hyperbook.json`: globs for files that must not be part of the built site, e.g. `["intern/**", "**/*.draft.*"]`. The dev server does not serve them either, and `hyperbook check` reports links to them.

**cloud**: Typst documents work in Hyperbook Cloud. Builds compile them outside the build's sandbox, with a timeout, memory and file-size limits and a compile cache per book. The page preview shows them with the editor's unsaved text, and an open `.typ` file gets a PDF preview next to the editor, with Typst's errors in the editor's gutter and `#import "@…"` completion.

**cloud**: Admins add Typst packages every book can import, e.g. `@local/assessio:0.1.0`, under Settings → Typst packages. Versions are added or removed, never replaced.

**cloud**: A publishing lock for exams and other material that must never be public. An owner disables publishing on the book's page: the book can then be neither published nor rolled back, an open request to publish is dropped, and a live book goes offline at once. Builds already queued do not go live either.

:::

:::tab{title="Improved :+1:" id="improved"}

**markdown**: `:::typst` compiles with Typst 0.15.1 (typst.ts 0.8.0-rc4, up from Typst 0.14.2).

**cloud**: The editor shows PDFs — the Typst preview and opened `.pdf` files — on its own surface in light and dark mode instead of the browser's dark PDF viewer. The preview keeps its scroll position and no longer flashes while it updates.

**cloud**: `.typ` files use Hyperbook's light and dark syntax colors, and the borders of the file tree, gutter, tooltips and menus are no longer near-black in light mode.

**cloud**: The AI assistant knows `::pdf` and writes code blocks of `:::pyide`, `:::webide`, `:::typst`, `:::openscad` and `:::p5` in the current `file="…"` syntax.

:::

:::tab{title="Changed :warning:" id="changed"}

**hyperbook**: `.typ` files are no longer copied into the site. A page that offers one with `:download[…]{src="file.typ"}` still gets it; a plain Markdown link to a `.typ` file now breaks, and `hyperbook check` reports it.

**markdown**: `:::typst` documents that use something Typst 0.15 removed or changed may need an update.

:::

::::

## v0.122.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**markdown**: The [Java memory playground](/elements/jmp) uses `@java-memory-playground/web-component` 0.4.0. Exercises are checked by walking the reader's diagram and the solution from each variable, so extra temporary variables no longer count as wrong, shared references have to really be shared, and the feedback says where the answer goes wrong. The interface is more consistent, with an undo/redo + ☰ toolbar, and it has a compact layout for phones and small embeds, where the step bar is lifted clear of the reset and fullscreen buttons. New attributes hide toolbar buttons: `hide-undo-redo`, `hide-download-png`, `hide-download-all-png`, `hide-print-mode`, `hide-help` and `hide-save`.

**cloud**: The editor's Java memory playground moves to `@java-memory-playground/java-memory-playground` 0.3.0, the core version books render with.

:::

::::

## v0.121.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**hyperbook**: `hyperbook dev` renders a book page by page as you visit it instead of building the whole book first. A large book is served in under a second, and a save shows in a fraction of a second, also for a new page, a snippet or `hyperbook.json`. After a change the open page reloads and keeps its scroll position, and a broken page shows its error in place of itself instead of taking the book down. Search, archives and `llms.txt` are made when first asked for.

**cloud**: The publishing card no longer asks to build a preview: the preview always shows the latest save. The publish dialog lists the saves that go live with their diffs, owners can publish from the editor's toolbar, editors ask the owners there, and "Check all pages" renders every page before anything is published. Only publishing builds now; saves, uploads and git pushes do not.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**hyperbook**: A page whose frontmatter fails to parse fails again when it is read a second time, instead of passing as a page without frontmatter.

:::

::::

## v0.120.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**markdown**: Every [Excalidraw](/elements/excalidraw) drawing gets a fullscreen button in the top-right corner, editable or not.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**markdown**: Excalidraw: strokes, text and images land where the reader clicks, and double-clicking no longer scrolls the page up, also when content above the drawing changed height.

:::

::::

## v0.119.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**markdown**: Editable [Excalidraw](/elements/excalidraw) drawings with a `src` get **Reset to template** in the Excalidraw menu, which discards the reader's changes and loads the template again.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**markdown**: Excalidraw: an editable drawing keeps its view settings after a reload, and two drawings with the same `src` no longer share one saved copy. Drawings saved by older versions still load. Excalidraw uses the book's language instead of always English.

:::

::::

## v0.118.2

::::tabs

:::tab{title="New :rocket:" id="new"}

**cloud**: The editor works on phones and tablets: the file list opens as a drawer, the preview, history and AI assistant slide over the editor one at a time, and touch screens get bigger targets.

**cloud**: Git over HTTPS accepts a personal git token for every book you may edit, created under Your account → "Git tokens (all books)". The editor's file tabs have a context menu (Close, Close others, Close all), and PDF files open in a preview.

:::

:::tab{title="Improved :+1:" id="improved"}

**hyperbook**: `hyperbook dev` reuses its on-disk cache of the book's files after a restart, as long as nothing changed while it was stopped. `HYPERBOOK_CACHE=` opts out.

**cloud**: The editor uses Hyperbook's own light and dark syntax themes, with better contrast in the dark one; `.scad` files and `:::multievent` blocks are highlighted. The AI model chooser shows each model's cost relative to the cheapest one, and the AI assistant reads the documentation of single elements and edits passages instead of resending whole pages, which saves tokens.

**cloud**: Accessibility across the cloud: context menus and the open files work from the keyboard, controls have names for screen readers, contrast is higher, and wide tables scroll inside their page.

**markdown**: The Java memory playground follows the book's dark theme.

:::

:::tab{title="Changed :warning:" id="changed"}

**cloud**: Only a book's owners can publish it, roll it back and unpublish it; editors keep working on the book and its preview. The server refuses to start when `SMTP_FROM` has no sender address.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**cloud**: A publish or rollback build that was still running no longer goes live after a newer version was published in the meantime. "Save and close" no longer closes tabs whose save failed. Password-reset and sign-up requests no longer reveal by their timing whether an address has an account.

:::

::::

## v0.118.1

::::tabs

:::tab{title="New :rocket:" id="new"}

**cloud**: The editor gets a History pane next to the AI assistant and the preview: every save, upload and push is one commit with its author, date, message and line counts. Clicking a commit shows its diff in a dialog — commits never change, so each diff is fetched once and cached by its sha.

:::

:::tab{title="Improved :+1:" id="improved"}

**cloud**: Quick open (Ctrl/Cmd+P) and the file sidebar's filter search fuzzily, powered by fzf's V2 algorithm — "sovh" finds `sortierverfahren.md` — with the matched characters highlighted. Quick open also works on books with long file paths: the dialog is wider, each row leads with the file name, and directories are clipped from the left when needed.

**cloud**: The file tree no longer slows the editor down on large books. It is virtualized, its rows are memoized, and folders start collapsed, so a book with thousands of files opens quickly. Preview rendering is fast again on large books, too — a page render of a 4,000-file book drops from ~4 s to ~0.3 s, and a save writes only the files that changed instead of the whole book.

**hyperbook**: Favicon generation from the book's logo no longer needs the native `sharp` addon, which the build sandbox of Hyperbook Cloud forbids. Raster logos are scaled with Jimp (pure JavaScript) and SVGs are rasterized with resvg compiled to WebAssembly, so books on Hyperbook Cloud get their favicons from their logo now.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**markdown**: Element runtimes a host serves itself (Hyperbook Cloud's shared assets under `/_hyperbook/assets/<version>/`) load again on preview and published pages. Their root-relative addresses were buried under the directive's assets folder and 404'd.

:::

::::

## v0.118.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**archive**: The `archive` directive gained an `include` attribute for pulling extra files or folders into the zipped archive at build time, without symbolic links: `:::archive[Projekt: Spielwerkstatt]{name="spielwerkstatt" include="/book/projekte/spielwerkstatt/assets=assets"}`. Sources are book-root-relative, destinations are relative paths inside the zip, and both accept comma-separated lists. Missing sources or colliding destinations fail the build with an error naming the declaring page.

**cloud**: The editor has an AI writing assistant. It knows the hyperbook format, looks through the whole book with tools (`read_file`, `list_files`, `search_files`, `rename_file`, `read_docs` with local, vendored documentation), and proposes new files, edits and deletions — every proposal is a git diff the teacher accepts or denies, file by file. The panel is a chat with a model picker, conversation history, and answers rendered as Markdown. Any OpenAI-compatible provider works (Mistral, Ollama, OpenAI, Anthropic, OpenRouter, LM Studio, vLLM); admins can switch the assistant off per teacher and set quotas.

**cloud**: The AI assistant meters usage in tokens and enforces a weekly credit quota (`ai_tokens_per_week`, alongside the per-day request quota). Model costs are entered as provider prices (€/M tokens) in the instance settings with a configurable credit value and a "Fetch prices" button; prompt caching is used and cached tokens count at their own, lower weight. The editor's model picker sorts by cost and shows a credits bar with the refill date.

**cloud**: Books can be worked on locally with git: `git clone https://git@<admin host>/api/books/<id>/git`, edit, `git push` to `main`. Pushes are served by git smart HTTP with per-book tokens, restricted to a single `main` branch and the storage quota by a pre-receive hook. Publishing is recorded as version tags (`v1`, `v2`, … plus a moving `published` tag) and the live site can be rolled back to a tag. Editor saves keep their conflict semantics against pushes.

**cloud**: Blockflow projects get visual editors: a `.sb3` file opens in blockflow's embed editor and a `.blockflow` file in the embed generator (blockflow v0.2.0 runtime, served under `/blockflow/*`), and "Edit visually" now also works on `::blockflow-player` and `::::blockflow-editor`.

**cloud**: The front address of an instance shows a landing page introducing the three ways to run Hyperbook — hosted on hyperbook.cloud, self-hosted with Docker, or as a static site — and admins can turn it off (`landingPage`). Hyperbook Cloud now speaks English and German, following the user's choice, the instance default or the browser.

**hyperbook**: Hyperbook Cloud no longer copies the element runtimes (Pyodide, Excalidraw, GeoGebra, … — about 500 MB together) into every build of every book. They are extracted once per Hyperbook version and served at `/_hyperbook/assets/<version>/` with a year of immutable caching; admins choose per element whether books load its runtime from the instance or the public CDN. Other hosts get the same mechanism through `HYPERBOOK_SHARED_ASSETS_BASE`.

**online-ide, sqlide**: Both IDEs now read `::file{path="…" src="…"}` like the other IDEs. The Online IDE links the source so images and other files its Java code opens work as before; the SQL IDE reads the source at build time and shows an `.sql` file as another editor tab and a Markdown file as a hint.

:::

:::tab{title="Improved :+1:" id="improved"}

**bitflow**: Update to 0.4.1 (from 0.3.1). The editor's zoom buttons, minimap and edges follow the host's light/dark theme, and bitflow uses the book's body font and brand colours.

**markdown**: Relative paths now work in every directive's file attributes, resolved from the page's folder like links: `::kirimoto{model}`, `::embed{src}`, tile icons, learning map videos and the inlined files of `::learningmap`, `::bitflow`, `::jmp` and the IDEs' `::file` all resolve `./` and `../` from the page's folder — and never from outside the book.

**cloud**: The editor highlights more file types (Java, Python, SQL, Typst, `jsx`/`tsx`/`cjs`, `htm`/`xhtml`, and Typst code blocks inside pages), and code files use the theme's syntax colours in dark mode too. Builds mark the checkout as the book's project root, so the `rfile`/`rbase64` helpers find the book's root files in the cloud.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**markdown**: The Online IDE runtime download no longer pins a stale release; builds download the version declared in `ide-releases.json`. The VS Code preview now renders pages through the same single-page builders as `hyperbook render`, so it shows exactly what a build produces.

:::

::::

## v0.117.1

::::tabs

:::tab{title="New :rocket:" id="new"}

**cloud**: The editor gets a quick-open popup (Ctrl/Cmd+P) to search the book's files, and a file tree that filters, unfolds the open file and moves files by dragging them into folders. A right-click menu offers new file, new folder, upload, download, cut, copy, paste, rename and delete.

**cloud**: The editor's settings menu offers font size, line numbers, spell check, a font choice (system monospace or GitHub's Monaspace Neon, Argon, Xenon, Radon, Krypton) and a line height (S/M/L); the choices are kept in the browser. Spell check uses Hunspell via Typo.js with a per-book dictionary, is aware of code, frontmatter and directive syntax, and offers corrections on right-click. A right-click in the editor opens its own context menu instead of the browser's.

**cloud**: The editor's panes — file list, editor, preview — are resizable by dragging their borders or with the arrow keys; double-click restores the default. The chosen widths are remembered per browser.

**cloud**: The page settings and book settings popups are structured into groups in two columns, the frontmatter bar sits flush with the editor, and page settings can remove a page's jumps (`prev: null` / `next: null`). The branding section has an upload button that puts an image into the public folder and selects it as the logo.

:::

:::tab{title="Improved :+1:" id="improved"}

**cloud**: Every part of a book's page is a card of its own, arranged in a grid; the navigation is slimmer and the delete card is tinted as the danger it is. The sidebar fills the window height with "Power your Hyperbook" and the version at its foot, narrow screens get it as a drawer, and a toggle switches between light and dark mode. The editor keeps up with typing on long pages and its preview updates without flickering.

**cloud**: The editor's preview pane shows the whole page — header, navigation and footer — like readers will see it, through the new `standalone=false` URL parameter. Renaming or moving a file now updates the links to it, including relative ones, without doubling `#fragment`s. Uploading a book as a zip shows a progress bar, and links an upload leaves out (symlinks) are listed in the build's log, which can be downloaded.

**markdown**: Relative paths work in every directive's file attributes, resolved from the page's folder like links.

:::

::::

## v0.117.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**hyperbook**: `hyperbook render` renders single pages on request (JSON lines on stdin) without a full build, for editors that preview a page while it is written. Hyperbook Cloud uses it: the editor's preview shows the open page with its unsaved text as you type, and saving no longer builds the book. The editor also completes elements and their attributes, highlights them, links to their documentation, checks them, and edits a page's frontmatter as a form.

:::

:::tab{title="Improved :+1:" id="improved"}

**cloud**: The sidebar shows which version of Hyperbook Cloud runs — its version, the build number and the commit it was built from. The build's "Website" link is now "Download" and names the archive `<slug>.zip`. The light/dark choice applies from the first paint even under a Content-Security-Policy, and the editor's preview follows the chosen theme.

:::

::::

## v0.116.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**cloud**: Books connect to the new Hyperbook Cloud. A book the platform hosts gets `"cloud": { "sameOrigin": true }` and logs students in with a cookie on its own address; a book hosted elsewhere sets `cloud.url` to its address on the platform and uses a token. The login form has a "shared device" option, a scanned QR code logs a student in directly, and a teacher's read-only view of a student's work is recognized from the platform's session. A refused save (403) no longer logs the student out.

:::

:::tab{title="Breaking :warning:" id="breaking"}

**cloud**: The API of the previous, retired cloud server is no longer supported.

:::

:::tab{title="Improved :+1:" id="improved"}

**hyperbook**: `hyperbook build` runs under Node's permission model with access to just the book and the CLI, and the `language` setting only loads a search stemmer when it is a bare language code such as `de`.

**markdown**: Update learningmap (0.7.1) and struktolab (0.6.2). Struktolab keeps the indented lines under a line it does not recognise instead of dropping them, and translates its editor's menus.

:::

::::

## v0.115.2

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**online-ide**: Update the Online IDE runtime to build 41: Scratch for Java code blocks run on the Scratch for Java 7.1.0 runtime (`TiledMap.spawn` takes the sprite classes to make, `File`'s XML methods are gone), the catalogs are synchronized with 7.1.0, and "Open in Scratch for Java Studio" saves a project as a `.scratch4j` file that Studio opens with a double-click.

:::

::::

## v0.115.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**online-ide**: Update the Online IDE runtime to build 39: Scratch for Java code blocks run on the Scratch for Java 7.0 runtime (graphics aligned with the new renderer, the 7.0 shader format, stage transitions that build their stage lazily), and the catalogs are synchronized with 7.0.0.

:::

::::

## v0.115.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**ides**: The IDEs (PyIDE, Web IDE, p5, OpenSCAD and Typst) share one editor with
several files. A code block without `file="…"` is the main file; further files get
a name with `file="…"` and show up as tabs. `::file{path src}` adds files from the
book, such as data files, images, meshes or (with `font`) Typst fonts. Files can be
`readonly` or `hidden`. `files="create,upload,rename,delete"` (or `open` for all)
decides what readers may do with files in every IDE, and clicking a binary file's
tab shows a preview of images, audio, video, PDFs, fonts and 3D models (STL, OBJ).
The download button saves all files as a ZIP. All five IDEs share one layout:
output and editor side by side at the same width, stacked on small screens.

**pyide**: The main file can import the other files, and programs can open data
files. **Test** shows a report: how many tests passed, and each test with its
status (passed, failed, error) and what it printed. A failed `assert`, or a printed
line starting with `Fail` or `Nicht bestanden`, fails a test.

**webide**: `index.html` links its CSS, JavaScript and images like on a web server,
and the page updates while you type.

**p5**: Further JavaScript files are loaded before the sketch. The editor completes
p5's functions, system variables and constants with their parameters and a short
description, and a vector's members after `v.`.

**openscad**: Models can `include` and `use` the other files; uploads show up as
files.

**typst**: Relative `#include`s work, and saving the document works again.

**ides**: p5, PyIDE's turtle and the Web IDE can compare a drawing or page with a
solution, like CSSBattle: with `compare` and a `role="solution"` file, the picture
to draw lies over the reader's own output, at the same size and place, and covers
it at first. A line divides the reader's drawing (left, "Yours") from the target
(right, "Target"); it moves to the middle after the first change and is dragged by
its handle or with a slider. The drawing is scored on every change, without a
button. A panel below shows the score, the target's colours to copy, and switches
between the split view, an overlay of the target and the differences; holding
**Target** shows all of it. A solved task is outlined in green. `pass` sets the
score that counts as solved. In the Web IDE, the page is shown in a frame of the
compared size: 400×300, or what `compare="WxH"` gives.

:::

:::tab{title="Breaking :warning:" id="breaking"}

**ides**: The old syntax is gone: `src="…"` on the directives, PyIDE's
```` ```python test ```` blocks (now `file="test_1.py" role="test" hidden`), the Web
IDE's fixed template and `html template` blocks, p5's `editor=true` (now
`mode="editor"`), and the `@file`, `@source` and `@font` lines of OpenSCAD and
Typst. Run `npx hyperbook migrate` to convert a book, snippets included. It also
pins the `id` of every IDE it changes, so readers keep the code they saved. Saved
code moves into a new store table the first time a reader opens the updated book;
nothing is lost. Web IDE code saved before is not carried over.

:::

::::

## v0.114.2

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**online-ide**: `@file` in an online-ide directive now hands each file to the
IDE in the form it expects, chosen by the file's extension. Images keep their
`image` type, other binaries and shaders (`.frag`, `.vert`, `.glsl`) become
`asset`, and text files such as `.json` reach the IDE as plain text workspace
files instead of a data URL, so a program reading them sees the file's content
and not base64 data.

:::

::::

## v0.114.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**online-ide**: Update to v2.2.1-hyperbook.32. Shader assets (`.frag`, `.vert`
and `.glsl`) open as editable source with GLSL highlighting. Shader edits
survive browser reloads and are used on the next run instead of an older cached
shader.

:::

::::

## v0.114.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**pyide**: `import turtle` is now Python's own turtle module (from Python 3.14),
drawing on the canvas of the page. Turtle programs behave as they do with Python
installed on a computer. This fixes several bugs of the previous implementation:
lines drawn after a large `dot()` no longer disappear, `clear()` works reliably,
and functions registered with `onkey()`, `onscreenclick()` and `ontimer()` are
now called. New: `undo()`, `clone()`, `teleport()`, `onclick()`, `ondrag()` and
`onrelease()` on turtles, `begin_poly()`/`get_poly()`, `setworldcoordinates()`,
image shapes, Tk colour names such as `"SpringGreen2"`, and the `fill()` and
`no_animation()` context managers. In browsers that can pause Python (for
example Chrome and Edge), a program now runs in step with its drawing, so
`print()` and `input()` happen at the right moment.

**pyide**: Stop a running program without reloading the page. Stop now cancels
the program where it waits — in a game loop, at `input()`, or while the turtle
draws — so learners keep their place on the page, and pages no longer need the
`Cross-Origin-Embedder-Policy` and `Cross-Origin-Opener-Policy` headers for it.
Only a program that ignores the stop is ended by reloading the page; the page
then scrolls back to the same IDE and shows "Execution stopped." in its output.

:::

:::tab{title="Improved :+1:" id="improved"}

**pyide**: Show indentation guides in the editor. Thin vertical lines mark
where each indented block begins and ends, so learners can see which `if`, loop
or function a line belongs to. The guide of the block around the cursor is drawn
stronger, and the guides follow the indentation the code actually uses, so two
spaces, four spaces and tabs all line up.

:::

::::

## v0.113.5

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**online-ide**: Update to v2.2.1-hyperbook.31. Scratch for Java programs now
support library version 6.2.0 (including 6.0.0–6.1.3 compatibility), and
`SaveData` is persisted in IndexedDB.

:::

::::

## v0.113.4

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**multievent**: Make the text inputs bigger. On iPads, fields for short answers
were barely wider than a single character. Text and number inputs
(`{t{…}}`, `{T{…}}`, `{l{…}}`, `{L{…}}`, `{y{…}}`, `{Y{…}}`, `{z{…}}`, `{Z{…}}`)
are now at least three characters wide, number inputs get one extra character so
answers written differently from the solution still fit (e.g. `3.50` instead of
`3.5`), and the hangman input is wider as well.

:::

::::

## v0.113.3

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**bitflow**: Update to 0.3.1. Long flows with hint loops no longer freeze the
page while the progress line works out how many steps are left.

:::

::::

## v0.113.2

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**bitflow**: Update to 0.3.0. Maths in a flow's Markdown is typeset with KaTeX,
`task-math` accepts a decimal comma in comma locales such as German, and
`task-pixel-grid` can number its cells from 0.

:::

::::

## v0.113.1

::::tabs

:::tab{title="New :rocket:" id="new"}

**vscode**: New commands "Download Element Runtimes..." and "Download All
Element Runtimes" work like `hyperbook assets fetch` and
`hyperbook assets fetch --all`. The preview resolves element runtimes like a
Hyperbook build and shares the asset cache with the CLI. Runtimes that are not
downloaded yet load from their default CDN, and the preview offers to download
them.

:::

:::tab{title="Improved :+1:" id="improved"}

**markdown**: The npm package no longer includes the eight large element
runtimes; it keeps their integration scripts and styles. With `cdn: true`,
Blockflow now loads from `blockflow.openpatch.org` and Excalidraw from its own
packages on UNPKG. OpenSCAD, Online IDE and SQL IDE use independent, pinned
releases on `cdn.openpatch.org`, verified by Hyperbook before publishing a
release.

**pyide**: Pyodide now loads from its versioned jsDelivr CDN by default, because
its full local distribution is very large. Set `elements.pyide.cdn` to `false`
for self-hosted and offline books, and prefetch the runtime before an offline
build.

:::

::::

## v0.113.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**blockflow**: Bundle Blockflow 0.1.1 with Hyperbook and the VS Code extension.
Editor and player directives load a shared local bundle, which is copied into
generated books only when Blockflow is used.

**hyperbook.json**: Per-element `cdn` settings under `elements` for Blockflow,
Online IDE, SQL IDE, Excalidraw, OpenSCAD, GeoGebra, PyIDE and Typst. Set
`cdn: true` to use the default versioned CDN, or provide an HTTP(S) base URL
for custom hosting. Local assets remain the default.

:::

:::tab{title="Improved :+1:" id="improved"}

**cli**: Element runtimes are downloaded when a build first uses them instead of
being included in the CLI package. Verified bundles are cached across builds,
`hyperbook assets fetch` and `hyperbook assets fetch --all` prefetch them, and
`--offline` was added to build and dev. GeoGebra's Math Apps bundle, Pyodide's
runtime and vendored packages, Typst's compiler, renderer and standard fonts,
and OpenSCAD's optional libraries and fonts are served locally in exported
books.

**pyide**: Update Pyodide to 314.0.7 (Python 3.14). Cancelled turtle numeric
input adapts to Pyodide's current JavaScript-to-Python conversions.

**typst**: Update the browser packages to 0.7.0.

**openscad**: Update to the 2026.10.08 WebAssembly snapshot.

:::

::::

## v0.112.2

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**online-ide**: Update to v2.2.1-hyperbook.28. Adds the "Zeichnen mit Java"
class library (`libraries="zeichnen"`), `import static`, `java.util.Scanner` on
`System.in` and `java.util.*` imports.

:::

::::

## v0.112.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**online-ide**: Update to v2.2.1-hyperbook.27. Project ZIPs exported for Scratch
for Java Studio now include assets loaded from next to the page, not only the
files handed over with `@file`.

:::

::::

## v0.112.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**online-ide**: Update to v2.2.1-hyperbook.26. Export and import portable project
ZIPs to continue a browser project in Scratch for Java Studio, including images,
sounds and teaching checks. Scratch for Java 5.8.0 support includes the cat
atlas, clone lifecycle, variable monitors, pause, stepping and game speed.

:::

::::

## v0.111.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**archive**: Symbolic links inside an archive folder are followed. The zip contains the files a link points to, so an archive can share a folder with the book without a second copy.

:::

::::

## v0.111.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**online-ide**: Relative paths in a program, such as `addCostume("hero", "assets/hero.png")`, start from the folder of the page's Markdown file, as they start from the project folder on the desktop. With an `assets` folder next to the page, the same program runs in the book and in a desktop Java IDE.

:::

:::tab{title="Improved :+1:" id="improved"}

**online-ide**: Update to version 23.

:::

::::

## v0.110.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**online-ide**: The new attribute `outputWidth` (for example `outputWidth="60%"`) sets the width of the output panel next to the editor. It can also be set for the whole book under `elements.onlineide.outputWidth`.

:::

:::tab{title="Improved :+1:" id="improved"}

**online-ide**: Update to version 22. `Window.useTextureSampling(TextureSampling.POINT)` keeps scaled-up pixel art sharp in Scratch for Java, and sprite sheets and animations can be loaded from a URL.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**online-ide**: The NRW classes `Graph`, `Edge` and `BinarySearchTree` can be used: `new Graph()` no longer returns `null`, `Edge` takes its two vertices and weight, and a class implementing `ComparableContent` is accepted as content of a `BinarySearchTree`.

:::

::::

## v0.109.4

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**online-ide*: Update to latest version 21.

:::

::::

## v0.109.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

**snippets**: Dollar signs inside a snippet no longer corrupt the page. The rendered snippet was inserted as a replacement string, so JavaScript expanded `` $` ``, `$&`, `$'` and `$$` as special patterns. A task that mentioned a lone `` `$` `` — natural in a spreadsheet lesson about `$B2` — got everything before the snippet pasted into it again, which showed up as blocks nested inside each other. Snippet content, including variables like `price="$$5"`, is now inserted exactly as written.

:::

::::

## v0.109.1

::::tabs

:::tab{title="New :rocket:" id="new"}

**online-ide**: Images can now be uploaded directly to the online IDE.

:::

::::

## v0.108.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**passwordlist**: Password lists can now be generated from protected solution
blocks. They support navigation order, grouping by learning path and page,
collapsible sections, entry counts, configurable columns, and task labels
inferred from `#aufgabe` snippets or headings. Use `name="…"` on `protect`
when a block needs an explicit label.

:::

::::

## v0.107.10

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**online-ide*: Update to latest version 19.

:::

::::

## v0.107.8

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

**dev**: A build failure no longer takes the dev server down with it. `hyperbook dev` used to exit when the initial build threw, so you fixed the file against a dead port and started over. The server now starts anyway, prints the failure and serves it: routes the broken build never wrote answer with an error page, pages still standing from an earlier build get the error overlay as soon as they connect, and the save that fixes the problem rebuilds and reloads everything. A first build that failed also no longer pins the session to full rebuilds — incremental mode takes over once a build succeeds.

**dev**: A page whose frontmatter is not valid YAML now names the file and the line. The parser's own complaint — "incomplete explicit mapping pair; a key node is missed" — used to arrive with no hint at which of a few hundred pages it came from. It now comes with `path:line:column`, the offending line with a caret under it, and, for the mistake that causes most of these, the quoted form that fixes it: `title: "Text als Daten: Tokenisierung"`.

:::

::::

## v0.107.7

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**turtle**: `speed()` now animates the way CPython's `turtle` does. The turtle used to jump a whole command at a time, with `speed()` only changing the pause between commands — a single `forward(200)` arrived at its destination in one step no matter how slow you set it, and `speed(11)` snapped to instant. Moves and turns are now split into sub-steps, so the line visibly crawls along its path and lower speeds really do draw more slowly, while higher speeds cover the same distance in fewer, larger steps. Animated turns take the shorter way round for `setheading()` and `home()`, so after `left(270)` a `setheading(0)` sweeps 90° counter-clockwise; `left()` and `right()` still sweep the exact angle they are given, so `left(360)` is a full revolution.

`delay()` and `tracer()` control the drawing pace on their own again instead of being overwritten by `speed()`, and the default delay is now CPython's 10 ms rather than 80 ms. Existing books will draw noticeably faster at the default `speed(3)` where they use many short moves; long moves keep a comparable overall pace.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**store**: Fix importing JSON exports created by older Hyperbook versions. The import now accepts exports with different Dexie database versions and missing tables, and re-applies data migrations (bookmark label format, password field rename) to imported rows.

:::

::::

## v0.107.6

::::tabs{id="v0-107-6"}

:::tab{title="Improved :+1:" id="improved"}

**jmp**: Update java memory playground to the latest version

:::

::::

## v0.107.5

::::tabs{id="v0-107-5"}

:::tab{title="Improved :+1:" id="improved"}

**jmp**: Update java memory playground to the latest version

:::

::::

## v0.107.4

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**dev**: File watching uses native filesystem events instead of polling every 600ms, so changes are picked up immediately and an idle dev server no longer spins the CPU. On network filesystems where those events do not fire — Docker volumes, WSL2, NFS — set `HYPERBOOK_POLLING=1` to restore polling. Pages affected by one change are also rebuilt concurrently.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**dev**: A hyperlibrary now watches the books inside it, not just its own `hyperlibrary.json`, and a folder such as `snippets/` created while the server is running is picked up too. `hyperbook dev` waits for the watcher's first scan before reporting that it is running, so an edit made in the first moments after startup is no longer missed, and when one file in a batch fails to build the rest of the batch is no longer left stale until touched again.

**dev**: Swapping a page's content in place instead of reloading is now limited to pages with no directives on them, which is the only case it was ever sound for. A page carrying a mermaid diagram, a directive used on it for the first time, or the data blocks that online-ide, sql-ide and protect rely on falls back to a real reload now, as does a page whose structure changed. Plain prose still swaps, keeping scroll position and page state. The rebuild button no longer spins forever after a swap.

**dev**: Live reload connects to the page's own origin rather than `localhost`, so it works when a book is opened from another device or through a proxy.

:::

::::

## v0.107.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

**pyide**: A pygame script's canvas takes its size from `pygame.display.set_mode`. It had kept the HTML default of 300x150 whatever size you asked for, clipping every frame to the top-left corner of the game, while pygame itself reported the size you requested. Turtle scripts are unaffected.

:::

::::

## v0.107.2

::::tabs

:::tab{title="New :rocket:" id="new"}

**bitflow**: A new `::bitflow{src="quiz.json"}` element embeds a [bitflow](https://bitflow.openpatch.org) assessment. The flow is read from the file while your book is built and inlined into the page, so a built book opens an assessment without a network and a missing or malformed file is reported as a build warning rather than by a reader looking at a blank space. Answers are saved as the reader goes and restored on their next visit, and a button starts a fresh attempt. Only the learner-facing flow is embedded — bitflow's authoring canvas is not part of a book — and a flow downloads only the task types it actually uses.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**jmp**: The Java Memory Playground's stylesheet no longer escapes the playground. Its `.sidebar` rule resized the book's own navigation on every page carrying a `::jmp`.

:::

::::

## v0.107.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**struktolab**: Update struktolab to newest version.

:::

::::

## v0.107.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**jmp**: A new `::jmp{src="memory.jmp"}` element embeds the [Java Memory Playground](https://jmp.openpatch.org) — a diagram of the stack and the heap that a reader can take apart and rebuild. It reads a `.jmp` file, the same JSON the playground shares in a link, and the playground's display options can be overridden per embed, so `::jmp{src="memory.jmp" hide-sidebar disable-garbage-collector}` turns the same file into a figure to look at rather than a canvas to work on. What a reader builds is kept as they work, without them having to press Save, and a button in the corner puts your diagram back.

:::

::::

## v0.106.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**check**: A new `hyperbook check` command validates a book without building it: links and images that point at nothing, two pages claiming the same `permaid`, and unknown options in `hyperbook.json`. It exits with an error, so it can run in CI ahead of `hyperbook build`.

**print**: Books can be printed. A chapter now prints in full instead of on a single sheet — navigation and buttons are dropped, collapsed sections and every tab of a tab group are opened, dark mode is not carried onto paper, and answers typed into a `::textinput` print in full.

:::

:::tab{title="Improved :+1:" id="improved"}

**search**: Pages load a great deal faster, because the search index is fetched the first time someone searches instead of on every page view — on this documentation that is 284 KB of JavaScript per page instead of 3.1 MB. Search also runs as you type now, and `/` opens it from anywhere.

**diagnostics**: Mistakes in your markdown, such as writing `::alert` with two colons instead of three, are now reported with their file and line: during `hyperbook build`, in `hyperbook dev` (in the terminal and as an overlay in the browser), and as squiggles in the VS Code preview.

**directives**: `geogebra`, `struktolab`, `p5` and the code editors `pyide`, `webide`, `typst` and `openscad` accept either a body or an attribute — an editor with no body is how you set a blank exercise. `archive` and `download` work inside a sentence as well as on their own. Each of these used to reject one of the two forms.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**textinput and other interactive elements**: Editing a page no longer wipes what readers have written into it. Ids are derived from the element itself instead of its position in the file, and books built with an earlier version are migrated the first time a reader opens them. Two elements on a page that are written exactly alike still cannot be told apart, so the build now warns about them and asks you to give each an `id`.

**accessibility**: A book with no `language` set was announced as Spanish by screen readers, and the search field had no placeholder and no label.

**hyperbook.json**: A syntax error now names the line it is on, instead of only reporting `Missing or invalid hyperbook.json/hyperlibray.json`.

**dev**: `hyperbook dev -p 3000` moves to the next free port when 3000 is taken, rather than to 30001. The notice telling you a new version of Hyperbook is available appears again.

:::

::::

## v0.105.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**protect**: Protected content is really protected now. It is encrypted while your book is built, with a key derived from the password, and the browser decrypts it once a reader enters that password. Until now both the content and the password sat in the page, readable by anyone who viewed its source. Blocks can be nested: the inner one is encrypted first, so an outer password opens only the outer layer.

**protect**: A whole page or a whole section can be protected, by putting `protect` in its frontmatter instead of wrapping the content in a block. A section passes it down to every page and subsection inside it, so pages you add to the folder later are covered automatically. One password opens the whole section — readers enter it once, not on every page. Protected entries stay in the navigation and get a lock next to their name.

**passwords**: Passwords can live in a `passwords.json` next to your `hyperbook.json` and be used by name, with `use="chapter-3"` on a protect block or `protect: chapter-3` in frontmatter. You then change a password in one place, and the file can stay out of your repository: the values can come from `HYPERBOOK_PASSWORDS_FILE`, `HYPERBOOK_PASSWORDS` or `HYPERBOOK_PASSWORD_<KEY>` instead. A name with no value stops the build rather than falling back to an empty password.

**passwords**: A new `hyperbook passwords` command shows every password a book uses and where. `list` prints them, `init` writes the registry and can generate the passwords for you, and `check` fails when a name has no value — useful in CI before `hyperbook build`.

**passwordlist**: A new element puts that same overview on a page, for a teacher's copy of the book. It can be narrowed to the current page, the current section or a pattern. Read the warning in its documentation first: it prints passwords into the built page.

:::

:::tab{title="Improved :+1:" id="improved"}

**protect**: Unlocking is now an explicit step — an Unlock button, or Enter — and a wrong password says so.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**protect**: Protected content no longer reaches the search index, where it was stored as full text and readable without any password. It is also kept out of `llms.txt`, and headings inside a protected block no longer appear in the table of contents.

**emoji**: Emoji shortcodes no longer fall back to the reader's own emoji font when you use the `twemoji` style, which made a page mix two emoji styles. 616 of the 1913 shortcodes were affected, among them flags, keycaps and emoji like `:comet:`, `:asterisk:` and `:airplane:`. The names are unchanged, so nothing you have written needs to change.

:::

::::

## v0.105.0

::::tabs{id="v0-104-3"}

:::tab{title="New :rocket:" id="new"}

**protect**: Protected content is really protected now. It is encrypted while your book is built, with a key derived from the password, and the browser decrypts it once a reader enters that password. Neither the content nor the password is in the page any more — before, both were, and anyone could read them from the page source. Blocks can be nested: the inner one is encrypted first, so an outer password opens only the outer layer.

**protect**: A whole page or a whole section can be protected, by putting `protect` in its frontmatter instead of wrapping the content in a block. A section passes it down to every page and subsection inside it, so pages you add to the folder later are covered without you having to remember. One password opens the whole section — readers enter it once, not on every page. Protected entries stay in the navigation and get a lock next to their name.

**passwords**: Passwords can live in a `passwords.json` next to your `hyperbook.json` and be used by name, with `:::protect{use="chapter-3"}` or `protect: chapter-3`. You then change a password in one place, and the file can stay out of your repository: the values can come from `HYPERBOOK_PASSWORDS_FILE`, `HYPERBOOK_PASSWORDS` or `HYPERBOOK_PASSWORD_<KEY>` instead. A name with no value stops the build rather than falling back to an empty password.

**passwords**: A new `hyperbook passwords` command shows every password a book uses and where. `list` prints them, `init` writes the registry and can generate the passwords for you, and `check` fails when a name has no value — useful in CI before `hyperbook build`.

**passwordlist**: A new element puts that same overview on a page, for a teacher's copy of the book. It can be narrowed to the current page, the current section or a pattern. Read the warning in its documentation first: it prints passwords into the built page.

:::

:::tab{title="Improved :+1:" id="improved"}

**protect**: Unlocking is now an explicit step — an Unlock button, or Enter — and a wrong password says so. Deriving the key from the password takes a moment, which is what makes guessing passwords expensive, so it can no longer happen on every keystroke.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**protect**: Protected content no longer reaches the search index. The index stores the full text of everything it covers, so until now the content of every protected block was sitting in `search.js`, readable without any password. It is also kept out of `llms.txt`, and headings inside a protected block no longer appear in the table of contents.

**emoji**: Emoji shortcodes no longer fall back to the reader's own emoji font when you use the `twemoji` style. 616 of the 1913 shortcodes did, so a page mixed two different emoji styles — flags, keycaps and emoji like `:comet:`, `:asterisk:` and `:airplane:` were all affected. Every shortcode now has a Twemoji image. The names are unchanged, so nothing you have written needs to change.

**online-ide**: Update online-ide to newest version.

:::

::::

## v0.104.2

::::tabs{id="v0-104-2"}

:::tab{title="Fixed :bug:" id="fixed"}

**online-ide**: Update online-ide to newest version.

:::

::::

## v0.104.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

**webide**: The preview no longer cuts off the bottom of its content. It overhung its box by about 40 pixels, whatever `height` you set on the block, and scrolling did not reach the clipped part.

:::

::::

## v0.104.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**dependencies**: All dependencies are updated to their latest versions. Among them Shiki 4 for syntax highlighting, Mermaid 11.16, three.js 0.185, p5 2.3, Excalidraw 0.18.1 and React 19.2. The rendered output of your book stays the same.

**hyperbook-studio**: The extension now requires VS Code 1.125.0 or newer.

:::

::::

## v0.103.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**online-ide**, **sql-ide**: Both editors take their theme from the book's dark mode toggle and follow it when a reader flips it.

:::

:::tab{title="Improved :+1:" id="improved"}

**online-ide**: The IDE's own fullscreen buttons are shown instead of the separate button below it. Escape leaves fullscreen again.

:::

::::

## v0.102.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**online-ide**: Update online-ide to newest version.

:::

::::

## v0.102.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**navigation**: A section can sit between two pages, and a page can sit after a section. This works at every level, so a subsection can sit between two pages of its section. The `index` of a page and the `index` of a section are one order now, instead of pages always coming first. Without an `index` nothing moves: pages still come before sections.

:::

:::tab{title="Improved :+1:" id="improved"}

**navigation**: The pages of a section are indented, so they read as belonging to it when a page of the level above follows them.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**shell**: The search and table of contents drawers no longer flash over the page for a moment while it loads.

**shell**: Pages paint sooner. The script that loads the light and dark stylesheets is part of the page now, instead of a file that had to be fetched before anything could be drawn.

:::

::::

## v0.101.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**emoji**: Emojis can be rendered as images, so they look the same on every platform instead of being drawn with the emoji font of the reader's operating system. Set `elements.emoji.style` to `twemoji` in your `hyperbook.json`. Only the emojis your book uses end up in your build.

:::

:::tab{title="Improved :+1:" id="improved"}

**bookmarks**: The bookmark icon is drawn by the stylesheet instead of being an emoji. It looks the same everywhere, takes the color of its heading, and a saved bookmark shows a filled icon.

**bookmarks**: An entry in the bookmark list shows the same emojis as the heading it points at. If you call `hyperbook.ui.toggleBookmark` yourself, it no longer takes a label.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**markdown**: `mailto:` and `tel:` links in your content kept the base path of the book in front of them, so `[Write us](mailto:hi@example.org)` became `/mailto:hi@example.org`.

**bookmarks**: A heading that contains a quote or a backslash can be bookmarked again.

:::

::::

## v0.100.5
::::tabs

:::tab{title="Improved :+1:" id="improved"}

- onlineide: Update to support java 25 syntax.

:::

::::

## v0.100.4

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**cloud**: The sync indicator tells its states apart by shape, not only by color — "unsynced" and "synced" used to be the same icon in a different shade, and so were indistinguishable for red-green color blind readers. The toolbar button now also carries the current state as its accessible name, and the status line is announced when it changes.

**cloud**: States you can act on are surfaced outside the user drawer. A failed save, being offline, or a merge with another session now appear in a notice at the bottom of the page — with a retry button for a failed save, and a count of how much is still waiting while offline. Successful saves stay silent.

**cloud**: A sync conflict explains itself before reloading. The page still has to reload so interactive elements pick up the merged state, but it is announced first, with a **Reload now** button, instead of happening without warning.

**cloud**: The status line reports how long ago the last save landed.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**cloud**: Work synced up but never came back down whenever the server held events but no snapshot yet — on a second device, after clearing browser data, or during a conflict merge. The failure was silent.

**cloud**: A sync conflict no longer discards local work. Pending changes are replayed on top of the server state before the page reloads.

**cloud**: Changes made offline are no longer lost on reconnect, and closing the tab no longer loses the last few seconds of work. Saves are debounced by up to two seconds, and were previously not sent when the page went away.

**cloud**: Two hyperbooks served from the same domain no longer share one sync counter, which put both into a permanent conflict loop.

**cloud**: Bookmarks, online IDE scripts and SQL IDE databases sync correctly. They are not keyed by `id`, and updates and deletes against them silently missed.

**cloud**: Replaying the same events twice no longer duplicates rows, and updates to nested fields (such as a saved zoom level) are no longer dropped.

**cloud**: Cursor position, scroll offset and window size are no longer uploaded, so one device no longer pulls another's scroll position.

**cloud**: A change the server rejects is dropped instead of being retried forever, which used to block every later change behind it.

:::

::::

## v0.100.2

::::tabs
:::tab{title="Improved :+1:" id="improved"}

- onlineide: Update to the latest version. It fixes some bugs in the scratch implementation.

:::
::::

## v0.100.1

::::tabs
:::tab{title="Improved :+1:" id="improved"}

- onlineide: Update to the latest version. It now supports scratch-for-java programs. 

:::
::::

## v0.100.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**pyide**: The editor now autocompletes the `turtle` module. Every function it provides is offered with its signature and a short description, both for `from turtle import *` and for member access on `turtle`, a `Turtle()` or a `Screen()`. Suggestions only appear once a script imports turtle, and never inside comments or strings.

**turtle**: The module gained the screen and turtle functions it was missing:

- Program flow: `done`, `mainloop`, `exitonclick`, `bye`, `Screen`, `getscreen`
- Drawing control: `tracer`, `update`, `delay`, `undo`, `setundobuffer`, `undobufferentries`
- Stamps: `stamp`, `clearstamp`, `clearstamps`
- Geometry and angles: `distance`, `mode` (standard and logo), `degrees`, `radians`, `filling`
- Cursor: `shapesize`/`turtlesize`, `tilt`, `tiltangle`, `settiltangle`, `register_shape`/`addshape`
- Screen: `setup`, `title`, `clearscreen`, `resetscreen`, `window_width`, `window_height`
- Interaction: `numinput`, `textinput`, `listen`, `onkey`, `onkeypress`, `onkeyrelease`, `onclick`, `onscreenclick`, `ontimer`

`tracer(0)` also skips the animation queue, so the usual "draw everything, then `update()`" pattern is fast instead of appearing to hang.

:::

:::tab{title="Improved :+1:" id="improved"}

**pyide**: `input()` no longer freezes the page. Python runs on the browser's main thread, so the old `window.prompt()` blocked it — everything a script had drawn stayed invisible until the program finished. Input is now read from a field in the output panel while Python is suspended, so the canvas keeps painting and queued turtle animation keeps draining while a script waits. This needs WebAssembly JSPI (Chrome and Edge 137+); other browsers keep the previous dialog.

```python
from turtle import *

# The board is now visible while the program asks.
for i in range(12):
    dot(40)
    forward(50)
karte = int(input("Which card? "))
```

The output panel reads like a terminal too: the prompt, the answer that was typed, then a newline.

**turtle**: `turtle.numinput()` and `turtle.textinput()` use the same field, and follow CPython in asking again when the answer is not a number or falls outside `minval`/`maxval`.

**navigation**: A section that links to its own page is now easy to tell apart from one that only expands. Sections with an empty `index.md` are set in italics, and the title of a section that has its own page underlines on hover to show that it is a link. Subsections are judged on their own content, not on their parent's. The highlight for the section you are currently on works again.

**dev**: `hyperbook dev` now knows which files each page pulls in, so saving a file rebuilds exactly the pages that used it. Editing a script referenced by a directive's `src=` attribute used to reload the browser without rebuilding the page, which brought back the old content; a file under `book/` did nothing at all. Snippets and templates now rebuild only the pages that include them rather than the whole book. Renaming a page also refreshes the navigation everywhere instead of only on the page you edited, and the search index no longer goes stale between full builds.

**pyide**, **p5**, **openscad**, **webide**, **typst**, **abc-music**: The reset, copy, download and fullscreen buttons in the editor toolbar are now icons instead of written labels, which wrapped onto several lines in languages with long words. The wording becomes the tooltip, and is still announced by screen readers.

Directive icons are now drawn as SVG throughout — the download icons in **download** and **archive**, the lock in **protect**, typst's add-file button and the expand arrows on the binary-file sections. Typst's two download buttons are told apart by their icons: a box for the whole project, a document for the PDF. They follow the light and dark themes, and the fullscreen button no longer renders as an empty box on systems whose fonts lack `⛶`.

:::

:::tab{title="Fixed :bug:" id="fixed"}

- **turtle**: `begin_fill()` and `end_fill()` drew nothing. Every vertex of the fill collapsed onto the turtle's final position, and fills painted over the lines drawn during them instead of underneath.
- **turtle**: Reading a pen setting destroyed it — `pensize()`, `pencolor()`, `fillcolor()`, `color()` and `speed()` without arguments reset the pen instead of returning the current value.
- **turtle**: `clear()` called during a fill left the turtle unable to fill for the rest of the program, and also reset the pen width. `speed()` carried over into the next run of a program.
- **turtle**: `circle()` ignored its `extent` argument, so arcs were impossible. The signature is now `circle(radius, extent=None, steps=None)`, and a negative radius curves to the right.
- **turtle**: `pencolor(r, g, b)` and `color(r, g, b)` produced black, and `speed("slowest")` and the other named speeds selected the fastest setting.
- **turtle**: The turtle cursor ignored `fillcolor`, `towards()` rejected a coordinate pair, and `shape()` silently ignored an unknown shape name instead of raising.

:::

::::

## v0.99.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- **openscad**: Fix 3MF export to split geometry into separate objects by color, enabling proper multicolor prints in slicers like BambuStudio and PrusaSlicer.

:::

::::


## v0.99.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**links**: Links now support extensions:

• `[Hallo](./hallo.md)` → resolves to /hallo
• `[Hallo](./hallo)` → resolves to /hallo
• `[Template](./template.md.hbs)` → resolves to /template
• `[Data](./data.md.json)` → resolves to /data
• `[Config](./config.md.yml)` → resolves to /config

**Kiri:Moto**: Embed the browser-based 3D slicer [Kiri:Moto](https://grid.space/kiri) in any hyperbook page using the new `::kirimoto` directive.

```md
::kirimoto{mode="FDM" settings="1qzciqo/3"}
```

Supported attributes: `height`, `mode`, `model`, `workspace`, `settings`. Global defaults for `height` and `settings` can be configured in `hyperbook.json`:

```json
{
  "elements": {
    "kirimoto": {
      "height": "700px",
      "settings": "13b1vam/1"
    }
  }
}
```

:::

::::

## v0.98.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- **openscad**: Fix unclear error messages — empty files no longer show `[object Object]`, and line numbers in parser errors are now correctly adjusted to match the user's code.

:::

::::

## v0.98.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- **openscad**: Fix axes in openscad to match the standard OpenSCAD orientation (X right, Y forward, Z up) instead of the previous incorrect orientation.

:::

::::

## v0.98.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- **openscad**: Add gizmo and grid for better navigation in 3d space.

:::

::::

## v0.97.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- **openscad**: Add binary file support.

:::

::::

## v0.96.3

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- **openscad**: Update to newest version 2026-06-08.

:::

::::

## v0.96.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- **pyide**: `show_animation()` now correctly displays animated GIFs — previously, rendering pytamaro output to a canvas element would only show the first frame. Pytamaro output (including `show_graphic()` and `show_animation()`) always renders to the output panel as an image. The `canvas` attribute is no longer needed for pytamaro.

:::

::::

## v0.96.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- **pyide**: Fix MutationObserver check (`node.type` → `node.nodeType`) so dynamically added pyide elements are correctly initialized
- **pyide**: Fix error traceback trimming — when `<exec>` is absent, the full traceback is now preserved instead of showing only the last line
- **pyide**: Remove duplicate `id="canvas"` HTML attribute on canvas elements (invalid when multiple canvas pyides exist on one page)
- **pyide**: Friendly Python error messages now use the page language instead of always loading English
- **pyide**: Pygame auto-wrap no longer injects redundant `import asyncio` / `import pygame` when already present in user code

:::

::::

## v0.96.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- **pyide**: Add `Turtle()` constructor support for creating multiple simultaneous turtles
- **pyide**: Add all standard turtle shapes: `arrow`, `turtle`, `classic`, `triangle`, `square`, `circle` (default: `classic`)
- **pyide**: Integrate friendly Python error messages via `@raspberrypifoundation/python-friendly-error-messages`

:::

:::tab{title="Improved :+1:" id="improved"}

- **pyide**: Default screen size is now 640×480
- **pyide**: Canvas wrapper now shows a checkered transparency pattern to distinguish canvas from page background
- **pyide**: Fix `js_svg_graphic` FFI for pytamaro 2.0.1 compatibility (`show_graphic`, `save_graphic_svg`)

:::

:::tab{title="Fixed :bug:" id="fixed"}

- **pyide**: Fix `write()` alignment — text no longer influences turtle position

:::

::::

## v0.95.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Show the Python `input()` prompt message in the browser dialog. When a script calls e.g. `input("Enter number: ")`, the prompt text is now displayed in the dialog instead of the generic "Input required:" message.

:::

::::

## v0.95.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Migrate all code editors (`webide`, `pyide`, `p5`, `typst`, `abc-music`) from Prism.js to **CodeMirror 6**, with syntax highlighting, GitHub Light/Dark themes, and proper bracket/indent handling.

:::

:::tab{title="Improved :+1:" id="improved"}

- Always show the OpenSCAD parameters panel.
- Support `/* [Tab Name] */` comment syntax to group OpenSCAD parameters into collapsible accordions. Parameters in `/* [Global] */` are shown outside any accordion, and accordion state is preserved across rebuilds.
- Parameter changes now auto-trigger a re-render of the OpenSCAD preview.
- Parameter changes are written back into the editor source code so code and form stay in sync.
- Editing OpenSCAD source code directly also triggers a re-render.

:::

::::

## v0.94.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Improve OpenSCAD rendering by running compile/render and parameter extraction inside a Web Worker so the page stays responsive.
- Improve OpenSCAD preview color handling using OFF-based parsing and grouped materials for face colors.
- Add STL/3MF download format selection for OpenSCAD.
- Add automatic 3MF export generation from indexed polyhedron data, including material and paint-color mapping.

:::

::::

## v0.93.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix text rendering in turtle library.

:::

::::

## v0.93.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Add turtle library to pyide, which mimicks the turtle library in python.
- Move pytamaro output to the canvas, which allows for better performance and more features like saving the output as an image.

:::

::::

## v0.92.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Add OpenSCAD element for rendering OpenSCAD code with interactive 3D viewer. [Learn more](/elements/codebude)

:::

::::

## v0.91.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix pyide editors not restoring saved code from the database when `code-input_load` fires before the restore handler is attached.

:::

::::

## v0.91.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- improve fullscreen mode for pyide, web ide, typst and p5
- add canvas rendering to pyide
- add graphical output to pyide

:::

::::

## v0.90.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Permaid files now use a lightweight HTML redirect instead of duplicating the full page content. This reduces build output size and build times while providing proper SEO via `<link rel="canonical">`.

:::

::::

## v0.89.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix protect directive not revealing content when wrapping tabs or other directives containing input elements.

:::

::::

## v0.89.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix issue where the base URL was not included in the SQLIDE database URL.

:::

::::

## v0.89.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Show version of the hyperbook in the console. This can be configured to "text" showing it under the Powered by Hyperbook text or "tooltip" showing it as a tooltip when hovering the Powered by Hyperbook text.

:::

:::tab{title="Fixed :bug:" id="fixed"}

- Show reuse button in h5p elements.

:::

::::

## v0.88.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix cloud integration not working correctly.

:::

::::

## v0.88.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Update to blockflows new schema

:::

::::


## v0.88.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Incremental dev rebuilds: content changes now only rebuild the affected page instead of the entire site, resulting in much faster browser updates during development.
- Force full rebuild button: a circular button in the bottom-right corner of the page triggers a full rebuild. It spins while the server is rebuilding.
- Enhanced WebSocket protocol for targeted reloads — the browser only refreshes when the currently viewed page is affected by a change.

:::

:::tab{title="Improved :+1:" id="improved"}

- The file watcher now ignores dotfiles (`.git`, `.hyperbook`) and `node_modules`, preventing unnecessary rebuild triggers.

:::

:::tab{title="Fixed :bug:" id="fixed"}

- Fixed lunr language plugin "Overwriting existing registered function" warnings during dev rebuilds.

:::

::::

## v0.87.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Add Blockflow integration for building and playing Scratch-based guided tutorials. Use `::blockflow-player` for playing and `::::blockflow-editor` for creating tutorials with steps, toolbox and UI configuration. [Learn more](/elements/blockflow).

:::

::::

## v0.86.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Add struktolab integration for creating structograms. [Learn more](/elements/struktolab). This replaces the old struktog integration.

:::

::::

## v0.85.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Add consent banner to embed and youtube elements.

:::

::::

## v0.84.5

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Updated Onlineide and Sqlide to integrated into the hyperbook store. This invalidates the state of all onlineide and sqlide instances, so your students have to start fresh.
- Move to an event driven architecture for hyperbook cloud. This is a breaking change and you have to reset your database.

:::

::::

## v0.84.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix tabs and collapsible processing.
- Fix protect processing.

:::

::::

## v0.84.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix hyperbook cloud integration not working correctly.

:::

::::


## v0.84.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Add hyperbook cloud support for managing students data in a central place.
- See the documentation for more information: [Hyperbook Cloud](/configuration/cloud)  

:::

::::

## v0.83.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Use bundled local versions of the Online IDE and SQL IDE instead of the
externally hosted versions on onlineide.openpatch.org. This improves
performance and reliability, enables faster updates, and prevents unexpected
changes caused by external updates.
- This increases the build size by approx. 31MB for the Online-IDE and 21MB for
the SQL IDE, but provides a much better experience for users.

:::

::::

## v0.82.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Update the Online-IDE to use onlineide2.openpatch.org, which uses the new compiler. If you have used nrw.onlineide.openpatch.org you can use the new version like this:

````md
:::onlineide{libraries=['nrw']}

```java Main.java
var l = new List<Integer>();
l.append(1);
```

:::
````

:::

::::

## v0.81.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Typst editor not loading assets correctly from the server and handling special characters.
- Typst preview not updating when the editor content changes.

:::

::::

## v0.81.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Typst can now load custom fonts. You can use the `@font` directive to load fonts from your hyperbook project. [Learn more](/elements/codebude)

:::

::::

## v0.80.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Typst now loads csv, json, xml, yaml and other files.

:::

::::

## v0.79.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix the table of contents drawer was visible on first load and refresh for a short period of time.

:::

::::

## v0.79.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Typst now loads images and other assets from the server when using relative paths.
- Added debounce to Typst rendering to improve performance when typing quickly.

:::

::::

## v0.78.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Update pagelist element to match excatly by default.

:::

::::

## v0.77.9

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Update dependencies:
  - p5 to version 2.2.0
  - mermaid to version 11.12.2
  - wavesurfer.js to version 7.12.1
  - @learningmap/web-component to version 0.3.7
  - abcjs to version 6.6.0
  - jsxgraph to version 1.12.2

:::

::::

## v0.77.8

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix previous and next buttons.

:::

::::

## v0.77.7

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Dev command now detects port conflicts and prompts users to automatically find a free port when the specified port is already in use.

:::

::::

## v0.77.6

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Fix input width of multievent input

:::

::::

## v0.77.5

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Normalize line-height in code blocks.

:::

::::

## v0.77.4

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix empty pages show up in prev and next navigation

:::

::::

## v0.77.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Hide floating buttons in standalone mode

:::

::::

## v0.77.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix wide styling and line-height

:::

::::

## v0.77.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix emojis not present. Switch to manual updates.

:::

::::

## v0.77.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**New `navigation` Field for Pages and Sections**

A new `navigation` field has been added to control how pages and sections appear in the navigation sidebar.

**For Pages:**
- `navigation: default` - Normal display in navigation
- `navigation: hidden` - Hides the page from navigation (replaces deprecated `hide` field)

**For Sections:**
- `navigation: default` - Collapsible section (default behavior)
- `navigation: hidden` - Hides the section from navigation
- `navigation: virtual` - Items appear at parent level (replaces deprecated `virtual` field)
- `navigation: page` - Renders as a regular page link without showing children - perfect for blog sections!
- `navigation: expanded` - Section is expanded by default (replaces deprecated `expanded` field)

**Example - Blog Section:**
```yaml
---
name: Blog
index: 5
navigation: page
---
```

This renders the blog section as a simple page link in the navigation, respecting the `index` for ordering, while the blog posts inside won't clutter the navigation.

**Breadcrumb Navigation**

A new breadcrumb navigation feature has been added to help users understand their location within the hyperbook structure.

**Global Configuration** in `hyperbook.json`:
```json
{
  "breadcrumb": true
}
```

Or with custom options:
```json
{
  "breadcrumb": {
    "home": ":house:",
    "separator": ">"
  }
}
```

**Per-Page Configuration** in frontmatter:
```yaml
---
breadcrumb: true
---
```

Or disable on specific pages:
```yaml
---
breadcrumb: false
---
```

The breadcrumb supports emoji shortcodes for the home icon and separator (e.g., `:house:`, `:arrow_right:`).

:::

:::tab{title="Improved :+1:" id="improved"}

**Styling Improvements**

- More coherent styling across the hyperbook interface
- Dev server now cleans output folder when files are deleted, preventing stale files from remaining

:::

::::

## v0.76.1

::::tabs

:::tab{title="New :rocket:" id="new"}

- use 1rem as the base font size for better accessibility

:::


::::


## v0.76.0

::::tabs

:::tab{title="New :rocket:" id="new"}



**Title as Alternative to Name**

You can now use `title` as an alternative to `name` in page and section frontmatter. This improves compatibility with other documentation tools like MkDocs that use `title` in their frontmatter.

```yaml
---
title: My Page Title
---
```

If both `name` and `title` are present, `name` takes precedence.

:::

:::tab{title="Fixed :bug:" id="fixed"}

**Navigation Collapsible Symbol Fix**

Fixed an issue where nested collapsible sections in the navigation incorrectly showed a minus symbol (`-`) instead of a plus symbol (`+`) when they were not expanded.

**Typos and Bug Fixes**

- Fixed "Buildung" typo in build progress messages (now correctly shows "Building")
- Fixed "lanuage" typo in error message when an invalid language is configured
- Fixed incorrect MIME type `plain/text` to `text/plain` in development server error responses
- Fixed `aspectRation` typo to `aspectRatio` in excalidraw element configuration types
- Fixed CSS property `aspectRatio:` to `aspect-ratio:` in embed directive (was using JavaScript property name instead of CSS property name)
- Fixed incorrect repository URL in README (`openpath` → `openpatch`)
- Updated minimum Node.js version requirement from 12.22.0 to 18 to match actual requirements

:::

::::

## v0.75.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

**Handlebars helpers in pagelist snippets**

Fixed an issue where handlebars helpers like `dateformat`, `truncate`, and `truncateWords` were not available when using custom snippets with the pagelist directive.

Note: File-related helpers (`file`, `rfile`, `base64`, `rbase64`) are not available in pagelist snippets.

:::

::::

## v0.75.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**New Handlebars Helpers**

Three new helpers for snippets and templates:

- **dateformat**: Format dates with customizable patterns
  ```hbs
  {{dateformat "2026-01-09" "DD.MM.YYYY"}}  → 09.01.2026
  ```
  Supports: `YYYY`, `YY`, `MM`, `M`, `DD`, `D`, `HH`, `H`, `mm`, `m`, `ss`, `s`

- **truncate**: Truncate strings by character limit
  ```hbs
  {{truncate "Hello World" 5 "..."}}  → Hello...
  ```

- **truncateWords**: Truncate strings by word count
  ```hbs
  {{truncateWords "one two three four" 2 "..."}}  → one two...
  ```

:::

::::

## v0.74.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**Enhanced Pagelist Query Language**

The pagelist element now supports a powerful query language for filtering pages:

- **Boolean operators**: Combine conditions with `AND`, `OR`, `NOT`
- **Parentheses**: Group conditions for complex queries like `(href(/blog/.*) OR href(/news/.*)) AND keyword(featured)`
- **Custom frontmatter fields**: Query any frontmatter field like `difficulty(beginner)` or `tags(tutorial)`
- **Operator precedence**: `NOT` > `AND` > `OR`

**New Parameters:**
- `limit`: Limit the number of results (e.g., `limit="5"`)
- `orderBy`: Sort by any field including custom frontmatter (e.g., `orderBy="date:desc"`)

**Example:**
```md
::pagelist{source="href(/blog/.*) AND date(.*)" orderBy="date:desc" limit="5"}
```

:::

:::tab{title="Improved :+1:" id="improved"}

- Date objects from YAML frontmatter (e.g., `date: 2025-01-09` without quotes) now work correctly for filtering and sorting in pagelist.

:::

::::

## v0.73.5

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Add emoji support to tiles.

:::

::::

## v0.73.4

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix duplicate entries in pagelist.

:::

::::

## v0.73.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix resolving relative files, when using an index.md in a directory.

:::

::::

## v0.73.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix Typst styling. Only the page is now colored white.

:::

::::


## v0.73.0

::::tabs

:::tab{title="New :rocket:" id="new"}

**Typst Directive**

Write and preview Typst documents directly in your Hyperbook with a powerful interactive editor.

**Features**
- Interactive editor with syntax highlighting
- Live preview with automatic rendering
- Multi-file project support with tab interface
- Binary file upload for images, fonts, and other assets
- Export to PDF
- Download entire project as ZIP
- State persistence across page reloads

**Smart Error Handling**
- Error messages display as dismissible overlays in the preview
- Last successful render is preserved when errors occur
- Clean, readable error messages extracted from Typst compiler output
- Smooth animations with visual feedback

:::

::::

## v0.72.2

::::tabs

:::tab{title="Improved :+1:" id="improved"}

**Improved Accessibility and No-JavaScript Support**

Your Hyperbook now works even when JavaScript is disabled or unavailable, making it more accessible and reliable.

**What's New**
- Navigation, collapsibles, and tabs now work without JavaScript
- Cleaner interface when JavaScript is disabled - unnecessary buttons are hidden
- Improved keyboard navigation throughout the site
- Better compatibility with screen readers and assistive technologies

**Benefits for Your Readers**
- ✅ Content always accessible, even with JavaScript disabled
- ✅ Better experience for users with slow connections
- ✅ Improved SEO - search engines can see all your content
- ✅ Enhanced accessibility for users with disabilities
- ✅ Faster initial page load
- ✅ More reliable navigation

:::

::::


## v0.72.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}

Performance optimizations

- Added `font-display: swap` to all font-face declarations for better page load performance
- Added `defer` attribute to script tags to improve page load speed
- Minified dexie-export-import.js bundle to reduce file size
- Added explicit height attribute to logo image for better CLS scores

:::

::::


## v0.72.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

Add shareable URL builder with sections filter

- Added share button (🔗 icon) in header that opens a dialog for creating shareable URLs
- Implemented sections filter query parameter to show only specific content sections
- Added live URL preview with standalone mode toggle and section selection checkboxes
- QR code now includes all query parameters in the generated code
- TOC toggle hides automatically when sections are filtered
- Floating action buttons (TOC, QR code) now use dynamic flexbox positioning
- Both share and QR dialogs moved outside content area to remain visible when filtering

:::

:::tab{title="Fixed :bug:" id="fixed"}

- Multievent is hidden on page load and gets shown when the javascript is loaded, thus not revealing the solutions.

:::

::::

## v0.71.4

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Update pyodide to version 0.29.0

:::


::::

## v0.71.3

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Update learningmap

:::


::::

## v0.71.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Improve the new command and make it accessible via `npx create hyperbook` and in the vs code extension.

:::


::::


## v0.70.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Update dependencies:
  - learningmap to 0.3.0
  - abcjs to 6.5.2
  - jsxgraph to 1.12.0
  - mermaid to 11.12.1
  - p5 to 2.1.1
  - wavesurfer.js to 7.11.1

:::

::::

## v0.70.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Support relative links for prev and next in the frontmatter. You can now use relative links for the previous and next buttons in the frontmatter like so:

```yaml
prev: ../previous-page.md
next: ./next-page.md
```

:::

::::

## v0.69.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- The previous and next button are now always enabled, even if hide is true. You have to manually disable them in the frontmatter like so:

```yaml
prev:
next:
```

:::

::::

## v0.68.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fixed images have doubled base paths.

:::

::::

## v0.68.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Learningmaps not loading from relative urls.
- **VSCode Extension (v0.44.1)**: Fix learningmap with relative src not loading in VSCode extension preview. The extension now properly resolves relative paths by correctly passing navigation context to the markdown processor.

:::

::::

## v0.68.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- The `::multievent` directive now fully persists its state, including all visual feedback from evaluations. When users reload the page, they can see whether their task was evaluated as correct or incorrect, with all green highlighting for correct answers, orange striped backgrounds for incorrect answers, and error indicators preserved. State is saved automatically on all interactions and restored on page load.

:::

::::

## v0.67.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Add new `custom` table to the Hyperbook Dexie store for user-managed state persistence. Users can now store and retrieve arbitrary JSON data in the browser's IndexedDB using `store.custom.put()` and `store.custom.get()`. Custom data is automatically included in export/import functionality. [Learn more](/advanced/custom-scripts#using-the-hyperbook-store-api)

:::

::::

## v0.63.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Add new `::textinput` directive for persistent text input. This directive creates interactive text input areas that automatically save to the browser's local storage using Dexie. Supports customizable placeholder and height attributes, multiple independent inputs via custom IDs, and full light/dark mode theming. [Learn more](/elements/textinput)

:::

::::

## v0.62.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix relative urls for sqlite.

:::

::::

## v0.62.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix SQLIde not loading custom database files.

:::

::::

## v0.62.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Use Learningmap web component from the new "@learningmap/web-component" package. This is best used together with the new Learningmap editor. [Learn more](/elements/learningmap)

:::

::::

## v0.61.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Changed last fix to keep backward compatibility.

:::

::::

## v0.61.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fixed GeoGebra not loading the correct file.

:::

::::

## v0.61.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fixed an issue where the width and height of nodes were not being saved correctly in Learning Maps.
- Improved button labels for topics in Learning Maps for better clarity and usability.
- Resolved a bug that prevented the "needs" and "optional" properties from being set in the Learning Maps editor.

:::

::::

## v0.61.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- **Page Layout Options**: Added three layout options for Hyperbook pages:
  - **Default Layout**: Standard layout with visible sidebar (unchanged behavior for existing pages)
  - **Wide Layout**: Full-width content with drawer-only navigation, ideal for data tables, code examples, and galleries. [Learn more](/advanced/layouts)
  - **Standalone Layout**: Content-only display (no header, sidebar, footer) perfect for iframe embedding. [Learn more](/advanced/layouts)
- **Automatic Iframe Detection**: Pages automatically switch to standalone mode when embedded in iframes - zero configuration needed!
- **Three Activation Methods for Standalone**: Can be activated via frontmatter (`layout: standalone`), URL parameter (`?standalone=true`), or automatic iframe detection
- **Smart UI Hiding**: TOC toggle and QR code buttons automatically hide in standalone mode for cleaner embedded experience
- **Backward Compatible**: All existing pages work unchanged without any configuration

:::

::::

## v0.60.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Vastly improved learningmap element for displaying interactive learning maps. [Learn more](/elements/learningmap)
- **Automatic Favicon and PWA Icon Generation**: When building a Hyperbook project, if no `favicon.ico` exists and a `logo` is defined in `hyperbook.json`, a complete set of favicons and PWA assets are automatically generated (60+ files including Android icons, Apple touch icons, Apple startup images, and web manifest with full metadata). The system intelligently searches for logos in the root folder, book folder, or public folder, and uses metadata from `hyperbook.json` (name, description, theme color, language, author) to create a professional PWA-ready icon set.

:::

::::

## v0.58.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Retain scroll position in dev-mode when the page is reloaded.

:::

::::

## v0.58.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix url in learningmaps not prefixed with basePath.

:::

::::

## v0.58.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Add learningmap element to create interactive learning maps. [Learn more](/elements/learningmap)

:::

::::

## v0.57.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fixed IDEs not showing all characters correctly.

:::

::::

## v0.57.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fixed alert element not working correctly in container elements like tabs.

:::

::::

## v0.57.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Horizontal rule not break image aligment.
- Collapsibles and alerts work better with image alignment.

:::

::::

## v0.57.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Auto load math display libraries in all h5p elements.
- Add c and l variables to allow for dynamic amount of colons in snippets.

:::

::::

## v0.56.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Use alert colors for links, headings and bold text.

:::

::::

## v0.55.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Custom alerts can now be defined. See the documentation for [alerts](/@/alert).

:::


::::

## v0.54.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Add custom image attributes support using curly brace syntax `{}`. Example: `![](/image.jpg){#hero .rounded width="200"}` adds ID `hero`, class `rounded`, and sets width to 200px.
- Add enhanced image alignment options with special characters:
  - `![](/image.jpg)` - Center (default)
  - `-![](/image.jpg)` - Left aligned
  - `--![](/image.jpg)` - Left aligned with extended spacing
  - `![](/image.jpg)-` - Right aligned  
  - `![](/image.jpg)--` - Right aligned with extended spacing
  - `--![](/image.jpg)--` - Center with extended spacing
- Add comprehensive image styling documentation with live examples.

:::

:::tab{title="Improved :+1:" id="improved"}
- Improve lightbox to eliminate layout shifts when opening/closing.
- Improve lightbox rendering performance and smoother transitions.
:::

::::

## v0.53.7

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}
- Fix sub and superscript interfering with links and other markdown syntax.
- Convert mjs to js for better compatibility.
:::


::::

## v0.53.6

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}
- Fix toc configuration not working correctly.
:::


::::

## v0.53.5

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}
- Fix toc and qrcode configuration not working correctly.
:::


::::

## v0.53.4

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Update emoji shortscodes to match GitHub's emoji shortcodes. This means that you can now use the same shortcodes as on GitHub, e.g. `:smile:` for 😄.

:::


::::

## v0.53.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}
- Fix headings with colons did not display correctly.
- Fix files with spacing in the name did not work correctly.
:::

:::tab{title="Improved :+1:" id="improved"}

- Allow syntax highlighting and copy code to be disabled for inline code blocks. For this you have to set the `bypassInline` options in your `hyperbook.json` to `true`.

:::


::::

## v0.53.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}
- Build does not crash anymore, when an empty index.md is present.
:::

::::

## v0.53.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}
- Fix sections need an index.md. Folders without an index.md are now ignored.
:::

::::

## v0.53.0

::::tabs

:::tab{title="New :rocket:" id="new"}
You can now include images, videos, and other files directly within your book directory, making it easy to reference them using relative paths. This greatly improves your ability to:

- Organize content intuitively

- Collaborate with others

- Share Hyperbook pages with media included

Example usage:

```md
![Image in the same directory](./image.png)  
![Image one directory up](../image.png)
```

This change enables a more seamless and portable authoring experience—no need to manage separate static folders or rely on absolute paths.

**🧩 Smarter Link Handling**
You can now link to files with .md, .md.json, and .md.yml extensions. This improves compatibility with editor-based file completion, making navigation and linking easier during editing.

**⚠️ BREAKING CHANGE**
To support these features, the template file extension format has changed:
If a book page is defined in YAML or JSON, it must now use:

- .md.yml instead of .yml

- .md.json instead of .json

This ensures the markdown parser can correctly process the content and resolve relative paths to media.

:::

::::

## v0.52.7

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}
- Do not parse e.g. :1 as a element. Only parse the documented elements.
:::

::::

## v0.52.6

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}
  - Fix QR Code not showing correctly, because escaped characters were used.
:::

::::

## v0.52.5

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}
  - CLI argument port was not used. Now it is working again. For example: `hyperbook dev --port 3000`
:::

::::

## v0.52.4

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}
  - Dev server was not respecting the `basePath` configuration option. Now it is working again.
:::

::::

## v0.52.3

::::tabs

:::tab{title="Improved :+1:" id="improved"}
  - Default to youtube-nocookie for youtube videos.
:::

::::

## v0.52.2

::::tabs

:::tab{title="Improved :+1:" id="improved"}
  - Improve table responsive design.
:::

::::

## v0.52.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}
- Update dependencies
    - P5 to version 2.0.0
    - Excalidraw to version 0.18.0
    - Mermaid to version 11.6.0
:::

::::

## v0.52.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}
- A new element multievent that allows you to handle multiple events in a single interactive component. This feature is particularly useful for creating quizzes and other complex interactive scenarios where a single user's answers are evaluated directly with immediate feedback on whether they are correct or not. [Learn more](/elements/multievent)
:::

::::

## v0.51.1

::::tabs

:::tab{title="Improved :+1:" id="improved"}

Styling Improvements:
- Increased the width of the navigation to utilize more horizontal space.
- Reduced base font size to 14px for improved readability and a more compact layout.
- Decreased header height to 60px to maximize vertical content space.

:::

::::

## v0.51.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- In addition to GeoGebra you can now use JSXGraph for creating math visualizations. [Learn more](/elements/jsxgraph)

:::

::::

## v0.50.5

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- The development server does not crash anymore, when an error occurs.

:::

::::

## v0.50.4

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- The GeoGebra reset button now resets the GeoGebra element to its initial state.

:::

::::

## v0.50.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix GeoGebra element not resize correctly in collapsibles, again.

:::

::::

## v0.50.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix GeoGebra element not resize correctly in collapsibles.

:::

::::

## v0.50.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Improve responsive scaling of the GeoGebra element.
- Save and load the state of the GeoGebra element.

:::

::::

## v0.50.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- The h5p element allows you to embed H5P content directly into your hyperbook. H5P is an open-source platform for creating, sharing, and reusing interactive content. With the h5p element, you can easily integrate H5P content such as quizzes, interactive videos, and presentations into your hyperbook. [Learn more](/elements/h5p)

:::

::::

## v0.49.4

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Update mermaid to 11.4.1
- Update p5 to 1.11.3
- Update wavesurfer.js to 7.9.0

:::

::::

## v0.49.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix missing right border in the struktog element

:::

::::


## v0.49.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Add footnote translation for german.

:::

::::

## v0.49.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix collapsibles not having a default id and therefore not working correctly.

:::

::::

## v0.49.0

::::tabs

:::tab{title="Improved :+1:" id="improved"}

- Make hyperbook config accessible in snippets.

```md
{{ hyperbook.name }}
```

:::

::::

## v0.48.8

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix p5 element not accepting editor=false.

:::

::::

## v0.48.7

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix sections collapsing before navigating to the new URL.
- Fix active sections not using the brand color.

:::

::::

## v0.48.6

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Remove p5.sound. The library caused the p5-element to stay in the loading stage in Safari for iOS and MacOS.
- Fix the parsing of snippet parameters. Snippet parameters can now include parentheses and other symbols.

:::

::::

## v0.48.5

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix link to section not including the basePath.

:::

::::

## v0.48.4

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix build breaking, when a heading is in a collapsible.

:::

::::

## v0.48.3

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Remove unwanted `console.log`.

:::

::::

## v0.48.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix search not working.

:::

::::

## v0.48.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix collapsible button styles bleeding into other button styles.

:::

::::

## v0.48.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- The webide element allows you to embed a web-based integrated development environment (IDE) directly into your hyperbook. This feature is particularly useful for interactive coding tutorials and exercises, enabling users to write and run code within the book itself. [Learn more](/elements/codebude)

:::

::::

## v0.47.2

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Fix tabs and collapsibles not rendering hyperbook elements.

:::

::::

## v0.47.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Development server injected the reload script at the wrong place, if there was an additional body tag. Thus, leading to unwanted behavior e.g. for the p5-element.
- Pyide: The event listener for the run button was not removed, which lead to refreshing the page when the run button was clicked multiple times.

:::

::::

## v0.47.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Save every state of the hyperbook and make it available for download. To enable this feature, set `importExport` to `true` in the configuration file. The buttons for importing and exporting will be at the bottom of the page. The state of the hyperbook will be saved as a JSON file. The file can be imported again to restore the state of the hyperbook. 
- The code of the editor for the elements P5, Pyide, ABC-Music can now be copied, download or resetted.
- Add i18n support. Currently, only `en` and `de` are supported. You need to set the `language` in the configuration file. [Learn more](/configuration/book) 
    - If you want to contribute a new language, please create a pull-request and add a new locale in `packages/markdown/locales`.

:::

::::

## v0.46.1

::::tabs

:::tab{title="Fixed :bug:" id="fixed"}

- Resolved an issue where interactive elements failed to initialize correctly after being revealed within the protect element.
- Fixed an issue where collapsibles with the same ID were not synchronized.

:::

::::

## v0.46.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Add `trailingSlash` option. When this option is enabled only directories and `index.html` files will be produced, when building the hyperbook. [Learn more](/configuration/book)

:::

::::

## v0.45.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- You can now add inputs and tests to your pyide element. [Learn more](/elements/codebude)

:::

::::

## v0.44.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- A new element pyide that allows you to run python in your browser. [Learn more](/elements/codebude)

:::

::::

## v0.43.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- A new element p5 that allows you to create p5.js sketches was added. [Learn more](/elements/codebude)

:::

::::


## v0.42.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Add abc-music element for creating and listing to note written in the abcnotation. [Learn more](/elements/abc-music)

:::

::::

## v0.41.0

::::tabs

:::tab{title="New :rocket:" id="new"}

- Allow emojis in tab titles. E.g.: `:::tab{title="Hi :smile:"}`

:::

::::

---
"@hyperbook/markdown": minor
"@hyperbook/types": minor
"hyperbook": minor
"hyperbook-studio": minor
---

Codebude replaces the Online IDE, PyIDE, SQL IDE, Web IDE, p5, OpenSCAD and Typst directives. Run `hyperbook migrate --codebude --dry-run` to preview the conversion, then `hyperbook migrate --codebude` to update your book. Review any blocks the command could not convert before publishing. The old directives no longer render.

The migration pins project IDs so Codebude can adopt readers' saved work. Changes readers made to examples generated from data templates do not carry over. See [Migrating to Codebude](https://hyperbook.openpatch.org/elements/codebude#in-place-of-the-other-ides) for details. PDF generation and Typst source downloads remain available.

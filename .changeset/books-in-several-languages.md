---
"@hyperbook/types": minor
"@hyperbook/fs": minor
"@hyperbook/markdown": minor
"hyperbook": minor
"hyperbook-studio": minor
---

Books in several languages. List them in `hyperbook.json` (`"languages": ["en", "de"]`, the first being the source) and put a translation next to its page with the language before the extension: `setup.de.md` next to `setup.md`. The translation's frontmatter is merged over the page's and its text replaces the page's, so it keeps the page's index, permaid and scripts. A page made from data is translated with a data file of the same name (`api.de.md.json`) holding only the translated fields, merged over the page's data before the template runs; templates take their words from `templates/strings.json` and `templates/strings.de.json` through the new `{{t "key"}}` helper. Glossary entries, snippets and templates can be translated the same way, and `translations` in `hyperbook.json` holds the options that differ in a language.

The source language is served as before and every other language below its code (`/de/setup`), with its own search index. A language menu leads to the same page in another language, pages link to each other with `hreflang`, and a page without a translation shows the source text with a notice (unless it has `translate: false`). A reader who opens a page of the source language is sent on to the language their browser prefers, unless they chose one in the menu before, which is remembered in their browser; `"detectLanguage": false` turns this off. `hyperbook dev` serves every language, `hyperbook render --language de` renders in one, and `hyperbook check` lists translations whose page changed since they were translated (`translationOf`), translations that do not say which version they translate, translation files without a page, and broken links in translations.

Books in one language are built as before.

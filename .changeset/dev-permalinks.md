---
"hyperbook": patch
---

`hyperbook dev` now follows permalinks: `/@/<permaid>` leads to the page with that permaid, as in a built book, whether or not the page was opened in the session before. Before, it answered 404 until the page had been rendered once.

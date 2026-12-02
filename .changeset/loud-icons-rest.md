---
"@hyperbook/markdown": patch
---

Fixes the main navigation: sections a reader opened now stay open when the page is refreshed. The open state was still saved on every toggle, but the restore step skipped all navigation entries, so after a reload the menus fell back to the server-rendered default.

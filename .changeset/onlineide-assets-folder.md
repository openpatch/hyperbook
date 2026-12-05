---
"@hyperbook/markdown": minor
"hyperbook": minor
---

The Online IDE takes a new attribute `assets`, for example `assets="assets"`: the files of that folder next to the page appear in the IDE's file list, in their folders, and the project export takes all of them along, not just the ones the program already loads. The list is written into the page once, however many IDEs on the page share the folder, and a file is only downloaded when it is opened. Needs an Online IDE runtime that reads `assetFilesFrom`.

---
"@hyperbook/markdown": patch
"hyperbook": patch
---

`:::scratchblock` passes its scripts to scratchblocks as they are written. A blank line between two scripts used to turn them into two Markdown paragraphs, which scratchblocks read as one line, so the second script's hat block showed up as an unknown block.

---
"@hyperbook/markdown": patch
"hyperbook": patch
---

Make the multievent word search and crossword easier to use.

Word search (`{w{…}}`): letters are marked by tapping or dragging with a mouse, a finger or a pen, and with the keyboard. A drag marks or unmarks every letter it passes, depending on the letter it starts on, instead of flipping each one. Marked letters are filled in the book's brand colour. On evaluation, letters marked wrong are shown as wrong instead of a blocking alert, letters marked right are locked, and once the puzzle is solved the letters left over fade.

Crossword (`{W{…}}`): typing into a filled cell replaces its letter, and focus moves on along the word, which is highlighted. The arrow keys move between cells, Backspace goes back, and clicking the cell in focus switches between across and down. Cells answered right are skipped, and the mobile keyboard no longer autocorrects or lowercases.

---
"@hyperbook/markdown": patch
"hyperbook": patch
---

Updates the Online IDE runtime to build 47. An anonymous class with constructor arguments, such as `new Slider("Music", 0, 100, 50) { … }` in a stage, gets its arguments again instead of the surrounding object, so menus no longer show "[object Object]".

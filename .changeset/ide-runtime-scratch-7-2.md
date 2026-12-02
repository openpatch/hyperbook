---
"@hyperbook/markdown": patch
"hyperbook": patch
---

Updates the Online IDE runtime to build 46.

- Scratch for Java 7.2.0 runs in the browser: music with crossfades and music and sound volumes, input actions players can rebind, menus (buttons, sliders, toggles, choices) and pause menus.
- `this` inside a lambda is the enclosing object, as in Java, so `showVariable("score", () -> this.score)` compiles. A lambda may use its class's private fields and methods.
- Type arguments may close with `>>` or `>>>` in a local variable declaration, such as `List<List<String>> lists`.
- `() -> count = 7` works where nothing is returned, and a lambda returned from a method or another lambda no longer crashes when it runs.

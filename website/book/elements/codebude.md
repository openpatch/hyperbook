---
name: Codebude
permaid: codebude
---

# Codebude

One IDE for Java, Python, websites, SQL, p5.js, Typst, OpenSCAD, PythonSCAD, sprites with blocks, robots, the Calliope mini and assembler, running entirely in the browser: files in tabs, output, tests, and a debugger for Java and Python. [More about Codebude](https://codebude.openpatch.org/).

Every file is a code block with its name. The language of the first block says what kind of project it is; `type` says it where that is not enough.

| First block | `type` | Starts with |
|---|---|---|
| `java` | `java` | the file with `main` |
| `python` | `python` | `main.py` |
| `html` | `web` | `index.html` |
| `js` | `p5` | `sketch.js` |
| `sql` | `sql` | each file by itself, `setup.sql` before |
| `typ` | `typst` | `main.typ` |
| `scad` | `openscad` | `main.scad` |
| `python` | `pythonscad` (needed) | `main.py` |
| `json` | `ev3` (needed) | the blocks of a LEGO EV3 robot |
| `calliope` | `calliope` | `main.calliope`, the blocks of a Calliope mini |
| `scratch` | `blockflow` | the sprites, one folder with a `code.scratch` for each |
| `asm` | `assembler` | `main.asm` |

A project with `main="…"` starts with another file.

## Java

Java is standard Java: the compiler is javac, so programs need their imports and a `main` method, and the messages are the ones readers get on the desktop.

:::codebude{height="420px"}

```java file="Main.java"
public class Main {
  public static void main(String[] args) {
    Account account = new Account();
    account.deposit(50);
    account.withdraw(80);
    System.out.println("Balance: " + account.getBalance());
  }
}
```

```java file="Account.java"
public class Account {
  private int balance = 0;

  public int getBalance() {
    return balance;
  }

  public void deposit(int amount) {
    balance += amount;
  }

  public boolean withdraw(int amount) {
    balance -= amount;
    return true;
  }
}
```

```java file="AccountTest.java" hidden
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class AccountTest {
  @Test @DisplayName("Withdrawing takes the money")
  void withdraw() {
    Account account = new Account();
    account.deposit(50);
    assertTrue(account.withdraw(30));
    assertEquals(20, account.getBalance());
  }

  @Test @DisplayName("Too much is refused")
  void tooMuch() {
    Account account = new Account();
    assertFalse(account.withdraw(80));
  }
}
```

:::

````md
:::codebude{height="420px"}

```java file="Main.java"
public class Main { … }
```

```java file="Account.java"
public class Account { … }
```

```java file="AccountTest.java" hidden
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class AccountTest {
  @Test @DisplayName("Too much is refused")
  void tooMuch() { … }
}
```

:::
````

## Attributes

| Attribute | Description | Default |
|---|---|---|
| `type` | `java`, `python`, `web`, `p5`, `sql`, `typst`, `openscad`, `pythonscad`, `ev3`, `calliope`, `blockflow` or `assembler` | from the first block |
| `mode` | `preview` shows only the result, without the code | `editor` |
| `layout` | `page` shows [the whole IDE](#the-whole-ide): file tree, panels, class diagram and editors for pictures and sounds | `compact` |
| `project` | A folder of the book whose files are [the project](#a-project-in-a-folder) | - |
| `asset-library` | Pictures, sounds and other files that readers can [copy into their project](#an-asset-library) | - |
| `main` | The file the project starts with | see above |
| `height` | Height of the element | `500px`, `700px` with `layout="page"` |
| `files` | What readers may do with files: any of `create`, `upload`, `rename`, `delete`, or `none` | depends on the type |
| `readonly` | Readers can run the project, but not change it | - |
| `autorun` | Starts by itself when a reader comes near it | - |
| `compare`, `pass`, `frame` | Compares the drawing [with a template](#a-drawing-to-copy) | - |
| `packages` | Python: packages of [PyPI](https://pypi.org), comma-separated. Typst: packages readers may import | - |
| `db` | SQL: a database in `public/`, such as `/world.sqlite` | - |
| `libraries` | Java: what programs may import, comma-separated: `scratch`, `nrw`, `junit`, `zeichnen` | `nrw`, `junit`, and `scratch` if a file imports it |
| `assets` | Comma-separated folders next to the page whose files the project can load, for example `assets` | - |
| `id` | Name under which changes are saved | derived from the content |
| `dock` | Readers can move the element [beside the text](/advanced/dock) | - |

`height`, `layout`, `files`, `libraries`, `asset-library` (as `assetLibrary`) and `cdn` can be set for the whole book in `hyperbook.json` under `elements.codebude`.

On narrow screens the panels stack above each other and need more room than the `height` gives: the element then grows past it, so that nothing is cut off and the page scrolls instead. On wide screens the element keeps exactly the `height`, and with `layout="page"` it does so everywhere.

## Tests

A file with `@Test` methods adds the button "Run tests". With `hidden`, readers do not see the file, only the report: one line for each test, with its `@DisplayName` and what was expected. If the test needs a method that the reader has not written yet, the report says so, and the program itself still runs. A hidden test is not a secret: it is part of the page.

## Python, websites and the others

:::codebude{height="360px"}

```python file="main.py"
import turtle

for _ in range(4):
    turtle.forward(100)
    turtle.left(90)
```

:::

- **Python**: turtle, pygame and the console need no setting. `input()` asks in the console. Tests are functions in a file `test_….py`: `from main import *`, then `assert`.
- **Websites** and **p5.js** have several pages and files, a console, and a browser bar. A picture of the book can be named as on any page: `src="/images/bee.png"`.
- **SQL** works on a database with `db="/world.sqlite"`, on a file `setup.sql` with `CREATE TABLE` and `INSERT`, or on both. Every reader has a copy of their own.
- **Typst**, **OpenSCAD** and **PythonSCAD** follow what the reader types. BOSL2 and MCAD are there for OpenSCAD. The PDF, or the model for a 3D printer, is a button away.
- With `mode="preview"` only the result is on the page: a document, a model, a sketch.

## Sprites with blocks

A project of the type `blockflow` has sprites, costumes, sounds and the blocks of Scratch 3. It consists of many files, so it lies [in a folder](#a-project-in-a-folder) of the book:

::codebude{type="blockflow" project="/codebude/fish" height="620px" id="codebude-fish"}

```md
::codebude{type="blockflow" project="/codebude/fish" height="620px"}
```

```
public/codebude/fish/
├─ Stage/code.scratch   the stage: blocks, and variables for all sprites
├─ Stage/sea.svg        a backdrop
├─ Fish/code.scratch    a sprite: blocks, position, size
└─ Fish/fish-1.svg      a costume
```

Without `project`, readers begin with an empty stage. Readers can add and change sprites; `files="none"` forbids adding files. With `mode="preview"` only the stage is on the page.

You do not write these files by hand: make the project in [Codebude](https://codebude.openpatch.org/), which also opens `.sb3` files from Scratch, download it as a ZIP file and unpack it in `public/`.

:::alert{info}

This part of Codebude contains the engine of Scratch and is under the license AGPL-3.0, unlike the rest. A book only gets it if a page uses it.

:::

## Calliope mini and EV3

`calliope` programs a [Calliope mini](https://calliope.cc) with the blocks of MakeCode. A simulator is beside them, and a button saves the program for the board, or sends it there by USB in Chrome and Edge.

::codebude{type="calliope" project="/codebude/face" height="560px" id="codebude-face"}

```md
::codebude{type="calliope" project="/codebude/face" height="560px"}
```

`::codebude{type="calliope"}` begins without blocks. `ev3` works in the same way for a LEGO EV3 robot, with the file `main.blocks`.

## Assembler

`assembler` is a small computer with a screen, keys and a memory that readers can watch while they go through the program step by step.

:::codebude{height="560px" id="codebude-assembler"}

```asm file="main.asm"
; A red line at the top of the screen.
; Move the slider for the speed to the left and watch it grow.
        LOAD #SCREEN
        STORE pointer       ; the address of the next pixel

loop:   LOAD #RED
        STORE [pointer]     ; into the cell whose address is in pointer
        LOAD pointer
        ADD one
        STORE pointer
        SUB end             ; 0 when the row is full
        JZERO done
        JUMP loop

done:   HALT

pointer: 0
one:     1
end:     SCREEN+32          ; a row has 32 pixels
```

:::

The program can be saved for the Game Boy. All instructions are in the [description of the mini PC](https://github.com/openpatch/codebude/tree/main/packages/assembler#readme).

## The whole IDE

Without `layout`, Codebude is made for a task inside a text. With `layout="page"` it is the IDE of [codebude.openpatch.org](https://codebude.openpatch.org/): a file tree, panels for problems, console, class diagram and objects, the reference of the libraries, the stage designer, and editors for pictures, sounds and maps.

:::codebude{layout="page" height="640px" files="open" id="codebude-page"}

```java file="Main.java"
public class Main {
  public static void main(String[] args) {
    Animal bee = new Animal("Bee", 6);
    System.out.println(bee.describe());
  }
}
```

```java file="Animal.java"
public class Animal {
  private String name;
  private int legs;

  public Animal(String name, int legs) {
    this.name = name;
    this.legs = legs;
  }

  public String describe() {
    return name + " has " + legs + " legs";
  }
}
```

:::

````md
:::codebude{layout="page" height="640px" files="open"}

```java file="Main.java"
…
```

:::
````

It needs room: use it on a page with [`layout: wide`](/advanced/wide-layout-demo), or let readers open it in full screen. Where it is narrower than 760 pixels, it shows the code or the output, with buttons to switch. For the whole book:

```json title="hyperbook.json"
{
  "elements": {
    "codebude": { "layout": "page" }
  }
}
```

Single elements go back with `layout="compact"`. `layout` has no effect with `mode="preview"`.

## A project in a folder

`project="/codebude/fish"` takes all files of a folder in `public/` or `book/` as the project. Without the slash at the beginning, the folder lies next to the page. It works with every type; name the type with `type`.

- A code block with the same file name replaces the file of the folder, so several tasks can share one project.
- Files that begin with a dot are left out, and in `book/` also Markdown files, because these are pages.
- `assets` is something else: it adds files under the path they have next to the page, for programs that load them.

## An asset library

With an asset library, readers look through pictures, sounds and other files and copy what they need into their project. Name a folder of the book:

:::codebude{asset-library="/codebude/art" height="460px" id="codebude-library"}

```html file="index.html"
<!doctype html>
<html>
<body>
  <h1>My pet</h1>
  <!-- Take a picture from the asset library, then: <img src="…"> -->
</body>
</html>
```

:::

````md
:::codebude{asset-library="/codebude/art"}

```html file="index.html"
…
```

:::
````

The button for the library is above the file tree, which opens with the first button in the bar of the tabs. In projects with sprites, it is below the stage.

| `asset-library="…"` | |
|---|---|
| `/codebude/art` | A folder in `public/` or `book/`. Its subfolders become folders and categories |
| `/codebude/art/library.json` | A list you have written, for example with names in several languages. It is also used if it lies in the folder |
| `https://example.com/art/` | A folder with a `library.json` on another website, which has to allow this ([CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS)) |
| `https://github.com/you/art` | A repository on GitHub with a `library.json`, or a folder in one |

Separate several with commas. `npx @code-bude/cli assets my-folder` writes the `library.json` of a folder, which only libraries outside of the book need.

For projects with sprites, a library has these folders. A sprite can have its blocks with it:

```
art/
├─ costumes/Animals/bee.svg
├─ backdrops/meadow.svg
├─ sounds/pop.wav
└─ sprites/Animals/Cat/   cat-1.svg, cat-2.svg, meow.wav, code.scratch
```

With a library, readers may create files, unless `files` says something else. For the whole book, set it in `hyperbook.json`:

```json title="hyperbook.json"
{
  "elements": {
    "codebude": { "assetLibrary": "/codebude/art" }
  }
}
```

There, paths begin at the root of the book. An element with `asset-library=""` has none. `ev3`, `calliope` and `assembler` have no asset library.

## A tutorial

A file `tutorial.md` in a project is shown as a card, one step at a time. Each heading with `##` begins a step:

````md
:::codebude

```python file="main.py"
import turtle
```

```md file="tutorial.md"
## Forward
Write `turtle.forward(100)` and run the program.

## Turn
Now turn with `turtle.left(90)`.
```

:::
````

## A drawing to copy

With `compare`, readers see a template beside their own drawing, and how close they have come. The template is what the code in a block with `role="solution"` draws, or a picture with `role="target"`:

:::codebude{compare pass="95" height="420px"}

```python file="main.py"
import turtle

```

```python file="solution.py" role="solution"
import turtle

turtle.color("green")
turtle.begin_fill()
for _ in range(3):
    turtle.forward(120)
    turtle.left(120)
turtle.end_fill()
```

:::

````md
:::codebude{compare pass="95"}

```python file="main.py"
import turtle
```

```python file="solution.py" role="solution"
import turtle
…
```

:::
````

`pass` says how many percent are enough. It works for Python, p5.js, websites, OpenSCAD, PythonSCAD and Scratch for Java. `frame` says after how many frames a p5.js sketch is compared. The solution's files may be named like the reader's, which Java needs. The solution is part of the page's source; a picture as a template gives nothing away.

## Files

- `hidden` behind the file's name keeps it out of sight, `readonly` shows it without letting readers change it.
- Markdown (`` ```md file="Task.md" ``) is shown rendered in a tab.
- `::file{path="bee.png" src="/bee.png"}` adds a file of the book: pictures, sounds, fonts, shaders or [Tiled](https://www.mapeditor.org) maps.
- `files="create,rename"` lets readers create and rename files, `files="none"` forbids both. They can always change the files that are not `readonly`. So a task can have files to read and one to work in.
- `"codebude": { "files": "open" }` under `elements` in `hyperbook.json` sets this for all pages: `open` allows everything, also uploading files and opening a project from a ZIP file.
- Files next to the page are found by themselves if the program names them, as in `addCostume("bee", "assets/bee.png")`. A map loads further files; name their folder with `assets="assets"`.

## Scratch for Java

:::codebude{height="520px"}

```java file="Main.java"
import org.openpatch.scratch.*;

public class Main {
  public static void main(String[] args) {
    Window window = new Window(480, 360);
    window.setStage(new Sky());
  }
}
```

```java file="Sky.java"
import org.openpatch.scratch.*;

public class Sky extends Stage {
  public Sky() {
    this.setColor(40, 90, 160);
    this.add(new Star());
  }
}
```

```java file="Star.java"
import org.openpatch.scratch.*;

public class Star extends Sprite {
  public Star() {
    this.getPen().setSize(4);
    this.getPen().setColor(120);
    this.getPen().down();
  }

  @Override
  public void run() {
    this.move(6);
    this.turnRight(5);
    this.getPen().changeColor(1);
  }
}
```

:::

## Where the files come from

Only what a page needs is loaded, when a reader comes near the element: the compiler for Java, Python only for Python, and so on.

By default a build puts the parts that the book uses next to it, and nothing else: a book with only Java does not get Python. With `cdn`, readers load them from `cdn.openpatch.org`, or from an address of your own, and the book stays small:

```json title="hyperbook.json"
{
  "elements": {
    "codebude": { "cdn": true }
  }
}
```

## In place of the other IDEs

The old IDE directives no longer render. Convert them to Codebude blocks with the following command.

```sh
npx hyperbook migrate --codebude            # all of them
npx hyperbook migrate --codebude pyide,p5   # only these
npx hyperbook migrate --codebude --dry-run  # only show it
```

The command also reads translations (`page.de.md`) and the templates of data pages (`templates/`). Imports that most pages of a
template need are then in the template, the others in the page's data. If another program writes that data, change it there.
What readers changed in examples from templates is not kept.

- Readers keep their work: each element keeps its `id`, and Codebude takes over what was saved there.
- Java from the Online IDE becomes standard Java: imports are added, and statements outside of a method get a `main`.
- Tests of the PyIDE with `#SCRIPT#` become functions with `assert`.
- What cannot be converted stays as it is, and is listed. These are above all programs with the Online IDE's own classes for graphics, such as `World` and `Bitmap`.

Look at the result with `git diff`, and try the pages before you publish them.

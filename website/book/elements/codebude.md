---
name: Codebude
permaid: codebude
---

# Codebude

One IDE for Java, Python, websites, SQL, p5.js, Typst, OpenSCAD, PythonSCAD and robots, running entirely in the browser: files in tabs, output, tests, and a debugger for Java and Python. [More about Codebude](https://codebude.openpatch.org/).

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
| `type` | `java`, `python`, `web`, `p5`, `sql`, `typst`, `openscad`, `pythonscad` or `ev3` | from the first block |
| `mode` | `preview` shows only the result, without the code | `editor` |
| `main` | The file the project starts with | see above |
| `height` | Height of the element | `500px` |
| `files` | What readers may do with files: any of `create`, `upload`, `rename`, `delete`, or `none` | depends on the type |
| `readonly` | Readers can run the project, but not change it | - |
| `autorun` | Starts by itself when a reader comes near it | - |
| `compare`, `pass`, `frame` | Compares the drawing [with a template](#a-drawing-to-copy) | - |
| `packages` | Python: packages of [PyPI](https://pypi.org), comma-separated. Typst: packages readers may import | - |
| `db` | SQL: a database in `public/`, such as `/world.sqlite` | - |
| `libraries` | Java: what programs may import, comma-separated: `scratch`, `nrw`, `junit` | `nrw`, `junit`, and `scratch` if a file imports it |
| `assets` | Comma-separated folders next to the page whose files the project can load, for example `assets` | - |
| `id` | Name under which changes are saved | derived from the content |
| `dock` | Readers can move the element [beside the text](/advanced/dock) | - |

`height`, `libraries` and `cdn` can be set for the whole book in `hyperbook.json` under `elements.codebude`.

On narrow screens the panels stack above each other and need more room than the `height` gives: the element then grows past it, so that nothing is cut off and the page scrolls instead. On wide screens the element keeps exactly the `height`.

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

# codebude

`:::codebude` is one IDE for all languages, in the reader's browser. Each file
is a fenced block with `file="…"`. The language of the first block is the type
of the project; `type="…"` names it where that is not enough:

| Type | First block | Main file |
|---|---|---|
| `java` | `java` | the file with `main` |
| `python` | `python` | `main.py` (turtle, pygame, console) |
| `web` | `html` | `index.html` |
| `p5` | `js` | `sketch.js` |
| `sql` | `sql` | each file; `setup.sql` runs first, or `db="/world.sqlite"` |
| `typst` | `typ` | `main.typ` |
| `openscad` | `scad` | `main.scad` |
| `pythonscad` (name it) | `python` | `main.py` |
| `ev3` (name it) | `json` | `main.blocks`, blocks for a LEGO EV3 |
| `calliope` | `calliope` | `main.calliope`, MakeCode blocks |
| `blockflow` | `scratch` | sprites with Scratch blocks, `Cat/code.scratch` for each |
| `assembler` | `asm` | `main.asm`, a mini PC with one accumulator |

Never write the files of `ev3`, `calliope` and `blockflow` yourself: leave them out, or take a
project the book has with `project="/folder"`.

## Java

The compiler is javac, so programs need their imports and a `main` method, and a
file is named after its public class. One fenced block per file:

    :::codebude{height="500px"}

    ```java file="Main.java"
    public class Main {
      public static void main(String[] args) {
        System.out.println(Calculator.add(1, 2));
      }
    }
    ```

    ```java file="Calculator.java"
    public class Calculator {
      public static int add(int a, int b) {
        return 0;
      }
    }
    ```

    ```java file="CalculatorTest.java" hidden
    import static org.junit.jupiter.api.Assertions.*;
    import org.junit.jupiter.api.*;

    class CalculatorTest {
      @Test @DisplayName("1 + 2 is 3")
      void adds() { assertEquals(3, Calculator.add(1, 2)); }
    }
    ```

    :::

A file with `@Test` methods adds the button "Run tests"; with `hidden` readers
do not see the file, only a report with one line for each test, named by
`@DisplayName`. `readonly` shows a file without letting readers change it.
Markdown blocks (`md file="Task.md"`) are shown rendered in a tab.

## Python tests

Functions with `assert` in a hidden file, never `#SCRIPT#`:

    ```python file="test_1.py" hidden
    from main import *

    def test_sum():
        assert total([1, 2]) == 3, "1 + 2 is 3"
    ```

## A drawing to copy

`:::codebude{compare pass="95"}` with the start in `main.py` and the finished
drawing in a second block, `python file="solution.py" role="solution"`. Readers
see the template and how close they are. Also for p5, web, openscad, pythonscad and
Scratch for Java.

## Attributes

`type`, `mode="preview"` (only the result, no code), `layout="page"` (the whole
IDE with file tree and panels), `project` (a folder in `public/` with the files
of the project), `asset-library` (folders in `public/` or addresses with
pictures and sounds readers can copy into their project), `main`, `height` (default
`500px`), `files` (what readers may do: `create,upload,rename,delete` or
`none`), `readonly`, `autorun`, `compare`, `pass`, `frame`, `packages` (Python:
PyPI), `db` (SQL), `libraries` (Java: `scratch` for
`org.openpatch.scratch.*`, `nrw` for the NRW Abitur classes `nrw.*`, `junit`;
scratch is found by itself when a file imports it), `assets` (folders next to
the page), `id`, `dock`.

Pictures, sounds and maps: `::file{path="bee.png" src="/bee.png"}`. Files next
to the page that the code names in quotation marks are found by themselves.

Not available in Java: Swing, JavaFX, networking, `DatabaseConnector`.

A block `md file="tutorial.md"` is a card beside the program that shows one step
at a time; each `##` begins a step.

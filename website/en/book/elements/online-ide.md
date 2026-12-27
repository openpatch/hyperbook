---
name: Online IDE
permaid: online-ide
navigation: hidden
---

# Online IDE

:::alert{warn}
**Deprecated:** This IDE is deprecated. Use the [Codebude element](/elements/codebude) instead.
:::

Java-like programming language (compiler, interpreter, debugger) with IDE that runs entirely in the browser.

## Attributes

| Attribute | Description | Default |
|---|---|---|
| `fileList` | Show the file list on the left | `true` |
| `pCode` | Show the PCode tab in the bottom panel | `false` |
| `bottomPanel` | Show the bottom panel | `true` |
| `errorList` | Show the error list in the bottom panel | `true` |
| `height` | Height of the editor | `calc(100dvh - 80px)` |
| `speed` | Execution speed | `1000` |
| `libraries` | Comma-separated list of libraries to preload, for example `nrw` | - |
| `outputWidth` | Width of the output panel next to the editor, as CSS, for example `60%` or `520px`. Useful for large Scratch stages. Can also be set for the whole book in `hyperbook.json` under `elements.onlineide.outputWidth`. | `300px` |
| `assets` | Comma-separated folders next to the page, for example `assets`. Their files appear in the file list, in their folders, and the export takes all of them along. See [Relative paths](#relative-paths). | - |

(See: https://github.com/martin-pabst/Online-IDE-new-compiler).

## Relative paths

A relative path in a program, such as `addCostume("hero", "assets/hero.png")`, starts from the folder of the page's Markdown file, just as it starts from the project folder on the desktop. Put an `assets` folder next to the page, and the same program runs in the book and in a desktop Java IDE with the same folder next to it. Every page in that folder shares it.

With `assets="assets"` readers also see that folder in the file list: its files, in their folders, read-only, and a click shows a picture or plays a sound. Nothing is downloaded before it is opened, so a folder of a thousand pictures does not slow the page down. When the reader exports the project, every file of the folder goes into the ZIP, not just the ones the program already uses, so the game can keep growing on the desktop.

```md
:::onlineide{libraries="scratch" assets="assets"}
...
:::
```

## Load files

Use `::file` directives inside the `:::onlineide` block to reference external files (such as images) that your Java code can access.

:::onlineide

::file{path="sky.jpg" src="/clouds.jpg"}

```java Main.java
Bitmap sky = new Bitmap("sky.jpg");
```

:::

````markdown
:::onlineide Main.java

::file{path="sky.jpg" src="/clouds.jpg"}

```java
Bitmap sky = new Bitmap("sky.jpg");
```

:::
````

The `::file` directive takes two parameters:
- `path`: The path where the file should be accessible from within your Java code (e.g., `/input/sky.jpg`). If left out, the file name of `src` is used.
- `src`: The source path to the file in your project (e.g., `images/sky.jpg`)

You can include multiple `::file` directives to reference multiple files.

## Hidden and read-only files

Files a reader should run but not see — the tests a solution has to pass, for
instance — can be hidden, and files a reader should only read can be locked
with `readonly`.

A hidden file stays part of the workspace: it still compiles, so the program
and its tests run against it. But it never shows in the file list, so readers
cannot open, edit or delete it. A file marked `readonly` shows in the file
list, but the IDE opens it for reading only.

Both work the same way on a `::file` and on a code block, as a flag:

````markdown
:::onlineide

::file{path="PunkteregelTest.java" src="tests/PunkteregelTest.java" hidden}
::file{path="Vorlage.java" src="files/Vorlage.java" readonly}

```java Beispiel.java
void main() {}
```

```java BeispielTest.java hidden
@Test class BeispielTest {}
```

:::
````

On a code block the flag stands after the file name, since the meta line of
the block is its name. A name may still contain spaces, as before — only the
bare words `hidden` and `readonly` are read as flags.

:::onlineide

````markdown A Hint
## Tip:

Tips are written in a simple Markdown syntax which
which allows **boldface** and the like, but also syntax
syntax highlighting in body text (`class square extends rectangle { }`)
and in whole paragraphs:

```

double v = Math.random()\*8 + 2; // Amount of speed between 2 and 10

double w = Math.random()*2*Math.PI; // angle between 0 and 2\*PI

vx = v \* Math.cos(w);

vy = v \* Math.sin(w);

```
````


```java Feuerwerk.java

new Feuerwerk();

class Feuerwerk extends Actor {

   public void act() {
      if(Math.random() < 0.03) {

         int funkenzahl = Math.floor(Math.random() * 50 + 30);
         int farbe = Color.randomColor(128);

         double x = Math.random() * 400 + 200;
         double y = Math.random() * 600;
         double lebensdauer = 60 + Math.random() * 60;
         for (int i = 0; i < funkenzahl; i++) {
            new Funke(x, y, farbe, lebensdauer);
         }
         Sound.playSound(Sound.cannon_boom);

      }
   }

}

class Funke extends Circle {
   double vx;
   double vy;
   double lebensdauer;           // lebensdauer in 1/30 s

   Funke(double x, double y, int farbe, double lebensdauer) {
      super(x, y, 4);
      double winkel = Math.random() * 2 * Math.PI;
      double v = Math.random() * 15 + 5;
      vx = v * Math.cos(winkel);
      vy = v * Math.sin(winkel);
      setFillColor(farbe);
      this.lebensdauer = lebensdauer;
   }

   public void act() {
      lebensdauer--;
      move(vx, vy);
      vy = vy + 0.2;
      if(lebensdauer < 30) {
         setAlpha(lebensdauer / 30);
      }
      if(isOutsideView() || lebensdauer < 0) {
         destroy();
      }
   }

}

```

:::

`````markdown
:::onlineide

````markdown A Hint
## Tip:

Tips are written in a simple Markdown syntax which
which allows **boldface** and the like, but also syntax
syntax highlighting in body text (`class square extends rectangle { }`)
and in whole paragraphs:

```

double v = Math.random()\*8 + 2; // Amount of speed between 2 and 10

double w = Math.random()*2*Math.PI; // angle between 0 and 2\*PI

vx = v \* Math.cos(w);

vy = v \* Math.sin(w);

```
````

```java Feuerwerk.java

new Feuerwerk();

class Feuerwerk extends Actor {

   public void act() {
      if(Math.random() < 0.03) {

         int funkenzahl = Math.floor(Math.random() * 50 + 30);
         int farbe = Color.randomColor(128);

         double x = Math.random() * 400 + 200;
         double y = Math.random() * 600;
         double lebensdauer = 60 + Math.random() * 60;
         for (int i = 0; i < funkenzahl; i++) {
            new Funke(x, y, farbe, lebensdauer);
         }
         Sound.playSound(Sound.cannon_boom);

      }
   }

}

class Funke extends Circle {
   double vx;
   double vy;
   double lebensdauer;           // lebensdauer in 1/30 s

   Funke(double x, double y, int farbe, double lebensdauer) {
      super(x, y, 4);
      double winkel = Math.random() * 2 * Math.PI;
      double v = Math.random() * 15 + 5;
      vx = v * Math.cos(winkel);
      vy = v * Math.sin(winkel);
      setFillColor(farbe);
      this.lebensdauer = lebensdauer;
   }

   public void act() {
      lebensdauer--;
      move(vx, vy);
      vy = vy + 0.2;
      if(lebensdauer < 30) {
         setAlpha(lebensdauer / 30);
      }
      if(isOutsideView() || lebensdauer < 0) {
         destroy();
      }
   }

}

```

:::
`````

## With others libraries

| Library | Parameter | Description |
| --- | --- | --- |
| Abitur classes NRW | libraries="nrw" | Class library for use in the central Abitur of North Rhine-Westphalia |
| Graphics and Games Library | libraries="gng" | Graphical class library for the Bavarian computer science books of the Cornelsen publishing house |
| Abitur classes Lower Saxony | libraries="niedersachsen" | Class library for use in the Abitur Lower Saxony |
| Scratch for Java | libraries="scratch" | Scratch-like class library (Stage, Sprite, costumes, sounds) — a port of [org.openpatch.scratch](https://scratch4j.openpatch.org) |
| Zeichnen mit Java | libraries="zeichnen" | Class library of the book "Zeichnen mit Java" (packages `zeichnen`, `turtle`, `farbmanagment`) |

:::onlineide{height="500px" libraries="nrw"}

```java Test.java

var l = new List<Integer>();
l.append(1);

```

:::

````
:::onlineide{height="500px" libraries="nrw"}

```java Test.java

var l = new List<Integer>();
l.append(1);

```

:::
````

### Scratch for Java

`libraries="scratch"` makes the classes of
[Scratch for Java](https://scratch4j.openpatch.org) available: `Stage`, `Sprite`,
`AnimatedSprite`, `UISprite`, `Pen`, `Text`, `Camera`, `Timer` and the rest of
the library. Programs written for the desktop library run unchanged in the
browser, with two differences:

- No `import org.openpatch.scratch.*;` — the Online IDE has no packages, all
  classes are available right away.
- Everything that only a desktop program can do (the pixel buffer, recording,
  the file system, fullscreen, vertex shaders) compiles, but reports in the
  output that it does nothing.

As on the desktop, create the `Window` first and put the stage into it; a stage
is always as big as its window, so a stage has no `super(width, height)`.

The built-in costumes, sounds and backdrops of the library are bundled, so an
example needs no assets of its own. Browse the costumes on the
[Sprites](https://scratch4j.openpatch.org/sprites) page of the Scratch for Java
documentation.

In the example below the bunny follows the mouse pointer and plays a sound
whenever it reaches the carrot.

:::onlineide{height="500px" libraries="scratch"}

```java MyStage.java

Window window = new Window(480, 360);
window.setStage(new MyStage());

class MyStage extends Stage {

   MyStage() {
      addBackdrop("background");
      add(new Bunny());
      add(new Carrot());
   }

}

class Bunny extends Sprite {

   public void whenAddedToStage() {
      addCostume("bunny1_walk1");
      addCostume("bunny1_walk2");
      addSound("handleCoins");
      setSize(60);
      setRotationStyle(RotationStyle.LEFT_RIGHT);
      setPosition(-180, -40);
      say("Move your mouse!", 2000);
   }

   public void run() {
      if (distanceToMousePointer() > 10) {
         pointTowardsMousePointer();
         move(2);
         if (getTimer().everyMillis(150)) {
            nextCostume();
         }
      }
      if (isTouchingSprite(Carrot.class)) {
         playSound("handleCoins");
         getTouchingSprite(Carrot.class).goToRandomPosition();
      }
   }

   public void whenClicked() {
      say("Hop!", 1000);
   }

}

class Carrot extends Sprite {

   public void whenAddedToStage() {
      addCostume("carrot");
      setSize(50);
      setPosition(120, -40);
   }

   public void run() {
      turnRight(1);
   }

}

```

:::

`````markdown
:::onlineide{height="500px" libraries="scratch"}

```java MyStage.java

Window window = new Window(480, 360);
window.setStage(new MyStage());

class MyStage extends Stage {

   MyStage() {
      addBackdrop("background");
      add(new Bunny());
      add(new Carrot());
   }

}

class Bunny extends Sprite {

   public void whenAddedToStage() {
      addCostume("bunny1_walk1");
      addCostume("bunny1_walk2");
      addSound("handleCoins");
      setSize(60);
      setRotationStyle(RotationStyle.LEFT_RIGHT);
      setPosition(-180, -40);
      say("Move your mouse!", 2000);
   }

   public void run() {
      if (distanceToMousePointer() > 10) {
         pointTowardsMousePointer();
         move(2);
         if (getTimer().everyMillis(150)) {
            nextCostume();
         }
      }
      if (isTouchingSprite(Carrot.class)) {
         playSound("handleCoins");
         getTouchingSprite(Carrot.class).goToRandomPosition();
      }
   }

   public void whenClicked() {
      say("Hop!", 1000);
   }

}

class Carrot extends Sprite {

   public void whenAddedToStage() {
      addCostume("carrot");
      setSize(50);
      setPosition(120, -40);
   }

   public void run() {
      turnRight(1);
   }

}

```

:::
`````

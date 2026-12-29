---
translationOf: "0fc6e19cc2"
name: Codebude
permaid: codebude
---

# Codebude

Eine IDE für Java, Python, Websites, SQL, p5.js, Typst, OpenSCAD, PythonSCAD, Figuren mit Blöcken, Roboter, den Calliope mini und Assembler, die ganz im Browser läuft: Dateien in Reitern, Ausgabe, Tests, und ein Debugger für Java und Python. [Mehr über Codebude](https://codebude.openpatch.org/) (englisch).

Jede Datei ist ein Codeblock mit ihrem Namen. Die Sprache des ersten Blocks sagt, was für ein Projekt es ist; `type` sagt es, wo das nicht reicht.

| Erster Block | `type` | Beginnt mit |
|---|---|---|
| `java` | `java` | der Datei mit `main` |
| `python` | `python` | `main.py` |
| `html` | `web` | `index.html` |
| `js` | `p5` | `sketch.js` |
| `sql` | `sql` | jeder Datei für sich, davor `setup.sql` |
| `typ` | `typst` | `main.typ` |
| `scad` | `openscad` | `main.scad` |
| `python` | `pythonscad` (nötig) | `main.py` |
| `json` | `ev3` (nötig) | den Blöcken eines Roboters (LEGO EV3) |
| `calliope` | `calliope` | `main.calliope`, den Blöcken eines Calliope mini |
| `scratch` | `blockflow` | den Figuren, je ein Ordner mit einer `code.scratch` |
| `asm` | `assembler` | `main.asm` |

Mit `main="…"` beginnt ein Projekt mit einer anderen Datei.

## Java

Java ist Standard-Java: Der Compiler ist javac. Programme brauchen deshalb ihre Importe und eine `main`-Methode, und die Meldungen sind dieselben wie am Desktop.

:::codebude{height="420px"}

```java file="Main.java"
public class Main {
  public static void main(String[] args) {
    Account account = new Account();
    account.deposit(50);
    account.withdraw(80);
    System.out.println("Kontostand: " + account.getBalance());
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
  @Test @DisplayName("Abheben verringert den Kontostand")
  void withdraw() {
    Account account = new Account();
    account.deposit(50);
    assertTrue(account.withdraw(30));
    assertEquals(20, account.getBalance());
  }

  @Test @DisplayName("Zu viel wird abgelehnt")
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
  @Test @DisplayName("Zu viel wird abgelehnt")
  void tooMuch() { … }
}
```

:::
````

## Attribute

| Attribut | Beschreibung | Standard |
|---|---|---|
| `type` | `java`, `python`, `web`, `p5`, `sql`, `typst`, `openscad`, `pythonscad`, `ev3`, `calliope`, `blockflow` oder `assembler` | nach dem ersten Block |
| `mode` | `preview` zeigt nur das Ergebnis, ohne den Code | `editor` |
| `layout` | `page` zeigt [die ganze IDE](#die-ganze-ide): Dateibaum, Bereiche, Klassendiagramm und Editoren für Bilder und Töne | `compact` |
| `project` | Ein Ordner des Buchs, dessen Dateien [das Projekt](#ein-projekt-in-einem-ordner) sind | - |
| `asset-library` | Bilder, Töne und andere Dateien, die Lesende [in ihr Projekt kopieren](#eine-asset-bibliothek) können | - |
| `main` | Die Datei, mit der das Projekt beginnt | siehe oben |
| `height` | Höhe des Elements | `500px`, mit `layout="page"` `700px` |
| `files` | Was Lesende mit Dateien tun dürfen: `create`, `upload`, `rename`, `delete` in beliebiger Auswahl, oder `none` | je nach Art |
| `readonly` | Lesende können das Projekt starten, aber nicht ändern | - |
| `autorun` | Startet von selbst, sobald jemand in die Nähe kommt | - |
| `compare`, `pass`, `frame` | Vergleicht die Zeichnung [mit einer Vorlage](#eine-zeichnung-nachbauen) | - |
| `packages` | Python: Pakete von [PyPI](https://pypi.org), durch Kommas getrennt. Typst: Pakete, die Lesende importieren dürfen | - |
| `db` | SQL: eine Datenbank in `public/`, etwa `/welt.sqlite` | - |
| `libraries` | Java: was Programme importieren dürfen, durch Kommas getrennt: `scratch`, `nrw`, `junit`, `zeichnen` | `nrw`, `junit`, und `scratch`, wenn eine Datei es importiert |
| `assets` | Ordner neben der Seite, durch Kommas getrennt, deren Dateien das Projekt laden kann, zum Beispiel `assets` | - |
| `id` | Name, unter dem Änderungen gespeichert werden | aus dem Inhalt |
| `dock` | Lesende können das Element [neben den Text](/advanced/dock) legen | - |

`height`, `layout`, `files`, `libraries`, `asset-library` (als `assetLibrary`) und `cdn` lassen sich für das ganze Buch in der `hyperbook.json` unter `elements.codebude` einstellen.

Auf schmalen Bildschirmen stehen die Bereiche übereinander und brauchen mehr Platz, als die `height` hergibt: Das Element wächst dann darüber hinaus, damit nichts abgeschnitten wird und die Seite stattdessen scrollt. Auf breiten Bildschirmen behält das Element genau die `height`.

## Tests

Eine Datei mit `@Test`-Methoden fügt den Knopf „Tests starten“ hinzu. Mit `hidden` sehen Lernende die Datei nicht, sondern nur den Bericht: eine Zeile für jeden Test, mit seinem `@DisplayName` und dem erwarteten Ergebnis. Braucht ein Test eine Methode, die es noch nicht gibt, steht das im Bericht, und das Programm selbst läuft trotzdem. Geheim ist ein versteckter Test nicht: Er ist Teil der Seite.

## Python, Websites und die anderen

:::codebude{height="360px"}

```python file="main.py"
import turtle

for _ in range(4):
    turtle.forward(100)
    turtle.left(90)
```

:::

- **Python**: turtle, pygame und die Konsole brauchen keine Einstellung. `input()` fragt in der Konsole. Tests sind Funktionen in einer Datei `test_….py`: `from main import *`, dann `assert`.
- **Websites** und **p5.js** haben mehrere Seiten und Dateien, eine Konsole und eine Adresszeile. Ein Bild des Buchs heißt darin wie auf jeder Seite: `src="/images/biene.png"`.
- **SQL** arbeitet mit einer Datenbank (`db="/welt.sqlite"`), mit einer Datei `setup.sql` aus `CREATE TABLE` und `INSERT`, oder mit beidem. Alle Lesenden haben ihre eigene Kopie.
- **Typst**, **OpenSCAD** und **PythonSCAD** folgen dem, was geschrieben wird. Für OpenSCAD sind BOSL2 und MCAD da. Das PDF oder das Modell für den 3D-Drucker gibt es auf Knopfdruck.
- Mit `mode="preview"` steht nur das Ergebnis auf der Seite: ein Dokument, ein Modell, eine Skizze.

## Figuren mit Blöcken

Ein Projekt der Art `blockflow` hat Figuren, Kostüme, Klänge und die Blöcke von Scratch 3. Es besteht aus vielen Dateien und liegt deshalb [in einem Ordner](#ein-projekt-in-einem-ordner) des Buchs:

::codebude{type="blockflow" project="/codebude/fish" height="620px" id="codebude-fish"}

```md
::codebude{type="blockflow" project="/codebude/fish" height="620px"}
```

```
public/codebude/fish/
├─ Stage/code.scratch   die Bühne: Blöcke, und Variablen für alle Figuren
├─ Stage/sea.svg        ein Bühnenbild
├─ Fish/code.scratch    eine Figur: Blöcke, Position, Größe
└─ Fish/fish-1.svg      ein Kostüm
```

Ohne `project` beginnen Lesende mit einer leeren Bühne. Lesende können Figuren hinzufügen und ändern; `files="none"` verbietet neue Dateien. Mit `mode="preview"` steht nur die Bühne auf der Seite.

Diese Dateien schreibst du nicht von Hand: Erstelle das Projekt in [Codebude](https://codebude.openpatch.org/), das auch `.sb3`-Dateien aus Scratch öffnet, lade es als ZIP-Datei herunter und entpacke es in `public/`.

:::alert{info}

Dieser Teil von Codebude enthält die Engine von Scratch und steht, anders als der Rest, unter der Lizenz AGPL-3.0. Ein Buch bekommt ihn nur, wenn eine Seite ihn benutzt.

:::

## Calliope mini und EV3

Mit `calliope` programmiert man einen [Calliope mini](https://calliope.cc) mit den Blöcken von MakeCode. Daneben ist ein Simulator, und ein Knopf speichert das Programm für die Platine oder schickt es in Chrome und Edge über USB dorthin.

::codebude{type="calliope" project="/codebude/face" height="560px" id="codebude-face"}

```md
::codebude{type="calliope" project="/codebude/face" height="560px"}
```

`::codebude{type="calliope"}` beginnt ohne Blöcke. `ev3` geht genauso, für einen Roboter LEGO EV3 und mit der Datei `main.blocks`.

## Assembler

`assembler` ist ein kleiner Computer mit Bildschirm, Tasten und einem Speicher, dem Lesende zusehen können, während sie das Programm Schritt für Schritt durchgehen.

:::codebude{height="560px" id="codebude-assembler"}

```asm file="main.asm"
; Eine rote Linie oben auf dem Bildschirm.
; Schiebe den Regler für die Geschwindigkeit nach links und sieh ihr zu.
        LOAD #SCREEN
        STORE pointer       ; die Adresse des nächsten Pixels

loop:   LOAD #RED
        STORE [pointer]     ; in die Zelle, deren Adresse in pointer steht
        LOAD pointer
        ADD one
        STORE pointer
        SUB end             ; 0, wenn die Zeile voll ist
        JZERO done
        JUMP loop

done:   HALT

pointer: 0
one:     1
end:     SCREEN+32          ; eine Zeile hat 32 Pixel
```

:::

Das Programm lässt sich für den Game Boy speichern. Alle Befehle stehen in der [Beschreibung des Mini-PCs](https://github.com/openpatch/codebude/tree/main/packages/assembler#readme) (englisch).

## Die ganze IDE

Ohne `layout` ist Codebude für eine Aufgabe in einem Text gemacht. Mit `layout="page"` ist es die IDE von [codebude.openpatch.org](https://codebude.openpatch.org/): ein Dateibaum, Bereiche für Probleme, Konsole, Klassendiagramm und Objekte, die Referenz der Bibliotheken, der Bühnen-Designer und Editoren für Bilder, Töne und Karten.

:::codebude{layout="page" height="640px" files="open" id="codebude-page"}

```java file="Main.java"
public class Main {
  public static void main(String[] args) {
    Animal bee = new Animal("Biene", 6);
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
    return name + " hat " + legs + " Beine";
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

Das braucht Platz: Nimm eine Seite mit [`layout: wide`](/advanced/wide-layout-demo), oder lass Lesende das Vollbild öffnen. Ist es schmaler als 760 Pixel, zeigt es den Code oder die Ausgabe, mit Knöpfen zum Wechseln. Für das ganze Buch:

```json title="hyperbook.json"
{
  "elements": {
    "codebude": { "layout": "page" }
  }
}
```

Einzelne Elemente kehren mit `layout="compact"` zurück. Bei `mode="preview"` hat `layout` keine Wirkung.

## Ein Projekt in einem Ordner

`project="/codebude/fish"` nimmt alle Dateien eines Ordners in `public/` oder `book/` als Projekt. Ohne den Schrägstrich am Anfang liegt der Ordner neben der Seite. Das geht mit jeder Art; nenne sie mit `type`.

- Ein Codeblock mit demselben Dateinamen ersetzt die Datei aus dem Ordner. So können sich mehrere Aufgaben ein Projekt teilen.
- Dateien, die mit einem Punkt beginnen, bleiben weg, in `book/` auch Markdown-Dateien, weil das Seiten sind.
- `assets` ist etwas anderes: Es fügt Dateien unter dem Pfad hinzu, den sie neben der Seite haben, für Programme, die sie laden.

## Eine Asset-Bibliothek

In einer Asset-Bibliothek suchen Lesende Bilder, Töne und andere Dateien aus und kopieren, was sie brauchen, in ihr Projekt. Nenne einen Ordner des Buchs:

:::codebude{asset-library="/codebude/art" height="460px" id="codebude-library"}

```html file="index.html"
<!doctype html>
<html>
<body>
  <h1>Mein Haustier</h1>
  <!-- Nimm ein Bild aus der Asset-Bibliothek, dann: <img src="…"> -->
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

Der Knopf für die Bibliothek ist über dem Dateibaum, den der erste Knopf in der Leiste der Reiter öffnet. In Projekten mit Figuren ist er unter der Bühne.

| `asset-library="…"` | |
|---|---|
| `/codebude/art` | Ein Ordner in `public/` oder `book/`. Seine Unterordner werden Ordner und Kategorien |
| `/codebude/art/library.json` | Eine Liste, die du geschrieben hast, etwa mit Namen in mehreren Sprachen. Sie gilt auch, wenn sie in dem Ordner liegt |
| `https://example.com/art/` | Ein Ordner mit einer `library.json` auf einer anderen Website, die das erlauben muss ([CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS)) |
| `https://github.com/du/art` | Ein Repository auf GitHub mit einer `library.json`, oder ein Ordner darin |

Mehrere trennst du mit Kommas. `npx @code-bude/cli assets mein-ordner` schreibt die `library.json` eines Ordners; nur Bibliotheken außerhalb des Buchs brauchen sie.

Für Projekte mit Figuren hat eine Bibliothek diese Ordner. Eine Figur kann ihre Blöcke mitbringen:

```
art/
├─ costumes/Tiere/biene.svg
├─ backdrops/wiese.svg
├─ sounds/plopp.wav
└─ sprites/Tiere/Katze/   katze-1.svg, katze-2.svg, miau.wav, code.scratch
```

Mit einer Bibliothek dürfen Lesende Dateien anlegen, wenn `files` nichts anderes sagt. Für das ganze Buch steht sie in `hyperbook.json`:

```json title="hyperbook.json"
{
  "elements": {
    "codebude": { "assetLibrary": "/codebude/art" }
  }
}
```

Dort beginnen Pfade im Hauptordner des Buchs. Ein Element mit `asset-library=""` hat keine. `ev3`, `calliope` und `assembler` haben keine Asset-Bibliothek.

## Eine Anleitung

Eine Datei `tutorial.md` in einem Projekt erscheint als Karte, immer ein Schritt auf einmal. Jede Überschrift mit `##` beginnt einen Schritt:

````md
:::codebude

```python file="main.py"
import turtle
```

```md file="tutorial.md"
## Vorwärts
Schreibe `turtle.forward(100)` und starte das Programm.

## Drehen
Drehe dich jetzt mit `turtle.left(90)`.
```

:::
````

## Eine Zeichnung nachbauen

Mit `compare` sehen Lesende eine Vorlage neben ihrer eigenen Zeichnung, und wie nah sie ihr schon sind. Die Vorlage ist, was der Code in einem Block mit `role="solution"` zeichnet, oder ein Bild mit `role="target"`:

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

`pass` sagt, wie viel Prozent genügen. Das geht mit Python, p5.js, Websites, OpenSCAD, PythonSCAD und Scratch for Java. `frame` sagt, nach wie vielen Bildern eine p5.js-Skizze verglichen wird. Die Dateien der Lösung dürfen so heißen wie die der Lesenden, was Java braucht. Die Lösung steht im Quelltext der Seite; ein Bild als Vorlage verrät nichts.

## Dateien

- `hidden` hinter dem Dateinamen versteckt eine Datei, `readonly` zeigt sie, ohne dass sie sich ändern lässt.
- Markdown (`` ```md file="Aufgabe.md" ``) wird formatiert in einem Reiter angezeigt.
- `::file{path="biene.png" src="/biene.png"}` fügt eine Datei des Buchs hinzu: Bilder, Töne, Schriften, Shader oder Karten von [Tiled](https://www.mapeditor.org).
- Mit `files="create,rename"` dürfen Lesende Dateien anlegen und umbenennen, `files="none"` verbietet beides. Ändern dürfen sie immer alle Dateien, die nicht `readonly` sind. So kann eine Aufgabe Dateien zum Lesen haben und eine zum Bearbeiten.
- `"codebude": { "files": "open" }` unter `elements` in `hyperbook.json` stellt das für alle Seiten ein: `open` erlaubt alles, auch Dateien hochzuladen und ein Projekt aus einer ZIP-Datei zu öffnen.
- Dateien neben der Seite werden von selbst gefunden, wenn das Programm sie nennt, etwa in `addCostume("biene", "assets/biene.png")`. Eine Karte lädt weitere Dateien; nenne ihren Ordner mit `assets="assets"`.

## Scratch für Java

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

## Woher die Dateien kommen

Geladen wird nur, was eine Seite braucht, und erst, wenn jemand in die Nähe des Elements kommt: der Compiler für Java, Python nur für Python, und so weiter.

Ohne Einstellung legt der Build die Teile, die das Buch benutzt, neben das Buch, und sonst nichts: Ein Buch nur mit Java bekommt kein Python. Mit `cdn` laden Lesende sie von `cdn.openpatch.org` oder von einer eigenen Adresse, und das Buch bleibt klein:

```json title="hyperbook.json"
{
  "elements": {
    "codebude": { "cdn": true }
  }
}
```

## Statt der anderen IDEs

Die bisherigen IDEs werden nicht mehr angezeigt. Wandle sie mit diesem Befehl in Codebude-Blöcke um.

```sh
npx hyperbook migrate --codebude            # alle
npx hyperbook migrate --codebude pyide,p5   # nur diese
npx hyperbook migrate --codebude --dry-run  # nur zeigen
```

Der Befehl liest auch Übersetzungen (`seite.de.md`) und die Vorlagen von Datenseiten (`templates/`). Importe, die fast alle Seiten einer
Vorlage brauchen, stehen danach in der Vorlage, die übrigen in den Daten der Seite. Erzeugt ein anderes Programm diese Daten, ändere es dort.
In Beispielen aus Vorlagen bleibt nicht erhalten, was Lesende geändert haben.

- Lesende behalten ihre Arbeit: Jedes Element behält seine `id`, und Codebude übernimmt, was dort gespeichert ist.
- Java aus der Online-IDE wird Standard-Java: Importe kommen dazu, und Anweisungen außerhalb einer Methode bekommen ein `main`.
- Tests der PyIDE mit `#SCRIPT#` werden Funktionen mit `assert`.
- Was sich nicht umwandeln lässt, bleibt und wird aufgelistet. Das sind vor allem Programme mit den eigenen Grafikklassen der Online-IDE, etwa `World` und `Bitmap`.

Sieh dir das Ergebnis mit `git diff` an und probiere die Seiten aus, bevor du sie veröffentlichst.

---
translationOf: "003fac0ad3"
name: Codebude
permaid: codebude
---

# Codebude

Eine IDE für Java, Python, Websites, SQL, p5.js, Typst, OpenSCAD, PythonSCAD und Roboter, die ganz im Browser läuft: Dateien in Reitern, Ausgabe, Tests, und ein Debugger für Java und Python. [Mehr über Codebude](https://codebude.openpatch.org/) (englisch).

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
| `type` | `java`, `python`, `web`, `p5`, `sql`, `typst`, `openscad`, `pythonscad` oder `ev3` | nach dem ersten Block |
| `mode` | `preview` zeigt nur das Ergebnis, ohne den Code | `editor` |
| `main` | Die Datei, mit der das Projekt beginnt | siehe oben |
| `height` | Höhe des Elements | `500px` |
| `files` | Was Lesende mit Dateien tun dürfen: `create`, `upload`, `rename`, `delete` in beliebiger Auswahl, oder `none` | je nach Art |
| `readonly` | Lesende können das Projekt starten, aber nicht ändern | - |
| `autorun` | Startet von selbst, sobald jemand in die Nähe kommt | - |
| `compare`, `pass`, `frame` | Vergleicht die Zeichnung [mit einer Vorlage](#eine-zeichnung-nachbauen) | - |
| `packages` | Python: Pakete von [PyPI](https://pypi.org), durch Kommas getrennt. Typst: Pakete, die Lesende importieren dürfen | - |
| `db` | SQL: eine Datenbank in `public/`, etwa `/welt.sqlite` | - |
| `libraries` | Java: was Programme importieren dürfen, durch Kommas getrennt: `scratch`, `nrw`, `junit` | `nrw`, `junit`, und `scratch`, wenn eine Datei es importiert |
| `assets` | Ordner neben der Seite, durch Kommas getrennt, deren Dateien das Projekt laden kann, zum Beispiel `assets` | - |
| `id` | Name, unter dem Änderungen gespeichert werden | aus dem Inhalt |
| `dock` | Lesende können das Element [neben den Text](/advanced/dock) legen | - |

`height`, `libraries` und `cdn` lassen sich für das ganze Buch in der `hyperbook.json` unter `elements.codebude` einstellen.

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

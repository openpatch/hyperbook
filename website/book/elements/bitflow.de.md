---
translationOf: "01bbe88e9d"
name: Bitflow
permaid: bitflow
---

# Bitflow

Das `bitflow`-Element bettet eine [bitflow](https://bitflow.openpatch.org)-Lernkontrolle ein — eine
Abfolge von Aufgaben, die deine Leserinnen und Leser bearbeiten und die dabei ausgewertet wird. Das
passt gut als Überprüfung am Ende eines Kapitels. Du musst dafür **kein** HTML schreiben.

## Grundlegende Verwendung

Lege eine Flow-Datei (`.bitflow`, enthält JSON) neben deine Seite (oder nach `public/`) und verweise mit dem Element darauf:

```markdown
::bitflow{id="bitflow-example" height="600px" src="quiz.de.bitflow"}
```

::bitflow{id="bitflow-example" height="600px" src="quiz.de.bitflow"}

## Attribute

| Attribut   | Beschreibung                                          | Standard            |
| ---------- | ----------------------------------------------------- | ------------------- |
| `id`       | Eindeutige Kennung für diesen Flow                    | automatisch erzeugt |
| `height`   | Höhe des Containers, zum Beispiel `600px` oder `100%`; `auto` wächst mit dem Ablauf mit | `600px`             |
| `maxHeight` | Wie hoch der Container höchstens wird, mit `height="auto"` genauso wie mit einer festen `height`, zum Beispiel `80vh`; darüber scrollt der Schritt | -       |
| `src`      | Pfad zur Flow-Datei                                   | -                   |
| `locale`   | Sprache der Oberfläche (siehe unten)                  | Sprache des Buches  |
| `readonly` | Den Flow anzeigen, ohne Antworten anzunehmen          | aus                 |

Auf einem schmalen Bildschirm wächst der Flow nie über das hinaus, was unter der Kopfzeile des Buches
Platz hat, egal welche `height` du angegeben hast — Prüfen, Zurück und Weiter bleiben sichtbar, und
der Schritt scrollt in seiner eigenen Box, statt dass die ganze Seite darum herum scrollt.

Der Flow wird beim Bauen des Buches gelesen, nicht vom Browser der Lesenden geladen. Eine fehlende
oder fehlerhafte Datei wird beim Bauen als Warnung mit Seite und Zeile gemeldet, du erfährst also
beim Schreiben davon und nicht erst von Lesenden, die auf eine leere Stelle schauen. Ein gebautes
Buch braucht kein Netz, um eine Lernkontrolle zu öffnen. Der Build läuft trotzdem durch — das Element
zeigt dann einfach nichts an — sieh also in die Build-Ausgabe, wenn eine Lernkontrolle fehlt.

Die Knöpfe und Rückmeldungen des Flows sind auf `en`, `de`, `fr`, `nl`, `es`, `it`, `pt` und `tr`
übersetzt. Ein Buch in einer anderen Sprache bekommt die englischen Texte — die Aufgaben selbst sind
immer das, was du im Flow geschrieben hast.

## Speichern und neu beginnen

Antworten werden während des Bearbeitens im Browser gespeichert und sind auch beim nächsten Besuch
noch da. Der Knopf unten rechts verwirft den Versuch und beginnt einen neuen.

Wenn du den Flow änderst und das Buch neu baust, passt ein zur alten Fassung gespeicherter Versuch
nicht mehr. Statt einen halb wiederhergestellten Versuch zu zeigen, beginnt das Element dann still
einen neuen.

## Drucken

Beim Drucken der Seite — aus dem Browser heraus oder über den `end-certificate`-Schritt eines Flows —
wird der gesamte Flow gedruckt, nicht nur das, was im Container auf dem Bildschirm Platz hatte. Der
Zurücksetzen-Knopf und die Leiste mit Prüfen/Zurück/Weiter fehlen auf dem Ausdruck, da beide auf
Papier ohne Bedeutung sind.

## Was Lesende herunterladen

Ein Flow lädt nur die Aufgabentypen, die er wirklich verwendet. Eine Seite mit drei
Multiple-Choice-Fragen bezahlt nicht für die Mathematik-Aufgabe, die einen Formeleditor mitbringt.
Auf einer Seite ohne `bitflow`-Element wird gar nichts geladen.

## Erstellen

Baue einen Flow auf [bitflow.openpatch.org](https://bitflow.openpatch.org) und speichere ihn als
Datei neben deiner Seite. Die Autorenansicht ist nicht Teil des Buches — Lesende sehen immer nur den
Flow selbst.

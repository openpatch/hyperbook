---
translationOf: "b601d7db9d"
name: Texteingabe
---

# Texteingabe

Mit `::textinput` fügst du ein Textfeld in die Seite ein. Der Browser speichert die Eingabe mit Dexie lokal, sodass sie beim Neuladen erhalten bleibt.

## Attribute

| Attribut | Beschreibung | Standardwert |
|---|---|---|
| `id` | Kennung zum Speichern der Eingabe | automatisch erzeugt |
| `placeholder` | Hinweis im leeren Textfeld | - |
| `height` | Höhe des Textfelds | `200px` |

## Einfaches Textfeld

```md
::textinput
```

::textinput

## Mit Platzhalter

Ein Platzhalter zeigt, was in das Feld gehört.

```md
::textinput{placeholder="Deine Lösung"}
```

::textinput{placeholder="Deine Lösung"}

## Eigene Höhe

Mit `height` legst du die Höhe des Textfelds fest.

```md
::textinput{height="400px"}
```

::textinput{height="400px"}

## Beide Optionen kombinieren

Du kannst Platzhalter und Höhe zusammen angeben.

```md
::textinput{placeholder="Hier Text eingeben" height="300px"}
```

::textinput{placeholder="Hier Text eingeben" height="300px"}

## Eigene ID

Gib jedem Textfeld eine eigene ID, um mehrere Antworten auf derselben Seite unabhängig voneinander zu speichern.

```md
::textinput{id="answer-1" placeholder="Erste Antwort"}

::textinput{id="answer-2" placeholder="Zweite Antwort"}
```

::textinput{id="answer-1" placeholder="Erste Antwort"}

::textinput{id="answer-2" placeholder="Zweite Antwort"}

:::alert{info}
Der Browser speichert den Text automatisch unter der ID des Felds. Verwende für jedes Feld eine eindeutige ID, damit die Antworten auch nach dem Neuladen richtig zugeordnet bleiben.
:::

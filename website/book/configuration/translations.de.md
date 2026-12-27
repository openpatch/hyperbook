---
translationOf: "ce65ab0647"
name: Übersetzungen
index: 4
---

# Übersetzungen

Ein Buch kann in mehreren Sprachen gebaut werden. Jede Seite behält in allen eine
Adresse: Die Ausgangssprache liegt wie bisher an ihrem Ort, jede andere Sprache
unter ihrem Kürzel (`/setup` und `/de/setup`). Das Sprachmenü im Kopf führt zur
selben Seite in einer anderen Sprache.

## Einschalten

Trage die Sprachen in die `hyperbook.json` ein. Die erste ist die Ausgangssprache,
in der das Buch geschrieben ist:

```json
{
  "name": "Handbook",
  "languages": ["en", "de"],
  "translations": {
    "de": {
      "name": "Handbuch",
      "description": "Ein Handbuch"
    }
  }
}
```

`translations` enthält die Einstellungen, die in einer Sprache anders sind: den
Namen, die Beschreibung, die Links im Kopf. Objekte werden Schlüssel für
Schlüssel mit den übrigen Einstellungen zusammengeführt; eine Liste (wie `links`)
ersetzt die Liste der Ausgangssprache.

## Eine Seite übersetzen

Eine Übersetzung liegt neben ihrer Seite, mit der Sprache vor der Endung:

```
book/
  index.md
  index.de.md
  setup.md
  setup.de.md
  notes.md          (noch keine Übersetzung)
```

Der Frontmatter der Übersetzung wird über den der Seite gelegt, ihr Text ersetzt
den Text der Seite. Eine Übersetzung braucht also nur, was anders ist, meist den
Namen:

```md
---
name: Einrichtung
---

# Einrichtung

Installiere es.
```

`index`, `permaid`, `scripts` und alles, was die Übersetzung nicht setzt, kommen
aus `setup.md`. Die Navigation ist in jeder Sprache gleich und wird nach den Namen
der Ausgangssprache sortiert.

Eine Seite ohne Übersetzung zeigt ihren Text in der Ausgangssprache, mit dem
Hinweis, dass sie noch nicht übersetzt ist. Setze `translate: false` bei einer
Seite, die absichtlich in der Ausgangssprache bleibt, etwa einem Changelog: Sie
wird ohne den Hinweis gezeigt.

Das Glossar funktioniert genauso (`glossary/sprite.de.md`), ebenso Snippets
(`snippets/hint.de.md.hbs` wird auf Deutsch statt `snippets/hint.md.hbs`
verwendet).

## Seiten aus Daten

Eine Seite aus einer JSON- oder YAML-Datei und einer Vorlage wird mit einer
gleichnamigen Datendatei übersetzt: `api.de.md.json` neben `api.md.json`. Sie
braucht nur die übersetzten Felder; sie werden über die Daten der Seite gelegt,
bevor die Vorlage läuft:

```json
{
  "description": "Bewegt die Figur."
}
```

Vorlagen bleiben in jeder Sprache gleich. Ihre Wörter kommen aus
`templates/strings.json` und für eine Sprache aus `templates/strings.de.json`,
über den Helfer `t`:

```hbs
## {{t "examples"}}

{{t "made-for" name=author}}
```

```json
{ "examples": "Beispiele", "made-for": "Gemacht für {name}" }
```

Fehlt ein Wort in der Datei einer Sprache, wird es aus `strings.json` genommen;
fehlt es auch dort, wird sein Schlüssel gezeigt. `{{@language}}` ist die Sprache,
in der eine Vorlage gerade gerendert wird. Eine Vorlage, die in einer Sprache ein
eigenes Layout braucht, kann selbst eine Übersetzung haben:
`templates/method.de.md.hbs`.

## Leser und ihre Sprache

Wer eine Seite in der Ausgangssprache öffnet, wird zur selben Seite in der
Sprache weitergeleitet, die sein Browser bevorzugt, wenn das Buch sie hat.
Wählt jemand im Sprachmenü eine Sprache, wird diese Wahl gemerkt (nur im eigenen
Browser, ohne Cookie) und gilt vor der des Browsers. Ein Link auf eine Seite in
einer anderen Sprache wird nie umgeleitet: Ein geteilter deutscher Link bleibt
deutsch.

Mit `"detectLanguage": false` bleiben Leser in der Sprache des Links, dem sie
gefolgt sind.

Suchmaschinen finden jede Seite in jeder Sprache über `hreflang`-Links.

## Übersetzungen aktuell halten

Eine Übersetzung kann angeben, welche Fassung ihrer Seite sie übersetzt:

```md
---
name: Einrichtung
translationOf: 3fa29c1b07
---
```

`hyperbook check` listet Übersetzungen ohne `translationOf` (mit dem Wert, der
hinein gehört), Übersetzungen, deren Seite sich seitdem geändert hat (mit dem
neuen Wert, sobald die Übersetzung angepasst ist), und Übersetzungsdateien zu
Seiten, die es nicht gibt. Auch die Links in Übersetzungen werden geprüft.

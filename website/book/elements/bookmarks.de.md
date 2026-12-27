---
translationOf: "090e05f4c3"
name: Lesezeichen
lang: de
---

# Lesezeichen

Jede Überschrift kann als ein Lesezeichen gespeichert werden, indem das Symbol
rechts neben der Überschrift geklickt wird. Die gespeicherten Lesezeichen können überall angezeigt werden. Du musst nur das folgende Element verwenden.

```md
::bookmarks
```

::bookmarks

## Konfiguration

Du kannst Lesezeichen deaktivieren, indem du dies in der `hyperbook.json`
entsprechend deklarierst.

```json
{
  "elements": {
    "bookmarks": false
  }
}
```

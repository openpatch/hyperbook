---
name: Los Gehts
index: 0
lang: de
---

# Hyperbook

Hyperbook ist eine schnelle und einfache Möglichkeit interaktive Arbeitshefte zu erstellen, die moderne Standards unterstützen und sehr schnell sind. Dazu werden Markdown-Datein in statische HTML-Seiten umgewandelt.

Du brauchst keine Programmiererfahrung. Du brauchst nur Markdown-Dateien erstellen und editieren.

## Los Gehts

Du kannst mit der Erstellung deines Hyperbook auf drei Arten starten. Wähle die Art die am besten zu dir passt.

:::::tabs{id="options"}

:::tab{title="VS Code" id="vscode"}

1. Installiere [VS Code](https://code.visualstudio.com/) oder [VS Codium](https://vscodium.com/)
1. Installiere die Hyperbook Erweiterung für [VS Code](https://marketplace.visualstudio.com/items?itemName=openpatch.hyperbook-studio) oder [VS Codium](https://open-vsx.org/extension/openpatch/hyperbook-studio)
1. Downloade den [hyperbook-anywhere](https://github.com/openpatch/hyperbook-anywhere/archive/refs/heads/main.zip) Starter
1. Entpacke die Datei
1. Öffne den Order in VS Code
1. Führe den Befehl `Hyperbook: Show side preview` aus

:::

:::tab{title="CLI" id="cli"}

Du benötigst [Node](https://nodejs.org/) version 16 oder höherer auf deinem System.

1. Führe `npm create hyperbook` aus und folge den Anweisungen, um dein erstes Hyperbook zu erstellen.
1. Führe `npx hyperbook dev` aus, um den Entwicklungsserver zu starten.
1. Besuche https://localhost:8080 mit deinem Lieblingsbrowser.
1. Modifiziere oder füge neue Seiten zu deinen Hyperbook hinzu mit deinem Lieblingseditor.

:::

::::tab{title="Web IDE" id="web-ide"}

Die meisten Platformen für kollaborative Versionskontrolle haben eine integrierte Web IDE, wie [GitLab](https://docs.gitlab.com/ee/user/project/web_ide/) oder [GitHub](https://docs.github.com/en/codespaces/the-githubdev-web-based-editor).

Du kannst eins der Startprojekte forken und direkt loslegen:

- GitHub: https://github.com/mikebarkmin/hyperbook-github-pages/fork
- GitLab: https://gitlab.com/mikebarkmin/hyperbook-gitlab-pages/-/forks/new

:::alert{warn}

Wenn du diesen Ansatz wählt, wirst du keine repräsentative Vorschau bekommen. In den meisten Fällen bekommst du nur eine normale Markdown-Vorschau, welche manche Features von Hyperbook nicht unterstützt.

:::

::::

:::::

## Bereitstellen

Das Hauptziel des Schreibens eines Hyperbooks ist ein interaktives Arbeitsheft. Dafür muss diese auf einen Server bereitgestellt werden.

Zum Glück sind GitHub Pages, GitLab Pages und Vercel kostenlose Optionen, welche bereits für dich konfiguriert sind, wenn du unseren Starter benutzt hast [hyperbook-anywhere](https://github.com/openpatch/hyperbook-anywhere).

Du musst die Dateien nur zu [GitHub](https://github.com) oder [GitLab](https://gitlab.com) pushen.

Wenn du die CLI Version verwendet hast, kannst du außerdem dein Hyperbook in statische HTML-Dateien umwandeln, welche du überall hochladen kannst. Dafür musst du den folgenden Befehl ausführen:

```
npx hyperbook build
```

Danach kannst du die Dateien vom Ordner `.hyperbook/out` zum Zielort kopieren.

### Assets herunterladen und offline bauen

Die CLI lädt die großen Assets für Blockflow, Online IDE, SQL IDE,
Excalidraw, OpenSCAD, GeoGebra, Pyodide und Typst herunter, sobald ein Build sie zum ersten Mal benötigt.
Die Downloads werden geprüft und projektübergreifend zwischengespeichert.
Das exportierte Hyperbook enthält lokale Kopien.

Lade vor der Arbeit ohne Internet die Assets deines Projekts herunter:

```sh
npx hyperbook assets fetch
npx hyperbook build --offline
npx hyperbook dev --offline
```

Mit `npx hyperbook assets fetch --all` lädst du alle optionalen Asset-Pakete
herunter. Über `HYPERBOOK_ASSET_CACHE` kannst du den Cache-Ordner festlegen,
zum Beispiel für einen Cache in der CI. Standardmäßig liegt er im
Benutzer-Cache deines Betriebssystems. `--offline` meldet fehlende Assets und
überspringt die Update-Prüfung der CLI. Elemente, die externe Dienste nutzen,
benötigen weiterhin eine Verbindung zu diesen Diensten.

:::alert{warn}

Vergiss nicht den `basePath` in deiner hyperbook.json zu setzen.

:::

## Update

::::tabs{id="options"}

:::tab{title="VS Code" id="vscode"}

Updates sollten automatisch funktionieren.

:::

:::tab{title="CLI" id="cli"}

Um die neuste Version des Hyperbook CLI zu bekommen, benutzte den folgenden Befehl:

```bash
npm update hyperbook --global
```

:::

::::

## Migrieren

Wenn ein Release die Syntax eines Elements so ändert, dass alte Seiten sie nicht mehr verstehen, wandelt `migrate` dein Buch auf die aktuelle Syntax um. Nötig ist das für v0.115.0, das die IDEs (PyIDE, Web IDE, p5, OpenSCAD und Typst) auf die Syntax mit mehreren Dateien umgestellt hat; die Element-Seiten beschreiben, was sich geändert hat und was es ersetzt hat.

Führe den Befehl im Verzeichnis deines Buches aus:

```sh
npx hyperbook migrate
```

Der Befehl schreibt die Seiten und die von ihnen benutzten Snippets um und legt die `id` jedes geänderten IDEs fest, sodass Leser ihren gespeicherten Code behalten. Nur die geänderten Stellen werden ersetzt; der Rest der Seite bleibt, wie er ist. Was sich nicht automatisch umwandeln lässt, wird als Hinweis ausgegeben, den du dir ansehen solltest.

Der Befehl verweigert den Lauf, solange das Projekt nicht committete Änderungen hat. Committet sie zuerst, damit du die Migration mit `git diff` ansehen und mit `git checkout` zurücknehmen kannst, oder benutze `--force`. Mit `--dry-run` siehst du, was sich ändern würde, ohne etwas zu schreiben:

```sh
npx hyperbook migrate --dry-run
```

Mit `--codebude` wandelt es auch die IDEs eines Buchs in [Codebude](/elements/codebude) um, ein Element für alle.

## Unterstützung

Wir [freuen uns von dir zu hören](mailto:contact@openpatch.org), wenn du Unterstützung oder neue Features für deinen Anwendungszweck benötigst.

Du kannst außerdem unserem [Matrix Channel](https://matrix.to/#/#hyperbook:matrix.org) beitreten oder uns auf [Twitter](https://twitter.com/openpatchorg) folgen.

---

Hyperbook is maintained by [OpenPatch](https://openpatch.org), an organization for educational assessments and training. If you need help or create a Hyperbook [get in touch](mailto:contact@openpatch.org).

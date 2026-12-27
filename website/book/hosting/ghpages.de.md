---
translationOf: "40b52f9d1a"
name: GitHub Pages
lang: de
---

# Auf GitHub Pages bereitstellen

Siehe [Caching](/hosting/caching#downloads-zwischen-builds-aufbewahren), um
heruntergeladene Laufzeitumgebungen zwischen Workflow-Läufen wiederzuverwenden.

:::alert{warn}
Denke daran den basePath in deiner [Konfiguration](/configuration/book) zu
setzen, when du dein Hyperbook auf GitHub bereitstellst.
:::

Für GitHub Pages kannst du den folgenden Workflow verwenden:

```yaml
name: GitHub Pages

on:
  push:
    branches:
      - main # Set a branch name to trigger deployment
  pull_request:

jobs:
  deploy:
    runs-on: ubuntu-20.04
    concurrency:
      group: ${{ github.workflow }}-${{ github.ref }}
    steps:
      - uses: actions/checkout@v2

      - name: Hyperbook-Laufzeitumgebungen zwischenspeichern
        uses: actions/cache@v4
        with:
          path: .cache/hyperbook-assets
          key: ${{ runner.os }}-hyperbook-assets-${{ hashFiles('package-lock.json', 'pnpm-lock.yaml', 'hyperbook.json') }}-${{ github.sha }}
          restore-keys: |
            ${{ runner.os }}-hyperbook-assets-

      - name: Build
        env:
          HYPERBOOK_ASSET_CACHE: .cache/hyperbook-assets
        run: |
          npx hyperbook build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        if: ${{ github.ref == 'refs/heads/main' }}
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./.hyperbook/out
```

Beispiel-Repository: https://github.com/mikebarkmin/hyperbook-github-pages/

:::alert{warn}
Vergiss nicht deine Branch als Quelle in den GitHub Pages Einstellungen zu setzen.
:::

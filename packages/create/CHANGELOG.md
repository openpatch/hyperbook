# create-hyperbook

## 0.4.12

### Patch Changes

- Updated dependencies [[`a3e0c9e`](https://github.com/openpatch/hyperbook/commit/a3e0c9ee71f27e2b41d846195d9250b01cd92e43)]:
  - @hyperbook/types@0.35.0

## 0.4.11

### Patch Changes

- Updated dependencies [[`ea24247`](https://github.com/openpatch/hyperbook/commit/ea24247b7fac3bcc0a217d51a2d3a2889909da95), [`d308a73`](https://github.com/openpatch/hyperbook/commit/d308a73f5656f89e70b5e610b00fe5a74c9e0c21)]:
  - @hyperbook/types@0.34.0

## 0.4.10

### Patch Changes

- Updated dependencies [[`af1e3c7`](https://github.com/openpatch/hyperbook/commit/af1e3c703f9b10151bfeed8fbdbfe55454ca8074)]:
  - @hyperbook/types@0.33.0

## 0.4.9

### Patch Changes

- Updated dependencies [[`4231a2c`](https://github.com/openpatch/hyperbook/commit/4231a2c96272d57c97f09f61740f88390f098af2)]:
  - @hyperbook/types@0.32.0

## 0.4.8

### Patch Changes

- Updated dependencies [[`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe), [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe), [`f7957e5`](https://github.com/openpatch/hyperbook/commit/f7957e5b753d10f41d7dd2c035363741d364d8fe)]:
  - @hyperbook/types@0.31.0

## 0.4.7

### Patch Changes

- [`1cb7980`](https://github.com/openpatch/hyperbook/commit/1cb7980d32073d4840c783b0dc58d78db003a152) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update dependencies across the workspace to their latest versions
  (`pnpm update -r --latest`), including @types/node 26.6.6, webpack 5.112.2,
  vite ^8.3.5, react ^19.3.1, mermaid 12.2.0, chokidar 6.0.0, sass 1.107.0,
  shiki ^4.5.0, struktolab 0.6.3, and many more.

  Three upgrades were intentionally kept back:

  - TypeScript stays on 6.0.3 (7 is the native port without the JS API the
    code uses); @hyperbook/cloud keeps its existing ^7.0.2.
  - @types/vscode stays pinned at 1.125.0 (disabled in renovate.json, and
    @vscode/vsce rejects newer types against engines.vscode ^1.125.0).
  - vitest stays on ^4.1.10 outside @hyperbook/cloud (vitest 5 drops `.not`
    from the Assertion type and breaks `tsc --noEmit` on existing tests).

  The p5 completions in @hyperbook/markdown were regenerated with
  `pnpm p5:completions` for p5 2.3.4. Nothing changes in what a hyperbook
  renders.

- Updated dependencies [[`0a4ac64`](https://github.com/openpatch/hyperbook/commit/0a4ac646fd0c38f9e2d7e9d876837fd5fee222e0)]:
  - @hyperbook/types@0.30.0

## 0.4.6

### Patch Changes

- Updated dependencies [[`436ee13`](https://github.com/openpatch/hyperbook/commit/436ee131e2784f83be3cafd7e3c7d7f9274bf6e7)]:
  - @hyperbook/types@0.29.0

## 0.4.5

### Patch Changes

- Updated dependencies [[`7eedebc`](https://github.com/openpatch/hyperbook/commit/7eedebc17c42ea4d27d643261698e5df5818acec)]:
  - @hyperbook/types@0.28.0

## 0.4.4

### Patch Changes

- Updated dependencies [[`9e24572`](https://github.com/openpatch/hyperbook/commit/9e24572f9b752cc2ac7d57d9c8acf459d8a1afb9)]:
  - @hyperbook/types@0.27.0

## 0.4.3

### Patch Changes

- Updated dependencies [[`f81850c`](https://github.com/openpatch/hyperbook/commit/f81850cb70207b681a3f59a92fdc8a3a065049dd)]:
  - @hyperbook/types@0.26.0

## 0.4.2

### Patch Changes

- Updated dependencies [[`faa4cdf`](https://github.com/openpatch/hyperbook/commit/faa4cdf8bd54cc324c28c1dcdb5fa69b8347ed9e)]:
  - @hyperbook/types@0.25.1

## 0.4.1

### Patch Changes

- Updated dependencies [[`a126ba6`](https://github.com/openpatch/hyperbook/commit/a126ba63ac90a3521a741d0966d74726e9547824)]:
  - @hyperbook/types@0.25.0

## 0.4.0

### Minor Changes

- [#1164](https://github.com/openpatch/hyperbook/pull/1164) [`87e7042`](https://github.com/openpatch/hyperbook/commit/87e7042b06523cbff6cddbd8ceb60c85075dea2a) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Update all dependencies to their latest versions

  Notable upgrades: Shiki 4, Mermaid 11.16, three.js 0.185, p5 2.3, Excalidraw 0.18.1, React 19.2, Express 5, TypeScript 6, ESLint 10 and Vite 8. Rendered output is unchanged.

  hyperbook-studio now requires VS Code 1.125.0 or newer.

## 0.3.10

### Patch Changes

- Updated dependencies [[`9bdb389`](https://github.com/openpatch/hyperbook/commit/9bdb389501ec7cbf96abaf8c6acbeededd311535)]:
  - @hyperbook/types@0.24.0

## 0.3.9

### Patch Changes

- Updated dependencies [[`20de8fe`](https://github.com/openpatch/hyperbook/commit/20de8fe89fdb753246c8f15b713a40b6f3682b1f), [`20de8fe`](https://github.com/openpatch/hyperbook/commit/20de8fe89fdb753246c8f15b713a40b6f3682b1f)]:
  - @hyperbook/types@0.23.2

## 0.3.8

### Patch Changes

- [`5997865`](https://github.com/openpatch/hyperbook/commit/59978656bf9c152d78c133e66a46fea38356ec55) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix release by including repository url

## 0.3.7

### Patch Changes

- Updated dependencies [[`8c766ec`](https://github.com/openpatch/hyperbook/commit/8c766ec08e154114dc2b1bd5103eda7b29948c5e)]:
  - @hyperbook/types@0.23.1

## 0.3.6

### Patch Changes

- Updated dependencies [[`dcff5a6`](https://github.com/openpatch/hyperbook/commit/dcff5a6f67fe9536f7a039f89b272c13a9c4bf73)]:
  - @hyperbook/types@0.23.0

## 0.3.5

### Patch Changes

- Updated dependencies [[`3d77fd8`](https://github.com/openpatch/hyperbook/commit/3d77fd83942ccb9e8fe7fae86b03689ee739bae0)]:
  - @hyperbook/types@0.22.1

## 0.3.4

### Patch Changes

- Updated dependencies [[`4b64ec3`](https://github.com/openpatch/hyperbook/commit/4b64ec3be33fcda363e5cc724adcfadfc3c42649)]:
  - @hyperbook/types@0.22.0

## 0.3.3

### Patch Changes

- Updated dependencies [[`78a5ff3`](https://github.com/openpatch/hyperbook/commit/78a5ff37534742ee79f2f7422914d4a091a805f6)]:
  - @hyperbook/types@0.21.0

## 0.3.2

### Patch Changes

- Updated dependencies [[`a51613f`](https://github.com/openpatch/hyperbook/commit/a51613fe7a8a0ac2b8f521bdae1405e18193f62f)]:
  - @hyperbook/types@0.20.0

## 0.3.1

### Patch Changes

- Updated dependencies [[`8f3efe1`](https://github.com/openpatch/hyperbook/commit/8f3efe19ff44fde0b174cc50c0904b8bd09b753f), [`6fb2e9a`](https://github.com/openpatch/hyperbook/commit/6fb2e9a117ed251aeacbe16ffb3cae3d838bbf27)]:
  - @hyperbook/types@0.19.0

## 0.3.0

### Minor Changes

- [`0888090`](https://github.com/openpatch/hyperbook/commit/088809075420a86cf14ade8f162eaf2cd99c9012) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Fix output format of create hyperbook

## 0.2.0

### Minor Changes

- [`c6fcba4`](https://github.com/openpatch/hyperbook/commit/c6fcba4e8e87e12dbaaaf4d83a322d6fe0541462) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Add create-hyperbook package for using `npx create hyperbook`

- [`9f93524`](https://github.com/openpatch/hyperbook/commit/9f935246904d22b73393fe9d7b2f4aae49011e78) Thanks [@mikebarkmin](https://github.com/mikebarkmin)! - Improve the new command and make it accessible in the vs code extension.

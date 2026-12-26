/**
 * @file Type definitions for the hyperbook global namespace.
 * This file is NOT loaded in the browser. It exists solely for IDE support
 * and JSDoc cross-referencing between scripts.
 *
 * Usage: Add the following to the top of any script that references
 * other hyperbook modules:
 *   /// <reference path="../hyperbook.types.js" />
 */

/**
 * @namespace hyperbook
 * @description Global namespace for all hyperbook client-side modules.
 * Initialized by i18n.js (first script to load) with
 * `window.hyperbook = window.hyperbook || {}`.
 */

/**
 * @typedef {Object} HyperbookI18n
 * @property {(key: string, values?: Record<string, string>) => string} get
 *   Returns the translated string for the given key, substituting `{{placeholder}}`
 *   patterns with values from the `values` object. Falls back to the key itself
 *   if no translation is found.
 */

/**
 * @typedef {Object} HyperbookStore
 * @property {import("dexie").Dexie} db - The underlying Dexie database instance.
 * @property {() => Promise<void>} export - Export all store data as a JSON download.
 * @property {() => Promise<void>} reset - Clear all store data after user confirmation.
 * @property {() => Promise<void>} import - Import store data from a JSON file.
 */

/**
 * A file of an IDE workspace. Text files carry `content`, binary files a
 * `url`: a link from the page, or the data URL of a reader's upload.
 * @typedef {Object} HyperbookIdeFile
 * @property {string} path - Path relative to the workspace root, e.g. "lib/helpers.py".
 * @property {string} [content]
 * @property {string} [url]
 * @property {boolean} [readonly]
 * @property {boolean} [hidden]
 * @property {"test"} [role]
 * @property {boolean} [created] - Added by the reader, not by the page.
 * @property {boolean} [font] - A font the runtime loads (Typst).
 */

/**
 * A row of the `ide` table: one directive's saved workspace.
 * @typedef {Object} HyperbookIdeRow
 * @property {string} id - The directive id.
 * @property {string} runtime - The directive that saved it, e.g. "pyide".
 * @property {string} [migratedFrom] - The legacy table it was converted from.
 * @property {HyperbookIdeFile[]} files
 * @property {string} [active] - Path of the open tab.
 * @property {Record<string, number>} [ui] - Split sizes and the like.
 * @property {Record<string, unknown>} [extra] - Runtime-specific state.
 */

/**
 * @typedef {Object} HyperbookStoreIdeMigration
 * @property {Record<string, string>} LEGACY_IDE_TABLES - Legacy table → its main file.
 * @property {(table: string, row: Record<string, unknown>) => HyperbookIdeRow | null} convertLegacyIdeRow
 * @property {(table: (name: string) => import("dexie").Table) => Promise<void>} moveLegacyIdeRows
 */

/**
 * @typedef {Object} HyperbookCloud
 * @property {() => Promise<number>} save - Upload changed rows now (and take in other devices' changes).
 * @property {() => Promise<void>} replaceAll - Upload the whole local store in place of the saved one.
 * @property {() => void} userToggle - Toggle the user login/info drawer.
 * @property {() => Promise<void>} login - Log in with username and password from the form.
 * @property {() => Promise<void>} logout - Upload, log out and empty the local store.
 */

/**
 * @typedef {Object} HyperbookAbc
 * @property {(root: HTMLElement) => void} init - Initialize ABC music elements.
 */

/**
 * @typedef {Object} HyperbookArchive
 * @property {() => void} init - Initialize archive download status indicators.
 */

/**
 * @typedef {Object} HyperbookAudio
 * @property {(id: string) => void} togglePlayPause - Toggle play/pause for an audio element.
 */

/**
 * One piece of a bookmark label. `text` is what the heading reads, `emoji` is
 * the id of a Twemoji image, so the label can be rendered without storing
 * markup or a URL.
 * @typedef {{ text: string, emoji?: string }} HyperbookBookmarkLabelPart
 */

/**
 * A bookmark label, built from parts. A plain string comes from a bookmark
 * that was stored before labels became parts.
 * @typedef {HyperbookBookmarkLabelPart[]} HyperbookBookmarkLabel
 */

/**
 * @typedef {Object} HyperbookBookmarks
 * @property {(root?: Document) => void} update - Refresh the bookmarks list in the DOM.
 */

/**
 * Emoji rendering of the hyperbook. Only set when the emojis are rendered as
 * images.
 * @typedef {Object} HyperbookEmoji
 * @property {"twemoji"} style - How emojis are rendered.
 * @property {string} base - URL of the folder that holds the emoji images.
 */

/**
 * @typedef {Object} HyperbookDownload
 * @property {(root: HTMLElement) => void} init - Initialize download status indicators.
 */

/**
 * @typedef {Object} HyperbookExcalidraw
 */

/**
 * @typedef {Object} HyperbookGeogebra
 * @property {(root: HTMLElement) => void} init - Initialize GeoGebra applets.
 */

/**
 * @typedef {Object} HyperbookH5p
 * @property {(root: HTMLElement) => Promise<void>} init - Initialize H5P elements.
 * @property {(id: string) => void} save - Save H5P user data for an element.
 */

/**
 * @typedef {Object} HyperbookBitflow
 * @property {(root: HTMLElement) => Promise<void>} init - Initialize bitflow elements.
 */

/**
 * @typedef {Object} HyperbookJmp
 * @property {(root: HTMLElement) => void} init - Initialize Java Memory Playground elements.
 */

/**
 * @typedef {Object} HyperbookLearningmap
 * @property {(root: HTMLElement) => void} init - Initialize learning map elements.
 */

/**
 * @typedef {Object} HyperbookMermaid
 * @property {() => void} init - Initialize mermaid diagrams.
 */

/**
 * @typedef {Object} HyperbookP5
 */

/**
 * @typedef {Object} HyperbookProtect
 * @property {(root: HTMLElement) => void} init - Initialize protected content elements.
 */

/**
 * @typedef {Object} HyperbookPython
 * @property {(root: HTMLElement) => void} init - Initialize Python IDE elements.
 */

/**
 * @typedef {Object} HyperbookScratchblock
 * @property {() => void} init - Render all scratch blocks on the page.
 */

/**
 * @typedef {Object} HyperbookSlideshow
 * @property {(id: string) => void} update - Update slideshow state from store.
 * @property {(id: string, steps: number) => void} moveBy - Move the slideshow by a number of steps.
 * @property {(id: string, index: number) => void} setActive - Set the active slide by index.
 * @property {(root: HTMLElement) => void} init - Initialize slideshows within a root element.
 */

/**
 * @typedef {Object} HyperbookSqlide
 * @property {(el: HTMLElement) => void} openFullscreen - Open the SQL IDE in fullscreen.
 */

/**
 * @typedef {Object} HyperbookTabs
 * @property {(tabsId: string, tabId: string) => void} selectTab - Select a tab by ID.
 * @property {(root: HTMLElement) => void} init - Initialize tab elements.
 */

/**
 * @typedef {Object} HyperbookCodebude
 * @property {(root: Document | HTMLElement) => void} init - Initialize Codebude elements.
 */

/**
 * @typedef {Object} HyperbookTextinput
 * @property {(root: HTMLElement) => void} init - Initialize text input elements.
 */

/**
 * @typedef {Object} HyperbookWebide
 */

/**
 * Global hyperbook namespace available on `window.hyperbook`.
 *
 * @type {{
 *   i18n: HyperbookI18n,
 *   store: HyperbookStore,
 *   storeIdeMigration: HyperbookStoreIdeMigration,
 *   cloud?: HyperbookCloud,
 *   toggleLightbox: (el: HTMLElement) => void,
 *   toggleBookmark: (key: string) => void,
 *   navToggle: () => void,
 *   tocToggle: () => void,
 *   searchToggle: () => void,
 *   search: () => void,
 *   qrcodeOpen: () => void,
 *   qrcodeClose: () => void,
 *   shareOpen: () => void,
 *   shareClose: () => void,
 *   shareUpdatePreview: () => void,
 *   shareCopyUrl: () => void,
 *   init: (root: HTMLElement) => void,
 *   abc?: HyperbookAbc,
 *   archive?: HyperbookArchive,
 *   audio?: HyperbookAudio,
 *   bookmarks?: HyperbookBookmarks,
 *   emoji?: HyperbookEmoji,
 *   download?: HyperbookDownload,
 *   excalidraw?: HyperbookExcalidraw,
 *   geogebra?: HyperbookGeogebra,
 *   h5p?: HyperbookH5p,
 *   bitflow?: HyperbookBitflow,
 *   codebude?: HyperbookCodebude,
 *   jmp?: HyperbookJmp,
 *   learningmap?: HyperbookLearningmap,
 *   mermaid?: HyperbookMermaid,
 *   p5?: HyperbookP5,
 *   protect?: HyperbookProtect,
 *   python?: HyperbookPython,
 *   scratchblock?: HyperbookScratchblock,
 *   slideshow?: HyperbookSlideshow,
 *   sqlide?: HyperbookSqlide,
 *   tabs?: HyperbookTabs,
 *   textinput?: HyperbookTextinput,
 *   webide?: HyperbookWebide,
 * }}
 */
var hyperbook;

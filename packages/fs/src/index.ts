import * as hyperproject from "./hyperproject";
import * as hyperlibrary from "./hyperlibrary";
import * as hyperbook from "./hyperbook";
import * as vfile from "./vfile";
import * as passwords from "./passwords";

export {
  VFile,
  VFileGlossary,
  VFileBook,
  VFilePublic,
  VFileArchive,
  VFileSnippet,
  getMarkdown,
} from "./vfile";

export { registerBasicHelpers } from "./handlebars";

export {
  withLanguage,
  languagesOf,
  currentLanguage,
  languageFromEnv,
  languageBasePath,
  languageDir,
  translationOf,
  localizeJson,
  deepMerge,
} from "./language";

export { readJsonFile, JsonParseError } from "./json";
export { copy } from "./copy";
export { excludeMatcher, excludeMatcherFor, globToRegExp } from "./exclude";
export type { ExcludeMatcher } from "./exclude";
export type { CopyOptions } from "./copy";
export { UserError, FrontmatterParseError } from "./errors";

export {
  getPasswords,
  withReferencedKeys,
  clearPasswordCache,
  envVarFor,
  DEFAULT_PASSWORDS_FILE,
} from "./passwords";
export type { PasswordRegistry, ResolvedRegistry } from "./passwords";

export { AssetManager, assetCacheDir } from "./assets";
export type { AssetBundle, AssetManifest, AssetOptions } from "./assets";

export { hyperlibrary, hyperbook, hyperproject, vfile, passwords };

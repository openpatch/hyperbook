import { AsyncLocalStorage } from "async_hooks";
import path from "path";
import type { HyperbookJson, Language } from "@hyperbook/types";

/**
 * A book with several `languages` is built once per language. The language a
 * build (or a dev server's request, or a render process) works in is carried
 * by this scope rather than passed through every function that reads the
 * book: whatever runs inside {@link withLanguage} sees the book in that
 * language — its hyperbook.json with the language's `translations` merged in,
 * its pages with their translations merged over the source pages.
 *
 * Outside a scope a book is read in its source language, so every caller that
 * knows nothing about languages keeps working as before.
 */
const scope = new AsyncLocalStorage<Language>();

/** Runs `fn` with the book read in `language`. */
export const withLanguage = <T>(language: Language, fn: () => T): T =>
  scope.run(language, fn);

/**
 * The languages a book is built in, the source first; empty for a book in one
 * language (no `languages`, or only one), which is built as it always was.
 */
export const languagesOf = (json: Pick<HyperbookJson, "languages">): Language[] => {
  const languages = [...new Set(json.languages || [])];
  return languages.length > 1 ? languages : [];
};

/** The language the book is read in now: the scope's, else the source. */
export const currentLanguage = (
  json: Pick<HyperbookJson, "languages" | "language">,
): Language | undefined => {
  const languages = languagesOf(json);
  if (languages.length === 0) return json.language;
  const inScope = scope.getStore();
  return inScope && languages.includes(inScope) ? inScope : languages[0];
};

/**
 * The language a request or process was started in, from the environment
 * (`HYPERBOOK_LANGUAGE`): how a render process the dev server spawns learns
 * which language it renders.
 */
export const languageFromEnv = (): Language | undefined =>
  (process.env.HYPERBOOK_LANGUAGE as Language | undefined) || undefined;

/**
 * The language of a translation file and the name of the page it translates:
 * `setup.de` → `{ name: "setup", language: "de" }`. Null for a page that is
 * not a translation in this book.
 */
export const translationOf = (
  name: string,
  languages: Language[],
): { name: string; language: Language } | null => {
  const dot = name.lastIndexOf(".");
  if (dot <= 0) return null;
  const language = name.slice(dot + 1) as Language;
  if (!languages.slice(1).includes(language)) return null;
  return { name: name.slice(0, dot), language };
};

/**
 * Where the book is served in `language`: below the language's code, except
 * for the source language, which keeps the book's own base path.
 */
export const languageBasePath = (
  basePath: string | undefined,
  json: Pick<HyperbookJson, "languages" | "language">,
): string | undefined => {
  const languages = languagesOf(json);
  const language = currentLanguage(json);
  if (languages.length === 0 || !language || language === languages[0]) {
    return basePath;
  }
  return path.posix.join(basePath || "/", language);
};

/**
 * The folder below the book's output where the language being read is
 * written: its code for a language other than the source, else "".
 */
export const languageDir = (
  json: Pick<HyperbookJson, "languages" | "language">,
): string => {
  const languages = languagesOf(json);
  const language = currentLanguage(json);
  return languages.length > 0 && language && language !== languages[0]
    ? language
    : "";
};

/**
 * Merges `over` into `base`: objects key by key, everything else (lists
 * included) replaced as a whole. Neither argument is changed.
 */
export const deepMerge = <T>(base: T, over: unknown): T => {
  if (!isPlainObject(base) || !isPlainObject(over)) {
    return (over === undefined ? base : over) as T;
  }
  const merged: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(over)) {
    merged[key] = key in merged ? deepMerge(merged[key], value) : value;
  }
  return merged as T;
};

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" &&
  value !== null &&
  !Array.isArray(value) &&
  Object.getPrototypeOf(value) === Object.prototype;

/**
 * hyperbook.json as the book reads in the current language: the language's
 * `translations` merged in, and `language` set to it.
 */
export const localizeJson = (json: HyperbookJson): HyperbookJson => {
  const languages = languagesOf(json);
  if (languages.length === 0) return json;
  const language = currentLanguage(json)!;
  const { translations, ...rest } = json;
  const localized = deepMerge(rest, translations?.[language] || {});
  return { ...localized, translations, language };
};

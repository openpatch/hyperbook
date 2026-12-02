import type { AssetManager } from "./helpers/assets";
import type { Hyperproject, Language } from "@hyperbook/types";
import { withLanguage } from "@hyperbook/fs";
import { BookBackend } from "./dev-book";
import type { DevBackend, FileEvent, Served } from "./dev-library";

type LanguageBackend = {
  code: Language;
  /** The first segment of the address it serves, "" for the source. */
  prefix: string;
  backend: BookBackend;
};

/**
 * A book in several languages in the dev server: one book backend per
 * language, each running in its language's scope (see @hyperbook/fs's
 * language.ts), the source at the book's root and every other language below
 * its code, as a build lays them out.
 */
export class LanguagesBackend implements DevBackend {
  private readonly languages: LanguageBackend[];

  constructor(
    root: string,
    rootProject: Hyperproject,
    assets: AssetManager,
    languages: Language[],
  ) {
    this.languages = languages.map((code, i) => {
      const prefix = i === 0 ? "" : code;
      return {
        code,
        prefix,
        backend: new BookBackend(root, rootProject, assets, {
          code,
          dir: prefix,
        }),
      };
    });
  }

  private run<T>(language: LanguageBackend, fn: () => Promise<T>): Promise<T> {
    return withLanguage(language.code, fn);
  }

  async start(): Promise<void> {
    // The source first: starting empties the whole output, the other
    // languages' folders inside it included.
    for (const language of this.languages) {
      await this.run(language, () => language.backend.start());
    }
  }

  serve(pathname: string): Promise<Served | null> {
    const first = pathname.split("/")[0];
    const language =
      this.languages.find((l) => l.prefix !== "" && l.prefix === first) ||
      this.languages[0];
    const rest =
      language.prefix === "" ? pathname : pathname.slice(first.length + 1);
    return this.run(language, () => language.backend.serve(rest));
  }

  async change(files: [string, FileEvent][]): Promise<"*"> {
    // A translation's page is the source page's: search entries are kept by
    // the source file, so a changed translation stands for it too.
    const codes = this.languages.map((l) => l.code);
    const withSources: [string, FileEvent][] = [...files];
    for (const [file] of files) {
      const source = sourceOfTranslation(file, codes);
      if (source && !withSources.some(([f]) => f === source)) {
        withSources.push([source, "change"]);
      }
    }
    for (const language of this.languages) {
      await this.run(language, () => language.backend.change(withSources));
    }
    return "*";
  }

  async rebuild(): Promise<void> {
    for (const language of this.languages) {
      await this.run(language, () => language.backend.rebuild());
    }
  }
}

/** `book/setup.de.md` → `book/setup.md`, null for a file that is no translation. */
export function sourceOfTranslation(
  file: string,
  languages: Language[],
): string | null {
  const match = /^(.*)\.([a-z]{2,3})(\.md(?:\.(?:hbs|json|yml))?)$/.exec(file);
  if (!match || !languages.slice(1).includes(match[2] as Language)) {
    return null;
  }
  return match[1] + match[3];
}

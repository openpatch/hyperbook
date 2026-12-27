import path from "path";
import fs from "fs/promises";
import {
  HyperbookJson,
  HyperbookPage,
  HyperbookSection,
  Navigation,
  PageNavigation,
  sortNavigation,
} from "@hyperbook/types";
import { findUp } from "find-up";
import { readJsonFile } from "./json";
import { localizeJson } from "./language";
import { vfile } from ".";
import { VDirectoryBook, VFile } from "./vfile";

/** hyperbook.json in the language being read (see language.ts). */
export const getJson = async (root: string): Promise<HyperbookJson> => {
  return localizeJson(
    await readJsonFile<HyperbookJson>(path.join(root, "hyperbook.json")),
  );
};

export const find = async (file: string): Promise<HyperbookJson> => {
  return findUp("hyperbook.json", {
    cwd: file,
  } as any)
    .then((f) => {
      if (!f) {
        throw new Error("Could not find hyperbook.json");
      }
      return fs.readFile(f);
    })
    .then((f) => JSON.parse(f.toString()));
};

export const findRoot = async (file: string): Promise<string> => {
  return findUp("hyperbook.json", {
    cwd: file,
  } as any).then((f) => {
    if (!f) {
      console.log(file);
      throw new Error("Could not find hyperbook.json");
    }
    return path.parse(f).dir;
  });
};

export const makeRepoLink = (
  repoTemplate: HyperbookJson["repo"],
  vfile: VFile,
): string | null => {
  const relative = vfile.translation?.absolute
    ? path.relative(vfile.root, vfile.translation.absolute).replaceAll(path.sep, "/")
    : path.posix.join(
        vfile.folder.replaceAll(path.sep, "/"),
        vfile.path.relative.replaceAll(path.sep, "/"),
      );
  if (typeof repoTemplate === "string") {
    if (repoTemplate.includes("%path%")) {
      return repoTemplate.replace("%path%", relative);
    } else {
      return repoTemplate + "/" + relative;
    }
  } else if (repoTemplate) {
    if (repoTemplate.url.includes("%path%")) {
      return repoTemplate.url.replace("%path%", relative);
    } else {
      return repoTemplate + "/" + relative;
    }
  }
  return null;
};

export const getNavigationForFile = async (
  pageList: HyperbookPage[],
  currentFile?: VFile,
): Promise<Pick<Navigation, "current" | "next" | "previous">> => {
  let current: HyperbookPage | null = null;
  let next: HyperbookPage | null = null;
  let previous: HyperbookPage | null = null;

  if (currentFile) {
    let i = pageList.findIndex((p) => p.href === currentFile.path.href);
    current = pageList[i] || null;

    const allPages = pageList;
    const filteredPageList = pageList.filter(
      (p) =>
        (!p.isEmpty || p.href === currentFile.path.href) &&
        !p.hide &&
        p.navigation !== "hidden",
    );
    i = filteredPageList.findIndex((p) => p.href === currentFile.path.href);

    const resolveLink = (link: string): HyperbookPage | null => {
      if (!link) {
        return null;
      }
      if (link.startsWith("/@/")) {
        return (
          allPages.find((p) => p.permaid === link.split("/@/")[1].trim()) ||
          null
        );
      } else if (link.startsWith("./") || link.startsWith("../")) {
        // Use directory from path if available, otherwise derive from href
        const currentDir = currentFile.path.directory
          ? path.posix.join("/", currentFile.path.directory)
          : path.posix.dirname(currentFile.path.href || "/");
        const resolvedHref = path.posix.normalize(
          path.posix.join(currentDir, link),
        );
        return allPages.find((p) => p.href === resolvedHref) || null;
      } else {
        return allPages.find((p) => p.href === link) || null;
      }
    };

    if (current !== null && current.next !== undefined) {
      next = resolveLink(current.next);
    } else {
      next = filteredPageList[i + 1] || null;
    }

    if (current !== null && current.prev !== undefined) {
      previous = resolveLink(current.prev);
    } else {
      previous = filteredPageList[i - 1] || null;
    }
  }

  return {
    current,
    next,
    previous,
  };
};

/**
 * Pushes a section's `protect` down to everything inside it.
 *
 * Resolving inheritance once, here, means the renderer, the search index, the
 * navigation, the CLI and the passwordlist directive all agree on which pages
 * are protected — rather than each re-deriving it from the section tree.
 *
 * A page or subsection that declares its own `protect` keeps it; protection is
 * not additive, so a nested section can hand out a different password without
 * its readers also needing the parent's.
 */
const inheritProtect = (
  sections: HyperbookSection[],
  pages: HyperbookPage[],
  inherited?: HyperbookSection["protect"],
  inheritedSource?: string,
): void => {
  for (const page of pages) {
    if (page.protect) {
      page.protectSource = page.protectSource ?? page.href;
    } else if (inherited) {
      page.protect = inherited;
      page.protectInherited = true;
      page.protectSource = inheritedSource;
    }
  }

  for (const section of sections) {
    if (section.protect) {
      section.protectSource = section.protectSource ?? section.href;
    } else if (inherited) {
      section.protect = inherited;
      section.protectInherited = true;
      section.protectSource = inheritedSource;
    }
    inheritProtect(
      section.sections,
      section.pages,
      section.protect,
      section.protectSource,
    );
  }
};

export const getPagesAndSections = async (
  root: string,
): Promise<Pick<Navigation, "pages" | "sections" | "glossary">> => {
  const hyperbook = await getJson(root);
  const directory = await vfile.getDirectory(root, "book");
  const glossary = await vfile.listForFolder(root, "glossary");

  // What pages and sections are sorted by: their names in the source language,
  // so a book lists them in the same order in every language.
  const sortNames = new WeakMap<object, string>();
  const sortName = (entry: HyperbookPage | HyperbookSection) =>
    sortNames.get(entry) ?? entry.name;

  const getSectionsAndPages = async function ({
    directories,
    files,
    index,
  }: VDirectoryBook): Promise<{
    pages: HyperbookPage[];
    sections: HyperbookSection[];
  }> {
    let arrayOfPages: HyperbookPage[] = [];
    let arrayOfSections: HyperbookSection[] = [];

    for (const directory of directories) {
      let section: HyperbookSection = {
        name: directory.name,
        pages: [],
        sections: [],
        isEmpty: true,
      };
      if (directory.index) {
        const markdown = await vfile.getMarkdown(directory.index);
        section = {
          ...markdown.data,
          name: markdown.data?.name || markdown.data?.title || directory.name,
          isEmpty: markdown.content.trim() === "",
          pages: [],
          sections: [],
        };
        const repo = makeRepoLink(hyperbook.repo, directory.index);
        if (repo) {
          section.repo = repo;
        }
        if (directory.index.translation?.status === "translated") {
          const source = await vfile.getMarkdown({
            ...directory.index,
            translation: undefined,
          });
          sortNames.set(
            section,
            source.data?.name || source.data?.title || directory.name,
          );
        }
        if (directory.index.path.href) {
          section.href = directory.index.path.href;
        }
        const { pages, sections } = await getSectionsAndPages(directory);

        const complete = { ...section, pages, sections };
        if (sortNames.has(section)) {
          sortNames.set(complete, sortNames.get(section)!);
        }
        arrayOfSections.push(complete);
      }
    }

    if (index) {
      files.push(index);
    }

    for (const file of files) {
      const data = file.markdown.data;
      if (!data.name) {
        data.name = data.title || file.name;
      }
      // Filter navigation to only valid PageNavigation values
      const pageNavigation: PageNavigation | undefined =
        data.navigation === "default" || data.navigation === "hidden"
          ? data.navigation
          : undefined;
      const page: HyperbookPage = {
        ...data,
        isEmpty: file.markdown.content.trim() === "",
        navigation: pageNavigation,
        path: file.path,
      };
      if (file.translation) {
        page.translation = file.translation.status;
        if (file.translation.status === "translated") {
          const source = await vfile.getMarkdown({
            ...file,
            translation: undefined,
          });
          sortNames.set(page, source.data.name || source.data.title || file.name);
        }
      }
      const repo = makeRepoLink(hyperbook.repo, file);
      if (repo) {
        page.repo = repo;
      }
      if (file.path.href) {
        page.href = file.path.href;
      }
      arrayOfPages.push(page);
    }

    arrayOfPages = arrayOfPages.sort((a, b) =>
      sortName(a) > sortName(b) ? 1 : -1,
    );
    arrayOfPages = arrayOfPages.sort((a, b) => {
      const iIndex = a.index !== undefined ? a.index : 9999;
      const eIndex = b.index !== undefined ? b.index : 9999;
      return iIndex - eIndex;
    });
    arrayOfSections = arrayOfSections.sort((a, b) =>
      sortName(a) > sortName(b) ? 1 : -1,
    );
    arrayOfSections = arrayOfSections.sort((a, b) => {
      const iIndex = a.index !== undefined ? a.index : 9999;
      const eIndex = b.index !== undefined ? b.index : 9999;
      return iIndex - eIndex;
    });

    return {
      pages: arrayOfPages,
      sections: arrayOfSections,
    };
  };

  const { sections, pages } = await getSectionsAndPages(directory);
  inheritProtect(sections, pages);

  return {
    sections,
    pages,
    glossary: glossary.map(
      (g) =>
        ({
          href: g.path.href,
          ...g.markdown.data,
          name: g.markdown.data?.name || g.markdown.data?.title || g.name,
          repo: makeRepoLink(hyperbook.repo, g),
        }) as HyperbookPage,
    ),
  };
};

export const getPageList = (
  sections: HyperbookSection[],
  pages: HyperbookPage[],
): HyperbookPage[] => {
  let pageList: HyperbookPage[] = [];

  // Reading order follows the navigation, so the previous and next buttons
  // agree with the sidebar when a section sits between two pages.
  for (const entry of sortNavigation(pages, sections)) {
    if (entry.type === "page") {
      pageList.push(entry.page);
      continue;
    }

    const section = entry.section;
    // Check if section is virtual or not
    const isVirtual = section.virtual || section.navigation === "virtual";

    if (!isVirtual && section.href) {
      // For non-virtual sections with an href, add the index page first
      const indexPage = section.pages.find((p) => p.href === section.href);
      const otherPages = section.pages.filter((p) => p.href !== section.href);

      if (indexPage) {
        pageList.push(indexPage);
      }
      pageList = [...pageList, ...getPageList(section.sections, otherPages)];
    } else {
      // For virtual sections or sections without href, add all pages normally
      pageList = [...pageList, ...getPageList(section.sections, section.pages)];
    }
  }

  return pageList;
};

import type { ShikiTransformer } from "@shikijs/types";

/**
 * The colours of the default themes that have less contrast to their
 * background than the 4.5:1 that text needs (WCAG AA), and what takes their
 * place. By the name of the theme, so a theme that a book has chosen itself
 * stays as it is.
 */
const REPLACEMENTS = {
  // comments, 3.0:1 before
  "github-dark": { "#6a737d": "#959da5" },
  // parameters, 3.5:1 before
  "github-light": { "#e36209": "#b84a00" },
};

export const transformerReadableColors: ShikiTransformer = {
  name: "hyperbook:readable-colors",
  preprocess(_code, options) {
    options.colorReplacements = {
      ...REPLACEMENTS,
      ...options.colorReplacements,
    };
  },
};

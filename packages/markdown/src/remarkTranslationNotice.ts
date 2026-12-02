// Register directive nodes in mdast:
/// <reference types="mdast-util-directive" />
import { HyperbookContext } from "@hyperbook/types";
import type { Root } from "mdast";
import { i18n } from "./i18n";

/**
 * A page of a book with several languages that has no translation yet shows
 * the source page: this puts a notice saying so above its text, as an info
 * alert (the alert directive, which runs later, renders it). Pages with
 * `translate: false` are shown as they are, without it.
 */
export default (ctx: HyperbookContext) => () => {
  return (tree: Root) => {
    if (ctx.navigation.current?.translation !== "missing") return;
    tree.children.unshift({
      type: "containerDirective",
      name: "alert",
      attributes: { info: "" },
      children: [
        {
          type: "paragraph",
          children: [{ type: "text", value: i18n.get("translation-missing") }],
        },
      ],
    });
  };
};

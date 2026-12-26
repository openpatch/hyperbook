import rehypeKatex from "rehype-katex";
import { rehypeMultievent } from "./rehypeMultievent";
import rehypeStringify from "rehype-stringify";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeUnwrapImages from "rehype-unwrap-images";
import remarkToRehype from "remark-rehype";
import { unified, PluggableList } from "unified";
import { remarkRemoveComments } from "./remarkRemoveComments";
import remarkGfm from "remark-gfm";
import { getSingletonHighlighter } from "shiki";
import hyperbookGrammar from "./langs/hyperbook.tmLanguage.json";
import remarkDirective from "remark-directive";
import remarkDirectiveRehype from "remark-directive-rehype";
import remarkMath from "remark-math";
import remarkDirectiveVideo from "./remarkDirectiveVideo";
import remarkDirectiveYoutube from "./remarkDirectiveYoutube";
import remarkDirectiveTiles from "./remarkDirectiveTiles";
import remarkDirectiveTabs from "./remarkDirectiveTabs";
import remarkDirectiveSqlIde from "./remarkDirectiveSqlIde";
import { HyperbookContext } from "@hyperbook/types";
import remarkDirectiveSlideshow from "./remarkDirectiveSlideshow";
import remarkCollectHeadings from "./remarkCollectHeadings";
import rehypeTableOfContents from "./rehypeTableOfContents";
import rehypeFormat from "rehype-format";
import rehypeHtmlStructure from "./rehypeHtmlStructure";
import rehypeShell from "./rehypeShell";
import remarkHeadings from "./remarkHeadings";
import remarkDirectiveBookmarks from "./remarkDirectiveBookmarks";
import remarkImage from "./remarkImage";
import remarkCode from "./remarkCode";
import remarkDirectiveAlert from "./remarkDirectiveAlert";
import remarkTranslationNotice from "./remarkTranslationNotice";
import remarkDirectiveAudio from "./remarkDirectiveAudio";
import remarkDirectiveCollapsible from "./remarkDirectiveCollapsible";
import remarkDirectiveArchive from "./remarkDirectiveArchive";
import remarkDirectiveDownload from "./remarkDirectiveDownload";
import remarkDirectivePdf from "./remarkDirectivePdf";
import remarkDirectiveEmbed from "./remarkDirectiveEmbed";
import remarkDirectiveProtect from "./remarkDirectiveProtect";
import rehypeProtect from "./rehypeProtect";
import remarkPageProtect from "./remarkPageProtect";
import remarkDirectiveQr from "./remarkDirectiveQr";
import remarkDirectiveExcalidraw from "./remarkDirectiveExcalidraw";
import remarkDirectiveScratchblock from "./remarkDirectiveScratchblock";
import remarkDirectiveMermaid from "./remarkDirectiveMermaid";
import remarkDirectivePlantuml from "./remarkDirectivePlantuml";
import remarkDirectiveCodebude from "./remarkDirectiveCodebude";
import remarkDirectiveOnlineIde from "./remarkDirectiveOnlineIde";
import remarkDirectiveStruktog from "./remarkDirectiveStruktog";
import remarkDirectiveTerm from "./remarkDirectiveTerm";
import remarkLink from "./remarkLink";
import remarkDirectivePagelist from "./remarkDirectivePagelist";
import remarkDirectivePasswordlist from "./remarkDirectivePasswordlist";
import rehypeQrCode from "./rehypeQrCode";
import rehypeShareDialog from "./rehypeShareDialog";
import remarkDirectiveP5 from "./remarkDirectiveP5";
import remarkCollectSearchDocuments from "./remarkCollectSearchDocuments";
import remarkDirectiveGeogebra from "./remarkDirectiveGeogebra";
import remarkDirectiveAbcMusic from "./remarkDirectiveAbcMusic";
import remarkDirectivePyide from "./remarkDirectivePyide";
import { i18n } from "./i18n";
import remarkDirectiveWebide from "./remarkDirectiveWebide";
import remarkDirectiveH5P from "./remarkDirectiveH5P";
import remarkDirectiveJSXGraph from "./remarkDirectiveJSXGraph";
import remarkDirectiveMultievent from "./remarkDirectiveMultievent";
import remarkDirectiveUnpack from "./remarkDirectiveUnpack";
import remarkDirectiveSyntax from "./remarkDirectiveSyntax";
import { makeTransformerCopyButton } from "./rehypePrettyCodeCopyButton";
import { remarkGithubEmoji } from "./remarkGithubEmoji";
import { rehypeEmoji } from "./rehypeEmoji";
import remarkParse from "./remarkParse";
import { VFile } from "vfile";
import remarkSubSup from "./remarkSubSup";
import remarkImageAttrs from "./remarkImageAttrs";
import remarkDirectiveLearningmap from "./remarkDirectiveLearningmap";
import remarkDirectiveJmp from "./remarkDirectiveJmp";
import remarkDirectiveTextinput from "./remarkDirectiveTextinput";
import remarkDirectiveTypst from "./remarkDirectiveTypst";
import remarkDirectiveOpenscad from "./remarkDirectiveOpenscad";
import remarkDirectiveStruktolab from "./remarkDirectiveStruktolab";
import remarkDirectiveBlockflowPlayer from "./remarkDirectiveBlockflowPlayer";
import remarkDirectiveBlockflowEditor from "./remarkDirectiveBlockflowEditor";
import remarkDirectiveKirimoto from "./remarkDirectiveKirimoto";
import remarkDirectiveBitflow from "./remarkDirectiveBitflow";
import remarkDock from "./remarkDock";
import remarkChecklist from "./remarkChecklist";

/**
 * @param options.withoutP5 - Leaves p5 directives untransformed, as the remark
 *   stage did before p5 moved there from the rehype stage. Only for
 *   `legacyP5Ids`.
 */
export const remark = (
  ctx: HyperbookContext,
  { withoutP5 = false }: { withoutP5?: boolean } = {},
) => {
  i18n.init(ctx.config.language || "en");
  const remarkPlugins: PluggableList = [
    remarkRemoveComments,
    remarkDirective,
    /* reads the tree before any directive is transformed */
    remarkDirectiveSyntax(ctx),
    remarkDirectiveRehype,
    remarkDirectiveTabs(ctx),
    remarkDirectiveCollapsible(ctx),
    remarkDirectivePyide(ctx),
    remarkDirectiveWebide(ctx),
    ...(withoutP5 ? [] : [remarkDirectiveP5(ctx)]),
    remarkDirectiveOnlineIde(ctx),
    remarkDirectiveCodebude(ctx),
    remarkDirectivePagelist(ctx),
    remarkDirectivePasswordlist(ctx),
    remarkLink(ctx),
    remarkImageAttrs(ctx),
    remarkImage(ctx),
    remarkGfm,
    remarkChecklist,
    remarkSubSup,
    remarkDirectiveTerm(ctx),
    remarkDirectiveEmbed(ctx),
    remarkDirectiveArchive(ctx),
    remarkDirectiveQr(ctx),
    remarkDirectiveDownload(ctx),
    remarkDirectivePdf(ctx),
    remarkDirectiveAudio(ctx),
    /* before the alert directive, which renders the notice it adds */
    remarkTranslationNotice(ctx),
    remarkDirectiveAlert(ctx),
    remarkDirectiveBookmarks(ctx),
    remarkDirectiveVideo(ctx),
    remarkDirectiveYoutube(ctx),
    remarkDirectiveTiles(ctx),
    remarkDirectiveSqlIde(ctx),
    remarkDirectivePlantuml(ctx),
    remarkDirectiveSlideshow(ctx),
    remarkDirectiveScratchblock(ctx),
    remarkDirectiveMermaid(ctx),
    remarkDirectiveAbcMusic(ctx),
    remarkDirectiveExcalidraw(ctx),
    remarkDirectiveStruktog(ctx),
    remarkDirectiveStruktolab(ctx),
    remarkDirectiveBlockflowPlayer(ctx),
    remarkDirectiveBlockflowEditor(ctx),
    remarkDirectiveGeogebra(ctx),
    remarkDirectiveH5P(ctx),
    remarkDirectiveJSXGraph(ctx),
    remarkDirectiveMultievent(ctx),
    remarkDirectiveLearningmap(ctx),
    remarkDirectiveJmp(ctx),
    remarkDirectiveTextinput(ctx),
    remarkDirectiveTypst(ctx),
    remarkDirectiveOpenscad(ctx),
    remarkDirectiveKirimoto(ctx),
    remarkDirectiveBitflow(ctx),
    /* marks dockable elements, so after the directives that build them */
    remarkDock(ctx),
    remarkCode(ctx),
    remarkMath,
    remarkGithubEmoji,
    /* wraps the page before protect runs, so a page-level password uses the
       same machinery as a :::protect block */
    remarkPageProtect(ctx),
    /* needs to be last directive */
    remarkDirectiveProtect(ctx),
    /* needs to be after all directives */
    remarkDirectiveUnpack(ctx),
    remarkHeadings(ctx),
    remarkCollectHeadings(ctx),
    remarkCollectSearchDocuments(ctx),
  ];

  return unified()
    .use(remarkParse)
    .use(remarkPlugins)
    .use(remarkToRehype, {
      allowDangerousHtml: ctx.config.allowDangerousHtml || false,
      footnoteLabel: i18n.get("footnote-label"),
      footnoteBackLabel(referenceIndex: number, rereferenceIndex: number) {
        if (rereferenceIndex > 1) {
          return i18n.get("footnote-back-label-many", {
            index: `${referenceIndex + 1}`,
          });
        }
        return i18n.get("footnote-back-label-many", {
          from: `${referenceIndex + 1}`,
          to: `${rereferenceIndex}`,
        });
      },
    });
};

/**
 * @param md - The page source, or a VFile carrying it. Pass a VFile with a
 *   `path` so build errors name the file they came from.
 */
export const process = (md: string | VFile, ctx: HyperbookContext) => {
  i18n.init(ctx.config.language || "en");

  const rehypePlugins: PluggableList = [
    rehypeUnwrapImages,
    rehypeTableOfContents(ctx),
    rehypeQrCode(ctx),
    rehypeShareDialog(ctx),
    rehypeKatex,
    /* compiles the multievent markers; after katex, so their labels may hold
       formulas, and before the code highlighter, so code is left alone */
    rehypeMultievent,
    [
      rehypePrettyCode,
      {
        bypassInlineCode:
          ctx.config.elements?.code?.bypassInline == undefined
            ? false
            : ctx.config.elements?.code?.bypassInline,
        transformers: [
          makeTransformerCopyButton(ctx)({
            visibility: "always",
            feedbackDuration: 3_000,
          }),
        ],
        defaultLang: "plaintext",
        theme: ctx.config.elements?.code?.theme || {
          dark: `github-dark`,
          light: `github-light`,
        },
        getHighlighter: (
          options: Parameters<typeof getSingletonHighlighter>[0],
        ) =>
          getSingletonHighlighter({
            ...options,
            langs: [
              ...(options?.langs || []),
              "markdown",
              "yaml",
              {
                ...hyperbookGrammar,
                embeddedLangsLazy: ["markdown", "yaml"],
              },
            ],
          }),
      },
    ],
    rehypeFormat,
    /* needs to be after every content transform, so that code highlighting and
       math are inside the ciphertext, and before the shell, so the tree is
       still just the article */
    rehypeProtect(ctx),
  ];

  return (
    remark(ctx)
      .use(rehypePlugins)
      .use(rehypeShell(ctx))
      /* needs to be after the shell, so icons from the config are covered too */
      .use(rehypeEmoji, ctx)
      .use(rehypeHtmlStructure(ctx))
      .use(rehypeStringify, {
        allowDangerousCharacters: true,
        allowDangerousHtml: true,
      })
      .process(md)
  );
};

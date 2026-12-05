import { HyperbookContext } from "@hyperbook/types";
import { describe, expect, it } from "vitest";
import fs from "fs";
import os from "os";
import path from "path";
import rehypeStringify from "rehype-stringify";
import remarkToRehype from "remark-rehype";
import rehypeFormat from "rehype-format";
import { unified, PluggableList } from "unified";
import remarkDirective from "remark-directive";
import remarkDirectiveRehype from "remark-directive-rehype";
import remarkDirectiveOnlineIde from "../src/remarkDirectiveOnlineIde";
import { ctx } from "./mock";
import remarkParse from "../src/remarkParse";

export const toHtml = (md: string, ctx: HyperbookContext) => {
  const remarkPlugins: PluggableList = [
    remarkDirective,
    remarkDirectiveRehype,
    remarkDirectiveOnlineIde(ctx),
  ];

  return unified()
    .use(remarkParse)
    .use(remarkPlugins)
    .use(remarkToRehype)
    .use(rehypeFormat)
    .use(rehypeStringify, {
      allowDangerousCharacters: true,
      allowDangerousHtml: true,
    })
    .processSync(md);
};

describe("remarkDirectiveOnlineIde", () => {
  it("should transform basic online-ide", async () => {
    expect(
      toHtml(
        `:::onlineide

\`\`\`java
public class Main {
  public static void main(String[] args) {
    System.out.println("Hello World");
  }
}
\`\`\`

:::
`,
        ctx,
      ).value,
    ).toMatchSnapshot();
  });

  it("should transform online-ide with @file directives", async () => {
    expect(
      toHtml(
        `:::onlineide

@file dest="/input/sky.jpg" src="images/sky.jpg"

\`\`\`java
Bitmap sky = new Bitmap("/input/sky.jpg");
\`\`\`

:::
`,
        ctx,
      ).value,
    ).toMatchSnapshot();
  });

  it("should transform online-ide with multiple @file directives", async () => {
    expect(
      toHtml(
        `:::onlineide

@file dest="/input/image1.jpg" src="images/image1.jpg"
@file dest="/input/image2.jpg" src="images/image2.jpg"

\`\`\`java
Bitmap img1 = new Bitmap("/input/image1.jpg");
Bitmap img2 = new Bitmap("/input/image2.jpg");
\`\`\`

:::
`,
        ctx,
      ).value,
    ).toMatchSnapshot();
  });

  it("should map @file directives to the data-type of their file kind", async () => {
    const html = toHtml(
      `:::onlineide

@file dest="/waves.frag" src="shaders/waves.frag"
@file dest="/default.vert" src="shaders/default.vert"
@file dest="/level.json" src="data/level.json"
@file dest="/sky.jpg" src="images/sky.jpg"

\`\`\`java
new Stage();
\`\`\`

:::
`,
      ctx,
    ).value as string;
    expect(html).toContain(
      '<script type="text/plain" title="/waves.frag" data-type="asset" src="/public/shaders/waves.frag"></script>',
    );
    expect(html).toContain(
      '<script type="text/plain" title="/default.vert" data-type="asset" src="/public/shaders/default.vert"></script>',
    );
    expect(html).toContain(
      '<script type="text/plain" title="/level.json" data-type="java" src="/public/data/level.json"></script>',
    );
    expect(html).toContain(
      '<script type="text/plain" title="/sky.jpg" data-type="image" src="/public/images/sky.jpg"></script>',
    );
  });

  it("should pass the width of the output panel on", async () => {
    const html = toHtml(
      `:::onlineide{outputWidth="60%" libraries="scratch"}

\`\`\`java
new Stage();
\`\`\`

:::
`,
      ctx,
    ).value as string;
    expect(html).toContain("'outputWidth': '60%'");
  });

  it("should transform online-ide with ::file directives", async () => {
    expect(
      toHtml(
        `:::onlineide

::file{path="/input/sky.jpg" src="images/sky.jpg"}

\`\`\`java
Bitmap sky = new Bitmap("/input/sky.jpg");
\`\`\`

:::
`,
        ctx,
      ).value,
    ).toMatchSnapshot();
  });

  it("should map ::file directives to the data-type of their file kind", async () => {
    const html = toHtml(
      `:::onlineide

::file{path="waves.frag" src="shaders/waves.frag"}
::file{path="/sky.jpg" src="images/sky.jpg"}

\`\`\`java
new Stage();
\`\`\`

:::
`,
      ctx,
    ).value as string;
    expect(html).toContain(
      '<script type="text/plain" title="waves.frag" data-type="asset" src="/public/shaders/waves.frag"></script>',
    );
    expect(html).toContain(
      '<script type="text/plain" title="/sky.jpg" data-type="image" src="/public/images/sky.jpg"></script>',
    );
  });

  it("should name a ::file without path after its source", async () => {
    const html = toHtml(
      `:::onlineide

::file{src="images/sky.jpg"}

\`\`\`java
new Stage();
\`\`\`

:::
`,
      ctx,
    ).value as string;
    expect(html).toContain('title="sky.jpg"');
  });

  it("should report a ::file without src", async () => {
    const result = toHtml(
      `:::onlineide

::file{path="sky.jpg"}

\`\`\`java
new Stage();
\`\`\`

:::
`,
      ctx,
    );
    expect(result.messages.map((m) => m.reason).join("\n")).toContain(
      '::file in the onlineide directive needs a src="…".',
    );
  });

  it("should leave the output panel alone without outputWidth", async () => {
    const html = toHtml(
      `:::onlineide

\`\`\`java
new Stage();
\`\`\`

:::
`,
      ctx,
    ).value as string;
    expect(html).not.toContain("outputWidth");
  });

  it("should start relative asset paths from the page's folder", async () => {
    const html = toHtml(
      `:::onlineide{libraries="scratch"}

\`\`\`java
new Stage();
\`\`\`

:::
`,
      ctx,
    ).value as string;
    expect(html).toMatch(/'assetBaseUrl': '[^']*\/'/);
  });

  it("should list the files of an assets folder once per page", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "onlineide-assets-"));
    try {
      const folder = path.join(root, "book", "kapitel", "assets");
      fs.mkdirSync(path.join(folder, "figuren"), { recursive: true });
      fs.writeFileSync(path.join(folder, "figuren", "held.png"), "");
      fs.writeFileSync(path.join(folder, "lizenz.txt"), "");
      fs.writeFileSync(path.join(folder, ".DS_Store"), "");
      fs.writeFileSync(path.join(folder, "notizen.md"), "");
      fs.mkdirSync(path.join(root, "public", "kapitel", "assets"), {
        recursive: true,
      });
      fs.writeFileSync(path.join(root, "public", "kapitel", "assets", "musik.ogg"), "");
      const pageCtx: HyperbookContext = {
        ...ctx,
        root,
        navigation: {
          ...ctx.navigation,
          current: {
            ...ctx.navigation.current!,
            path: {
              directory: "kapitel",
              relative: "kapitel/seite.md",
              absolute: path.join(root, "book", "kapitel", "seite.md"),
              href: "/kapitel/seite",
              permalink: null,
            },
          },
        },
      };
      const ide = (id: string) => `:::onlineide{#${id} libraries="scratch" assets="assets"}

\`\`\`java
new Stage();
\`\`\`

:::
`;
      const result = toHtml(ide("eins") + "\n" + ide("zwei"), pageCtx);
      const html = result.value as string;
      const lists = [
        ...html.matchAll(
          /<script type="application\/json" id="([^"]+)">([^<]*)<\/script>/g,
        ),
      ];
      expect(lists).toHaveLength(1);
      expect(JSON.parse(lists[0][2])).toEqual([
        "assets/figuren/held.png",
        "assets/lizenz.txt",
        "assets/musik.ogg",
      ]);
      expect(html.split(`'assetFilesFrom': '${lists[0][1]}'`)).toHaveLength(3);
      expect(result.messages.map((m) => m.reason)).toEqual([]);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it("should warn about an assets folder that does not exist", async () => {
    const result = toHtml(
      `:::onlineide{assets="fehlt"}

\`\`\`java
void main() {}
\`\`\`

:::
`,
      ctx,
    );
    expect(result.messages.map((m) => m.reason).join()).toContain('"fehlt"');
  });

  it("should hide and lock files marked in the code block's meta", async () => {
    const html = toHtml(
      `:::onlineide

\`\`\`java Beispiel.java hidden
void main() {}
\`\`\`

\`\`\`java Tests.java readonly
class Tests {}
\`\`\`

:::
`,
      ctx,
    ).value as string;
    expect(html).toContain(
      '<script type="text/plain" title="Beispiel.java" data-type="java" data-online-ide="{\'hidden\': true}">',
    );
    expect(html).toContain(
      '<script type="text/plain" title="Tests.java" data-type="java" data-online-ide="{\'readOnly\': true}">',
    );
  });

  it("should hide and lock files marked in a ::file", async () => {
    const html = toHtml(
      `:::onlineide

::file{path="PunkteregelTest.java" src="tests/PunkteregelTest.java" hidden}
::file{path="loesung.sql" src="db/loesung.sql" readonly}
::file{path="sky.jpg" src="images/sky.jpg"}

\`\`\`java
new Stage();
\`\`\`

:::
`,
      ctx,
    ).value as string;
    expect(html).toContain(
      '<script type="text/plain" title="PunkteregelTest.java" data-type="java" src="/public/tests/PunkteregelTest.java" data-online-ide="{\'hidden\': true}"></script>',
    );
    expect(html).toContain(
      '<script type="text/plain" title="loesung.sql" data-type="java" src="/public/db/loesung.sql" data-online-ide="{\'readOnly\': true}"></script>',
    );
    expect(html).toContain(
      '<script type="text/plain" title="sky.jpg" data-type="image" src="/public/images/sky.jpg"></script>',
    );
  });
});

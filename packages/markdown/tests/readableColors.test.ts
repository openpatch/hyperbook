import { describe, expect, it } from "vitest";
import { ctx } from "./mock";
import { process } from "../src/process";

const F = "```";
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const code = `${F}java
/** A comment. */
@Override
public int area(int width, String name) throws Exception {
  // another one
  return width * 42 + name.length() + "text\\n".length();
}
${F}

${F}python
def area(width: int, name="x") -> int:
    # comment
    return self.width * 42 if True else None
${F}

${F}html
<!-- comment --><p class="a">Text</p>
${F}`;

describe("colours of code", () => {
  it.each([
    ["dark", "#24292e"],
    ["light", "#ffffff"],
  ])("can all be read in the %s theme", async (mode: string, background: string) => {
    const html = String((await process(code, ctx)).value);
    const colors = new Set(
      [...html.matchAll(new RegExp(`--shiki-${mode}:\\s*(#[0-9a-f]{6})`, "gi"))].map(
        (m) => m[1],
      ),
    );
    expect(colors.size).toBeGreaterThan(4);
    for (const color of colors)
      expect(contrast(color, background), color).toBeGreaterThanOrEqual(4.5);
  });

  it("leaves a theme that the book has chosen", async () => {
    const own = {
      ...ctx,
      config: { ...ctx.config, elements: { code: { theme: "min-light" } } },
    };
    const html = String((await process(code, own as typeof ctx)).value);
    expect(html).toContain("color:");
    expect(html).not.toContain("--shiki-dark");
  });
});

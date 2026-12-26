/**
 * What the earlier IDEs of Hyperbook left behind, for Codebude: readers' saved
 * work as Codebude keeps it, and code for the Online-IDE as plain Java.
 *
 * Loaded by client.js only when there is saved work of an earlier IDE, and
 * used by `hyperbook migrate --codebude` for the pages. Plain functions
 * without the page or the store, so both can use them and tests can run them.
 */

/** Classes the Online-IDE knew without an import. */
const JAVA = {
  "java.util":
    "ArrayDeque ArrayList Arrays Collection Collections Comparator ConcurrentModificationException Deque HashMap HashSet InputMismatchException Iterator LinkedHashMap LinkedHashSet LinkedList List ListIterator Map NoSuchElementException Objects Optional PriorityQueue Queue Random Scanner Set SortedMap Stack StringJoiner TreeMap TreeSet UUID Vector",
  "java.util.concurrent":
    "Callable ConcurrentHashMap CountDownLatch CyclicBarrier ExecutorService Executors Semaphore ThreadLocalRandom TimeUnit",
  "java.util.concurrent.locks": "Condition Lock ReentrantLock",
  "java.util.concurrent.atomic": "AtomicBoolean AtomicInteger AtomicLong",
  "java.util.function":
    "BiConsumer BiFunction BinaryOperator BooleanSupplier Consumer DoubleFunction DoubleSupplier Function IntBinaryOperator IntConsumer IntFunction IntPredicate IntSupplier IntUnaryOperator Predicate Supplier ToDoubleFunction ToIntFunction UnaryOperator",
  "java.util.stream": "Collectors DoubleStream IntStream Stream",
  "java.io":
    "BufferedReader BufferedWriter File FileNotFoundException FileReader FileWriter IOException InputStreamReader PrintWriter Serializable",
  "java.math": "BigDecimal BigInteger",
  "java.time": "DayOfWeek Duration LocalDate LocalDateTime LocalTime Month",
  "java.text": "DecimalFormat",
};
const NRW = {
  nrw: "BinarySearchTree BinaryTree ComparableContent Edge Graph List Queue Stack Vertex",
};
const SCRATCH = {
  "org.openpatch.scratch":
    "Bounds Camera Circle Clock Color Ellipse Group HtmlColor KeyCode Layer MouseCode Operators Pen Pixels Polygon Random Rectangle RotationStyle ScratchException Shader Shaders Shape Snapshot Sprite Stage Text TextAlign TextMetrics TextStyle Timer Transition Triangle Vector2 Window",
  "org.openpatch.scratch.actions": "ActionListener Actions ActionsExtension",
  "org.openpatch.scratch.drawing": "BitmapText Drawing DrawingExtension DrawingSprite",
  "org.openpatch.scratch.gamepad":
    "Gamepad GamepadAxis GamepadButton GamepadExtension GamepadListener GamepadState GamepadStick GamepadTrigger",
  "org.openpatch.scratch.save": "SaveData SaveExtension",
  "org.openpatch.scratch.tiled": "MapObject TiledExtension TiledMap TilesetImage",
  "org.openpatch.scratch.ui": "Button Choice Slider TextField Toggle UiExtension Widget",
};
const JUNIT = {
  "org.junit.jupiter.api":
    "AfterAll AfterEach BeforeAll BeforeEach Disabled DisplayName Test",
};

/** Class name → package; later tables win: nrw.List before java.util.List. */
const packagesOf = (libraries) => {
  const packages = new Map();
  for (const table of [
    JAVA,
    JUNIT,
    ...(libraries.includes("scratch") ? [SCRATCH] : []),
    ...(libraries.includes("nrw") ? [NRW] : []),
  ])
    for (const [name, classes] of Object.entries(table))
      for (const c of classes.split(" ")) packages.set(c, name);
  return packages;
};

/** The code with comments and literals blanked out, as long as before. */
const codeOnly = (text) =>
  text.replace(
    /\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"""[\s\S]*?(?:"""|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?/g,
    (found) => found.replace(/[^\n]/g, " "),
  );

/** The classes, interfaces … declared anywhere in this code. */
const declared = (code) =>
  [...code.matchAll(/\b(?:class|interface|enum|record)\s+([\p{L}_$][\p{L}\p{N}_$]*)/gu)].map(
    (m) => m[1],
  );

const ASSERTIONS =
  /(?<![.\p{L}\p{N}_$])(assert(?:Equals|NotEquals|True|False|Null|NotNull|Same|NotSame|Throws|ArrayEquals|All|DoesNotThrow|Timeout)|fail)\s*\(/u;

/** Java's own List, where the NRW classes have one too: told by what it does. */
const isJavaList = (code) =>
  /\b(?:ArrayList|LinkedList)\b|\bList\s*\.\s*of\b|\bArrays\s*\.\s*asList\b/.test(code) &&
  !/\.\s*(?:toFirst|toLast|hasAccess|getContent|setContent|append|concat)\s*\(/.test(code);

/** The import lines this file needs, given what the project declares itself. */
export function missingImports(text, { libraries = [], own = [] } = {}) {
  const code = codeOnly(text);
  const packages = packagesOf(libraries);
  if (isJavaList(code)) packages.set("List", "java.util");
  const known = new Set([...own, ...declared(code)]);
  const wildcards = new Set();
  for (const [, name] of code.matchAll(
    /^\s*import\s+(?:static\s+)?([\p{L}\p{N}_$.]+(?:\.\*)?)\s*;/gmu,
  )) {
    if (name.endsWith(".*")) wildcards.add(name.slice(0, -2));
    known.add(name.slice(name.lastIndexOf(".") + 1));
  }
  // The type variables of `class Box<T>` and `<T> void f()` need none either,
  // and none of them is in the tables.
  const lines = new Set();
  const body = code.replace(/^\s*(?:import|package)\b[^;\n]*;/gm, "");
  for (const [, name] of body.matchAll(/(?<![.\p{L}\p{N}_$])(\p{Lu}[\p{L}\p{N}_$]*)/gu)) {
    if (known.has(name) || !packages.has(name)) continue;
    const from = packages.get(name);
    // A project with the package's classes as files of its own has them.
    if (wildcards.has(from)) continue;
    lines.add(`import ${from}.${name};`);
  }
  const statics = [];
  const ownMethod = ASSERTIONS.exec(body);
  if (
    ownMethod &&
    !wildcards.has("org.junit.jupiter.api.Assertions") &&
    !new RegExp(`\\b(?:void|boolean)\\s+${ownMethod[1]}\\s*\\(`).test(body)
  )
    statics.push("import static org.junit.jupiter.api.Assertions.*;");
  return [...statics, ...[...lines].sort()];
}

/** Puts lines before the first import, or on top (behind a package line). */
export function withImports(text, lines) {
  if (lines.length === 0) return text;
  const code = codeOnly(text);
  const first = /^[ \t]*import\b/m.exec(code);
  if (first)
    return (
      text.slice(0, first.index) + lines.join("\n") + "\n" + text.slice(first.index)
    );
  const start = /^[ \t]*package\b[^;]*;[ \t]*\n?/m.exec(code);
  const at = start ? start.index + start[0].length : 0;
  return text.slice(0, at) + (at ? "\n" : "") + lines.join("\n") + "\n\n" + text.slice(at);
}

/** Where the parts of a file without surrounding braces begin and end. */
function* topLevel(code) {
  let depth = 0;
  let start = -1;
  for (let i = 0; i < code.length; i++) {
    const c = code[i];
    if (start < 0 && !/\s/.test(c)) start = i;
    if (c === "{" || c === "(" || c === "[") depth++;
    else if (c === "}" || c === ")" || c === "]") depth--;
    if (start < 0 || depth > 0) continue;
    const isEnd =
      c === ";" ||
      // `int[] a = { 1, 2 };`, `do { } while (…);` and `if … else …` go on
      (c === "}" &&
        !/^\s*(?:[;,.)\]]|else\b|while\b|catch\b|finally\b)/.test(code.slice(i + 1)));
    if (isEnd) {
      yield [start, i + 1];
      start = -1;
      depth = Math.max(0, depth);
    }
  }
  if (start >= 0) yield [start, code.trimEnd().length];
}

const TYPE =
  /^(?:@[\p{L}\p{N}_.]+(?:\([^)]*\))?\s*|(?:public|private|protected|abstract|final|static|sealed|non-sealed|strictfp)\s+)*(?:class|interface|@interface|enum|record)\b/u;
const METHOD =
  /^(?:@[\p{L}\p{N}_.]+(?:\([^)]*\))?\s*|(?:public|private|protected|abstract|final|static|synchronized)\s+)*(?:<[^>]+>\s*)?(?!(?:new|return|throw|else|if|for|while|switch|do|try)\b)[\p{L}_$][\p{L}\p{N}_$.<>,?&\s[\]]*\s[\p{L}_$][\p{L}\p{N}_$]*\s*\([^)]*\)\s*(?:throws\s[^{]+)?\{/u;

/**
 * The Online-IDE ran statements outside of any method as the main program.
 * Java wants them in `void main() { … }`. Statements spread between classes
 * come together at the first one's place.
 */
export function withMain(text) {
  const code = codeOnly(text);
  if (/\bvoid\s+main\s*\(/.test(code)) return text;
  const statements = [];
  for (const [from, to] of topLevel(code)) {
    const part = code.slice(from, to);
    if (/^(?:import|package)\b/.test(part) || part === ";") continue;
    if (TYPE.test(part) || METHOD.test(part)) continue;
    statements.push([from, to]);
  }
  if (statements.length === 0) return text;
  // Statements that only have blanks and comments between them stay together.
  const blocks = [];
  for (const [from, to] of statements) {
    const last = blocks.at(-1);
    if (last && !code.slice(last[1], from).trim()) last[1] = to;
    else blocks.push([from, to]);
  }
  // A comment right above, or behind on the same line, belongs to them.
  for (const block of blocks) {
    const above = /(?:^|\n)((?:[ \t]*\/\/[^\n]*\n)+)[ \t]*$/.exec(text.slice(0, block[0]));
    if (above) block[0] -= above[1].length + /[ \t]*$/.exec(text.slice(0, block[0]))[0].length;
    block[1] += /^[ \t]*(?:\/\/[^\n]*)?/.exec(text.slice(block[1]))[0].length;
  }
  // Text blocks keep their lines as they are.
  const indent = (part) =>
    part.includes('"""')
      ? part
      : part.replace(/^(?=[^\n])/gm, "    ");
  const main = `void main() {\n${blocks
    .map(([from, to]) => indent(text.slice(from, to).replace(/\s+$/, "")))
    .join("\n\n")}\n}`;
  let out = text;
  for (const [from, to] of blocks.slice(1).reverse())
    out = out.slice(0, from).replace(/\n+$/, "\n") + out.slice(to).replace(/^\n+/, "\n");
  return out.slice(0, blocks[0][0]) + main + out.slice(blocks[0][1]);
}

/** `@Test` in front of a class was how the Online-IDE found tests. */
export const withoutTestOnClass = (text) =>
  text.replace(
    /^([ \t]*)@Test[ \t]*\r?\n?[ \t]*(?=(?:public\s+|final\s+|abstract\s+)*class\b)/gm,
    "$1",
  );

/** The Online-IDE's Random.randint(a, b), both ends included; Java has it since 17. */
const withoutRandint = (text) =>
  text.replace(
    /\bRandom\.randint\(([^(),\n]+),([^(),\n]+)\)/g,
    (_, from, to) => {
      const last = to.trim();
      const bound = /^\d+$/.test(last)
        ? String(Number(last) + 1)
        : / - 1$/.test(last)
          ? last.slice(0, -4)
          : `${last} + 1`;
      return `new Random().nextInt(${from.trim()}, ${bound})`;
    },
  );

/** The name of a Java file: the Online-IDE also took one without ending. */
export const javaName = (name) => {
  const plain = name.trim().replace(/^\/+/, "") || "Main.java";
  return /\.[A-Za-z0-9]+$/.test(plain) ? plain : `${plain}.java`;
};

/** A project of the Online-IDE as plain Java: { path: text } in and out. */
export function plainJava(files, { libraries = [] } = {}) {
  const isJava = (path) => path.endsWith(".java");
  const own = Object.entries(files)
    .filter(([path]) => isJava(path))
    .flatMap(([, text]) => declared(codeOnly(text)));
  return Object.fromEntries(
    Object.entries(files).map(([path, text]) => {
      if (!isJava(path)) return [path, text];
      const plain = withMain(withoutRandint(withoutTestOnClass(text)));
      return [path, withImports(plain, missingImports(plain, { libraries, own }))];
    }),
  );
}

// --- saved work ---------------------------------------------------------------

/**
 * Codebude's saved changes: what differs from the page's own project.
 * @param {{ files: Record<string, string>, assets: Record<string, string> }} project
 */
function changes(project, { files, urls = {}, removed = [] }) {
  const saved = {
    version: 1,
    files: {},
    assets: {},
    removed: removed.filter((p) => p in project.files || p in project.assets),
    written: {},
    places: [],
  };
  for (const [path, text] of Object.entries(files))
    if (project.files[path] !== text) saved.files[path] = text;
  for (const [path, url] of Object.entries(urls)) {
    const data = /^data:[^,]*;base64,(.*)$/s.exec(url)?.[1];
    saved.assets[path] = data === undefined ? { url } : { data };
  }
  const isEmpty = (o) => Object.keys(o).length === 0;
  return isEmpty(saved.files) && isEmpty(saved.assets) && saved.removed.length === 0
    ? null
    : saved;
}

/** A row of the table the PyIDE, WebIDE, p5, OpenSCAD and Typst share. */
export function fromIde(row, project) {
  const files = {};
  const urls = {};
  for (const f of Array.isArray(row?.files) ? row.files : []) {
    if (typeof f?.path !== "string") continue;
    if (typeof f.content === "string") files[f.path] = f.content;
    else if (typeof f.url === "string") urls[f.path] = f.url;
  }
  return changes(project, { files, urls, removed: row?.removed ?? [] });
}

/** The scripts the Online-IDE and the SQL-IDE saved: a list, and each of them. */
async function scripts(table, id) {
  const text = async (key) => (await table.get(key))?.script;
  let modules;
  // Newer versions of the Online-IDE keep everything in one place.
  try {
    modules = JSON.parse((await text(`${id}-workspace`)) ?? "null")?.modules;
  } catch {}
  if (Array.isArray(modules))
    return modules
      .filter((m) => !m?.isFolder && typeof m?.name === "string" && typeof m.text === "string")
      .map((m) => [m.name, m.text]);
  let names;
  try {
    names = JSON.parse((await text(id)) ?? "null");
  } catch {}
  if (!Array.isArray(names)) return null;
  const found = [];
  for (const name of names) {
    const script = await text(id + name);
    if (typeof script === "string") found.push([name, script]);
  }
  return found;
}

const withoutAssets = (found) =>
  found.filter(([, text]) => !/^data:[^,]*;base64,/.test(text));

export async function fromOnlineIde(table, id, project, libraries) {
  const found = await scripts(table, id);
  if (!found?.length) return null;
  const files = {};
  for (const [name, text] of withoutAssets(found)) files[javaName(name)] = text;
  const plain = plainJava(files, {
    libraries: [
      ...libraries,
      ...(Object.values(project.files).some((t) => /\borg\.openpatch\.scratch\b/.test(t))
        ? ["scratch"]
        : []),
      ...(Object.values(project.files).some((t) => /^\s*import\s+nrw\./m.test(t))
        ? ["nrw"]
        : []),
    ],
  });
  return changes(project, {
    files: plain,
    removed: Object.keys(project.files).filter(
      (p) => p.endsWith(".java") && !(p in plain) && !project.hidden.includes(p),
    ),
  });
}

export async function fromSqlIde(table, id, project) {
  const found = await scripts(table, id);
  if (!found?.length) return null;
  const files = {};
  for (const [name, text] of found) files[/\.\w+$/.test(name) ? name : `${name}.sql`] = text;
  return changes(project, { files });
}

#!/usr/bin/env node

import chalk from "chalk";
import { Command, InvalidArgumentError } from "commander";
import checkForUpdate from "update-check";
import { runBuildProject } from "./build";
import { runRender } from "./render";
import { runCheck } from "./check";
import { runLint } from "./lint";
import { runMigrate } from "./migrate";
import { runDev } from "./dev";
import { getPkgManager } from "./helpers/get-pkg-manager";
import { hyperproject, languageFromEnv } from "@hyperbook/fs";
import { runNew } from "./new";
import { reportError } from "./helpers/report-error";
import {
  runPasswordsCheck,
  runPasswordsInit,
  runPasswordsList,
} from "./passwords";
import packageJson from "./package.json";
import { AssetManager } from "./helpers/assets";
import { fetchAssets } from "./assets";

const program = new Command();

/**
 * Kicked off before the command runs so the network round trip overlaps with
 * the build. Must be declared before `parseAsync` below: commander invokes the
 * first `preAction` hook synchronously, so a `const` declared after the parse
 * call would still be in its temporal dead zone when the hook reads it.
 */
const offline = process.argv.includes("--offline");
// The update notice goes to stdout, where it would break --json output.
const json = process.argv.includes("--json");
const update =
  offline || json
    ? Promise.resolve(null)
    : checkForUpdate(packageJson).catch(() => null);

program
  .name(packageJson.name)
  .version(packageJson.version)
  .hook("preAction", async () => {
    await notifyUpdate();
  });

program
  .command("new")
  .description("create a new hyperbook")
  .arguments("<book-directory>")
  .usage(`${chalk.green("<book-directory>")}`)
  .action(async (name: string) => {
    await runNew({
      programName: program.name(),
      bookPath: name,
    }).catch(() => process.exit(1));
  });

program.command("setup").action(async () => {
  console.log(`${chalk.yellow("hyperbook setup is deprecated.")}`);
});

program
  .command("dev")
  .description("start the development server for a hyperbook")
  .option("--offline", "use cached assets without downloading")
  .option("-p, --port <number>", "set a specific port", (value) => {
    const port = Number.parseInt(value, 10);
    if (Number.isNaN(port) || port < 1 || port > 65535) {
      throw new InvalidArgumentError("Expected a port between 1 and 65535.");
    }
    return port;
  })
  .action(async (options) => {
    await runDev({
      port: options.port,
      offline: options.offline,
    }).catch((e) => {
      reportError(e);
      process.exit(1);
    });
  });

/** Loads the project in the working directory, reporting failures readably. */
const withProject = async () =>
  hyperproject.get(process.cwd()).catch((e) => {
    reportError(e);
    process.exit(1);
  });

program
  .command("build")
  .description("build a hyperbook")
  .option("--offline", "use cached assets without downloading")
  .action(async (options) => {
    const rootProject = await withProject();
    let name = hyperproject.getName(rootProject);
    console.log(
      `${chalk.blue(`[${name}]`)} Building Project: ${rootProject.src}.`,
    );
    await runBuildProject(
      rootProject,
      rootProject,
      undefined,
      undefined,
      undefined,
      new AssetManager({ offline: options.offline }),
    ).catch((e) => {
      reportError(e);
      process.exit(1);
    });
  });

program
  .command("render")
  .description(
    "render single pages on request, read as JSON lines from stdin (for editors)",
  )
  .option("--offline", "use cached assets without downloading")
  .option("--index", "index pages for hyperbook dev instead of rendering them")
  .option(
    "--language <code>",
    "in a book with several languages: the language to render pages in",
  )
  .action(async (options) => {
    const rootProject = await withProject();
    if (rootProject.type !== "book") {
      reportError(new Error("hyperbook render works on a book, not a library"));
      process.exit(1);
    }
    await runRender(
      rootProject.src,
      rootProject,
      new AssetManager({ offline: options.offline }),
      {
        index: !!options.index,
        language: options.language || languageFromEnv(),
      },
    ).catch((e) => {
      reportError(e);
      process.exit(1);
    });
  });

program
  .command("assets")
  .description("manage downloadable assets")
  .command("fetch")
  .description("prefetch the assets used by this project")
  .option("--all", "download every optional asset bundle")
  .action(async (options) => {
    await fetchAssets(options.all ? undefined : await withProject()).catch(
      (e) => {
        reportError(e);
        process.exit(1);
      },
    );
  });

program
  .command("check")
  .description("verify that internal links and images resolve")
  .option("--strict", "exit non-zero on warnings as well as errors")
  .action(async (options) => {
    const ok = await runCheck(await withProject(), options).catch((e) => {
      reportError(e);
      process.exit(1);
    });
    if (!ok) process.exit(1);
  });

program
  .command("lint")
  .description(
    "find problems in the book's pages without building it: unknown or malformed elements, missing files, broken links",
  )
  .argument("[paths...]", "only lint these pages or folders")
  .option("--json", "print the findings as JSON on stdout")
  .option("--strict", "also fail on infos, not only on errors and warnings")
  .action(async (paths: string[], options) => {
    const ok = await runLint(await withProject(), {
      paths,
      json: options.json,
      strict: options.strict,
    }).catch((e) => {
      reportError(e);
      process.exit(1);
    });
    if (!ok) process.exit(1);
  });

program
  .command("migrate")
  .description(
    "convert pages to the current syntax of elements that changed (the IDEs)",
  )
  .option("--dry-run", "show what would change without writing")
  .option("--force", "run even with uncommitted changes")
  .option(
    "--codebude [elements]",
    "also convert the IDEs to the codebude element: all, or for example onlineide,sqlide",
  )
  .action(async (options) => {
    const ok = await runMigrate(await withProject(), {
      dryRun: options.dryRun,
      force: options.force,
      codebude:
        typeof options.codebude === "string"
          ? options.codebude.split(/[\s,]+/).filter(Boolean)
          : options.codebude,
    }).catch((e) => {
      reportError(e);
      process.exit(1);
    });
    if (!ok) process.exit(1);
  });

const passwords = program
  .command("passwords")
  .description("inspect the passwords a hyperbook uses");

passwords
  .command("list", { isDefault: true })
  .description("list every password and where it is used")
  .option("--json", "output as JSON")
  .option(
    "-t, --type <types>",
    "only show registry, section, page or block entries",
  )
  .option("-f, --filter <regex>", "only show entries matching a pattern")
  .action(async (options) => {
    await runPasswordsList(await withProject(), options).catch((e) => {
      reportError(e);
      process.exit(1);
    });
  });

passwords
  .command("init")
  .description("create or update the password registry file")
  .option("--file <path>", "write to a different registry file")
  .option("--generate", "fill empty entries with random passwords")
  .option("--force", "also replace entries that already have a value")
  .action(async (options) => {
    await runPasswordsInit(await withProject(), options).catch((e) => {
      reportError(e);
      process.exit(1);
    });
  });

passwords
  .command("check")
  .description("verify that every referenced password resolves")
  .option("--json", "output as JSON")
  .action(async (options) => {
    const ok = await runPasswordsCheck(await withProject(), options).catch(
      (e) => {
        reportError(e);
        process.exit(1);
      },
    );
    if (!ok) process.exit(1);
  });

program.parseAsync(process.argv);

async function notifyUpdate(): Promise<void> {
  try {
    const res = await update;
    if (res?.latest) {
      const pkgManager = getPkgManager();

      console.log();
      console.log(
        chalk.yellow.bold("A new version of `hyperbook` is available!"),
      );
      console.log(
        "You can update by running: " +
          chalk.cyan(
            pkgManager === "yarn"
              ? "yarn global add hyperbook"
              : `${pkgManager} install --global hyperbook`,
          ),
      );
      console.log();
    }
  } catch {
    // ignore error
  }
}

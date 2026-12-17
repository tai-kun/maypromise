#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { rmSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { isMainModule } from "./lib/main-module.mjs";
import { ROOT } from "./lib/project-paths.mjs";

function printHelp() {
  console.log(`使い方: node scripts/verify-package.mjs

pnpm pack で作成した tarball を publint と attw で検証します。`);
}

function runOrThrow(command, args, options = {}) {
  const result = spawnSync(command, args, options);

  if (result.error !== undefined) {
    throw new Error(
      `${command} ${args.join(" ")} を起動できませんでした。${result.error.message}`,
      {
        cause: result.error,
      },
    );
  }

  if (result.status !== 0) {
    throw new Error(
      `${command} ${args.join(" ")} が失敗しました（終了コード: ${result.status ?? "不明"}）。`,
    );
  }

  return result;
}

function verifyPackage() {
  const tempDir = mkdtempSync(join(tmpdir(), "maypromise-pack-"));

  try {
    const packResult = runOrThrow("pnpm", ["pack", "--pack-destination", tempDir], {
      cwd: ROOT,
      encoding: "utf8",
    });
    const file = packResult.stdout
      .split("\n")
      .findLast((line) => line.trim() !== "")
      ?.trim();

    if (file === undefined) {
      throw new Error("pnpm pack の出力からファイル名を取得できませんでした。");
    }

    runOrThrow("pnpm", ["exec", "publint", file], {
      cwd: ROOT,
      stdio: "inherit",
    });
    runOrThrow("pnpm", ["exec", "attw", "--profile", "esm-only", file], {
      cwd: ROOT,
      stdio: "inherit",
    });
  } finally {
    rmSync(tempDir, {
      force: true,
      recursive: true,
    });
  }
}

function main() {
  const args = process.argv.slice(2);

  if (args.length === 1 && (args[0] === "-h" || args[0] === "--help")) {
    printHelp();

    return;
  }

  if (args.length > 0) {
    printHelp();
    throw new Error(`不明な引数です: ${args.join(" ")}`);
  }

  verifyPackage();
  console.log("パッケージの公開前検証に成功しました。");
}

if (isMainModule(import.meta.filename)) {
  try {
    main();
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}

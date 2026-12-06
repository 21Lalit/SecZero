import { readdirSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
function list(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = join(dir, entry.name);
    return entry.isDirectory() ? list(file) : [file];
  });
}
const operation = process.argv[2];
if (!["lint", "format", "write"].includes(operation))
  throw new Error("Unknown source check");
const roots = readdirSync(".").filter(
  (name) => /\.(ts|mjs)$/.test(name) && name !== "next-env.d.ts",
);
const source = [...roots, ...["src", "tests", "scripts"].flatMap(list)]
  .filter((name) => /\.(tsx?|mjs|css)$/.test(name))
  .sort();
const lint = operation === "lint";
const binary = lint
  ? join(require.resolve("eslint/package.json"), "..", "bin/eslint.js")
  : join(require.resolve("prettier/package.json"), "..", "bin/prettier.cjs");
const args = lint
  ? ["--max-warnings", "0", ...source.filter((name) => !name.endsWith(".css"))]
  : [
      operation === "write" ? "--write" : "--check",
      ...source,
      "package.json",
      "tsconfig.json",
    ];
const result = spawnSync(process.execPath, [binary, ...args], {
  stdio: "inherit",
});
process.exitCode = result.status ?? 1;

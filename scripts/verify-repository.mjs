import { execFileSync } from "node:child_process";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";

const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8", maxBuffer: 24 * 1024 * 1024 });
const files = (...args) =>
  git(...args, "-z")
    .split("\0")
    .filter(Boolean);
const indexed = files("ls-files", "--cached");
const untracked = files("ls-files", "--others", "--exclude-standard");
const issues = new Set();
const inspect = (file, buffer, origin) => {
  if (
    /(^|\/)(?:\.env(?:\..*)?|.*\.(?:pem|pfx|key)|node_modules|\.next|test-results)(?:\/|$)/i.test(
      file,
    ) &&
    file !== ".env.example"
  )
    issues.add(origin + " path: " + file);
  if (buffer.includes(0)) return;
  const source = buffer.toString("utf8");
  const patterns = [
    /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
    /\bsb_(?:secret|publishable)_[A-Za-z0-9_-]{16,}/,
    /\beyJ[\w-]{12,}\.eyJ[\w-]{12,}\.[\w-]{12,}/,
    /\b(?:gh[pousr]_[\w]{24,}|AKIA[A-Z0-9]{16})\b/,
    /(?:https?|postgres(?:ql)?):\/\/[^\s/:@]+:[^\s/@]+@/,
  ];
  if (patterns.some((re) => re.test(source)))
    issues.add(origin + " content: " + file);
};
for (const file of new Set([...indexed, ...untracked]))
  if (existsSync(file)) inspect(file, readFileSync(file), "working tree");
for (const file of indexed)
  inspect(
    file,
    execFileSync("git", ["show", ":" + file], { maxBuffer: 24 * 1024 * 1024 }),
    "index",
  );
const baseline = JSON.parse(
  readFileSync("docs/phase-02/evidence/phase-01-hashes.json", "utf8").replace(
    /^\uFEFF/,
    "",
  ),
);
for (const { path, sha256 } of baseline)
  if (
    !existsSync(path) ||
    createHash("sha256").update(readFileSync(path)).digest("hex") !== sha256
  )
    issues.add("Phase 1 changed: " + path);
if (!git("check-ignore", ".env.local").trim())
  issues.add("ignored local settings missing");
if (
  git(
    "ls-files",
    "--others",
    "--ignored",
    "--exclude-standard",
    "--",
    ".env.example",
  ).trim()
)
  issues.add("example ignored");
for (const name of git("remote").trim().split(/\r?\n/).filter(Boolean)) {
  if (/https?:\/\/[^/\s]+@/.test(git("remote", "get-url", name)))
    issues.add("Remote contains embedded credentials: " + name);
}
let bundles = 0;
function inspectBundles(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const file = dir + "/" + item.name;
    if (item.isDirectory()) inspectBundles(file);
    else if (item.name.endsWith(".js")) {
      bundles++;
      const source = readFileSync(file, "utf8");
      if (
        /\bsb_secret_[A-Za-z0-9_-]{16,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(
          source,
        )
      )
        issues.add("Client bundle credential pattern: " + file);
    }
  }
}
if (existsSync(".next/static")) inspectBundles(".next/static");
console.log(
  "Examined",
  indexed.length,
  "index paths and",
  untracked.length,
  "nonignored untracked files;",
  baseline.length,
  "inherited hashes checked;",
  bundles,
  "client bundles reviewed.",
);
for (const issue of issues) console.error(issue);
console.log(
  issues.size
    ? "FAIL: review flagged paths."
    : "PASS: no matching credential patterns or preservation failures.",
);
process.exitCode = issues.size ? 1 : 0;

#!/usr/bin/env node
// Pull a component from the studio-ui registry into this project, with deps,
// rewriting import paths to this project's aliases and installing npm deps.
// Usage: node scripts/pull-from-lab.mjs before-after [marquee ...]
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const REGISTRY = process.env.LAB_REGISTRY || "https://studio-ui-kappa.vercel.app/r";
const names = process.argv.slice(2);
if (!names.length) { console.log("Usage: node scripts/pull-from-lab.mjs <component> [more...]"); process.exit(1); }
const seen = new Set(); const npmDeps = new Set();
const rewrite = (c) => c.replace(/@\/registry\/ui\//g, "@/components/ui/").replace(/@\/registry\/blocks\//g, "@/components/");
const target = (f) => f.type === "registry:ui" ? join(ROOT, "src/components/ui", basename(f.path)) : join(ROOT, "src/components", basename(f.path));
async function pull(name) {
  if (seen.has(name)) return; seen.add(name);
  const res = await fetch(`${REGISTRY}/${name}.json`);
  if (!res.ok) throw new Error(`fetch ${name} failed (${res.status})`);
  const item = await res.json();
  for (const d of item.registryDependencies || []) await pull(d);
  for (const d of item.dependencies || []) npmDeps.add(d);
  for (const f of item.files) { const dest = target(f); mkdirSync(dirname(dest), { recursive: true }); writeFileSync(dest, rewrite(f.content)); console.log("  +", dest.replace(ROOT + "/", "")); }
  console.log("pulled", name);
}
for (const n of names) await pull(n);
if (npmDeps.size) { console.log("\nInstalling:", [...npmDeps].join(" ")); execSync(`npm install ${[...npmDeps].join(" ")}`, { cwd: ROOT, stdio: "inherit" }); }
console.log("\nDone.");

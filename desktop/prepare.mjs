// Copies the web build (../dist) into this folder before packaging / running.
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = resolve(here, "..", "dist");
const dest = join(here, "dist");

if (!existsSync(join(src, "index.html"))) {
  console.error("✗ لم أجد ناتج البناء. شغّل أولاً من جذر المشروع:  npm run build");
  process.exit(1);
}
rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });
console.log("✓ تم نسخ ناتج البناء إلى desktop/dist");

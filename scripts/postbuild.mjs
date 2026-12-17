// Post-build: make every exported page pure HTML + CSS.
// - Removes all <script> tags except JSON-LD and data-zk-keep (opt-in analytics), and JS preload/modulepreload links.
// - Deletes the React Server Component .txt payloads (only the client router uses them) and the JS chunks.
// Pages use native <details> menus and plain <a> links, so nothing depends on client JavaScript.
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = process.argv[2] ?? "out";
const KEEP_TXT = new Set(["llms.txt", "llms-full.txt", "robots.txt"]);

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

let pages = 0, removedTxt = 0;
for (const file of walk(OUT)) {
  const rel = relative(OUT, file);
  if (file.endsWith(".html")) {
    let html = readFileSync(file, "utf8");
    html = html
      .replace(/<script\b(?![^>]*(?:type="application\/ld\+json"|data-zk-keep))[^>]*>[\s\S]*?<\/script>/g, "")
      .replace(/<link\b[^>]*rel="(?:preload|modulepreload)"[^>]*as="script"[^>]*\/?>/g, "")
      .replace(/<link\b[^>]*as="script"[^>]*rel="(?:preload|modulepreload)"[^>]*\/?>/g, "");
    writeFileSync(file, html);
    pages++;
  } else if (file.endsWith(".txt") && !KEEP_TXT.has(rel)) {
    rmSync(file);
    removedTxt++;
  }
}
// JS chunks are no longer referenced; CSS shares the chunks/ folder, so delete .js only.
let removedJs = 0;
for (const file of walk(join(OUT, "_next"))) {
  if (file.endsWith(".js")) { rmSync(file); removedJs++; }
}
console.log(`postbuild: ${pages} HTML pages stripped of client JS, ${removedTxt} RSC payloads and ${removedJs} JS files removed`);

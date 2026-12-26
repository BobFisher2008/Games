// Offline use, and living beside the other web apps on the same address:
//   node apps/lately/build.mjs && node apps/lately/test/offline.mjs
// Every app under bobfisher2008.github.io shares one cache storage, so Lately may only clean up its own.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");
const DOCS = resolve(dirname(fileURLToPath(import.meta.url)), "../../../docs");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".png": "image/png", ".webmanifest": "application/manifest+json" };
let failed = 0;
const check = (name, ok) => { console.log(`${ok ? "PASS" : "FAIL"}  ${name}`); if (!ok) failed++; };

const server = createServer((req, res) => {
  let path = new URL(req.url, "http://x").pathname;
  if (path.endsWith("/")) path += "index.html";
  const file = join(DOCS, path);
  if (!file.startsWith(DOCS) || !existsSync(file)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "text/plain" }).end(readFileSync(file));
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}/`;
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await context.newPage();
page.setDefaultTimeout(15000);

await page.goto(base + "last-coat/privacy.html");
await page.evaluate(async () => { for (const n of ["zov-biche-abc", "python-lab-1.0", "lately-v0"]) await (await caches.open(n)).put("/x", new Response("kept")); });
await page.goto(base + "lately/");
await page.waitForFunction(() => navigator.serviceWorker.controller);
await page.evaluate(() => navigator.serviceWorker.ready.then((r) => r.active.state === "activated" || new Promise((d) => r.active.addEventListener("statechange", d))));
const keys = await page.evaluate(() => caches.keys());
check("other apps' offline copies are kept", keys.includes("zov-biche-abc") && keys.includes("python-lab-1.0"));
check("Lately's own old copy is removed", !keys.includes("lately-v0"));
const title = await page.title();
await context.setOffline(true);
await page.reload();
check("opens offline", (await page.title()) === title && title.includes("Lately") && (await page.locator("button").count()) > 0);
await browser.close();
server.close();
console.log(`\n${failed ? failed + " failed" : "all passed"}`);
process.exit(failed ? 1 : 0);

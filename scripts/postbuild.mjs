import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "out");

const html404 = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>404 · Leon Snow</title>
  <meta name="robots" content="noindex" />
  <meta name="description" content="Страница не найдена / Page not found — Leon Snow." />
  <style>
    :root { color-scheme: dark; }
    body {
      margin: 0; min-height: 100vh; display: grid; place-items: center;
      font-family: system-ui, sans-serif; background: #0b0f14; color: #e8eef7;
    }
    main { width: min(100% - 2rem, 40rem); }
    h1 { font-size: 1.75rem; margin: 0 0 0.75rem; }
    p { color: #8fa3bf; line-height: 1.5; }
    .lang { margin-top: 1.25rem; }
    .lang strong { color: #e8eef7; font-weight: 600; }
    a { color: #3dd68c; margin-right: 1rem; }
  </style>
</head>
<body>
  <main>
    <h1>404 · Leon Snow</h1>
    <div class="lang">
      <p><strong>RU.</strong> Страница не найдена. Можно вернуться на главную или к проектам.</p>
      <p><a href="/">На главную</a><a href="/projects">К проектам</a></p>
    </div>
    <div class="lang">
      <p><strong>EN.</strong> Page not found. Go back home or to projects.</p>
      <p><a href="/en">Home</a><a href="/en/projects">Projects</a></p>
    </div>
  </main>
</body>
</html>
`;

function rm(target) {
  fs.rmSync(target, { recursive: true, force: true });
}

function writeSlashAliases() {
  /** @type {string[]} */
  const htmlFiles = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === "_next" || entry.name === "media") continue;
        walk(full);
        continue;
      }
      if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
      htmlFiles.push(full);
    }
  }
  walk(outDir);

  let copied = 0;
  for (const src of htmlFiles) {
    const name = path.basename(src);
    if (name === "404.html" || name === "index.html") continue;
    if (name.startsWith("_")) continue;

    const base = name.slice(0, -".html".length);
    const dir = path.join(path.dirname(src), base);
    const dest = path.join(dir, "index.html");
    if (path.resolve(dest) === path.resolve(src)) continue;
    fs.mkdirSync(dir, { recursive: true });
    fs.copyFileSync(src, dest);
    copied += 1;
  }
  console.log("slash aliases:", copied);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "404.html"), html404);
console.log("wrote 404.html");

rm(path.join(outDir, "_not-found.html"));
rm(path.join(outDir, "_not-found.txt"));
rm(path.join(outDir, "_not-found"));
console.log("removed _not-found export");

writeSlashAliases();

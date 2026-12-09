import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const html = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Страница не найдена · Leon Snow</title>
  <meta name="robots" content="noindex" />
  <meta name="description" content="Такой страницы нет на сайте Leon Snow." />
  <style>
    :root { color-scheme: dark; }
    body {
      margin: 0; min-height: 100vh; display: grid; place-items: center;
      font-family: system-ui, sans-serif; background: #0b0f14; color: #e8eef7;
    }
    main { width: min(100% - 2rem, 36rem); }
    h1 { font-size: 1.75rem; margin: 0 0 0.75rem; }
    p { color: #8fa3bf; line-height: 1.5; }
    a { color: #3dd68c; margin-right: 1rem; }
  </style>
</head>
<body>
  <main>
    <h1>Страница не найдена</h1>
    <p>Такой страницы нет. Можно вернуться на главную или к проектам.</p>
    <p><a href="/">На главную</a><a href="/projects">К проектам</a><a href="/en">English</a></p>
  </main>
</body>
</html>
`;

const out = path.join(__dirname, "..", "out", "404.html");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log("wrote", out);

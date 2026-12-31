// Writes real HTML for each page into dist/, so the content is there without JavaScript.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

const pages = [
  { url: "/", file: "index.html", title: "Two Three Two" },
  { url: "/privacy", file: "privacy/index.html", title: "Privacy · Two Three Two" },
];

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");
  const template = await readFile("dist/index.html", "utf8");
  if (!template.includes('<div id="root"></div>')) throw new Error("root element not found in dist/index.html");
  for (const page of pages) {
    const html = template
      .replace('<div id="root"></div>', `<div id="root">${render(page.url)}</div>`)
      .replace(/<title>.*?<\/title>/, `<title>${page.title}</title>`);
    const out = path.join("dist", page.file);
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, html);
    console.log(`prerendered ${page.url} -> ${out}`);
  }
} finally {
  await vite.close();
}

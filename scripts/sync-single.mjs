import { readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (file) => readFile(new URL(file, root), "utf8");
const html = await read("index.html");
const css = await read("styles.css");
const stylesheet = /^([ \t]*)<link rel="stylesheet" href="\.\/styles\.css(?:\?v=\d+)?" \/>$/gm;
if ([...html.matchAll(stylesheet)].length !== 1) {
  throw new Error("Expected one styles.css link in index.html.");
}
const single = html.replace(stylesheet, (_, indent) =>
  `${indent}<style>\n${css}\n${indent}</style>`);
const target = "hsl-ticket-single.html";
if (process.argv.includes("--check")) {
  if (single !== await read(target)) throw new Error("Run node scripts/sync-single.mjs");
} else {
  await writeFile(new URL(target, root), single);
}

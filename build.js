// Genera index.html (lo que publica GitHub Pages) a partir de src/page.ts
const fs = require("fs");
const src = fs.readFileSync("src/page.ts", "utf8");
const i = src.indexOf("String.raw`") + "String.raw`".length;
const j = src.lastIndexOf("`;");
const html = src.slice(i, j);
if ((html.match(/`/g) || []).length || (html.match(/\$\{/g) || []).length) {
  console.error("ERROR: la página tiene backticks o dólar-llave adentro del template literal");
  process.exit(1);
}
fs.writeFileSync("index.html", html);
console.log("index.html regenerado:", html.length, "bytes");

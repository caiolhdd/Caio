// Escreve cada página dentro do HTML de dist/: buscador e rede lenta leem o conteúdo sem JavaScript.
// As histórias das skills saem todas de um modelo (skill.html), com título, resumo e endereço trocados.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const { paginas } = await import(pathToFileURL(`${raiz}dist-servidor/entrada-servidor.js`).href);
const VAZIA = '<div id="raiz"></div>';
const escapar = (texto) => texto.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const modelos = new Set();

for (const [nome, { modelo, campos = {}, html }] of Object.entries(paginas)) {
  let pagina = await readFile(`${raiz}dist/${modelo ?? nome}`, "utf8");
  if (!pagina.includes(VAZIA)) throw new Error(`Não achei ${VAZIA} em dist/${modelo ?? nome}`);
  for (const [campo, valor] of Object.entries(campos)) pagina = pagina.replaceAll(`__${campo}__`, () => escapar(valor));
  const sobra = pagina.match(/__[A-Z]+__/);
  if (sobra) throw new Error(`Faltou trocar ${sobra[0]} em dist/${nome}`);
  if (modelo) modelos.add(modelo);
  await mkdir(dirname(`${raiz}dist/${nome}`), { recursive: true });
  await writeFile(`${raiz}dist/${nome}`, pagina.replace(VAZIA, () => `<div id="raiz">${html()}</div>`));
}
for (const modelo of modelos) await rm(`${raiz}dist/${modelo}`);

// O mapa do site: cada página do perfil com a mesma página na outra língua
const SITE = "https://www.caio.app.br";
const endereco = (nome) => `${SITE}/${nome.replace(/(index)?\.html$/, "")}`;
const par = (nome) => (nome === "index.html" ? "pt.html" : nome === "pt.html" ? "index.html" : nome.startsWith("pt/") ? nome.slice(3) : `pt/${nome}`);
const urls = Object.keys(paginas).map((nome) => {
  if (nome === "servicos.html") return `  <url><loc>${endereco(nome)}</loc></url>`;
  const pt = nome === "pt.html" || nome.startsWith("pt/");
  const [en, br] = pt ? [par(nome), nome] : [nome, par(nome)];
  const elo = (lingua, n) => `    <xhtml:link rel="alternate" hreflang="${lingua}" href="${endereco(n)}" />`;
  return `  <url>\n    <loc>${endereco(nome)}</loc>\n${elo("en", en)}\n${elo("pt-BR", br)}\n  </url>`;
});
await writeFile(`${raiz}dist/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`);
await rm(`${raiz}dist-servidor`, { recursive: true });

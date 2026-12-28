// Escreve a página dentro de dist/index.html: buscador e rede lenta leem o conteúdo sem JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const { html } = await import(pathToFileURL(`${raiz}dist-servidor/entrada-servidor.js`).href);
const arquivo = `${raiz}dist/index.html`;
const VAZIA = '<div id="raiz"></div>';

const pagina = await readFile(arquivo, "utf8");
if (!pagina.includes(VAZIA)) throw new Error(`Não achei ${VAZIA} em dist/index.html`);
await writeFile(arquivo, pagina.replace(VAZIA, () => `<div id="raiz">${html()}</div>`));
await rm(`${raiz}dist-servidor`, { recursive: true });

// Escreve cada página dentro do HTML de dist/: buscador e rede lenta leem o conteúdo sem JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const { paginas } = await import(pathToFileURL(`${raiz}dist-servidor/entrada-servidor.js`).href);
const VAZIA = '<div id="raiz"></div>';

for (const [nome, html] of Object.entries(paginas)) {
  const arquivo = `${raiz}dist/${nome}`;
  const pagina = await readFile(arquivo, "utf8");
  if (!pagina.includes(VAZIA)) throw new Error(`Não achei ${VAZIA} em dist/${nome}`);
  await writeFile(arquivo, pagina.replace(VAZIA, () => `<div id="raiz">${html()}</div>`));
}
await rm(`${raiz}dist-servidor`, { recursive: true });

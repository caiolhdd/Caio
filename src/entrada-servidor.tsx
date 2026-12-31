import { renderToString } from "react-dom/server";
import { PaginaInicial } from "@/pagina-inicial";
import { PaginaServicos } from "@/pagina-servicos";

/** O arquivo de cada página no build e o conteúdo que vai escrito nele. */
export const paginas = {
  "index.html": () => renderToString(<PaginaInicial />),
  "servicos.html": () => renderToString(<PaginaServicos />),
};

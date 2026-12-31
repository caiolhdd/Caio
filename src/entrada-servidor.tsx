import { renderToString } from "react-dom/server";
import { EN, PT } from "@/content/perfil";
import { SKILLS_EN, SKILLS_PT } from "@/content/skills";
import { PaginaInicial } from "@/pagina-inicial";
import { PaginaServicos } from "@/pagina-servicos";
import { PaginaSkills } from "@/pagina-skills";

/** O arquivo de cada página no build e o conteúdo que vai escrito nele. */
export const paginas = {
  "index.html": () => renderToString(<PaginaInicial textos={EN} />),
  "pt.html": () => renderToString(<PaginaInicial textos={PT} />),
  "skills.html": () => renderToString(<PaginaSkills textos={EN} skills={SKILLS_EN} />),
  "pt/skills.html": () => renderToString(<PaginaSkills textos={PT} skills={SKILLS_PT} />),
  "servicos.html": () => renderToString(<PaginaServicos />),
};

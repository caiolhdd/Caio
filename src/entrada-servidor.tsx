import { renderToString } from "react-dom/server";
import { EN, PT } from "@/content/perfil";
import { SKILLS } from "@/content/skills";
import { PaginaInicial } from "@/pagina-inicial";
import { PaginaServicos } from "@/pagina-servicos";
import { PaginaSkill } from "@/pagina-skill";
import { PaginaSkills } from "@/pagina-skills";

type Pagina = {
  /** O HTML do build que serve de base. Sem ele, a base é o próprio arquivo da página. */
  modelo?: string;
  /** O que trocar no modelo, como __PASTA__. */
  campos?: Record<string, string>;
  html: () => string;
};

const historias = [
  { pasta: "", textos: EN, lado: 0 },
  { pasta: "pt/", textos: PT, lado: 1 },
].flatMap(({ pasta, textos, lado }) =>
  SKILLS.map((s): [string, Pagina] => [
    `${pasta}skills/${s.pasta}.html`,
    {
      modelo: `${pasta}skill.html`,
      campos: { PASTA: s.pasta, TITULO: `${s.nome[lado]}: ${s.promessa[lado]}`, RESUMO: s.resumo[lado] },
      html: () => renderToString(<PaginaSkill textos={textos} pasta={s.pasta} />),
    },
  ]),
);

/** O arquivo de cada página no build e o conteúdo que vai escrito nele. */
export const paginas: Record<string, Pagina> = {
  "index.html": { html: () => renderToString(<PaginaInicial textos={EN} />) },
  "pt.html": { html: () => renderToString(<PaginaInicial textos={PT} />) },
  "skills.html": { html: () => renderToString(<PaginaSkills textos={EN} />) },
  "pt/skills.html": { html: () => renderToString(<PaginaSkills textos={PT} />) },
  "servicos.html": { html: () => renderToString(<PaginaServicos />) },
  ...Object.fromEntries(historias),
};

import { Download } from "lucide-react";
import { use } from "react";
import { CURRICULO, Idioma } from "@/content/perfil";
import { CONTATO } from "@/content/site";

const BOTAO = "flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 text-base font-semibold transition-colors";
const ELO = "flex min-h-11 items-center rounded-lg px-2 text-base font-semibold underline decoration-tinta/30 underline-offset-4 hover:bg-neblina hover:decoration-tinta";

/** Quem é, o que faz e como falar com ele. No computador fica parado enquanto os projetos rolam. */
export function Cartao() {
  const t = use(Idioma);
  const c = t.cartao;
  return (
    <aside id="inicio" className="relative flex flex-col rounded-[1.6rem] bg-white p-5 sm:p-7 lg:sticky lg:top-5 lg:h-[calc(100svh-2.5rem)] lg:min-h-[640px]">
      <div className="flex items-center gap-5 lg:min-h-0 lg:flex-1 lg:flex-col lg:items-stretch lg:gap-0">
        <div className="relative size-28 shrink-0 overflow-hidden rounded-2xl bg-[#ffb8d2] sm:size-40 lg:size-auto lg:min-h-0 lg:flex-1">
          <img src="/img/retrato.png" width={820} height={1263} alt={c.retrato} fetchPriority="high" className="absolute bottom-0 left-1/2 h-[94%] w-auto max-w-none -translate-x-1/2 max-lg:top-[6%] max-lg:bottom-auto max-lg:h-auto max-lg:w-[84%]" />
        </div>
        <div className="lg:mt-5">
          <h1 className="text-[clamp(1.9rem,8.5vw,2.9rem)] leading-none font-[700] tracking-[-0.04em]">Caio Gomes</h1>
          <p className="mt-2 text-lg leading-tight font-semibold sm:text-xl">{c.cargo}</p>
        </div>
      </div>
      <div className="mt-4 grid gap-2 text-[1.05rem] leading-snug text-pretty lg:mt-3">
        <p>{c.resumo}</p>
        <p>{c.tecnologias}.</p>
        <p>{c.base}</p>
      </div>
      <nav aria-label={c.menu} className="mt-3 -ml-2 flex flex-wrap">
        <a href="#projetos" className={ELO}>{t.secoes.projetos}</a>
        <a href={t.skills} className={ELO}>{t.secoes.skills}</a>
        <a href="#experiencia" className={ELO}>{t.secoes.experiencia}</a>
        <a href="#sobre" className={ELO}>{t.secoes.sobre}</a>
        <a href="#contato" className={ELO}>{t.secoes.contato}</a>
        <a href={t.outro.href} lang={t.outro.lang} hrefLang={t.outro.lang} className={ELO}>{t.outro.nome}</a>
      </nav>
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <a href={CURRICULO} download className={`${BOTAO} col-span-2 bg-tinta text-white hover:bg-[#3a3049]`}>
          {c.curriculo} <Download className="size-5" aria-hidden="true" />
        </a>
        <a href={CONTATO.linkedin} target="_blank" rel="me noopener" className={`${BOTAO} bg-neblina hover:bg-[#d9d5e3]`}>
          LinkedIn
        </a>
        <a href={CONTATO.github} target="_blank" rel="me noopener" className={`${BOTAO} bg-neblina hover:bg-[#d9d5e3]`}>
          GitHub
        </a>
      </div>
    </aside>
  );
}

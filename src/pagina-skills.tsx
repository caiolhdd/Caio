import { ArrowUpRight } from "lucide-react";
import { StrictMode } from "react";
import { Bloco, Codigo, SUBTITULO, TITULO, Texto, Titulo } from "@/components/perfil/bloco";
import { Contato } from "@/components/perfil/trajetoria";
import { EN, Idioma, type Perfil, PT } from "@/content/perfil";
import { INSTALAR, REPO_SKILLS, type TextosSkills } from "@/content/skills";

const ELO = "flex min-h-11 items-center rounded-lg px-2.5 text-base font-semibold hover:bg-neblina";
const FORA = { target: "_blank", rel: "noopener" };
const NOTA = "mt-2 text-base leading-snug text-pretty";

export function PaginaSkills({ textos: t, skills: s }: { textos: Perfil; skills: TextosSkills }) {
  return (
    <StrictMode>
      <Idioma value={t}>
        <div className="min-h-svh bg-neblina text-tinta">
          <div className="mx-auto grid max-w-[1320px] grid-cols-[minmax(0,1fr)] gap-4 p-3 sm:p-5 lg:gap-5">
            <header className="flex flex-wrap items-center justify-between gap-x-4 rounded-[1.6rem] bg-white px-3 py-2 sm:px-6">
              <a href={t.inicio} className="flex min-h-11 items-center px-2 text-xl font-bold tracking-[-0.03em] sm:-ml-2">
                Caio Gomes
              </a>
              <nav aria-label={t.cartao.menu} className="flex flex-wrap">
                <a href={`${t.inicio}#projetos`} className={ELO}>{t.secoes.projetos}</a>
                <a href="#contato" className={ELO}>{t.secoes.contato}</a>
                <a href={t.outro.href === "/" ? EN.skills : PT.skills} lang={t.outro.lang} hrefLang={t.outro.lang} className={ELO}>{t.outro.nome}</a>
              </nav>
            </header>

            <main className="grid min-w-0 gap-4 lg:gap-5">
              <section className="grid items-end gap-x-12 gap-y-6 rounded-[1.6rem] bg-[#ffb8d2] p-5 sm:p-8 lg:grid-cols-[1.25fr_1fr] lg:py-14">
                <h1 className="text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] font-[700] tracking-[-0.05em] text-balance">{s.titulo}</h1>
                <div>
                  <p className="text-xl leading-snug font-semibold text-pretty">{s.resumo}</p>
                  <Texto>{s.oQueE}</Texto>
                  <a href={REPO_SKILLS} {...FORA} className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-tinta px-5 text-base font-semibold text-white transition-colors hover:bg-[#3a3049]">
                    {s.codigo} <ArrowUpRight className="size-5" aria-label={t.abreEmOutraAba} />
                  </a>
                </div>
              </section>

              <section aria-labelledby="t-casos" className="grid gap-4 lg:gap-5">
                <h2 id="t-casos" className={`${TITULO} px-2 pt-8 pb-2`}>{s.casos}</h2>
                <Bloco className="bg-[#ffd9c7]">
                  <div className="grid items-center gap-x-10 gap-y-6 lg:grid-cols-[1fr_1.5fr]">
                    <div>
                      <Titulo nome={s.tour.nome} />
                      {s.tour.textos.map((x) => <Texto key={x}>{x}</Texto>)}
                      <a href={`${REPO_SKILLS}/blob/main/gravar-site/exemplo/roteiro-fun.json`} {...FORA} className="elo mt-2 inline-flex min-h-11 items-center">{s.tour.roteiro}</a>
                    </div>
                    <figure className="min-w-0">
                      <video controls muted playsInline preload="none" poster="/video/tour-fun.jpg" width={1080} height={674} aria-label={s.tour.video} className="h-auto w-full rounded-xl bg-tinta">
                        <source src="/video/tour-fun.mp4" type="video/mp4" />
                      </video>
                      <figcaption className={NOTA}>{s.tour.legenda}</figcaption>
                    </figure>
                  </div>
                </Bloco>
                <Bloco className="bg-[#bcd4ff]">
                  <div className="grid items-center gap-x-10 gap-y-6 lg:grid-cols-[1fr_1.2fr]">
                    <figure className="min-w-0 max-lg:order-last">
                      <img src="/img/telas/orcamento.webp" alt={s.orcamento.alt} width={1148} height={1020} loading="lazy" className="h-auto w-full rounded-xl bg-white" />
                      <figcaption className={NOTA}>{s.orcamento.legenda}</figcaption>
                    </figure>
                    <div>
                      <Titulo nome={s.orcamento.nome} />
                      {s.orcamento.textos.map((x) => <Texto key={x}>{x}</Texto>)}
                    </div>
                  </div>
                </Bloco>
              </section>

              <div className="grid gap-4 pt-6 lg:grid-cols-2 lg:gap-5">
                <Bloco className="bg-[#ffe07a]">
                  <h2 className={SUBTITULO}>{s.comparacao.nome}</h2>
                  <img src="/img/telas/skills.webp" alt={t.skillsIa.alt} width={1320} height={648} loading="lazy" className="mt-5 h-auto w-full rounded-xl bg-white p-2.5" />
                  <Texto>{s.comparacao.texto}</Texto>
                  <a href={`${REPO_SKILLS}/tree/main/criar-carrossel#o-mesmo-pedido-sem-e-com-a-skill`} {...FORA} className="elo mt-2 inline-flex min-h-11 items-center self-start">{s.comparacao.ver}</a>
                </Bloco>
                <Bloco className="bg-[#d9ccff]">
                  <h2 className={SUBTITULO}>{s.provas.nome}</h2>
                  {s.provas.textos.map((x) => <Texto key={x}>{x}</Texto>)}
                  <dl className="mt-5 grid gap-4 rounded-xl bg-tinta p-5 leading-snug text-white sm:p-6">
                    {s.provas.exemplo.map((x) => (
                      <div key={x.nome}>
                        <dt className="text-base font-semibold text-[#d9ccff]">{x.nome}</dt>
                        <dd className="mt-0.5 text-pretty">{x.texto}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href={`${REPO_SKILLS}/tree/main/evals`} {...FORA} className="elo mt-2 inline-flex min-h-11 items-center self-start">{s.provas.ver}</a>
                </Bloco>
              </div>

              <Bloco className="bg-white">
                <h2 className={TITULO}>{s.todas}</h2>
                <p className="mt-2 leading-snug text-pretty">{s.idioma}</p>
                {s.grupos.map((g) => (
                  <section key={g.nome} className="mt-8 border-t border-tinta/15 pt-6">
                    <h3 className={SUBTITULO}>{g.nome}</h3>
                    <ul className="mt-4 grid gap-x-12 gap-y-6 leading-snug md:grid-cols-2">
                      {g.itens.map((i) => (
                        <li key={i.pasta}>
                          <a href={`${REPO_SKILLS}/tree/main/${i.pasta}`} {...FORA} className="elo inline-flex min-h-8 items-center">{i.nome}</a>
                          <p className="text-pretty">{i.uso}</p>
                          <p className="mt-1 text-pretty text-tinta/75">{i.cuidado}</p>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </Bloco>

              <Bloco className="bg-[#d3e4db]">
                <h2 className={TITULO}>{s.instalar}</h2>
                <div className="mt-5 grid"><Codigo rotulo={s.instalar}>{INSTALAR}</Codigo></div>
                <Texto>{s.outros}</Texto>
              </Bloco>
            </main>
            <Contato />
          </div>
        </div>
      </Idioma>
    </StrictMode>
  );
}

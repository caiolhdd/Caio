import { ArrowRight } from "lucide-react";
import { use } from "react";
import { Bloco, Codigo, Tecnologias, Tela, Texto, Titulo } from "@/components/perfil/bloco";
import { CODIGO_ARMAZEM, Idioma } from "@/content/perfil";

export function Projetos() {
  const t = use(Idioma);
  const { fun, skillsIa, inugg, financeiro, sites, armazem } = t;
  return (
    <section id="projetos" aria-labelledby="t-projetos" className="grid scroll-mt-5 gap-4 lg:gap-5 xl:grid-cols-2">
      <h2 id="t-projetos" className="sr-only">
        {t.secoes.projetos}
      </h2>

      <Bloco largo className="bg-[#ffd9c7]">
        <Titulo nome={fun.nome} tipo={fun.tipo} href={fun.href} />
        <div className="relative mt-6 pb-8 sm:pr-[9%]">
          <img src="/img/telas/fun.webp" alt={fun.altComputador} width={1440} height={900} fetchPriority="high" className="h-auto w-full rounded-xl" />
          <img src="/img/telas/fun-m.webp" alt={fun.altCelular} width={390} height={844} className="absolute right-0 bottom-0 h-auto w-[23%] rounded-[clamp(0.6rem,1.6vw,1.4rem)] border-[clamp(3px,0.5vw,7px)] border-tinta" />
        </div>
        <dl className="mt-6 grid gap-x-10 gap-y-4 leading-snug sm:grid-cols-2">
          {fun.textos.map((x) => (
            <div key={x.titulo}>
              <dt className="font-semibold">{x.titulo}</dt>
              <dd className="mt-1 text-pretty">{x.texto}</dd>
            </div>
          ))}
        </dl>
        <Tecnologias>{fun.tecnologias}</Tecnologias>
      </Bloco>

      <Bloco largo className="bg-[#ffb8d2]">
        <div className="grid items-center gap-x-10 gap-y-6 md:grid-cols-[1fr_1.25fr]">
          <div>
            <Titulo nome={skillsIa.nome} tipo={skillsIa.tipo} />
            {skillsIa.textos.map((x) => (
              <Texto key={x}>{x}</Texto>
            ))}
            <Tecnologias>{skillsIa.tecnologias}</Tecnologias>
            <a href={t.skills} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-tinta px-5 py-2 text-base leading-tight font-semibold text-white transition-colors hover:bg-[#3a3049]">
              {skillsIa.ver} <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <figure>
            <img src="/img/telas/skills.webp" alt={skillsIa.alt} width={1320} height={648} loading="lazy" className="h-auto w-full rounded-xl bg-white p-2.5" />
            <figcaption className="mt-2 text-base leading-snug">{skillsIa.legenda}</figcaption>
          </figure>
        </div>
      </Bloco>

      <Bloco className="bg-[#bcd4ff]">
        <Titulo nome={inugg.nome} tipo={inugg.tipo} href={inugg.href} />
        <Tela src="/img/telas/inugg.webp" alt={inugg.alt} className="mt-6" />
        <p className="mt-6 leading-snug text-pretty">{inugg.texto}</p>
        <Tecnologias>{inugg.tecnologias}</Tecnologias>
      </Bloco>

      <Bloco className="bg-[#ffe07a]">
        <Titulo nome={financeiro.nome} tipo={financeiro.tipo} />
        <p className="my-auto py-10 font-[700] tracking-[-0.05em]">
          <span className="block text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight tracking-[-0.03em]">{financeiro.antes}</span>
          <span className="block text-[clamp(4.2rem,7.2vw,7.6rem)] leading-[0.95] whitespace-nowrap">{financeiro.depois}</span>
        </p>
        <p className="leading-snug text-pretty">{financeiro.texto}</p>
        <Tecnologias>{financeiro.tecnologias}</Tecnologias>
      </Bloco>

      {sites.map((s) => (
        <Bloco key={s.nome} className={s.cor}>
          <Titulo nome={s.nome} tipo={s.tipo} href={s.href} />
          <Tela src={s.imagem} alt={s.alt} className="mt-6" />
          <Tecnologias>{s.tecnologias}</Tecnologias>
        </Bloco>
      ))}

      <Bloco largo className="bg-[#d9ccff]">
        <div className="grid items-center gap-x-10 gap-y-6 md:grid-cols-2">
          <div className="min-w-0">
            <Titulo nome={armazem.nome} tipo={armazem.tipo} href={armazem.href} />
            <Texto>{armazem.texto}</Texto>
            <Tecnologias>{armazem.tecnologias}</Tecnologias>
          </div>
          <Codigo rotulo={armazem.rotulo}>{CODIGO_ARMAZEM}</Codigo>
        </div>
      </Bloco>
    </section>
  );
}

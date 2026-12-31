import { Bloco, Tecnologias, Tela, Titulo } from "@/components/perfil/bloco";
import { ARMAZEM, FINANCEIRO, FUN, INUGG, SITES, SKILLS_IA } from "@/content/perfil";

export function Projetos() {
  return (
    <section id="projetos" aria-labelledby="t-projetos" className="grid scroll-mt-5 gap-4 lg:gap-5 xl:grid-cols-2">
      <h2 id="t-projetos" className="sr-only">
        Projetos
      </h2>

      <Bloco largo className="bg-[#ffd9c7]">
        <Titulo {...FUN} />
        <div className="relative mt-6 pb-8 sm:pr-[9%]">
          <img src="/img/telas/fun.webp" alt="Página inicial do FUN! no computador, com a frase Viva o Brasil com quem mora lá" width={1440} height={900} fetchPriority="high" className="h-auto w-full rounded-xl" />
          <img src="/img/telas/fun-m.webp" alt="A mesma página no celular, com a busca de passeios" width={390} height={844} className="absolute right-0 bottom-0 h-auto w-[23%] rounded-[clamp(0.6rem,1.6vw,1.4rem)] border-[clamp(3px,0.5vw,7px)] border-tinta" />
        </div>
        <dl className="mt-6 grid gap-x-10 gap-y-4 leading-snug sm:grid-cols-2">
          {FUN.textos.map(([titulo, texto]) => (
            <div key={titulo}>
              <dt className="font-semibold">{titulo}</dt>
              <dd className="mt-1 text-pretty">{texto}</dd>
            </div>
          ))}
        </dl>
        <Tecnologias>{FUN.tecnologias}</Tecnologias>
      </Bloco>

      <Bloco largo className="bg-[#ffb8d2]">
        <div className="grid items-center gap-x-10 gap-y-6 md:grid-cols-[1fr_1.25fr]">
          <div>
            <Titulo {...SKILLS_IA} />
            {SKILLS_IA.textos.map((t) => (
              <p key={t} className="mt-4 leading-snug text-pretty">
                {t}
              </p>
            ))}
            <Tecnologias>{SKILLS_IA.tecnologias}</Tecnologias>
          </div>
          <figure>
            <img src="/img/telas/skills.webp" alt="Dois carrosséis de uma padaria: o de cima feito sem a skill, o de baixo com ela" width={1320} height={648} loading="lazy" className="h-auto w-full rounded-xl bg-white p-2.5" />
            <figcaption className="mt-2 text-base leading-snug">O mesmo pedido, sem a skill (em cima) e com ela (embaixo). A padaria é fictícia.</figcaption>
          </figure>
        </div>
      </Bloco>

      <Bloco className="bg-[#bcd4ff]">
        <Titulo {...INUGG} />
        <Tela src="/img/telas/inugg.webp" alt="Página inicial do INUGG" className="mt-6" />
        <p className="mt-6 leading-snug text-pretty">{INUGG.texto}</p>
        <Tecnologias>{INUGG.tecnologias}</Tecnologias>
      </Bloco>

      <Bloco className="bg-[#ffe07a]">
        <Titulo {...FINANCEIRO} />
        <p className="my-auto py-10 font-[700] tracking-[-0.05em]">
          <span className="block text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight tracking-[-0.03em]">De 3 a 4 dias para cerca de</span>
          <span className="block text-[clamp(4.4rem,7.6vw,8rem)] leading-[0.9] whitespace-nowrap">3 horas</span>
        </p>
        <p className="leading-snug text-pretty">{FINANCEIRO.texto}</p>
        <Tecnologias>{FINANCEIRO.tecnologias}</Tecnologias>
      </Bloco>

      {SITES.map((s) => (
        <Bloco key={s.nome} className={s.cor}>
          <Titulo {...s} />
          <Tela src={s.imagem} alt={`Página inicial do site ${s.nome}`} className="mt-6" />
          <Tecnologias>{s.tecnologias}</Tecnologias>
        </Bloco>
      ))}

      <Bloco largo className="bg-[#d9ccff]">
        <div className="grid items-center gap-x-10 gap-y-6 md:grid-cols-2">
          <div>
            <Titulo {...ARMAZEM} />
            <p className="mt-4 leading-snug text-pretty">{ARMAZEM.texto}</p>
            <Tecnologias>{ARMAZEM.tecnologias}</Tecnologias>
          </div>
          <pre tabIndex={0} aria-label="Trecho do teste de saídas simultâneas" className="overflow-x-auto rounded-xl bg-tinta p-5 font-mono text-[0.95rem] leading-relaxed text-white sm:p-7">
            <code>{ARMAZEM.codigo}</code>
          </pre>
        </div>
      </Bloco>
    </section>
  );
}

import { use } from "react";
import { Bloco, SUBTITULO, TITULO } from "@/components/perfil/bloco";
import { Idioma } from "@/content/perfil";
import { CONTATO } from "@/content/site";

export function Experiencia() {
  const t = use(Idioma);
  return (
    <Bloco id="experiencia" className="bg-white">
      <h2 className={TITULO}>{t.secoes.experiencia}</h2>
      <ol className="mt-6">
        {t.experiencias.map((e) => (
          <li key={e.periodo} className="grid gap-x-10 gap-y-3 border-t border-tinta/15 py-6 last:pb-0 md:grid-cols-[1fr_1.35fr]">
            <div>
              <h3 className={SUBTITULO}>{e.funcao}</h3>
              <p className="mt-1.5 leading-snug">{e.periodo}</p>
              <p className="leading-snug">{e.cargo}</p>
            </div>
            <ul className="grid list-disc content-start gap-1.5 pl-5 leading-snug">
              {e.itens.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Bloco>
  );
}

export function Sobre() {
  const t = use(Idioma);
  return (
    <section id="sobre" aria-labelledby="t-sobre" className="grid scroll-mt-5 gap-4 lg:gap-5 xl:grid-cols-2">
      <Bloco className="bg-[#c4e8f0]">
        <h2 id="t-sobre" className={TITULO}>
          {t.sobre.titulo}
        </h2>
        <p className="mt-4 leading-snug text-pretty">
          {t.sobre.texto}
        </p>
        <a href="/servicos" className="elo mt-2 inline-flex min-h-11 items-center self-start">
          {t.sobre.servicos}
        </a>
        <img src="/img/vibra-cancela.jpg" alt={t.sobre.alt} loading="lazy" className="mt-4 min-h-64 w-full flex-1 rounded-xl object-cover xl:h-0" />
      </Bloco>
      <Bloco className="gap-8 bg-white">
        <div>
          <h3 className={SUBTITULO}>{t.sobre.tecnologias}</h3>
          <dl className="mt-3 grid gap-3 leading-snug">
            {t.tecnologias.map((x) => (
              <div key={x.nome}>
                <dt className="font-semibold">{x.nome}</dt>
                <dd className="text-pretty">{x.itens}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className={SUBTITULO}>{t.sobre.formacao}</h3>
          <ul className="mt-3 grid gap-3 leading-snug">
            {t.formacao.map((f) => (
              <li key={f.curso}>
                <strong className="block font-semibold">{f.curso}</strong>
                {f.onde}, {f.periodo}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={SUBTITULO}>{t.sobre.certificados}</h3>
          <ul className="mt-3 grid gap-1.5 leading-snug">
            {t.certificados.map((c) => (
              <li key={c.sigla}>
                <strong className="font-semibold">{c.sigla}:</strong> {c.nome}
              </li>
            ))}
          </ul>
        </div>
      </Bloco>
    </section>
  );
}

export function Contato() {
  const t = use(Idioma);
  return (
    <footer id="contato" className="scroll-mt-5 rounded-[1.6rem] bg-tinta p-5 text-white sm:p-8">
      <h2 className={TITULO}>{t.contato}</h2>
      <a href={`mailto:${CONTATO.email}`} className="mt-4 inline-flex min-h-11 items-center text-[clamp(1.15rem,3vw,2.2rem)] font-[650] tracking-[-0.03em] text-[#ffb8d2] underline decoration-1 underline-offset-8 hover:decoration-2">
        {CONTATO.email}
      </a>
      <p className="mt-3 flex flex-wrap gap-x-7">
        <a href={CONTATO.whatsapp} target="_blank" rel="noopener" className="elo inline-flex min-h-11 items-center">
          WhatsApp {t.telefone}
        </a>
        <a href={CONTATO.linkedin} target="_blank" rel="noopener" className="elo inline-flex min-h-11 items-center">
          LinkedIn
        </a>
        <a href={CONTATO.github} target="_blank" rel="noopener" className="elo inline-flex min-h-11 items-center">
          GitHub
        </a>
      </p>
    </footer>
  );
}

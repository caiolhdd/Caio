import { Bloco } from "@/components/perfil/bloco";
import { TECNOLOGIAS } from "@/content/perfil";
import { CERTIFICADOS, CONTATO, EXPERIENCIAS, FORMACAO } from "@/content/site";

const TITULO = "text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.05] font-[650] tracking-[-0.04em] text-balance";
const SUBTITULO = "text-[1.35rem] leading-tight font-[650] tracking-[-0.02em]";

export function Experiencia() {
  return (
    <Bloco id="experiencia" className="bg-white">
      <h2 className={TITULO}>Experiência</h2>
      <ol className="mt-6">
        {EXPERIENCIAS.map((e) => (
          <li key={e.periodo} className="grid gap-x-10 gap-y-3 border-t border-tinta/15 py-6 last:pb-0 md:grid-cols-[1fr_1.35fr]">
            <div>
              <h3 className={SUBTITULO}>{e.funcao}</h3>
              <p className="mt-1.5 leading-snug">{e.periodo}</p>
              <p className="leading-snug">Cargo: {e.cargo}</p>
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
  return (
    <section id="sobre" aria-labelledby="t-sobre" className="grid scroll-mt-5 gap-4 lg:gap-5 xl:grid-cols-2">
      <Bloco className="bg-[#c4e8f0]">
        <h2 id="t-sobre" className={TITULO}>
          Trabalho junto do cliente
        </h2>
        <p className="mt-4 leading-snug text-pretty">
          Já visitei grandes indústrias, implantei sistemas, treinei equipes e fiz apresentações comerciais. Também instalei controle de acesso, câmeras e cancelas em empresas como TechnipFMC, Vibra Energia e Obramax.
        </p>
        <a href="/servicos" className="elo mt-2 inline-flex min-h-11 items-center self-start">
          Ver serviços para empresas
        </a>
        <img src="/img/vibra-cancela.jpg" alt="Cancela CAME com a haste erguida e o LED verde aceso" loading="lazy" className="mt-4 min-h-64 w-full flex-1 rounded-xl object-cover xl:h-0" />
      </Bloco>
      <Bloco className="gap-8 bg-white">
        <div>
          <h3 className={SUBTITULO}>Tecnologias</h3>
          <dl className="mt-3 grid gap-3 leading-snug">
            {TECNOLOGIAS.map((t) => (
              <div key={t.nome}>
                <dt className="font-semibold">{t.nome}</dt>
                <dd className="text-pretty">{t.itens}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className={SUBTITULO}>Formação</h3>
          <ul className="mt-3 grid gap-3 leading-snug">
            {FORMACAO.map((f) => (
              <li key={f.curso}>
                <strong className="block font-semibold">{f.curso}</strong>
                {f.onde}, {f.periodo}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={SUBTITULO}>Certificados</h3>
          <ul className="mt-3 grid gap-1.5 leading-snug">
            {CERTIFICADOS.map((c) => (
              <li key={c.sigla}>
                <strong className="font-semibold">{c.sigla}:</strong> {c.nome.toLowerCase()}
              </li>
            ))}
          </ul>
        </div>
      </Bloco>
    </section>
  );
}

export function Contato() {
  return (
    <footer id="contato" className="scroll-mt-5 rounded-[1.6rem] bg-tinta p-5 text-white sm:p-8">
      <h2 className={TITULO}>Vamos conversar</h2>
      <a href={`mailto:${CONTATO.email}`} className="mt-4 inline-flex min-h-11 items-center text-[clamp(1.15rem,3vw,2.2rem)] font-[650] tracking-[-0.03em] text-[#ffb8d2] underline decoration-1 underline-offset-8 hover:decoration-2">
        {CONTATO.email}
      </a>
      <p className="mt-3 flex flex-wrap gap-x-7">
        <a href={CONTATO.whatsapp} target="_blank" rel="noopener" className="elo inline-flex min-h-11 items-center">
          WhatsApp {CONTATO.telefone}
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

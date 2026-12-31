import { Button } from "@/components/ui/button";
import { PERFIL, TECNOLOGIAS } from "@/content/perfil";
import { CERTIFICADOS, CONTATO, EXPERIENCIAS, FORMACAO, TRAJETORIA } from "@/content/site";

export function Experiencia() {
  return (
    <section id="experiencia" className="faixa secao bg-ceu">
      <h2 className="titulo">Experiência</h2>
      <p className="mt-5 max-w-[38rem] text-xl leading-snug text-pretty">{TRAJETORIA}</p>
      <ol className="mt-10 md:mt-14">
        {EXPERIENCIAS.map((e) => (
          <li key={e.periodo} className="grid gap-x-16 gap-y-3 border-t border-grafite/25 py-7 md:grid-cols-[1fr_1.4fr] md:py-9">
            <div>
              <h3 className="subtitulo">{e.funcao}</h3>
              <p className="mt-2 leading-snug">Cargo: {e.cargo}</p>
              <p className="leading-snug">{e.periodo}</p>
            </div>
            <ul className="grid list-disc content-start gap-1.5 pl-5 leading-snug marker:text-[#0b8a4c]">
              {e.itens.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Sobre() {
  return (
    <section id="sobre" className="faixa secao">
      <h2 className="titulo max-w-[18ch]">Conheço o sistema e o equipamento</h2>
      <div className="mt-8 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <p className="max-w-[38rem] text-xl leading-snug text-pretty">
            Também trabalhei em campo, com controle de acesso, câmeras e cancelas em empresas como TechnipFMC, Vibra Energia e Obramax. Por isso conheço os dois lados: o equipamento e o sistema.
          </p>
          <Button asChild variant="secondary" className="mt-6 h-12 px-5 text-base">
            <a href="/servicos">Ver serviços para empresas</a>
          </Button>
          <img src="/img/technip-leitor.jpg" alt="Leitor facial e botoeira verde ligados por eletroduto metálico" loading="lazy" className="mt-8 aspect-[4/3] w-full rounded-2xl object-cover" />
        </div>
        <div className="grid content-start gap-10">
          <div>
            <h3 className="subtitulo">Tecnologias</h3>
            <dl className="mt-3 grid gap-3 leading-snug">
              {TECNOLOGIAS.map((t) => (
                <div key={t.nome}>
                  <dt className="font-semibold">{t.nome}</dt>
                  <dd>{t.itens}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="subtitulo">Formação</h3>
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
            <h3 className="subtitulo">Certificados</h3>
            <p className="mt-3 leading-snug">{CERTIFICADOS.map((c) => `${c.sigla} (${c.nome.toLowerCase()})`).join(", ")}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contato() {
  const links = [
    { nome: "LinkedIn", href: CONTATO.linkedin },
    { nome: "GitHub", href: CONTATO.github },
    { nome: `WhatsApp ${CONTATO.telefone}`, href: CONTATO.whatsapp },
  ];
  return (
    <footer id="contato" className="faixa secao bg-grafite text-white">
      <h2 className="titulo">Vamos conversar</h2>
      <a href={`mailto:${CONTATO.email}`} className="mt-6 inline-block text-[clamp(1.3rem,4.4vw,3.4rem)] leading-tight font-[650] tracking-[-0.035em] text-led underline decoration-1 underline-offset-8 hover:decoration-2">
        {CONTATO.email}
      </a>
      <p className="mt-8 flex flex-wrap gap-x-8">
        {links.map((l) => (
          <a key={l.nome} href={l.href} target="_blank" rel="noopener" className="elo inline-flex min-h-11 items-center">
            {l.nome}
          </a>
        ))}
        <a href={PERFIL.curriculo} download className="elo inline-flex min-h-11 items-center">
          Currículo em inglês
        </a>
        <a href="/servicos" className="elo inline-flex min-h-11 items-center">
          Serviços para empresas
        </a>
      </p>
    </footer>
  );
}

import { Marcas } from "@/components/logo";
import { CERTIFICADOS, CONTATO, FORMACAO, MARCAS, SKILLS } from "@/content/site";

export function Quem() {
  return (
    <section id="quem" className="bg-ceu">
      <div className="faixa grid gap-x-16 lg:grid-cols-[1fr_1.25fr]">
        <div className="relative max-lg:order-2 max-lg:h-[420px]">
          <img
            src="/img/retrato.png"
            width={820}
            height={1263}
            alt="Retrato de Caio Gomes"
            loading="lazy"
            className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom lg:h-[92%] lg:max-w-full"
          />
        </div>
        <div className="secao max-lg:pb-10">
          <h2 className="titulo">Você fala direto com quem faz</h2>
          <p className="mt-5 max-w-[38rem] text-xl leading-snug text-pretty">
            Sou o Caio Gomes. Desenvolvo o INUGG na Inumerável Soluções, onde também liderei a instalação de câmeras e cancelas. Por isso conheço os dois lados: o equipamento e o sistema.
          </p>
          <h3 className="subtitulo mt-10">Com o que eu programo</h3>
          <p className="mt-3 max-w-[38rem] leading-snug">
            {SKILLS.slice(0, 3)
              .flatMap((s) => s.itens)
              .join(", ")}
            .
          </p>
          <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            <div>
              <h3 className="subtitulo">Certificados</h3>
              <ul className="mt-3 grid gap-3 leading-snug">
                {CERTIFICADOS.map((c) => (
                  <li key={c.sigla}>
                    <strong className="font-semibold">{c.sigla}</strong>
                    <br />
                    {c.nome}, {c.quando.toLowerCase()}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="subtitulo">Formação</h3>
              <ul className="mt-3 grid gap-3 leading-snug">
                {FORMACAO.map((f) => (
                  <li key={f.curso}>
                    <strong className="font-semibold">{f.curso}</strong>
                    <br />
                    {f.onde}, {f.periodo}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-4 flex gap-6">
            <a href={CONTATO.linkedin} target="_blank" rel="me noopener" className="elo inline-flex min-h-11 items-center">
              LinkedIn
            </a>
            <a href={CONTATO.github} target="_blank" rel="me noopener" className="elo inline-flex min-h-11 items-center">
              GitHub
            </a>
          </p>
        </div>
      </div>
      <div className="faixa bg-white py-14 md:py-20">
        <h3 className="subtitulo">Marcas de equipamento que eu conheço</h3>
        <Marcas logos={MARCAS} area={3600} className="mt-8 justify-between" />
      </div>
    </section>
  );
}

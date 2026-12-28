import { Marcas } from "@/components/logo";
import { CERTIFICADOS, EVENTO, EXPERIENCIAS, FORMACAO, MARCAS, SKILLS, TRAJETORIA } from "@/content/site";

export function Trajetoria() {
  return (
    <section id="trajetoria" className="secao bg-concreto">
      <div className="faixa">
        <h2 className="titulo max-w-[15ch]">De estagiário a desenvolvedor principal</h2>
        <p className="mt-4 max-w-[40rem] text-xl leading-snug">{TRAJETORIA}</p>
        <ol className="mt-10 border-b-2 border-asfalto">
          {EXPERIENCIAS.map((e) => (
            <li key={e.funcao} className="surgir grid gap-x-12 gap-y-3 border-t-2 border-asfalto py-7 leading-snug lg:grid-cols-[1fr_1.4fr]">
              <div>
                <h3 className="subtitulo">{e.funcao}</h3>
                <p className="mt-2">{e.cargo}</p>
                <p className="text-muted-foreground">{e.periodo}</p>
              </div>
              <ul className="grid content-start gap-2">
                {e.itens.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <h3 className="subtitulo">Com o que eu trabalho</h3>
            <dl className="mt-5 grid gap-5 leading-snug">
              {SKILLS.map((s) => (
                <div key={s.nome}>
                  <dt className="font-extrabold">{s.nome}</dt>
                  <dd>{s.itens.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="subtitulo">Formação e certificados</h3>
            <ul className="mt-5 grid gap-5 leading-snug">
              {FORMACAO.map((f) => (
                <li key={f.curso}>
                  <strong className="block font-extrabold">{f.curso}</strong>
                  {f.onde}, {f.periodo}
                </li>
              ))}
              {CERTIFICADOS.map((c) => (
                <li key={c.sigla}>
                  <strong className="block font-extrabold">
                    {c.sigla}: {c.nome}
                  </strong>
                  {c.onde}, {c.quando.toLowerCase()}
                </li>
              ))}
              <li>
                <strong className="block font-extrabold">{EVENTO.nome}</strong>
                {EVENTO.sobre}, {EVENTO.onde}, {EVENTO.quando.toLowerCase()}
              </li>
            </ul>
          </div>
        </div>

        <h3 className="subtitulo mt-16">Marcas de equipamento que eu conheço</h3>
        <Marcas logos={MARCAS} area={3600} className="mt-7" />
      </div>
    </section>
  );
}

import { RESPOSTAS as R } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { Titulo } from "./movimento";

/** As perguntas de quem recruta, respondidas sem precisar clicar. */
export function Respostas() {
  const l = useLingua();
  return (
    <section id="respostas" className="secao-viva faixa secao grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
      <Titulo className="titulo-preso manchete lg:sticky lg:top-32 lg:self-start">{l(R.titulo)}</Titulo>
      <dl>
        {R.lista.map((x) => (
          <div key={x.pergunta[0]} className="relative pt-7 pb-10 last:pb-0">
            <span className="linha-viva absolute inset-x-0 top-0 h-0.5 bg-tinta" aria-hidden="true" />
            <div className="chegar [--baixo:46px]">
              <dt className="text-[clamp(1.45rem,2.3vw,2rem)] leading-tight font-[620] tracking-[-0.025em] text-balance">{l(x.pergunta)}</dt>
              <dd className="mt-3 text-xl leading-relaxed text-pretty">{l(x.resposta)}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}

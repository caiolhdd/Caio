import { ArrowDown, ArrowUp, Download } from "lucide-react";
import type { ReactNode } from "react";
import { RESUMO as R } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { CURRICULO } from "@/content/perfil";
import { Titulo } from "./movimento";

/** O essencial em uma tela: os números são feitos dos mesmos pontos do retrato, e cada um leva à sua comprovação. */
export function Resumo() {
  const l = useLingua();
  return (
    <section id={R.id} className="bg-rosa text-tinta">
      <div className="faixa secao">
        <Titulo>{l(R.titulo)}</Titulo>
        <ul className="mt-8 lg:mt-12">
          {R.resultados.map((x) => {
            const Seta = x.seta === "cima" ? ArrowUp : ArrowDown;
            return (
              <li key={x.alvo} className="relative">
                <span className="linha-viva absolute inset-x-0 top-0 h-0.5 bg-tinta" aria-hidden="true" />
                <a href={`#${x.alvo}`} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 py-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_auto] lg:py-7">
                  <span className="reticula text-[clamp(3rem,6.2vw,5.4rem)] leading-[1.02] font-[700] tracking-[-0.045em]">{l(x.numero)}</span>
                  <span className="text-xl leading-snug text-pretty max-lg:col-start-1 max-lg:row-start-2">{l(x.texto)}</span>
                  <Seta className={`size-7 shrink-0 transition-transform max-lg:row-span-2 ${x.seta === "cima" ? "group-hover:-translate-y-1.5" : "group-hover:translate-y-1.5"}`} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
        <dl className="mt-8 grid gap-x-12 gap-y-6 border-t-2 border-tinta pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {R.fatos.map((f) => (
            <Fato key={f.nome[0]} nome={l(f.nome)}>
              {l(f.texto)}
            </Fato>
          ))}
          <Fato nome={l(R.curriculo.nome)}>
            <a href={CURRICULO} download className="elo inline-flex min-h-11 items-center gap-2 sm:-mt-2">
              {l(R.curriculo.texto)} <Download className="size-5" aria-hidden="true" />
            </a>
          </Fato>
        </dl>
      </div>
    </section>
  );
}

const Fato = ({ nome, children }: { nome: string; children: ReactNode }) => (
  <div>
    <dt className="font-semibold">{nome}</dt>
    <dd className="mt-0.5 text-pretty">{children}</dd>
  </div>
);

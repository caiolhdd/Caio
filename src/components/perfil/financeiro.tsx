import { cn } from "cn";
import { useRef } from "react";
import { type Cena, FINANCEIRO as F } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { Pontos } from "./pontos";

const CENAS: Cena[] = ["retrato", ...F.cenas.map((c) => c.cena)];

/** A primeira comprovação do resumo. O desenho fica parado, e os pontos do retrato contam a história conforme a rolagem. */
export function Financeiro() {
  const l = useLingua();
  const passos = useRef<HTMLDivElement>(null);
  return (
    <section className="bg-tinta text-white" aria-label={l(F.nome)}>
      <div className="faixa lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className="sticky top-0 z-10 -mx-5 h-[42svh] bg-tinta px-5 pt-20 pb-3 after:absolute after:inset-x-0 after:top-full after:h-8 after:bg-gradient-to-b after:from-tinta after:to-transparent lg:order-2 lg:mx-0 lg:h-svh lg:px-0 lg:pt-24 lg:pb-10 lg:after:hidden">
          <Pontos cenas={CENAS} passos={passos} cor="var(--color-rosa)" nomes={{ dias: l(F.nomes.dias).split("|"), ligacao: l(F.nomes.ligacao).split("|") }} rotulo={l(F.desenho)} className="size-full" />
        </div>
        <div ref={passos}>
          {F.cenas.map((passo, i) => (
            <div key={passo.cena} id={i === 0 ? F.id : undefined} className={cn("flex min-h-[72svh] flex-col justify-center py-12 lg:min-h-[92svh] lg:py-20", "max-lg:scroll-mt-[calc(36svh-96px)]")}>
              <div className="cena-texto">
                <h2 className="manchete max-w-[17ch]">{l(passo.titulo)}</h2>
                <p className="mt-6 max-w-[44ch] text-xl leading-relaxed text-white/85 text-pretty">{l(passo.texto)}</p>
                {passo.cena === "horas" && <p className="mt-6 text-white/75">{F.tecnologias}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

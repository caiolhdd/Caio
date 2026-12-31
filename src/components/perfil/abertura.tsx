import { cn } from "cn";
import { ArrowDown, Download } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ABERTURA, type Cena, FINANCEIRO as F, RESUMO } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { CURRICULO } from "@/content/perfil";
import { Pontos } from "./pontos";

const PASSO = "flex min-h-[72svh] flex-col justify-center py-12 lg:min-h-[92svh] lg:py-20";
const CENAS: Cena[] = ["retrato", ...F.cenas.map((c) => c.cena)];

/** Quem é o Caio e, ao rolar, a primeira história. O desenho fica parado; os pontos dele mudam a cada cena. */
export function Abertura() {
  const l = useLingua();
  const passos = useRef<HTMLDivElement>(null);
  const [cena, setCena] = useState<Cena>("retrato");

  const escuro = cena !== "retrato";
  return (
    <section
      className={cn("transition-colors duration-700", escuro ? "bg-tinta text-white [--fundo:var(--color-tinta)]" : "bg-rosa text-tinta [--fundo:var(--color-rosa)]")}
      aria-labelledby="nome"
    >
      <div className="faixa lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className={cn("sticky top-0 z-10 -mx-5 h-[42svh] px-5 pt-20 pb-3 after:absolute after:inset-x-0 after:top-full after:h-8 after:bg-gradient-to-b after:from-[var(--fundo)] after:to-transparent lg:after:hidden transition-colors duration-700 lg:order-2 lg:mx-0 lg:h-svh lg:px-0 lg:pt-24 lg:pb-10", escuro ? "bg-tinta" : "bg-rosa", !escuro && "lg:pb-0")}>
          <Pontos cenas={CENAS} passos={passos} aoMudar={setCena} nomes={{ dias: l(F.nomes.dias).split("|"), ligacao: l(F.nomes.ligacao).split("|") }} rotulo={l(ABERTURA.pontos)} className="size-full" />
        </div>
        <div ref={passos}>
          <div data-cena="retrato" className="flex min-h-[58svh] flex-col justify-center py-5 lg:min-h-svh lg:pt-28">
            <h1 id="nome" className="text-[clamp(3.4rem,8.2vw,7.6rem)] leading-[0.9] font-[680] tracking-[-0.055em]">
              Caio Gomes
            </h1>
            <p className="mt-6 max-w-[28ch] text-[clamp(1.45rem,2.3vw,2.1rem)] leading-[1.18] font-[560] tracking-[-0.02em] text-balance">{l(ABERTURA.frase)}</p>
            <p className="mt-4 max-w-[38ch] text-base sm:text-lg lg:mt-5">{l(ABERTURA.dados)}</p>
            <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
              <Button asChild className="h-12 rounded-full px-4! sm:px-6!">
                <a href={`#${RESUMO.id}`}>
                  {l(ABERTURA.resumo)} <ArrowDown aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" className="h-12 rounded-full border-tinta bg-transparent px-4! hover:bg-white/50 sm:px-6!">
                <a href={CURRICULO} download>
                  {l(ABERTURA.curriculo)} <Download aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
          {F.cenas.map((passo, i) => (
            <div key={passo.cena} data-cena={passo.cena} id={i === 0 ? F.id : undefined} className={cn(PASSO, "max-lg:scroll-mt-[calc(36svh-96px)]")}>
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

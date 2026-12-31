import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ABERTURA, RESUMO } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { CURRICULO } from "@/content/perfil";
import { Pontos } from "./pontos";

/** Quem é o Caio, em uma tela: no celular, o retrato ocupa o espaço que o texto deixa. Ao rolar, ela desce mais devagar, os pontos do retrato encolhem e o resumo passa por cima. */
export function Abertura() {
  const l = useLingua();
  return (
    <section className="capa-viva bg-rosa pb-8 text-tinta lg:pb-0" aria-labelledby="nome">
      <div className="faixa flex min-h-svh flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className="relative max-h-[58svh] min-h-48 flex-1 lg:order-2 lg:h-svh lg:max-h-none">
          <div className="absolute inset-0 pt-20 pb-1 lg:pt-24 lg:pb-0">
            <Pontos cenas={["retrato", "solto"]} cor="var(--color-tinta)" rotulo={l(ABERTURA.pontos)} className="size-full" />
          </div>
        </div>
        <div className="flex flex-col justify-center py-5 lg:min-h-svh lg:pt-28 lg:pb-24">
          <h1 id="nome" className="text-[clamp(3.4rem,8.2vw,7.6rem)] leading-[0.9] font-[680] tracking-[-0.055em]">
            Caio Gomes
          </h1>
          <p className="mt-6 max-w-[28ch] text-[clamp(1.45rem,2.3vw,2.1rem)] leading-[1.18] font-[560] tracking-[-0.02em] text-balance">{l(ABERTURA.frase)}</p>
          <p className="mt-4 max-w-[38ch] text-base sm:text-lg lg:mt-5">{l(ABERTURA.dados)}</p>
          <div className="mt-6 flex flex-wrap gap-2 sm:gap-3 lg:mt-8">
            <Button asChild className="h-12 rounded-full px-3.5! min-[380px]:px-4! sm:px-6!">
              <a href={`#${RESUMO.id}`}>
                {l(ABERTURA.resumo)} <ArrowDown aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" className="h-12 rounded-full border-tinta bg-transparent px-3.5! hover:bg-white/50 min-[380px]:px-4! sm:px-6!">
              <a href={CURRICULO} download>
                {l(ABERTURA.curriculo)} <Download aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

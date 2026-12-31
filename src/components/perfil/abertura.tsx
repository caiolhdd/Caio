import { cn } from "cn";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ABERTURA, ARMAZEM, type Cena, TRAVA } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { CURRICULO } from "@/content/perfil";
import { Pontos } from "./pontos";

const PASSO = "flex min-h-[74svh] flex-col justify-center py-14 lg:min-h-svh lg:py-24";

/** Quem é o Caio e, ao rolar, a primeira história. O desenho fica parado; os pontos dele mudam a cada cena. */
export function Abertura() {
  const l = useLingua();
  const passos = useRef<HTMLDivElement>(null);
  const [cena, setCena] = useState<Cena>("retrato");
  const [trava, setTrava] = useState(true);

  useEffect(() => {
    const ver = new IntersectionObserver(
      (vistos) => {
        for (const v of vistos) if (v.isIntersecting) setCena((v.target as HTMLElement).dataset.cena as Cena);
      },
      { rootMargin: "-55% 0px -44% 0px" },
    );
    for (const passo of passos.current!.children) ver.observe(passo);
    return () => ver.disconnect();
  }, []);

  const escuro = cena !== "retrato";
  return (
    <section
      className={cn("transition-colors duration-700", escuro ? "bg-tinta text-white [--fundo:var(--color-tinta)]" : "bg-rosa text-tinta [--fundo:var(--color-rosa)]")}
      aria-labelledby="nome"
    >
      <div className="faixa lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className={cn("sticky top-0 z-10 -mx-5 h-[46svh] px-5 pt-20 transition-colors duration-700 lg:order-2 lg:mx-0 lg:h-svh lg:px-0 lg:pt-24 lg:pb-10", escuro ? "bg-tinta" : "bg-rosa", !escuro && "lg:pb-0")}>
          <Pontos forma={cena === "trava" && !trava ? "livre" : cena} rotulo={l(ABERTURA.pontos)} className="size-full" />
        </div>
        <div ref={passos}>
          <div data-cena="retrato" className="flex min-h-[54svh] flex-col justify-center py-8 lg:min-h-svh lg:pt-28">
            <h1 id="nome" className="text-[clamp(3.4rem,8.2vw,7.6rem)] leading-[0.9] font-[680] tracking-[-0.055em]">
              Caio Gomes
            </h1>
            <p className="mt-6 max-w-[24ch] text-[clamp(1.45rem,2.3vw,2.1rem)] leading-[1.18] font-[560] tracking-[-0.02em] text-balance">{l(ABERTURA.frase)}</p>
            <p className="mt-5 max-w-[38ch] text-lg">{l(ABERTURA.dados)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-12 rounded-full px-6!">
                <a href="#historia">
                  {l(ABERTURA.historia)} <ArrowDown aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" className="h-12 rounded-full border-tinta bg-transparent px-6! hover:bg-white/50">
                <a href={CURRICULO} download>
                  {l([`Download CV`, `Baixar currículo em inglês`])} <Download aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
          {ARMAZEM.map((passo, i) => (
            <div key={passo.cena} data-cena={passo.cena} id={i === 0 ? "historia" : undefined} className={PASSO}>
              <h2 className="manchete max-w-[17ch]">{l(passo.titulo)}</h2>
              <p className="mt-6 max-w-[44ch] text-xl leading-relaxed text-white/85 text-pretty">{l(passo.texto)}</p>
              {passo.cena === "trava" && (
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-full bg-white/10 px-5 font-semibold">
                    <Switch checked={trava} onCheckedChange={setTrava} className="data-[state=checked]:bg-rosa data-[state=unchecked]:bg-white/35" />
                    {l(TRAVA.nome)}
                  </label>
                  <p aria-live="polite" className="font-semibold text-rosa">
                    {l(trava ? TRAVA.com : TRAVA.sem)}
                  </p>
                </div>
              )}
              {passo.cena === "zero" && (
                <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a href="https://github.com/caiolhdd/ESTOQUE" target="_blank" rel="noopener" className="elo inline-flex min-h-11 items-center gap-1.5 text-rosa">
                    {l(TRAVA.codigo)} <ArrowUpRight className="size-5" aria-hidden="true" />
                  </a>
                  <span className="text-white/75">{TRAVA.tecnologias}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

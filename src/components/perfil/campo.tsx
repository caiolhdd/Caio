import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { CAMPO } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { Titulo, vars } from "./movimento";

const SETA = "static size-12 translate-none border-tinta";

/** O trabalho fora da tela, em fotos das instalações: chegam nas cores do retrato e se revelam nas cores reais. */
export function Campo() {
  const l = useLingua();
  return (
    <section id="campo" className="secao-viva faixa secao overflow-x-clip">
      <Carousel opts={{ align: "start", dragFree: true }} aria-label={l(CAMPO.titulo)}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Titulo className="manchete max-w-[18ch]">{l(CAMPO.titulo)}</Titulo>
            <p className="mt-5 max-w-[52ch] text-xl leading-relaxed text-pretty">{l(CAMPO.texto)}</p>
          </div>
          <div className="flex gap-2">
            <CarouselPrevious className={SETA} aria-label={l(CAMPO.anterior)} />
            <CarouselNext className={SETA} aria-label={l(CAMPO.proxima)} />
          </div>
        </div>
        <CarouselContent className="mt-6 -ml-5 [&]:mt-8">
          {CAMPO.fotos.map((f, i) => (
            <CarouselItem key={f.src} className="basis-[78%] pl-5 sm:basis-[44%] lg:basis-[29%]">
              <figure className="foto-viva" style={vars({ "--lado": `${40 + i * 70}px`, "--baixo": "0px", "--luz": f.luz ?? 1.08 })}>
                <div className="relative isolate overflow-clip rounded-3xl">
                  <img src={f.src} alt={l(f.alt)} loading="lazy" className="aspect-[3/4] w-full object-cover brightness-[calc(0.55+var(--luz)*0.45)]" />
                  <div className="duotom absolute inset-0 isolate opacity-0" aria-hidden="true">
                    <img src={f.src} alt="" loading="lazy" className="size-full object-cover" />
                  </div>
                </div>
                <figcaption className="mt-4 leading-snug text-pretty">
                  <span className="block font-semibold">{l(f.onde)}</span>
                  {l(f.texto)}
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}

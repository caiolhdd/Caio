import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { CAMPO } from "@/content/historias";
import { useLingua } from "@/content/idioma";

const SETA = "static size-12 translate-none border-tinta";

/** O trabalho fora da tela, em fotos das instalações. */
export function Campo() {
  const l = useLingua();
  return (
    <section id="campo" className="faixa secao overflow-hidden">
      <Carousel opts={{ align: "start", dragFree: true }} aria-label={l(CAMPO.titulo)}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="manchete max-w-[18ch]">{l(CAMPO.titulo)}</h2>
            <p className="mt-5 max-w-[52ch] text-xl leading-relaxed text-pretty">{l(CAMPO.texto)}</p>
          </div>
          <div className="flex gap-2">
            <CarouselPrevious className={SETA} aria-label={l(CAMPO.anterior)} />
            <CarouselNext className={SETA} aria-label={l(CAMPO.proxima)} />
          </div>
        </div>
        <CarouselContent className="mt-6 -ml-5 [&]:mt-8">
          {CAMPO.fotos.map((f) => (
            <CarouselItem key={f.src} className="basis-[78%] pl-5 sm:basis-[44%] lg:basis-[29%]">
              <figure>
                <img src={f.src} alt={l(f.alt)} loading="lazy" className="aspect-[3/4] w-full rounded-3xl object-cover" />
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

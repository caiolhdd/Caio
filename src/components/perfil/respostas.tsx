import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { RESPOSTAS as R } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { Titulo } from "./movimento";

/** As perguntas de quem recruta cabem em uma tela; a primeira já vem aberta. */
export function Respostas() {
  const l = useLingua();
  return (
    <section id="respostas" className="secao-viva faixa secao grid gap-x-16 gap-y-8 bg-neblina lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
      <Titulo className="titulo-preso manchete lg:sticky lg:top-32 lg:self-start">{l(R.titulo)}</Titulo>
      <Accordion type="multiple" defaultValue={["0"]}>
        {R.lista.map((x, i) => (
          <AccordionItem key={x.pergunta[0]} value={String(i)} className="relative border-b-0">
            <span className="linha-viva absolute inset-x-0 top-0 h-0.5 bg-tinta" aria-hidden="true" />
            <AccordionTrigger className="items-center py-5 text-[clamp(1.25rem,1.9vw,1.6rem)] leading-tight font-[620] tracking-[-0.02em] text-balance hover:no-underline [&>svg]:size-6">{l(x.pergunta)}</AccordionTrigger>
            <AccordionContent forceMount className="max-w-[56ch] pb-7 text-xl leading-relaxed text-pretty">
              {l(x.resposta)}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

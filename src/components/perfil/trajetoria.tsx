import { use } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Idioma } from "@/content/perfil";
import { Titulo, vars } from "./movimento";

const TITULO = "text-[1.35rem] leading-tight font-[620] tracking-[-0.02em]";

export function Trajetoria() {
  const t = use(Idioma);
  return (
    <section id="experiencia" className="faixa secao border-t border-border">
      <Titulo>{t.secoes.experiencia}</Titulo>
      <Accordion type="multiple" defaultValue={["0"]} className="mt-8">
        {t.experiencias.map((e, i) => (
          <AccordionItem key={e.periodo} value={String(i)} className="relative border-b-0">
            <span className="linha-viva absolute inset-x-0 top-0 h-0.5 bg-tinta" aria-hidden="true" />
            <AccordionTrigger className="items-center py-6 hover:no-underline [&>svg]:size-6">
              <span className="grid flex-1 gap-x-10 gap-y-1 md:grid-cols-[1.2fr_1fr_auto] md:items-baseline">
                <span className="text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight font-[620] tracking-[-0.025em]">{e.funcao}</span>
                <span className="text-base font-normal">{e.cargo}</span>
                <span className="text-base font-normal text-muted-foreground md:min-w-52 md:text-right">{e.periodo}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent forceMount className="pb-8 text-lg">
              <ul className="grid list-disc gap-x-16 gap-y-2 pl-5 md:grid-cols-2">
                {e.itens.map((x) => (
                  <li key={x} className="text-pretty">
                    {x}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="mt-20 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <h3 className="subtitulo">{t.sobre.tecnologias}</h3>
          <dl className="mt-6 grid gap-6">
            {t.tecnologias.map((g, i) => (
              <div key={g.nome} style={vars({ "--lado": i % 2 ? "min(90px, 6vw)" : "max(-90px, -6vw)", "--baixo": "0px" })} className="chegar grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-semibold sm:pt-1">{g.nome}</dt>
                <dd className="flex flex-wrap gap-2">
                  {g.itens.split(", ").map((n) => (
                    <Badge key={n} variant="secondary" className="px-3 py-1 text-base font-medium">
                      {n}
                    </Badge>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid content-start gap-10">
          <div>
            <h3 className="subtitulo">{t.sobre.formacao}</h3>
            <ul className="mt-5 grid gap-5">
              {t.formacao.map((f) => (
                <li key={f.curso}>
                  <span className={TITULO}>{f.curso}</span>
                  <span className="block">{f.onde}</span>
                  <span className="block text-muted-foreground">{f.periodo}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="subtitulo">{t.sobre.certificados}</h3>
            <ul className="mt-5 grid gap-2">
              {t.certificados.map((c) => (
                <li key={c.sigla}>
                  <strong className="font-semibold">{c.sigla}</strong>, {c.nome}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

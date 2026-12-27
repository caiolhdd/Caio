import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { ELO } from "@/components/elo";
import { Surgir } from "@/components/surgir";
import { IMPACTO } from "@/content/site";

const { principal, outros } = IMPACTO;

export function Impacto() {
  return (
    <section id="impacto" className="faixa secao">
      <h2 className="titulo">O que mudou com o meu trabalho</h2>
      <div className="mt-7 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <Surgir className="flex flex-col justify-between gap-8 rounded-xl bg-azul p-5 text-white md:p-9">
          <p className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.05] font-bold tracking-[-0.03em]">
            <span className="relative inline-block opacity-75">
              <span className="sr-only">De </span>
              {principal.antes}
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-[54%] h-[3px] origin-left bg-current"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.35 }}
              />
            </span>
            <span className="block">
              <span className="sr-only">para </span>
              {principal.depois}
            </span>
          </p>
          <div>
            <p className="text-xl leading-snug font-semibold">{principal.oque}</p>
            <p className="mt-1 text-lg leading-snug">{principal.como}</p>
            <a href={`#${principal.projeto}`} className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold underline-offset-4 hover:underline">
              Ver como resolvi <ArrowRight className="size-4.5" aria-hidden="true" />
            </a>
          </div>
        </Surgir>
        <ul className="grid rounded-xl bg-card px-5 md:px-9">
          {outros.map((o, i) => (
            <li key={o.numero} className={i > 0 ? "border-t" : undefined}>
              <Surgir atraso={i * 0.1} className="py-5 leading-snug md:py-6">
                <a href={`#${o.projeto}`} className={`text-2xl font-bold tracking-tight ${ELO}`}>
                  {o.numero}
                </a>
                <p className="mt-1.5 text-muted-foreground">{o.oque}</p>
              </Surgir>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

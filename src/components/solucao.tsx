import { cn } from "cn";
import { motion } from "motion/react";
import type { Solucao } from "@/content/site";

const ETAPAS = [
  { chave: "problema", nome: "Problema", caixa: "bg-foreground text-background" },
  { chave: "fiz", nome: "O que eu fiz", caixa: "border-[1.5px] border-azul bg-background" },
  { chave: "resultado", nome: "Resultado", caixa: "bg-azul text-white" },
] as const;

/** Seta que se desenha: para baixo no espaço estreito, para o lado no largo. */
function Seta({ atraso }: { atraso: number }) {
  const traco = { fill: "none", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round", className: "stroke-azul" } as const;
  const anima = { variants: { antes: { pathLength: 0, opacity: 0 }, depois: { pathLength: 1, opacity: 1 } }, transition: { duration: 0.35, delay: atraso } };
  return (
    <li aria-hidden="true" className="grid place-items-center">
      <svg viewBox="0 0 20 32" className="h-8 w-5 @2xl:hidden">
        <motion.path d="M10 3V28M4 22 10 28 16 22" {...traco} {...anima} />
      </svg>
      <svg viewBox="0 0 36 20" className="h-5 w-9 @max-2xl:hidden">
        <motion.path d="M4 10H31M25 4 31 10 25 16" {...traco} {...anima} />
      </svg>
    </li>
  );
}

/** Problema, o que o Caio fez e como ficou, nessa ordem. */
export function Resolvido({ solucao }: { solucao: Solucao }) {
  return (
    <div className="@container">
      <motion.ol
        initial="antes"
        whileInView="depois"
        viewport={{ once: true, amount: 0.3 }}
        className="grid @2xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.15fr)_auto_minmax(0,1fr)]"
      >
        {ETAPAS.flatMap(({ chave, nome, caixa }, i) => [
          i > 0 && <Seta key={`seta-${chave}`} atraso={i * 0.3 - 0.1} />,
          <motion.li
            key={chave}
            variants={{ antes: { opacity: 0, y: 10 }, depois: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.35, delay: i * 0.3 }}
            className={cn("rounded-lg px-4.5 py-4 leading-snug", caixa)}
          >
            <strong className="block text-[15px]">{nome}</strong>
            <span className="mt-1 block text-pretty">{solucao[chave]}</span>
          </motion.li>,
        ])}
      </motion.ol>
    </div>
  );
}

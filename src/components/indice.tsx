import { ArrowDown } from "lucide-react";
import { motion } from "motion/react";
import { Surgir, Titulo } from "@/components/surgir";
import { INDICE } from "@/content/site";
import { linkDoProjeto } from "@/lib/projetos";

/** Todos os projetos de uma vez: a faixa laranja atravessa a linha sob o mouse e o clique leva até ele. */
export function Indice() {
  return (
    <section id="projetos" className="faixa overflow-x-clip pt-[clamp(64px,8vw,120px)]">
      <Titulo>Meus projetos</Titulo>
      {INDICE.map(({ grupo, projetos }) => (
        <div key={grupo} className="mt-12 grid gap-x-12 gap-y-4 xl:grid-cols-[2fr_9fr]">
          <h3 className="pt-1 text-2xl font-black xl:pt-6">{grupo}</h3>
          <ul className="border-b-2 border-foreground">
            {projetos.map((p, i) => (
              <li key={p.id} className="border-t-2 border-foreground">
                <Surgir de="direita" atraso={i * 0.06}>
                  <motion.a
                    {...linkDoProjeto(p.id)}
                    initial="fora"
                    whileHover="perto"
                    whileFocus="perto"
                    whileTap="perto"
                    className="relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 overflow-hidden -mx-4 px-4 py-5 md:grid-cols-[4fr_5fr_auto] md:gap-x-10"
                  >
                    <motion.span
                      aria-hidden
                      variants={{ fora: { x: "-101%" }, perto: { x: 0 } }}
                      transition={{ type: "spring", stiffness: 210, damping: 28 }}
                      className="absolute inset-0 bg-refletivo"
                    />
                    <motion.span
                      variants={{ fora: { x: 0 }, perto: { x: 8 } }}
                      className="relative text-[clamp(1.6rem,3vw,2.5rem)] leading-none font-black tracking-tight"
                    >
                      {p.nome}
                      <span className="mt-2 block text-[17px] leading-snug font-bold tracking-normal">{p.tipo}</span>
                    </motion.span>
                    <span className="relative col-span-2 leading-snug md:col-span-1">{p.utilidade}</span>
                    <span className="relative col-span-2 flex items-center gap-2 font-extrabold underline decoration-refletivo decoration-3 underline-offset-4 md:col-span-1 md:w-[290px] md:justify-end">
                      {p.botao}
                      <ArrowDown className="size-5 shrink-0" aria-hidden="true" />
                    </span>
                  </motion.a>
                </Surgir>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

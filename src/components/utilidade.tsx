import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Surgir, Titulo } from "@/components/surgir";
import { UTILIDADES } from "@/content/site";
import { linkDoProjeto } from "@/lib/projetos";

/** O que uma empresa ganha ao contratar: cada frase vem com o trabalho que a comprova. */
export function Utilidade() {
  return (
    <section id="utilidade" className="overflow-x-clip bg-asfalto py-[clamp(64px,8vw,120px)] text-white">
      <div className="faixa">
        <Titulo>O que eu faço por uma empresa</Titulo>
        <ul className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2 md:gap-y-14 lg:grid-cols-3">
          {UTILIDADES.map((u, i) => (
            <li key={u.titulo}>
              <Surgir atraso={(i % 3) * 0.08} className="flex h-full flex-col">
                <h3 className="text-[clamp(1.6rem,2.5vw,2.1rem)] leading-[1.05] font-black tracking-tight text-balance">{u.titulo}</h3>
                <p className="mt-3 text-lg leading-snug text-[#d5dce2]">{u.texto}</p>
                {u.projeto ? (
                  <motion.a {...linkDoProjeto(u.projeto)} whileHover={{ x: 6 }} className="mt-2 inline-flex min-h-11 items-center gap-2 leading-snug font-extrabold underline decoration-refletivo decoration-3 underline-offset-4">
                    {u.prova}
                    <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
                  </motion.a>
                ) : (
                  <p className="mt-2 flex min-h-11 items-center leading-snug font-extrabold">{u.prova}</p>
                )}
              </Surgir>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

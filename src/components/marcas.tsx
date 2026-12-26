import { motion } from "motion/react";
import { Titulo } from "@/components/surgir";
import { MARCAS } from "@/content/site";

/** Cada marca é um leitor: o LED acende quando ela chega à tela ou sob o mouse. */
export function Marcas() {
  return (
    <div className="faixa mt-24 grid gap-x-20 gap-y-8 lg:grid-cols-[5fr_7fr]">
      <Titulo className="lg:text-[3.2rem]">Marcas que eu conheço</Titulo>
      <ul>
        {MARCAS.map((m) => (
          <motion.li
            key={m.nome}
            initial="fora"
            whileInView="dentro"
            whileHover="perto"
            viewport={{ amount: 0.9 }}
            className="flex items-center gap-5 border-t-2 border-[#46525e] py-5 last:border-b-2"
          >
            <span className="relative size-5 shrink-0 rounded-full bg-[#46525e]" aria-hidden="true">
              <motion.span
                variants={{ fora: { scale: 0 }, dentro: { scale: 1 }, perto: { scale: 1.5 } }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                className="absolute inset-0 rounded-full bg-led"
              />
            </span>
            <motion.div
              variants={{ fora: { x: 60, opacity: 0 }, dentro: { x: 0, opacity: 1 }, perto: { x: 14, opacity: 1 } }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
            >
              <h3 className="text-[clamp(1.5rem,3vw,2.4rem)] leading-tight font-black tracking-tight">{m.nome}</h3>
              {"detalhe" in m && <p className="mt-1 leading-snug text-[#c5ced6]">{m.detalhe}</p>}
            </motion.div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

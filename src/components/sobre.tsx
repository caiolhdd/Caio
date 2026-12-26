import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { SOBRE } from "@/content/site";

const PALAVRAS = SOBRE.split(" ");

function Palavra({ texto, ordem, rolagem }: { texto: string; ordem: number; rolagem: MotionValue<number> }) {
  const inicio = ordem / PALAVRAS.length;
  const trecho = [inicio, inicio + 1.6 / PALAVRAS.length];
  const opacity = useTransform(rolagem, trecho, [0.18, 1]);
  const y = useTransform(rolagem, trecho, [14, 0]);
  return (
    <motion.span style={{ opacity, y }} className="mr-[0.25em] inline-block">
      {texto}
    </motion.span>
  );
}

/** A frase acende palavra por palavra conforme a página desce. */
export function Sobre() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 65%"] });
  return (
    <section ref={ref} className="faixa pt-4 pb-[clamp(72px,11vw,170px)]">
      <p className="max-w-[1080px] text-[clamp(2rem,5.4vw,4.6rem)] leading-[1.05] font-black tracking-[-0.03em]">
        <span className="sr-only">{SOBRE}</span>
        <span aria-hidden>
          {PALAVRAS.map((p, i) => (
            <Palavra key={i} texto={p} ordem={i} rolagem={scrollYProgress} />
          ))}
        </span>
      </p>
    </section>
  );
}

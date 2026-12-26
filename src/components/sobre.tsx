import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Surgir } from "@/components/surgir";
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
    <section ref={ref} className="faixa grid items-center gap-12 overflow-x-clip py-[clamp(72px,10vw,150px)] lg:grid-cols-[7fr_4fr] lg:gap-20">
      <p className="text-[clamp(2rem,4.8vw,4.2rem)] leading-[1.05] font-black tracking-[-0.03em]">
        <span className="sr-only">{SOBRE}</span>
        <span aria-hidden>
          {PALAVRAS.map((p, i) => (
            <Palavra key={i} texto={p} ordem={i} rolagem={scrollYProgress} />
          ))}
        </span>
      </p>
      <Surgir de="direita">
        <img
          src="/img/caio-campo.jpg"
          width={900}
          height={1125}
          loading="lazy"
          alt="Caio com o capacete da Inumerável Soluções em uma área industrial"
          className="w-full max-w-[440px] rounded-md"
        />
      </Surgir>
    </section>
  );
}

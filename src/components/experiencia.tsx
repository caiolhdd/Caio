import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { Surgir, Titulo } from "@/components/surgir";
import { EXPERIENCIAS, TRAJETORIA } from "@/content/site";

/** Van vista de cima, descendo a rua do tempo. */
function VanDeCima() {
  return (
    <svg viewBox="0 0 40 70" className="w-8 md:w-10" aria-hidden="true">
      <rect x="3" y="2" width="34" height="66" rx="8" fill="#fff" />
      <rect x="9" y="6" width="22" height="34" rx="2" fill="#dbe1e6" />
      <path stroke="#a9b3bc" strokeWidth="2.5" d="M14 6v34M26 6v34M14 14h12M14 23h12M14 32h12" />
      <path fill="#1d2630" d="M7 46h26l-3 9H10z" />
      <path fill="#ff5426" d="M3 41h34v3H3z" />
      <path fill="#ffe28a" d="M7 63h7v4H9zM26 63h7l-2 4h-5z" />
    </svg>
  );
}

export function Experiencia() {
  const rua = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: rua, offset: ["start 55%", "end 65%"] });
  const andou = useSpring(scrollYProgress, { stiffness: 110, damping: 24 });
  const topo = useTransform(andou, (v) => `${v * 100}%`);

  return (
    <section id="experiencia" className="faixa overflow-x-clip py-[clamp(64px,8vw,120px)]">
      <Titulo>Experiência</Titulo>
      <Surgir className="mt-5 max-w-[720px] text-xl leading-snug font-semibold md:text-2xl">
        {TRAJETORIA}
      </Surgir>
      <div ref={rua} className="relative mt-12 pl-16 md:pl-28">
        <div className="absolute inset-y-0 left-0 w-11 overflow-hidden rounded-md bg-asfalto md:w-16" aria-hidden="true">
          <div className="mx-auto h-full w-1 bg-[repeating-linear-gradient(#fff_0_28px,transparent_28px_54px)]" />
          <motion.div style={{ scaleY: andou }} className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 origin-top bg-refletivo" />
        </div>
        <motion.div style={{ top: topo }} className="absolute left-0 z-10 grid w-11 -translate-y-1/2 place-items-center md:w-16" aria-hidden="true">
          <VanDeCima />
        </motion.div>

        {EXPERIENCIAS.map((e) => (
          <article key={e.funcao} className="grid gap-x-12 gap-y-5 border-t-2 border-foreground py-8 last:pb-2 lg:grid-cols-[4fr_7fr]">
            <Surgir de="esquerda">
              <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-black tracking-tight">{e.funcao}</h3>
              <p className="mt-2 font-semibold">{e.cargo}</p>
              <p className="text-muted-foreground">{e.periodo}</p>
            </Surgir>
            <ul className="grid gap-x-10 gap-y-3 md:grid-cols-2">
              {e.itens.map((item, i) => (
                <li key={item} className="leading-snug">
                  <Surgir de="direita" atraso={(i % 4) * 0.06}>
                    {item}
                  </Surgir>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

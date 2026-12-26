import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { EMPRESAS } from "@/content/site";

const PRIMEIRAS = EMPRESAS.slice(0, 4);
const ULTIMAS = EMPRESAS.slice(4);

/** Esteira que acelera com a rolagem e pode ser puxada com o dedo ou o mouse. */
function Esteira({ nomes, sentido, parada }: { nomes: readonly string[]; sentido: 1 | -1; parada: boolean }) {
  const faixa = useRef<HTMLDivElement>(null);
  const grupo = useRef<HTMLUListElement>(null);
  const visivel = useInView(faixa);
  const reduzido = useReducedMotion();
  const puxando = useRef(false);
  const embalo = useRef(0);
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const rolagem = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 50 });
  const inclina = useTransform(rolagem, [-2500, 2500], [10, -10]);

  const andar = (d: number) => {
    const largura = grupo.current?.offsetWidth ?? 0;
    if (largura === 0) return;
    const v = (x.get() + d) % largura;
    x.set(v > 0 ? v - largura : v);
  };

  useAnimationFrame((_, dt) => {
    if (!visivel || puxando.current) return;
    const s = Math.min(dt, 50) / 1000;
    const base = reduzido || parada ? 0 : sentido * (60 + Math.abs(rolagem.get()) * 0.35);
    andar((base + embalo.current) * s);
    embalo.current *= 0.95;
  });

  return (
    <motion.div
      ref={faixa}
      onPanStart={() => {
        puxando.current = true;
      }}
      onPan={(_, { delta }) => andar(delta.x)}
      onPanEnd={(_, { velocity }) => {
        puxando.current = false;
        embalo.current = velocity.x;
      }}
      className="cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing"
    >
      <motion.div style={{ x, skewX: inclina }} className="flex w-max">
        {[0, 1, 2, 3].map((copia) => (
          <ul key={copia} ref={copia === 0 ? grupo : undefined} aria-hidden={copia > 0} className="flex shrink-0">
            {nomes.map((n) => (
              <li key={n} className="flex items-center text-[clamp(2.2rem,6vw,5.2rem)] leading-tight font-black tracking-[-0.03em] whitespace-nowrap">
                {n}
                <span aria-hidden className="mx-[0.45em] mb-[0.12em] h-[0.16em] w-[0.9em] bg-white" />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </motion.div>
  );
}

export function Empresas() {
  const [parada, setParada] = useState(false);
  return (
    <section className="overflow-hidden bg-refletivo py-[clamp(40px,5vw,72px)]">
      <div className="faixa mb-4 flex items-center justify-between gap-4">
        <h2 className="text-xl leading-tight font-extrabold">Grandes empresas que atendi como técnico, pela Inumerável Soluções</h2>
        <Button size="icon" aria-label={parada ? "Continuar a passagem dos nomes" : "Pausar a passagem dos nomes"} onClick={() => setParada(!parada)} className="size-11 shrink-0">
          {parada ? <Play /> : <Pause />}
        </Button>
      </div>
      <Esteira parada={parada} nomes={PRIMEIRAS} sentido={-1} />
      <Esteira parada={parada} nomes={ULTIMAS} sentido={1} />
    </section>
  );
}

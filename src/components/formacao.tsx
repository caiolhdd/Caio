import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { Surgir, Titulo } from "@/components/surgir";
import { Card } from "@/components/ui/card";
import { CERTIFICADOS, EVENTO, FORMACAO } from "@/content/site";
import { useMouseFino } from "@/hooks/use-mouse-fino";

const CORDAO = 110;
const BALANCO = { type: "spring", stiffness: 70, damping: 4.5, mass: 0.9 } as const;

/** Crachá pendurado: puxe e solte para balançar. */
function Cracha({ ordem, ...c }: (typeof CERTIFICADOS)[number] & { ordem: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const visivel = useInView(ref, { amount: 0.4 });
  const fino = useMouseFino();
  const reduzido = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, (v) => Math.max(-28, Math.min(28, v * -0.16)));
  const pontaX = useTransform(x, (v) => 100 + v);
  const pontaY = useTransform(y, (v) => CORDAO + 14 + v);

  const balancar = () => {
    animate(x, 0, BALANCO);
    animate(y, 0, { ...BALANCO, damping: 9 });
  };

  // Chega balançando
  useEffect(() => {
    if (!visivel || reduzido) return;
    x.set(ordem % 2 ? -46 : 46);
    const volta = animate(x, 0, BALANCO);
    return () => volta.stop();
  }, [visivel, reduzido, ordem, x]);

  return (
    <li ref={ref} className="relative" style={{ paddingTop: CORDAO }}>
      <svg className="pointer-events-none absolute top-0 left-1/2 z-10 w-[200px] -translate-x-1/2 overflow-visible" height={CORDAO + 20} viewBox={`0 0 200 ${CORDAO + 20}`} aria-hidden="true">
        <motion.line x1="88" y1="0" x2={pontaX} y2={pontaY} stroke="#ff5426" strokeWidth="8" />
        <motion.line x1="112" y1="0" x2={pontaX} y2={pontaY} stroke="#d93f14" strokeWidth="8" />
      </svg>
      <motion.div
        drag={fino ? true : "x"}
        dragMomentum={false}
        onDragStart={() => {
          x.stop();
          y.stop();
        }}
        onDragEnd={balancar}
        style={{ x, y, rotate, transformOrigin: "50% 14px" }}
        className="relative cursor-grab select-none active:cursor-grabbing"
      >
        <Card className="min-h-[210px] gap-0 rounded-lg border-0 px-2.5 pt-3 pb-4 text-center shadow-none sm:min-h-[270px] sm:px-5">
          <span aria-hidden className="mx-auto h-2.5 w-10 rounded-full bg-[#b9c4ce]" />
          <h4 className="mt-5 text-[clamp(1.35rem,2.7vw,2.5rem)] leading-none font-black tracking-tight whitespace-nowrap">{c.sigla}</h4>
          <p className="mt-3 text-[13px] leading-tight font-bold sm:text-lg">{c.nome}</p>
          <p className="mt-auto pt-3 text-[13px] leading-tight text-muted-foreground sm:text-base">
            {c.onde}
            <br />
            {c.quando}
          </p>
        </Card>
      </motion.div>
    </li>
  );
}

export function Formacao() {
  return (
    <section id="formacao" className="faixa grid gap-16 overflow-x-clip bg-secondary py-[clamp(64px,8vw,120px)] lg:grid-cols-[5fr_7fr] lg:gap-20">
      <div>
        <Titulo>Formação</Titulo>
        <ul className="mt-10">
          {FORMACAO.map((f, i) => (
            <li key={f.curso} className="border-t-2 border-foreground py-6">
              <Surgir de="esquerda" atraso={i * 0.1}>
                <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-black tracking-tight">{f.curso}</h3>
                <p className="mt-2 font-semibold">{f.onde}</p>
                <p className="text-muted-foreground">{f.periodo}</p>
              </Surgir>
            </li>
          ))}
          <li className="border-t-2 border-foreground py-6">
            <Surgir de="esquerda" atraso={0.2}>
              <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-black tracking-tight">{EVENTO.nome}</h3>
              <p className="mt-2 font-semibold">{EVENTO.sobre}, em {EVENTO.onde}</p>
              <p className="text-muted-foreground">{EVENTO.quando}</p>
            </Surgir>
          </li>
        </ul>
      </div>
      <div>
        <Titulo>Certificados</Titulo>
        <div aria-hidden className="mt-10 h-3 rounded-sm bg-asfalto" />
        <ul className="grid grid-cols-3 gap-2.5 sm:gap-6">
          {CERTIFICADOS.map((c, i) => (
            <Cracha key={c.sigla} ordem={i} {...c} />
          ))}
        </ul>
      </div>
    </section>
  );
}

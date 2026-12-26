import { cn } from "cn";
import { animate, motion, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

export const ANGULO_ABERTA = 84;
const MOLA = { type: "spring", stiffness: 55, damping: 11 } as const;

export function moverHaste(angulo: MotionValue<number>, abrir: boolean) {
  return animate(angulo, abrir ? ANGULO_ABERTA : 0, MOLA);
}

type Props = {
  angulo: MotionValue<number>;
  /** Sem isto a haste não se arrasta (ilustração). */
  aoSoltar?: (abrir: boolean) => void;
  className?: string;
  classeDaHaste?: string;
};

/** Cancela desenhada. A haste acompanha o ponteiro em volta do eixo e fecha ou abre ao soltar. */
export function Cancela({ angulo, aoSoltar, className, classeDaHaste }: Props) {
  const eixo = useRef<HTMLSpanElement>(null);
  const arrastando = useRef(false);
  const luz = useTransform(angulo, [30, 50], ["#ff5426", "#3df08a"]);

  const seguir = (e: React.PointerEvent) => {
    if (!arrastando.current || !eixo.current) return;
    const p = eixo.current.getBoundingClientRect();
    const graus = (Math.atan2(p.top - e.clientY, p.left - e.clientX) * 180) / Math.PI;
    angulo.set(Math.min(ANGULO_ABERTA + 4, Math.max(-3, graus)));
  };

  const soltar = () => {
    if (!arrastando.current) return;
    arrastando.current = false;
    aoSoltar?.(angulo.get() > ANGULO_ABERTA / 2);
  };

  return (
    <div className={cn("relative w-[120px]", className)} aria-hidden="true">
      <span ref={eixo} className="absolute top-[26.4%] left-1/2 size-0" />
      <motion.div
        style={{ rotate: angulo }}
        className={cn(
          "absolute top-[26.4%] right-1/2 -mt-[0.875em] h-[1.75em] w-[60em] origin-right rounded-sm",
          aoSoltar && "cursor-grab touch-none active:cursor-grabbing",
          classeDaHaste,
        )}
        onPointerDown={(e) => {
          if (!aoSoltar) return;
          e.preventDefault();
          angulo.stop();
          arrastando.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={seguir}
        onPointerUp={soltar}
        onPointerCancel={soltar}
      >
        {/* Área de toque maior que o desenho */}
        <span className="absolute -inset-y-4 inset-x-0" />
        <span className="haste absolute inset-0 rounded-sm" />
        <motion.span style={{ background: luz }} className="absolute inset-x-[0.5em] top-[0.65em] h-[0.35em] rounded-full" />
      </motion.div>
      <svg viewBox="0 0 120 250" className="pointer-events-none relative block w-full">
        <path fill="#0d1218" d="M8 238h104v12H8z" />
        <path fill="#1d2630" d="M16 34h88v206H16z" />
        <path fill="#121920" d="M78 34h26v206H78z" />
        <path fill="#e9edf0" d="M12 14Q12 6 20 6h80q8 0 8 8v14H12z" />
        <motion.path style={{ fill: luz }} d="M12 28h96v7H12z" />
        <path fill="none" stroke="#3a4754" strokeWidth="2" d="M28 112h40v104H28z" />
        <circle cx="60" cy="152" r="3" fill="#5b6a78" />
        <circle cx="60" cy="66" r="17" fill="#0d1218" />
        <circle cx="60" cy="66" r="7" fill="#93a0ab" />
      </svg>
    </div>
  );
}

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useMouseFino } from "@/hooks/use-mouse-fino";

export const ELO = "font-semibold underline decoration-verde decoration-2 underline-offset-[5px] transition-colors hover:text-verde";

/** Link no meio do texto: com o mouse, a foto do projeto aparece e acompanha o cursor. */
export function Elo({ href, foto, children }: { href: string; foto?: string; children: ReactNode }) {
  const fino = useMouseFino();
  const [perto, setPerto] = useState(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 260, damping: 26 });
  const y = useSpring(py, { stiffness: 260, damping: 26 });

  return (
    <a
      href={href}
      onPointerEnter={(e) => {
        x.jump(e.clientX + 18);
        y.jump(e.clientY + 18);
        setPerto(true);
      }}
      onPointerMove={(e) => {
        px.set(Math.min(e.clientX + 18, window.innerWidth - 300));
        py.set(Math.min(e.clientY + 18, window.innerHeight - 200));
      }}
      onPointerLeave={() => setPerto(false)}
      onClick={() => setPerto(false)}
      className={ELO}
    >
      {children}
      {foto &&
        fino &&
        createPortal(
          <AnimatePresence>
            {perto && (
              <motion.img
                src={foto}
                alt=""
                style={{ x, y }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.18 }}
                className="pointer-events-none fixed top-0 left-0 z-50 h-[176px] w-[280px] rounded-md object-cover object-left-top shadow-xl"
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </a>
  );
}

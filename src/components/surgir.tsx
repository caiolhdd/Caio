import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Entra uma vez, de leve, quando chega à tela. */
export function Surgir({ children, atraso = 0, className }: { children: ReactNode; atraso?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1], delay: atraso }}
    >
      {children}
    </motion.div>
  );
}

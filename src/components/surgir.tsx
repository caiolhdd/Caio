import { motion } from "motion/react";
import type { ReactNode } from "react";

type Props = { children: ReactNode; de?: "baixo" | "esquerda" | "direita"; atraso?: number; className?: string };

const ORIGEM = { baixo: { y: 56 }, esquerda: { x: -56 }, direita: { x: 56 } };

/** Entra ao aparecer na tela, na descida e na subida. */
export function Surgir({ children, de = "baixo", atraso = 0, className }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...ORIGEM[de] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ amount: 0.15 }}
      transition={{ type: "spring", stiffness: 140, damping: 20, delay: atraso }}
    >
      {children}
    </motion.div>
  );
}

/** Título em que cada palavra sobe de trás da linha. */
export function Titulo({ children, className = "" }: { children: string; className?: string }) {
  return (
    <motion.h2 className={`titulo ${className}`} initial="fora" whileInView="dentro" viewport={{ amount: 0.6 }} transition={{ staggerChildren: 0.08 }}>
      <span className="sr-only">{children}</span>
      {children.split(" ").map((palavra, i) => (
        <span key={i} aria-hidden className="mr-[0.24em] inline-block overflow-hidden pt-[0.1em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ fora: { y: "110%", rotate: 8 }, dentro: { y: 0, rotate: 0 } }}
            transition={{ type: "spring", stiffness: 170, damping: 19 }}
          >
            {palavra}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

import type { ReactNode } from "react";
import { InView } from "@/components/motion-primitives/in-view";

/** Entra uma vez, de leve, quando chega à tela. */
export function Surgir({ children, atraso = 0, className }: { children: ReactNode; atraso?: number; className?: string }) {
  return (
    <InView
      className={className}
      variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
      viewOptions={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1], delay: atraso }}
    >
      {children}
    </InView>
  );
}

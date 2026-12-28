import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { Campo } from "@/components/campo";
import { Contato } from "@/components/contato";
import { Sistemas } from "@/components/sistemas";
import { Cabecalho, Inicio } from "@/components/topo";
import { Trajetoria } from "@/components/trajetoria";
import { Toaster } from "@/components/ui/sonner";

export function Pagina() {
  return (
    <StrictMode>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <Cabecalho />
          <main>
            <Inicio />
            <Sistemas />
            <Campo />
            <Trajetoria />
          </main>
          <Contato />
          <Toaster position="top-center" />
        </MotionConfig>
      </LazyMotion>
    </StrictMode>
  );
}

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { Cabecalho } from "@/components/cabecalho";
import { Entrega } from "@/components/entrega";
import { Obras } from "@/components/obras";
import { Orcamento } from "@/components/orcamento";
import { Servicos } from "@/components/portaria";
import { Quem } from "@/components/quem";
import { RolagemSuave } from "@/components/rolagem";
import { Empresas, Sistemas } from "@/components/sistemas";
import { Toaster } from "@/components/ui/sonner";

export function Pagina() {
  return (
    <StrictMode>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <RolagemSuave />
          <Cabecalho />
          <main>
            <Servicos />
            <Sistemas />
            <Empresas />
            <Entrega />
            <Quem />
          </main>
          <Orcamento />
          <Obras />
          <Toaster position="top-center" />
        </MotionConfig>
      </LazyMotion>
    </StrictMode>
  );
}

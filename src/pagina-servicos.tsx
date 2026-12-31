import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { Cabecalho } from "@/components/cabecalho";
import { Obras } from "@/components/obras";
import { Orcamento } from "@/components/orcamento";
import { Instalacao, Sistema } from "@/components/portaria";
import { Instalacoes, Projetos } from "@/components/projetos";
import { Quem } from "@/components/quem";
import { RolagemSuave } from "@/components/rolagem";
import { Empresas, Sistemas } from "@/components/sistemas";
import { Toaster } from "@/components/ui/sonner";

export function PaginaServicos() {
  return (
    <StrictMode>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <RolagemSuave />
          <Cabecalho />
          <main>
            <Sistema />
            <Sistemas />
            <Projetos />
            <Instalacao />
            <Instalacoes />
            <Empresas />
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

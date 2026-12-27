import "@fontsource-variable/hanken-grotesk/wght.css";
import "./index.css";
import { MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Contato } from "@/components/contato";
import { Impacto } from "@/components/impacto";
import { Experiencia, Skills, Trabalho } from "@/components/percurso";
import { Projetos } from "@/components/projetos";
import { Cabecalho, Inicio } from "@/components/topo";
import { Toaster } from "@/components/ui/sonner";

createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <Cabecalho />
      <main>
        <Inicio />
        <Impacto />
        <Trabalho />
        <Projetos />
        <Skills />
        <Experiencia />
      </main>
      <Contato />
      <Toaster position="top-center" />
    </MotionConfig>
  </StrictMode>,
);

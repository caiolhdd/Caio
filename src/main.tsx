import "@fontsource-variable/overpass/wght.css";
import "./index.css";
import { MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Contato } from "@/components/contato";
import { Empresas } from "@/components/empresas";
import { Experiencia } from "@/components/experiencia";
import { Formacao } from "@/components/formacao";
import { Habilidades } from "@/components/habilidades";
import { Menu } from "@/components/menu";
import { Projetos } from "@/components/projetos";
import { Sobre } from "@/components/sobre";
import { Topo } from "@/components/topo";
import { Toaster } from "@/components/ui/sonner";

createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <Menu />
      <Topo />
      <main>
        <Habilidades />
        <Sobre />
        <Projetos />
        <Empresas />
        <Experiencia />
        <Formacao />
      </main>
      <Contato />
      <Toaster position="top-center" />
    </MotionConfig>
  </StrictMode>,
);

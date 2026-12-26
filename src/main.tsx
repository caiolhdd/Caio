import "@fontsource-variable/overpass/wght.css";
import "./index.css";
import { MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Campo } from "@/components/campo";
import { Contato } from "@/components/contato";
import { Empresas } from "@/components/empresas";
import { Experiencia } from "@/components/experiencia";
import { Formacao } from "@/components/formacao";
import { Indice } from "@/components/indice";
import { Habilidades } from "@/components/habilidades";
import { Inugg } from "@/components/inugg";
import { Menu } from "@/components/menu";
import { Sobre } from "@/components/sobre";
import { Software } from "@/components/software";
import { Topo } from "@/components/topo";
import { Utilidade } from "@/components/utilidade";
import { Toaster } from "@/components/ui/sonner";

createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <Menu />
      <Topo />
      <main>
        <Utilidade />
        <Indice />
        <Inugg />
        <Habilidades />
        <Software />
        <Experiencia />
        <Empresas />
        <Campo />
        <Sobre />
        <Formacao />
      </main>
      <Contato />
      <Toaster position="top-center" />
    </MotionConfig>
  </StrictMode>,
);

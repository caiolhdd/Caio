import { StrictMode } from "react";
import { Projetos } from "@/components/perfil/projetos";
import { Cabecalho, Topo } from "@/components/perfil/topo";
import { Contato, Experiencia, Sobre } from "@/components/perfil/trajetoria";

export function PaginaInicial() {
  return (
    <StrictMode>
      <Cabecalho />
      <main>
        <Topo />
        <Projetos />
        <Experiencia />
        <Sobre />
      </main>
      <Contato />
    </StrictMode>
  );
}

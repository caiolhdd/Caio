import { StrictMode } from "react";
import { Cartao } from "@/components/perfil/cartao";
import { Projetos } from "@/components/perfil/projetos";
import { Contato, Experiencia, Sobre } from "@/components/perfil/trajetoria";
import { Idioma, type Perfil } from "@/content/perfil";

export function PaginaInicial({ textos }: { textos: Perfil }) {
  return (
    <StrictMode>
      <Idioma value={textos}>
        <div className="min-h-svh bg-neblina text-tinta">
          <div className="mx-auto grid max-w-[1640px] grid-cols-[minmax(0,1fr)] items-start gap-4 p-3 sm:p-5 lg:grid-cols-[minmax(320px,400px)_minmax(0,1fr)] lg:gap-5">
            <Cartao />
            <main className="grid min-w-0 gap-4 lg:gap-5">
              <Projetos />
              <Experiencia />
              <Sobre />
              <Contato />
            </main>
          </div>
        </div>
      </Idioma>
    </StrictMode>
  );
}

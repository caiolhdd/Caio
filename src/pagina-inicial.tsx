import { Abertura } from "@/components/perfil/abertura";
import { Campo } from "@/components/perfil/campo";
import { Clientes } from "@/components/perfil/clientes";
import { Moldura } from "@/components/perfil/moldura";
import { Projetos } from "@/components/perfil/projetos";
import { Respostas } from "@/components/perfil/respostas";
import { Trajetoria } from "@/components/perfil/trajetoria";
import { Vitrine } from "@/components/perfil/vitrine";
import type { Perfil } from "@/content/perfil";

export function PaginaInicial({ textos }: { textos: Perfil }) {
  return (
    <Moldura textos={textos}>
      <Abertura />
      <Projetos />
      <Clientes />
      <Respostas />
      <Campo />
      <Trajetoria />
      <Vitrine />
    </Moldura>
  );
}

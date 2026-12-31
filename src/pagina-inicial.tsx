import { Abertura } from "@/components/perfil/abertura";
import { Campo } from "@/components/perfil/campo";
import { Clientes } from "@/components/perfil/clientes";
import { Financeiro } from "@/components/perfil/financeiro";
import { Moldura } from "@/components/perfil/moldura";
import { Projetos } from "@/components/perfil/projetos";
import { Respostas } from "@/components/perfil/respostas";
import { Resumo } from "@/components/perfil/resumo";
import { Trajetoria } from "@/components/perfil/trajetoria";
import { Vitrine } from "@/components/perfil/vitrine";
import type { Perfil } from "@/content/perfil";

export function PaginaInicial({ textos }: { textos: Perfil }) {
  return (
    <Moldura textos={textos}>
      <Abertura />
      <Resumo />
      <Financeiro />
      <Projetos />
      <Clientes />
      <Trajetoria />
      <Respostas />
      <Campo />
      <Vitrine />
    </Moldura>
  );
}

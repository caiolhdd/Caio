import { PROJETOS } from "@/content/site";

export const AO_ABRIR_PROJETO = "abrir-projeto";

/** Endereço e clique de um link para um projeto: os de campo ficam no carrossel, que gira até o cartão. */
export function linkDoProjeto(id: string) {
  const emCampo = PROJETOS.some((p) => p.id === id);
  return {
    href: emCampo ? "#campo" : `#${id}`,
    onClick: () => window.dispatchEvent(new CustomEvent(AO_ABRIR_PROJETO, { detail: id })),
  };
}

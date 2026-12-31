import { use } from "react";
import { Idioma } from "@/content/perfil";

/** Um texto nas duas línguas, lado a lado: mudou um, mude o outro. */
export type Par = readonly [en: string, pt: string];
export const p = (en: string, pt: string): Par => [en, pt];

/** Devolve o texto na língua da página. */
export function useLingua() {
  const lado = use(Idioma).outro.lang === "en" ? 1 : 0;
  return (par: Par | string) => (typeof par === "string" ? par : par[lado]);
}

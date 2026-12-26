import { useSyncExternalStore } from "react";

const consulta = () => window.matchMedia("(hover: hover) and (pointer: fine)");

function assinar(avisar: () => void) {
  const midia = consulta();
  midia.addEventListener("change", avisar);
  return () => midia.removeEventListener("change", avisar);
}

/** Verdadeiro com mouse. No toque, arrastar não pode prender a rolagem da página. */
export function useMouseFino() {
  return useSyncExternalStore(assinar, () => consulta().matches);
}

import "@fontsource-variable/host-grotesk/wght.css";
import "./index.css";
import type { ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

/** O build já entrega a página escrita no HTML; no `npm run dev` ela é montada aqui. */
export function montar(pagina: ReactNode) {
  const raiz = document.getElementById("raiz")!;
  if (raiz.firstElementChild) hydrateRoot(raiz, pagina);
  else createRoot(raiz).render(pagina);
}

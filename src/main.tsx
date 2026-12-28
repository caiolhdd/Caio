import "@fontsource-variable/host-grotesk/wght.css";
import "./index.css";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Pagina } from "@/pagina";

const raiz = document.getElementById("raiz")!;

// O build já entrega a página escrita no HTML; no `npm run dev` ela é montada aqui
if (raiz.firstElementChild) hydrateRoot(raiz, <Pagina />);
else createRoot(raiz).render(<Pagina />);

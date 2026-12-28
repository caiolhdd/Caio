import { renderToString } from "react-dom/server";
import { Pagina } from "@/pagina";

export const html = () => renderToString(<Pagina />);

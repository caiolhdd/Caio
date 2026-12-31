import { EN, PT } from "@/content/perfil";
import { montar } from "@/montar";
import { PaginaInicial } from "@/pagina-inicial";

montar(<PaginaInicial textos={document.documentElement.lang === "en" ? EN : PT} />);

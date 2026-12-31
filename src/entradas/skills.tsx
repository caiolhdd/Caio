import { EN, PT } from "@/content/perfil";
import { montar } from "@/montar";
import { PaginaSkills } from "@/pagina-skills";

montar(<PaginaSkills textos={document.documentElement.lang === "en" ? EN : PT} />);

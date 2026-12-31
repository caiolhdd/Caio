import { EN, PT } from "@/content/perfil";
import { montar } from "@/montar";
import { PaginaSkill } from "@/pagina-skill";

const { lang, dataset } = document.documentElement;
montar(<PaginaSkill textos={lang === "en" ? EN : PT} pasta={dataset.skill!} />);

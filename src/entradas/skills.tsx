import { EN, PT } from "@/content/perfil";
import { SKILLS_EN, SKILLS_PT } from "@/content/skills";
import { montar } from "@/montar";
import { PaginaSkills } from "@/pagina-skills";

const ingles = document.documentElement.lang === "en";
montar(<PaginaSkills textos={ingles ? EN : PT} skills={ingles ? SKILLS_EN : SKILLS_PT} />);

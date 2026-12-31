import { ArrowRight } from "lucide-react";
import { use } from "react";
import { Comparacao } from "@/components/skills/comparacao";
import { Button } from "@/components/ui/button";
import { SKILLS_NA_CAPA as V } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { Idioma } from "@/content/perfil";
import { SKILLS } from "@/content/skills";
import { Titulo } from "./movimento";

/** As skills na página inicial: a mesma cena em duas versões e três histórias. */
export function Vitrine() {
  const t = use(Idioma);
  const l = useLingua();
  return (
    <section id="skills" className="bg-neblina">
      <div className="faixa secao">
        <Titulo>{l(V.titulo)}</Titulo>
        <p className="mt-5 max-w-[56ch] text-xl leading-relaxed text-pretty">{l(V.texto)}</p>
        <div className="chegar mt-8">
          <Comparacao />
        </div>
        <p className="mt-16 max-w-[56ch] text-xl leading-relaxed text-pretty">{l(V.depois)}</p>
        <ul className="mt-4">
          {SKILLS.filter((s) => (V.destaque as readonly string[]).includes(s.pasta)).map((s) => (
            <li key={s.pasta} className="chegar border-b border-tinta/20">
              <a href={`${t.skills}/${s.pasta}`} className="group flex items-center gap-6 py-6">
                <span className="min-w-0 flex-1">
                  <span className="block text-[clamp(1.4rem,2.6vw,2.2rem)] leading-tight font-[620] tracking-[-0.025em] text-balance">{l(s.promessa)}</span>
                  <span className="mt-1 block text-muted-foreground">{l(s.nome)}</span>
                </span>
                <ArrowRight className="size-7 shrink-0 transition-transform group-hover:translate-x-2" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <Button asChild className="mt-8 h-12 rounded-full px-6!">
          <a href={t.skills}>{l(V.todas)}</a>
        </Button>
      </div>
    </section>
  );
}

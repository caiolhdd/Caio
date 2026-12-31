import { cn } from "cn";
import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { p, useLingua } from "@/content/idioma";
import { HISTORIA } from "@/content/skills";

const VERSOES = [
  { id: "sem", nome: HISTORIA.sem, alt: p("Carousel made without the skill: the cover says “Real bread”, and the last slide has no photo", "Carrossel feito sem a skill: a capa diz “Pão de verdade”, e a última tela não tem foto") },
  { id: "com", nome: HISTORIA.com, alt: p("Carousel made with the skill: the photo fills each slide, and the last one asks for a single word", "Carrossel feito com a skill: a foto ocupa cada tela, e a última pede uma palavra só") },
];

/** A mesma encomenda em duas versões, no mesmo lugar, para a diferença saltar aos olhos. */
export function Comparacao({ className }: { className?: string }) {
  const l = useLingua();
  const [versao, setVersao] = useState("sem");
  return (
    <figure className={className}>
      <ToggleGroup type="single" value={versao} onValueChange={(v) => v && setVersao(v)} className="rounded-full bg-white p-1 shadow-[0_0_0_1px_var(--border)]">
        {VERSOES.map((v) => (
          <ToggleGroupItem key={v.id} value={v.id} className="h-11 rounded-full! px-3 text-[0.95rem] font-semibold min-[360px]:px-5 min-[360px]:text-base data-[state=on]:bg-tinta data-[state=on]:text-white">
            {l(v.nome)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="mt-5 grid overflow-x-auto">
        {VERSOES.map((v) => (
          <img
            key={v.id}
            src={`/img/skills/carrossel-${v.id}.webp`}
            alt={l(v.alt)}
            aria-hidden={v.id !== versao}
            width={1980}
            height={398}
            loading="lazy"
            className={cn("col-start-1 row-start-1 h-auto w-full min-w-[860px] mix-blend-multiply transition-opacity duration-500", v.id !== versao && "opacity-0")}
          />
        ))}
      </div>
      <figcaption className="mt-3 text-base text-muted-foreground">{l(HISTORIA.comparar)}</figcaption>
    </figure>
  );
}

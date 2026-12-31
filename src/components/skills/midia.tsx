import { cn } from "cn";
import { Filme } from "@/components/perfil/filme";
import { useLingua } from "@/content/idioma";
import type { Skill } from "@/content/skills";
import { Comparacao } from "./comparacao";

/** O que a skill produziu, para ver ou ouvir. */
export function Midia({ skill }: { skill: Skill }) {
  const l = useLingua();
  const m = skill.midia;
  if (m.tipo === "comparacao") return <Comparacao />;
  if (m.tipo === "tabela")
    return (
      <table className="w-full border-collapse text-left">
        <caption className="subtitulo pb-4 text-left">{l(m.titulo)}</caption>
        <thead>
          <tr className="border-b-2 border-tinta">
            {m.colunas.map((c) => (
              <th key={c[0]} scope="col" className="py-3 pr-4 font-semibold">
                {l(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {m.linhas.map(([a, b]) => (
            <tr key={a[0]} className="border-b border-tinta/20 align-top">
              <td className="w-1/2 py-3.5 pr-4 font-semibold">{l(a)}</td>
              <td className="py-3.5">{l(b)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  const base = `/video/skills/${skill.pasta}`;
  const quadro = cn("w-full rounded-3xl bg-tinta", skill.pasta === "gravar-site" ? "aspect-[16/10]" : "aspect-video");
  return (
    <figure>
      {m.tipo === "video" &&
        (m.som ? (
          <video src={`${base}.mp4`} poster={`${base}.jpg`} controls playsInline preload="none" aria-label={l(m.alt)} className={cn(quadro, m.alto && "mx-auto aspect-[9/16] max-w-[380px]")} />
        ) : (
          <Filme src={`${base}.mp4`} capa={`${base}.jpg`} alt={l(m.alt)} className={quadro} />
        ))}
      {m.tipo === "imagem" && <img src={m.src} alt={l(m.alt)} width={m.largura} height={m.altura} loading="lazy" className="h-auto w-full rounded-3xl border" />}
      {m.tipo === "audio" && (
        <div className="grid gap-5 rounded-3xl bg-tinta p-6 text-white sm:p-8">
          <ol lang="pt-BR" className="grid gap-3 text-[1.35rem] leading-snug font-medium">
            {m.falas.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ol>
          <audio src="/audio/criar-narracao.mp3" controls preload="none" className="w-full" aria-label={l(m.legenda)} />
        </div>
      )}
      <figcaption className={cn("mt-3 text-base text-muted-foreground text-pretty", m.tipo === "video" && m.alto && "mx-auto max-w-[380px]")}>{l(m.legenda)}</figcaption>
    </figure>
  );
}

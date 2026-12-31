import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PROJETOS as P, type Projeto } from "@/content/historias";
import { useLingua } from "@/content/idioma";

/** Um caso embaixo do outro: o resultado no título, a tela inteira ao lado e como foi feito. */
export function Projetos() {
  const l = useLingua();
  return (
    <section id="projetos" className="faixa secao">
      <h2 className="manchete max-w-[20ch]">{l(P.titulo)}</h2>
      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 lg:gap-8">
        {P.lista.map((x) => (
          <Caso key={x.id} projeto={x} />
        ))}
      </div>
    </section>
  );
}

function Caso({ projeto: x }: { projeto: Projeto }) {
  const l = useLingua();
  const partes = [
    [P.problema, x.problema],
    [P.fiz, x.fiz],
    [P.hoje, x.hoje],
  ] as const;
  return (
    <article id={x.id} className="grid grid-cols-[minmax(0,1fr)] gap-8 rounded-[2rem] p-5 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-x-12 lg:gap-y-10 lg:p-12" style={{ background: x.cor }}>
      <div className="flex flex-col justify-center">
        <h3 className="text-[clamp(1.8rem,3vw,2.7rem)] leading-[1.08] font-[640] tracking-[-0.03em] text-balance">{l(x.resultado)}</h3>
        <p className="mt-4 text-pretty">
          <strong className="font-semibold">{x.nome}.</strong> {l(x.tipo)}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {x.tecnologias.map((n) => (
            <li key={n}>
              <Badge className="bg-white/65 px-3 py-1 text-base font-medium text-tinta">{n}</Badge>
            </li>
          ))}
        </ul>
        <Button asChild className="mt-6 h-11 self-start rounded-full px-5!">
          <a href={x.href} target="_blank" rel="noopener">
            {l(P.abrir)} <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      </div>
      <Tela midia={x.midia} />
      <dl className="grid gap-x-10 gap-y-6 lg:col-span-2 lg:grid-cols-3">
        {partes.map(([nome, texto]) => (
          <div key={nome[0]} className="border-t border-tinta/25 pt-4">
            <dt className="font-semibold">{l(nome)}</dt>
            <dd className="mt-1 text-pretty">{l(texto)}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

/** A tela aparece inteira, sem corte em nenhum lado. */
function Tela({ midia: m }: { midia: Projeto["midia"] }) {
  const l = useLingua();
  const quadro = "block h-auto w-full self-center rounded-xl shadow-[0_12px_50px_#1c162633]";
  return m.tipo === "video" ? (
    <video src={m.src} poster={m.capa} controls muted playsInline preload="none" aria-label={l(m.alt)} width={m.largura} height={m.altura} className={quadro} />
  ) : (
    <img src={m.src} alt={l(m.alt)} width={m.largura} height={m.altura} loading="lazy" className={quadro} />
  );
}

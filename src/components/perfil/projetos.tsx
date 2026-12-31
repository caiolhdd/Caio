import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ARMAZEM, FINANCEIRO, FUN, INUGG, OUTROS, type Caso } from "@/content/perfil";

/** Cada ponto é uma unidade do dado: a legenda diz o que se conta. */
function Pontos({ total, cheios = total, colunas, legenda, className }: { total: number; cheios?: number; colunas: number; legenda: string; className?: string }) {
  return (
    <figure className={cn("flex flex-col justify-between gap-6 rounded-2xl bg-grafite p-6 text-white md:p-8", className)}>
      <svg viewBox={`0 0 ${colunas} ${Math.ceil(total / colunas)}`} aria-hidden="true" className="w-full">
        {Array.from({ length: total }, (_, i) => {
          const cheio = i < cheios;
          return <circle key={i} cx={(i % colunas) + 0.5} cy={Math.floor(i / colunas) + 0.5} r={cheio ? 0.38 : 0.13} className={cheio ? "fill-led" : "fill-white/60"} />;
        })}
      </svg>
      <figcaption className="max-w-[34rem] text-lg leading-snug text-pretty">{legenda}</figcaption>
    </figure>
  );
}

function Textos({ caso, className }: { caso: Caso; className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] font-[650] tracking-[-0.04em]">{caso.nome}</h3>
      <p className="mt-2 text-lg leading-snug text-pretty">{caso.tipo}</p>
      <dl className="mt-6 grid gap-4 leading-snug">
        {caso.textos.map(([titulo, texto]) => (
          <div key={titulo}>
            <dt className="font-semibold">{titulo}</dt>
            <dd className="mt-1 max-w-[38rem] text-pretty">{texto}</dd>
          </div>
        ))}
        <div>
          <dt className="font-semibold">Tecnologias</dt>
          <dd className="mt-1">{caso.tecnologias.join(", ")}</dd>
        </div>
      </dl>
      {caso.link && (
        <Button asChild variant="secondary" className="mt-6 h-12 px-5 text-base has-[>svg]:px-5">
          <a href={caso.link.href} target="_blank" rel="noopener">
            {caso.link.texto} <ArrowUpRight />
          </a>
        </Button>
      )}
    </div>
  );
}

export function Projetos() {
  return (
    <section id="projetos" className="faixa secao">
      <h2 className="titulo">Projetos</h2>
      <article className="mt-10 grid gap-x-16 gap-y-8 md:mt-14 lg:grid-cols-2">
        <Textos caso={INUGG} className="lg:order-2 lg:self-center" />
        <Pontos className="self-start" total={48} colunas={8} legenda="Funcionários, horários e batidas se atualizam a cada 30 minutos. São 48 vezes por dia, uma em cada ponto." />
      </article>

      <article className="mt-16 grid gap-x-16 gap-y-8 border-y border-grafite/20 py-12 md:mt-24 md:py-16 lg:grid-cols-2">
        <p className="self-center leading-[0.92] font-[700] tracking-[-0.055em]">
          <span className="block text-[clamp(1.6rem,3vw,2.6rem)] tracking-[-0.04em]">De 3 a 4 dias para cerca de</span>
          <span className="mt-2 block text-[clamp(4.6rem,11vw,9.5rem)]">3 horas</span>
        </p>
        <Textos caso={FINANCEIRO} />
      </article>

      <div className="mt-16 grid gap-x-16 gap-y-16 md:mt-24 lg:grid-cols-2">
        <article className="grid content-start gap-8">
          <Pontos total={20} cheios={5} colunas={10} legenda="Teste com 20 saídas ao mesmo tempo e 5 unidades no estoque: só 5 passam, e o saldo termina em zero." />
          <Textos caso={ARMAZEM} />
        </article>
        <article className="grid content-start gap-8">
          <Pontos total={85} colunas={17} legenda="São 85 tabelas, uma em cada ponto. Todas têm regra de acesso por linha." />
          <Textos caso={FUN} />
        </article>
      </div>

      <h3 className="subtitulo mt-16 md:mt-24">Também fiz</h3>
      <ul className="mt-4">
        {OUTROS.map((o) => (
          <li key={o.nome} className="border-t border-grafite/20">
            <a href={o.href} target="_blank" rel="noopener" className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 leading-snug md:grid-cols-[14rem_1fr_auto]">
              <strong className="text-xl font-semibold group-hover:underline">{o.nome}</strong>
              <span className="max-md:order-3 max-md:col-span-2">{o.texto}</span>
              <ArrowUpRight className="size-6" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

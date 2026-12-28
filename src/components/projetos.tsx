import { cn } from "cn";
import { ArrowUpRight, Check } from "lucide-react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { Marca } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { CAMPO, SOFTWARE, type Foto, type Projeto } from "@/content/site";

const sistema = (id: string) => SOFTWARE.find((p) => p.id === id)!;
const obra = (id: string) => CAMPO.find((p) => p.id === id)!;

/** Sistema não tem foto de obra: entra um desenho do que ele resolve, dito como ilustração. */
const ILUSTRACAO = {
  inugg: { src: "/img/cenas/ponto/g21.webp", alt: "Ilustração: no computador, o cartão de ponto da semana aparece preenchido, com as horas prontas para a folha", corte: "object-right" },
  financeiro: { src: "/img/projetos/financeiro.webp", alt: "Ilustração: no computador, boletos, baixas e cobranças aparecem conferidos, com o mês fechado" },
  estoque: { src: "/img/projetos/estoque.webp", alt: "Ilustração: ao lado das prateleiras, um funcionário leva uma caixa e a saída fica registrada" },
  ingressoswap: { src: "/img/projetos/ingresso.webp", alt: "Ilustração: na entrada de um show, uma pessoa entrega o ingresso para outra" },
  obramax: { src: "/img/cenas/sensores/g21.webp", alt: "Ilustração: um técnico passa o fio do laço indutivo no piso, ao lado da cancela", corte: "object-[80%_50%]" },
} satisfies Record<string, Foto & { corte?: string }>;

/** Quantos itens da conferência aparecem na página; o resto fica na ficha. */
const TESTES: Record<string, [de: number, ate: number]> = { technipfmc: [5, 9], obramax: [3, 6], vibra: [0, 3] };

function Fotos({ projeto: p }: { projeto: Projeto }) {
  const fotos = p.fotos!;
  return (
    <a href={`#${p.id}`} aria-label={`Abrir a ficha da instalação: ${p.nome}`} className={cn("group grid gap-3 md:gap-4", fotos.length === 3 ? "grid-cols-[1.35fr_1fr]" : "grid-cols-2")}>
      {fotos.map((f, i) => (
        <span key={f.src} className={cn("overflow-hidden rounded-2xl", fotos.length === 3 ? (i === 0 ? "row-span-2" : "aspect-[4/5]") : "aspect-[3/4]")}>
          <img src={f.src} alt={f.alt} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none" />
        </span>
      ))}
    </a>
  );
}

function Ilustracao({ foto }: { foto: Foto & { corte?: string } }) {
  return <img src={foto.src} alt={foto.alt} loading="lazy" className={cn("aspect-[6/5] h-auto w-full rounded-2xl object-cover", foto.corte)} />;
}

/** Um projeto inteiro na página: o problema, o trabalho e o resultado, ao lado do que foi instalado. */
function Caso({ ancora, projeto: p, midia, textos, virado, children }: { ancora?: string; projeto: Projeto; midia: ReactNode; textos?: Projeto["solucoes"][number]; virado?: boolean; children?: ReactNode }) {
  const s = textos ?? p.solucoes[0]!;
  return (
    <article id={ancora} className="grid scroll-mt-16 grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-8 border-t border-grafite/20 py-12 md:py-20 lg:grid-cols-2">
      <div className={cn("surgir self-start lg:sticky lg:top-28", virado && "lg:order-2")}>{midia}</div>
      <div className="self-center">
        {p.logo && <Marca logo={{ ...p.logo, nome: "" }} area={5200} className="mb-6" />}
        <h3 className="text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] font-[650] tracking-[-0.04em]">{p.nome}</h3>
        <p className="mt-2 text-lg leading-snug">{p.tipo}</p>
        <dl className="mt-7 grid gap-5 text-lg leading-snug">
          {(
            [
              ["O problema", s.problema],
              ["O que eu fiz", s.fiz],
              ["Como ficou", s.resultado],
            ] as const
          ).map(([titulo, texto]) => (
            <div key={titulo}>
              <dt className="font-semibold">{titulo}</dt>
              <dd className="mt-1 max-w-[38rem] text-pretty">{texto}</dd>
            </div>
          ))}
        </dl>
        {children}
      </div>
    </article>
  );
}

function Conferencia({ projeto: p }: { projeto: Projeto }) {
  const corte = TESTES[p.id];
  return (
    <>
      {p.lista && corte && (
        <div className="mt-8">
          <h4 className="text-lg font-semibold">Conferido antes de entregar</h4>
          <ul className="mt-3">
            {p.lista.itens.slice(...corte).map((t) => (
              <li key={t} className="flex gap-3 border-t border-grafite/20 py-3 leading-snug">
                <Check className="size-6 shrink-0 text-[#0b8a4c]" strokeWidth={3} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}
      <Button asChild variant="secondary" className="mt-7 h-12 px-5 text-base">
        <a href={`#${p.id}`}>Ver a ficha da instalação</a>
      </Button>
    </>
  );
}

/** O antes riscado e o depois em destaque. */
function DiasEmHoras() {
  return (
    <p className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-1 leading-none font-[650] tracking-[-0.045em]">
      <span className="relative text-[clamp(1.5rem,2.2vw,2rem)] text-[#5d6b71]">
        3 a 4 dias
        <m.span
          aria-hidden="true"
          className="absolute inset-x-0 top-[54%] h-[0.08em] origin-left bg-[#d92d20]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ amount: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </span>
      <m.span
        className="origin-left text-[clamp(3.4rem,6vw,5.4rem)] text-[#0b8a4c]"
        initial={{ scale: 0.4 }}
        whileInView={{ scale: 1 }}
        viewport={{ amount: 0.6 }}
        transition={{ type: "spring", stiffness: 130, damping: 15, delay: 0.35 }}
      >
        3 horas
      </m.span>
    </p>
  );
}

function LinkDoProjeto({ href, children }: { href: string; children: string }) {
  return (
    <Button asChild variant="secondary" className="mt-7 h-12 px-5 text-base has-[>svg]:px-5">
      <a href={href} target="_blank" rel="noopener">
        {children} <ArrowUpRight />
      </a>
    </Button>
  );
}

const Papel = ({ children }: { children: string }) => <p className="mt-5 max-w-[38rem] text-lg leading-snug text-pretty">{children}</p>;

export function Projetos() {
  const inugg = sistema("inugg");
  const ingressoswap = sistema("ingressoswap");
  return (
    <section id="projetos" className="faixa pt-[clamp(64px,8vw,120px)]">
      <h2 className="text-[clamp(2.6rem,7vw,6.4rem)] leading-[0.95] font-[650] tracking-[-0.05em] text-balance">Sistemas que eu entreguei</h2>
      <p className="mt-5 mb-12 max-w-[38rem] text-xl leading-snug text-pretty md:mb-16">Do problema da empresa até o sistema em uso todo dia.</p>
      <Caso
        projeto={inugg}
        midia={<Ilustracao foto={ILUSTRACAO.inugg} />}
        textos={{
          problema: inugg.solucoes[1]!.problema,
          fiz: "Desenvolvi a apuração da jornada, os portais do funcionário e do gestor, a avaliação da NR-1 e o canal de denúncias. Integrei tudo à API da Secullum, de onde vêm as batidas.",
          resultado: `${inugg.solucoes[0]!.resultado} ${inugg.solucoes[1]!.resultado}`,
        }}
      >
        <Papel>{inugg.papel!}</Papel>
        <LinkDoProjeto href={inugg.link!.href}>Conhecer o INUGG</LinkDoProjeto>
      </Caso>
      <Caso ancora="financeiro" projeto={sistema("financeiro")} virado midia={<Ilustracao foto={ILUSTRACAO.financeiro} />}>
        <DiasEmHoras />
      </Caso>
      <Caso projeto={sistema("estoque")} midia={<Ilustracao foto={ILUSTRACAO.estoque} />} />
      <Caso projeto={ingressoswap} virado midia={<Ilustracao foto={ILUSTRACAO.ingressoswap} />}>
        <Papel>{ingressoswap.papel!}</Papel>
        <LinkDoProjeto href={ingressoswap.link!.href}>{ingressoswap.link!.texto}</LinkDoProjeto>
      </Caso>
    </section>
  );
}

/** As instalações feitas, com foto e o que foi conferido. */
export function Instalacoes() {
  return (
    <section aria-labelledby="instalacoes" className="faixa pt-[clamp(64px,8vw,120px)]">
      <h2 id="instalacoes" className="titulo mb-12 md:mb-16">
        Instalações que eu entreguei
      </h2>
      {["technipfmc", "vibra", "obramax", "cftv"].map((id, i) => {
        const p = obra(id);
        return (
          <Caso key={id} projeto={p} virado={i % 2 === 1} midia={p.fotos ? <Fotos projeto={p} /> : <Ilustracao foto={ILUSTRACAO.obramax} />}>
            <Conferencia projeto={p} />
          </Caso>
        );
      })}
    </section>
  );
}

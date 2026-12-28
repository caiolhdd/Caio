import { ArrowUpRight } from "lucide-react";
import * as m from "motion/react-m";
import { useState } from "react";
import { Marca } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SOFTWARE, TELAS, type Projeto } from "@/content/site";

const sistema = (id: string) => SOFTWARE.find((p) => p.id === id)!;
const juntar = (itens: string[]) => new Intl.ListFormat("pt-BR").format(itens);

function Link({ link }: { link: NonNullable<Projeto["link"]> }) {
  return (
    <a href={link.href} target="_blank" rel="noopener" className="elo inline-flex min-h-11 items-center gap-1.5">
      {link.texto} <ArrowUpRight className="size-5" aria-hidden="true" />
    </a>
  );
}

/** Telas reais. No celular a tela anda de lado, para dar para ler. */
function Telas() {
  const [id, setId] = useState<string>(TELAS[0].id);
  return (
    <Tabs value={id} onValueChange={setId} className="surgir mt-12 gap-0 md:mt-16">
      <TabsList aria-label="Telas do INUGG" className="flex h-auto! w-full justify-start gap-0 overflow-x-auto rounded-none border-b-2 border-asfalto bg-transparent p-0">
        {TELAS.map((t) => (
          <TabsTrigger
            key={t.id}
            value={t.id}
            className="h-12 flex-none cursor-pointer rounded-none px-4 text-base font-bold text-foreground outline-offset-[-3px]! hover:bg-concreto data-[state=active]:bg-asfalto data-[state=active]:text-white data-[state=active]:shadow-none!"
          >
            {t.nome}
          </TabsTrigger>
        ))}
      </TabsList>
      {TELAS.map((t) => (
        <TabsContent key={t.id} value={t.id}>
          <p className="mt-5 max-w-[44rem] text-xl leading-snug font-semibold">{t.texto}</p>
          <div className="mt-5 overflow-x-auto max-md:-mx-[max(1.25rem,5vw)] max-md:px-[max(1.25rem,5vw)]" tabIndex={0} role="group" aria-label={`Tela: ${t.nome}`}>
            <m.img
              src={t.src}
              width={t.largura}
              height={t.altura}
              alt={t.alt}
              loading="lazy"
              initial={{ x: 48 }}
              animate={{ x: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 24 }}
              className="h-auto w-full max-w-none max-md:w-[780px]"
              style={{ maxWidth: t.largura }}
            />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

function Inugg() {
  const p = sistema("inugg");
  return (
    <article id={p.id} className="faixa secao">
      <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Marca logo={{ ...p.logo!, nome: "" }} area={7000} />
          <h3 className="titulo mt-4">INUGG</h3>
          <p className="mt-3 text-xl leading-snug font-semibold">{p.tipo}</p>
        </div>
        <div>
          <p className="text-lg leading-snug">{p.papel}</p>
          <p className="mt-2 text-lg leading-snug text-muted-foreground">Feito com {juntar(p.tecnologias!)}.</p>
          <Button asChild className="mt-5 h-12 px-5 text-base font-bold has-[>svg]:px-5">
            <a href={p.link!.href} target="_blank" rel="noopener">
              {p.link!.texto} <ArrowUpRight />
            </a>
          </Button>
        </div>
      </div>
      <Telas />
      <h4 className="subtitulo mt-16 md:mt-24">O que eu precisei resolver</h4>
      <ul className="mt-6 border-b-2 border-asfalto">
        {p.solucoes.map((s) => (
          <li key={s.problema} className="surgir grid gap-x-16 gap-y-2 border-t-2 border-asfalto py-6 leading-snug md:grid-cols-2 md:py-7">
            <p className="text-[clamp(1.2rem,1.7vw,1.45rem)] leading-tight font-bold text-balance">{s.problema}</p>
            <p>
              {s.fiz} {s.resultado}
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
}

function Financeiro() {
  const p = sistema("financeiro");
  const s = p.solucoes[0]!;
  return (
    <article id={p.id} className="faixa secao bg-asfalto text-white">
      <h3 className="text-[clamp(1.4rem,2.6vw,2.2rem)] leading-tight font-bold text-balance">Fechar o mês no financeiro levava</h3>
      <p className="mt-3 leading-[0.9] font-extrabold tracking-[-0.045em]">
        <span className="relative inline-block text-[clamp(2.4rem,7vw,6rem)] text-[#8d9198]">
          3 a 4 dias.
          <m.span
            aria-hidden="true"
            className="absolute inset-x-0 top-[46%] h-[0.09em] origin-left bg-faixa"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
          />
        </span>
        <span className="mt-2 block text-[clamp(4rem,22vw,14rem)] text-placa">
          <span className="sr-only">Agora leva cerca de </span>3 horas.
        </span>
      </p>
      <div className="mt-8 grid gap-x-16 gap-y-4 text-lg leading-snug md:mt-12 md:grid-cols-2">
        <p>Boletos, baixas e cobranças eram feitos à mão. {s.fiz}</p>
        <p className="text-[#c3c6cb]">
          {p.tipo}, com {juntar(p.tecnologias!)}.
        </p>
      </div>
    </article>
  );
}

function Outro({ projeto: p }: { projeto: Projeto }) {
  const s = p.solucoes[0]!;
  return (
    <article id={p.id} className="surgir border-t-2 border-asfalto pt-5 leading-snug">
      <h3 className="subtitulo">{p.nome}</h3>
      <p className="mt-1.5 text-muted-foreground">{p.tipo}</p>
      <p className="mt-5">
        {s.problema} {s.fiz} {s.resultado}
      </p>
      {p.papel && <p className="mt-3">{p.papel}</p>}
      {p.tecnologias && <p className="mt-3 text-muted-foreground">Feito com {juntar(p.tecnologias)}.</p>}
      {p.link && (
        <p className="mt-3">
          <Link link={p.link} />
        </p>
      )}
    </article>
  );
}

export function Sistemas() {
  return (
    <section id="sistemas" aria-label="Sistemas">
      <h2 className="sr-only">Sistemas</h2>
      <Inugg />
      <Financeiro />
      <div className="faixa secao grid gap-x-16 gap-y-12 md:grid-cols-2">
        <Outro projeto={sistema("ingressoswap")} />
        <Outro projeto={sistema("estoque")} />
      </div>
    </section>
  );
}

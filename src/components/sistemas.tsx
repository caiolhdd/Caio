import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import * as m from "motion/react-m";
import { useState } from "react";
import { Marca, Marcas } from "@/components/logo";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EMPRESAS, SOFTWARE, TELAS } from "@/content/site";

const sistema = (id: string) => SOFTWARE.find((p) => p.id === id)!;

export function Empresas() {
  return (
    <section aria-labelledby="empresas" className="faixa py-14 md:py-20">
      <h2 id="empresas" className="subtitulo">
        Empresas que já atendi em campo
      </h2>
      <Marcas logos={EMPRESAS} area={3900} className="mt-8 grid grid-cols-2 gap-x-8 md:grid-cols-4 md:gap-y-12" />
    </section>
  );
}

/** Cada aba é um problema do cliente; a tela real mostra como ficou. */
const CASOS = [
  { tela: "ausencias", titulo: "A hora extra se explica", texto: "Cruzei a ausência e a hora extra de cada setor. A empresa vê quanto da hora extra acontece por causa das faltas." },
  { tela: "jornada", titulo: "O ponto sai apurado", texto: "Desenvolvi a apuração da jornada, o espelho de ponto e os portais. O cartão sai com assinatura digital, pronto para a folha." },
  { tela: "risco", titulo: "A NR-1 fica em dia", texto: "Criei o questionário por setor e função e os planos de ação. A empresa sabe onde agir e tem relatório para auditoria." },
] as const;

export function Sistemas() {
  const inugg = sistema("inugg");
  const fin = sistema("financeiro");
  const integracao = inugg.solucoes[0]!;
  const denuncia = inugg.solucoes[3]!;
  const [id, setId] = useState<string>(CASOS[0].tela);
  return (
    <>
      <section id="sistemas" className="faixa secao bg-secondary">
        <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.3fr_1fr]">
          <h2 className="titulo">Um sistema que eu desenvolvo: o INUGG</h2>
          <div className="flex items-start gap-4">
            <Marca logo={{ ...inugg.logo!, nome: "" }} area={3000} />
            <p className="leading-snug">
              {inugg.tipo}. {inugg.papel}{" "}
              <a href={inugg.link!.href} target="_blank" rel="noopener" className="elo -my-2 inline-block py-2">
                Abrir o site <ArrowUpRight className="inline size-4" aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
        <Tabs value={id} onValueChange={setId} className="levantar mt-10 gap-0 md:mt-14">
          <TabsList aria-label="O que o INUGG resolve" className="grid h-auto! w-full items-stretch gap-2 bg-transparent p-0 md:grid-cols-3 md:gap-0">
            {CASOS.map((c) => (
                <TabsTrigger
                  key={c.tela}
                  value={c.tela}
                  className="group flex h-auto cursor-pointer flex-col items-start justify-start gap-2 rounded-2xl px-5 py-4 text-left text-base leading-snug font-normal whitespace-normal text-foreground transition-colors hover:bg-white/60 data-[state=active]:bg-white data-[state=active]:shadow-none! md:rounded-b-none md:p-7"
                >
                  <span className="subtitulo">{c.titulo}</span>
                  <span className="max-md:hidden max-md:group-data-[state=active]:inline">{c.texto}</span>
                </TabsTrigger>
            ))}
          </TabsList>
          {CASOS.map((c, i) => {
            const t = TELAS.find((x) => x.id === c.tela)!;
            return (
              <TabsContent
                key={c.tela}
                value={c.tela}
                className={cn("overflow-x-auto rounded-2xl bg-white p-3 max-md:mt-2 md:p-7", i === 0 && "md:rounded-tl-none", i === CASOS.length - 1 && "md:rounded-tr-none")}
              >
                <m.img
                  src={t.src}
                  width={t.largura}
                  height={t.altura}
                  alt={t.alt}
                  loading="lazy"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="h-auto max-w-none max-md:w-[760px] md:w-full"
                />
              </TabsContent>
            );
          })}
        </Tabs>
        <div className="mt-10 grid gap-x-16 gap-y-8 leading-snug md:grid-cols-2">
          <div>
            <h3 className="subtitulo">Integração com a Secullum</h3>
            <p className="mt-3">
              {integracao.problema} {integracao.fiz} {integracao.resultado}
            </p>
          </div>
          <div>
            <h3 className="subtitulo">Canal de denúncias</h3>
            <p className="mt-3">
              {denuncia.problema} {denuncia.fiz} {denuncia.resultado}
            </p>
          </div>
        </div>
      </section>

      <section id="financeiro" className="faixa secao bg-grafite text-white">
        <h2 className="subtitulo">Uma integração que eu fiz: fechar o mês no financeiro</h2>
        <p className="mt-6 flex flex-wrap items-baseline gap-x-10 leading-[0.92] font-[650] tracking-[-0.055em] md:mt-8">
          <span className="relative text-[clamp(2.4rem,6vw,5.4rem)] text-[#8b999f]">
            3 a 4 dias
            <m.span
              aria-hidden="true"
              className="absolute inset-x-0 top-[52%] h-[0.07em] origin-left bg-[#ff5a4d]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ amount: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </span>
          <m.span
            className="origin-left text-[clamp(4.6rem,15vw,13rem)] text-led"
            initial={{ scale: 0.4 }}
            whileInView={{ scale: 1 }}
            viewport={{ amount: 0.6 }}
            transition={{ type: "spring", stiffness: 130, damping: 15, delay: 0.35 }}
          >
            3 horas
          </m.span>
        </p>
        <p className="mt-8 max-w-[44rem] text-xl leading-snug text-pretty">Boletos, baixas e cobranças eram feitos à mão na Inumerável Soluções. {fin.solucoes[0]!.fiz}</p>
        <div className="mt-14 grid gap-x-16 gap-y-10 border-t border-white/25 pt-10 leading-snug md:grid-cols-2">
          {["estoque", "ingressoswap"].map((x) => {
            const p = sistema(x);
            const s = p.solucoes[0]!;
            return (
              <article key={x}>
                <h3 className="subtitulo">{p.nome}</h3>
                <p className="mt-3">
                  {s.problema} {s.fiz} {s.resultado}
                </p>
                {p.papel && <p className="mt-3">{p.papel}</p>}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

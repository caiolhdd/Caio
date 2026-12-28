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
  { tela: "secullum", solucao: 0, titulo: "Os sistemas conversam" },
  { tela: "indicadores", solucao: 1, titulo: "O ponto sai apurado" },
  { tela: "bi", solucao: 2, titulo: "A NR-1 fica em dia" },
] as const;

export function Sistemas() {
  const inugg = sistema("inugg");
  const fin = sistema("financeiro");
  const denuncia = inugg.solucoes[3]!;
  const [id, setId] = useState<string>(CASOS[0].tela);
  return (
    <section id="sistemas">
      <div className="faixa secao bg-secondary">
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
        <Tabs value={id} onValueChange={setId} orientation="vertical" className="mt-10 flex-col gap-4 md:mt-14 lg:flex-row lg:gap-8">
          <TabsList aria-label="O que o INUGG resolve" className="flex h-auto! w-full shrink-0 flex-col items-stretch justify-start gap-2 bg-transparent p-0 lg:w-[380px]">
            {CASOS.map((c) => {
              const s = inugg.solucoes[c.solucao]!;
              return (
                <TabsTrigger
                  key={c.tela}
                  value={c.tela}
                  className="group block h-auto flex-none cursor-pointer rounded-xl px-5 py-4 text-left text-lg leading-snug font-normal whitespace-normal text-foreground transition-colors hover:bg-white/60 data-[state=active]:bg-white data-[state=active]:shadow-none!"
                >
                  <span className="subtitulo block">{c.titulo}</span>
                  <span className="mt-2 hidden text-base group-data-[state=active]:block">
                    {s.problema} {s.fiz} {s.resultado}
                  </span>
                </TabsTrigger>
              );
            })}
          </TabsList>
          {CASOS.map((c) => {
            const t = TELAS.find((x) => x.id === c.tela)!;
            return (
              <TabsContent key={c.tela} value={c.tela} className="flex min-h-[300px] items-center overflow-x-auto rounded-2xl bg-white p-4 md:p-8 lg:min-h-[540px]">
                <m.img
                  src={t.src}
                  width={t.largura}
                  height={t.altura}
                  alt={t.alt}
                  loading="lazy"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="mx-auto h-auto max-w-none max-md:w-[640px] md:w-full"
                  style={{ maxWidth: t.largura }}
                />
              </TabsContent>
            );
          })}
        </Tabs>
        <p className="mt-8 max-w-[52rem] leading-snug">
          O INUGG também tem canal de denúncias. {denuncia.fiz} {denuncia.resultado}
        </p>
      </div>

      <div className="faixa secao bg-grafite text-white">
        <h2 className="subtitulo">Uma integração que eu fiz: fechar o mês no financeiro</h2>
        <p className="mt-6 flex flex-wrap items-baseline gap-x-10 leading-[0.92] font-[650] tracking-[-0.055em] md:mt-8">
          <span className="text-[clamp(2.4rem,6vw,5.4rem)] text-[#8b999f] line-through decoration-[#ff5a4d] decoration-[0.06em]">3 a 4 dias</span>
          <span className="text-[clamp(4.6rem,15vw,13rem)] text-led">3 horas</span>
        </p>
        <p className="mt-8 max-w-[44rem] text-xl leading-snug text-pretty">Boletos, baixas e cobranças eram feitos à mão na Inumerável Soluções. {fin.solucoes[0]!.fiz}</p>
      </div>
    </section>
  );
}

import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { Surgir, Titulo } from "@/components/surgir";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AREAS, type Grupo } from "@/content/site";
import { useMouseFino } from "@/hooks/use-mouse-fino";
import { linkDoProjeto } from "@/lib/projetos";

/** As skills caem na caixa, podem ser jogadas de um lado para o outro e, no toque, mostram onde foram usadas. */
function Caixa({ grupos, atual, aoEscolher }: { grupos: Grupo[]; atual: number; aoEscolher: (i: number) => void }) {
  const caixa = useRef<HTMLDivElement>(null);
  // Quem é observado é a caixa: antes de cair, a etiqueta está recortada fora dela
  const visivel = useInView(caixa, { once: true, amount: 0.3 });
  const fino = useMouseFino();
  const reduzido = useReducedMotion();
  const [rodada, setRodada] = useState(0);
  const [mexida, setMexida] = useState(false);
  const itens = grupos.flatMap((g, grupo) => g.itens.map((item) => ({ item, grupo })));

  return (
    <div className="relative">
      <div ref={caixa} className="relative flex min-h-[320px] flex-wrap content-center items-center justify-center gap-3 overflow-hidden rounded-md bg-ceu p-5 md:min-h-[480px] md:gap-4 md:p-8">
        {itens.map(({ item, grupo }, i) => (
          <motion.button
            key={`${rodada}-${item}`}
            type="button"
            aria-pressed={grupo === atual}
            onClick={() => aoEscolher(grupo)}
            drag={fino ? true : "x"}
            dragConstraints={caixa}
            dragElastic={0.25}
            dragTransition={{ bounceStiffness: 280, bounceDamping: 14, power: 0.35 }}
            onDragStart={() => setMexida(true)}
            whileDrag={{ scale: 1.12, rotate: 0, zIndex: 10 }}
            whileHover={{ scale: 1.06 }}
            initial={reduzido ? false : { y: -420, rotate: i % 2 ? 40 : -40 }}
            animate={visivel ? { y: 0, rotate: ((i * 37) % 9) - 4 } : undefined}
            transition={{ type: "spring", stiffness: 130, damping: 13, delay: i * 0.045 }}
            className="relative cursor-grab select-none active:cursor-grabbing"
          >
            <Badge className={`h-11 rounded-md px-4 pt-1 text-base font-extrabold transition-colors md:h-13 md:text-xl ${grupo === atual ? "bg-refletivo text-foreground" : "bg-foreground text-white"}`}>
              {item}
            </Badge>
          </motion.button>
        ))}
      </div>
      {mexida && (
        <Button
          variant="outline"
          className="absolute right-3 bottom-3 z-20 h-10 pt-3 font-bold"
          onClick={() => {
            setRodada((r) => r + 1);
            setMexida(false);
          }}
        >
          Arrumar as skills
        </Button>
      )}
    </div>
  );
}

export function Habilidades() {
  const [area, setArea] = useState<string>("codigo");
  const [atual, setAtual] = useState(0);
  const lista = useRef<HTMLUListElement>(null);
  const { grupos } = AREAS.find((a) => a.id === area)!;

  // No celular o grupo fica abaixo da caixa: leva até ele depois de aberto, porque a altura mudando interrompe a rolagem
  const levar = useRef(false);
  const aoAbrir = (i: number) => {
    if (levar.current) lista.current?.children[i]?.scrollIntoView({ block: "start" });
    levar.current = false;
  };
  const mostrar = (i: number) => {
    levar.current = window.innerWidth < 1024;
    if (i === atual) aoAbrir(i);
    setAtual(i);
  };

  return (
    <section id="skills" className="faixa overflow-x-clip bg-secondary py-[clamp(56px,8vw,120px)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Titulo>Minhas skills</Titulo>
          <p className="mt-3 text-lg leading-snug">Toque em uma skill para ver onde eu já usei.</p>
        </div>
        <Tabs
          value={area}
          onValueChange={(v) => {
            setArea(v);
            setAtual(0);
          }}
        >
          <TabsList aria-label="Área das skills" className="h-auto! rounded-md bg-white p-1.5">
            {AREAS.map((a) => (
              <TabsTrigger key={a.id} value={a.id} className="h-12 px-5 text-lg font-extrabold data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none!">
                {area === a.id && <motion.span layoutId="aba" className="absolute inset-0 rounded-md bg-foreground" transition={{ type: "spring", stiffness: 320, damping: 27 }} />}
                <span className="relative pt-1">{a.nome}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <Surgir de="esquerda">
          <ul ref={lista} className="border-b-2 border-foreground">
            {grupos.map((g, i) => (
              <li key={g.nome} className="scroll-mt-20 border-t-2 border-foreground">
                <h3>
                  <button type="button" aria-expanded={i === atual} onClick={() => setAtual(i)} className="flex w-full cursor-pointer items-center gap-4 py-3.5 text-left">
                    <span className={`size-4 shrink-0 rounded-full transition-colors ${i === atual ? "bg-refletivo" : "bg-[#a9b3bc]"}`} aria-hidden="true" />
                    <span className="pt-1 text-[clamp(1.35rem,2.4vw,1.9rem)] leading-tight font-black tracking-tight">{g.nome}</span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {i === atual && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 220, damping: 30 }}
                      onAnimationComplete={() => i === atual && aoAbrir(i)}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 pl-8">
                        <p className="text-lg leading-snug">{g.serve}</p>
                        <p className="mt-3 font-bold">Onde usei</p>
                        <ul>
                          {g.onde.map((o) => (
                            <li key={o.texto} className="leading-snug">
                              {o.projeto ? (
                                <a {...linkDoProjeto(o.projeto)} className="group inline-flex min-h-11 items-center gap-2 font-extrabold underline decoration-refletivo decoration-3 underline-offset-4">
                                  {o.texto}
                                  <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </a>
                              ) : (
                                <span className="block py-2">{o.texto}</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
        </Surgir>
        <AnimatePresence mode="wait">
          <motion.div key={area} exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.16 }} className="max-lg:order-first">
            <Caixa grupos={grupos} atual={atual} aoEscolher={mostrar} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

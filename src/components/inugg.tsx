import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform, type PanInfo } from "motion/react";
import { useRef, useState } from "react";
import { Resumo } from "@/components/resumo";
import { Surgir, Titulo } from "@/components/surgir";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { INUGG } from "@/content/site";

const SUAVE = { stiffness: 110, damping: 18 };
const { modulos } = INUGG;

/** Projeto principal: as telas do sistema se levantam ao rolar, inclinam com o mouse e trocam ao arrastar. */
export function Inugg() {
  const palco = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const [sentido, setSentido] = useState(1);
  const { scrollYProgress } = useScroll({ target: palco, offset: ["start end", "center center"] });
  const chega = useSpring(scrollYProgress, SUAVE);
  const deita = useTransform(chega, [0, 0.85], [34, 0]);
  const mx = useSpring(0, SUAVE);
  const my = useSpring(0, SUAVE);
  const giraY = useTransform(mx, (v) => v * 7);
  const giraX = useTransform(() => deita.get() - my.get() * 5);

  const ir = (i: number) => {
    const destino = (i + modulos.length) % modulos.length;
    setSentido(i > atual ? 1 : -1);
    setAtual(destino);
  };
  const soltar = (_: unknown, { offset }: PanInfo) => {
    if (offset.x < -50) ir(atual + 1);
    if (offset.x > 50) ir(atual - 1);
  };
  const modulo = modulos[atual]!;

  return (
    <section id="inugg" className="faixa overflow-x-clip py-[clamp(64px,8vw,120px)]">
      <Titulo>INUGG</Titulo>
      <Surgir className="mt-5 flex flex-wrap items-end justify-between gap-6">
        <Resumo de={INUGG} className="max-w-[860px] flex-1 basis-[320px] text-lg" />
        <Button asChild size="lg" className="group h-12 px-5 pt-3 text-base font-extrabold">
          <a href={INUGG.site} target="_blank" rel="noopener">
            Abrir o site do INUGG
            <ArrowUpRight className="mb-1 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </Button>
      </Surgir>

      <Tabs value={modulo.id} onValueChange={(v) => ir(modulos.findIndex((m) => m.id === v))} className="mt-10 gap-0">
        <TabsList aria-label="Módulos do INUGG" className="grid h-auto! w-full min-[360px]:grid-cols-2 justify-start md:flex md:flex-wrap gap-1 rounded-b-none bg-foreground p-2">
          {modulos.map((m) => (
            <TabsTrigger
              key={m.id}
              value={m.id}
              className="h-11 flex-none justify-start px-3 text-[15px] font-extrabold text-white data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none! md:px-5 md:text-lg"
            >
              {m.id === modulo.id && <motion.span layoutId="modulo" className="absolute inset-0 rounded-sm bg-refletivo" transition={{ type: "spring", stiffness: 320, damping: 28 }} />}
              <span className="relative pt-1">{m.nome}</span>
            </TabsTrigger>
          ))}
        </TabsList>
        <div
          ref={palco}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
            my.set(((e.clientY - r.top) / r.height) * 2 - 1);
          }}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          className="overflow-hidden rounded-b-md bg-ceu px-[4%] pt-[4%] [perspective:1200px]"
        >
          <motion.div
            style={{ rotateX: giraX, rotateY: giraY, transformOrigin: "50% 100%" }}
            className="relative aspect-[4/3] overflow-hidden rounded-t-md border-x-4 border-t-4 border-foreground bg-white md:aspect-[2/1] md:border-x-8 md:border-t-8"
          >
            <AnimatePresence initial={false} custom={sentido}>
              <motion.img
                key={modulo.id}
                data-modulo={modulo.id}
                src={`/img/inugg-${modulo.id}.webp`}
                alt={modulo.alt}
                draggable={false}
                drag="x"
                dragSnapToOrigin
                dragElastic={0.6}
                onDragEnd={soltar}
                custom={sentido}
                variants={{ entra: (s: number) => ({ x: `${s * 100}%` }), fica: { x: 0 }, sai: (s: number) => ({ x: `${s * -100}%` }) }}
                initial="entra"
                animate="fica"
                exit="sai"
                transition={{ type: "spring", stiffness: 170, damping: 26 }}
                className="absolute inset-0 size-full cursor-grab touch-pan-y object-cover object-left-top active:cursor-grabbing md:data-[modulo=indicadores]:object-contain"
              />
            </AnimatePresence>
          </motion.div>
        </div>
        {modulos.map((m) => (
          <TabsContent key={m.id} value={m.id} className="mt-8 grid gap-x-16 gap-y-5 text-[17px] lg:min-h-[132px] lg:grid-cols-[5fr_7fr]">
            <motion.h3 initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-black tracking-tight text-balance">
              {m.texto}
            </motion.h3>
            <ul>
              {m.itens.map((item, i) => (
                <motion.li key={item} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }} className="border-t py-2.5 leading-snug first:border-t-0 first:pt-1">
                  {item}
                </motion.li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { useState } from "react";
import { AnimatedBackground } from "@/components/motion-primitives/animated-background";
import { DESLIZE, MARCA } from "@/components/segmentos";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TELAS } from "@/content/site";

const { modulos } = TELAS;

/** Telas reais do INUGG, por módulo. Trocam pelo nome ou arrastando. */
export function Telas() {
  const [atual, setAtual] = useState(0);
  const [sentido, setSentido] = useState(1);
  const modulo = modulos[atual]!;
  const ir = (i: number) => {
    setSentido(i > atual ? 1 : -1);
    setAtual((i + modulos.length) % modulos.length);
  };
  const soltar = (_: unknown, { offset }: PanInfo) => {
    if (offset.x < -50) ir(atual + 1);
    if (offset.x > 50) ir(atual - 1);
  };

  return (
    <Tabs value={modulo.id} onValueChange={(v) => ir(modulos.findIndex((m) => m.id === v))} className="gap-0 bg-trilho p-5 md:p-9">
      <TabsList aria-label="Telas do INUGG" className="flex h-auto! w-full flex-wrap justify-start gap-1 bg-transparent p-0">
        <AnimatedBackground value={modulo.id} className={MARCA} transition={DESLIZE}>
          {modulos.map((m) => (
            <TabsTrigger
              key={m.id}
              value={m.id}
              data-id={m.id}
              className="h-11 flex-none cursor-pointer px-3 text-[15px] font-semibold text-foreground hover:bg-background data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none!"
            >
              {m.nome}
            </TabsTrigger>
          ))}
        </AnimatedBackground>
      </TabsList>
      <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-lg bg-white">
        <AnimatePresence initial={false} custom={sentido}>
          <motion.img
            key={modulo.id}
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
            transition={{ type: "spring", stiffness: 210, damping: 30 }}
            className="absolute inset-0 size-full cursor-grab touch-pan-y object-cover object-left-top active:cursor-grabbing"
          />
        </AnimatePresence>
      </div>
      {modulos.map((m) => (
        <TabsContent key={m.id} value={m.id} className="mt-5 leading-snug lg:min-h-[132px]">
          <p className="text-lg leading-snug font-semibold text-balance">{m.texto}</p>
          <ul className="mt-2 grid gap-1 text-muted-foreground">
            {m.itens.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </TabsContent>
      ))}
    </Tabs>
  );
}

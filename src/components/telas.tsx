import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { useState } from "react";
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
    <Tabs value={modulo.id} onValueChange={(v) => ir(modulos.findIndex((m) => m.id === v))} className="mt-10 gap-0">
      <TabsList aria-label="Telas do INUGG" className="flex h-auto! w-full flex-wrap justify-start gap-x-1 gap-y-0 bg-transparent p-0">
        {modulos.map((m) => (
          <TabsTrigger key={m.id} value={m.id} className="h-11 flex-none px-3 text-[15px] font-semibold text-foreground data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none!">
            {m.id === modulo.id && <motion.span layoutId="modulo" className="absolute inset-0 rounded-md bg-foreground" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
            <span className="relative">{m.nome}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-lg border bg-white md:aspect-[2/1]">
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
            transition={{ type: "spring", stiffness: 210, damping: 30 }}
            className="absolute inset-0 size-full cursor-grab touch-pan-y object-cover object-left-top active:cursor-grabbing md:data-[modulo=indicadores]:object-contain"
          />
        </AnimatePresence>
      </div>
      {modulos.map((m) => (
        <TabsContent key={m.id} value={m.id} className="mt-5 grid gap-x-10 gap-y-3 text-[17px] leading-snug lg:min-h-[108px] lg:grid-cols-[4fr_5fr]">
          <p className="text-xl leading-snug font-semibold text-balance">{m.texto}</p>
          <ul className="grid gap-1.5">
            {m.itens.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </TabsContent>
      ))}
    </Tabs>
  );
}

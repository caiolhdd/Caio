import { AnimatePresence, motion, useInView, useReducedMotion, type PanInfo } from "motion/react";
import { useRef, useState } from "react";
import { Surgir } from "@/components/surgir";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AREAS } from "@/content/site";
import { useMouseFino } from "@/hooks/use-mouse-fino";

type IdDaArea = (typeof AREAS)[number]["id"];

/** As etiquetas caem na caixa e podem ser jogadas de um lado para o outro. */
function Caixa({ itens }: { itens: readonly string[] }) {
  const caixa = useRef<HTMLDivElement>(null);
  // Quem é observado é a caixa: antes de cair, a etiqueta está recortada fora dela
  const visivel = useInView(caixa, { once: true, amount: 0.3 });
  const fino = useMouseFino();
  const reduzido = useReducedMotion();
  const [rodada, setRodada] = useState(0);
  const [mexida, setMexida] = useState(false);

  return (
    <div className="relative">
      <div ref={caixa} className="relative flex min-h-[340px] flex-wrap content-center items-center justify-center gap-3 overflow-hidden rounded-md bg-ceu p-5 md:min-h-[420px] md:gap-4 md:p-8">
        {itens.map((item, i) => (
          <motion.div
            key={`${rodada}-${item}`}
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
            <Badge className={`h-11 rounded-md px-4 pt-1 text-base font-extrabold md:h-13 md:text-xl ${i % 4 === 1 ? "bg-refletivo text-foreground" : i % 4 === 3 ? "bg-white text-foreground" : ""}`}>
              {item}
            </Badge>
          </motion.div>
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
          Arrumar
        </Button>
      )}
    </div>
  );
}

export function Habilidades() {
  const [area, setArea] = useState<IdDaArea>("codigo");

  // Deslizar o texto para o lado troca de aba
  const deslizar = (_: unknown, { offset }: PanInfo) => {
    if (offset.x < -60) setArea("campo");
    if (offset.x > 60) setArea("codigo");
  };

  return (
    <section className="faixa overflow-x-clip py-[clamp(56px,8vw,120px)]">
      <Tabs value={area} onValueChange={(v) => setArea(v as IdDaArea)} className="grid items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <Surgir de="esquerda">
          <TabsList className="h-auto! rounded-md p-1.5">
            {AREAS.map((a) => (
              <TabsTrigger key={a.id} value={a.id} className="h-12 px-5 text-lg font-extrabold data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none!">
                {area === a.id && <motion.span layoutId="aba" className="absolute inset-0 rounded-md bg-foreground" transition={{ type: "spring", stiffness: 320, damping: 27 }} />}
                <span className="relative pt-1">{a.nome}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          {AREAS.map((a) => (
            <TabsContent key={a.id} value={a.id} className="mt-8">
              <motion.p
                drag="x"
                dragSnapToOrigin
                dragElastic={0.5}
                onDragEnd={deslizar}
                initial={{ opacity: 0, x: a.id === "codigo" ? -70 : 70 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: "spring", stiffness: 160, damping: 20 }}
                className="cursor-grab text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.25] font-bold text-pretty select-none active:cursor-grabbing"
              >
                {a.resumo}
              </motion.p>
            </TabsContent>
          ))}
        </Surgir>
        <AnimatePresence mode="wait">
          {AREAS.filter((a) => a.id === area).map((a) => (
            <motion.div key={a.id} exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.16 }}>
              <Caixa itens={a.itens} />
            </motion.div>
          ))}
        </AnimatePresence>
      </Tabs>
    </section>
  );
}

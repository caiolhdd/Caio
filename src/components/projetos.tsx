import { ArrowUpRight } from "lucide-react";
import { motion, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Cancela, moverHaste } from "@/components/cancela";
import { Surgir, Titulo } from "@/components/surgir";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PROJETOS, type Projeto } from "@/content/site";

/** Projeto sem foto: a cancela desenhada abre e fecha enquanto está à vista. */
function CancelaEmCena() {
  const ref = useRef<HTMLDivElement>(null);
  const visivel = useInView(ref);
  const angulo = useMotionValue(0);

  useEffect(() => {
    if (!visivel) return;
    let abrir = true;
    moverHaste(angulo, abrir);
    const relogio = setInterval(() => {
      abrir = !abrir;
      moverHaste(angulo, abrir);
    }, 2600);
    return () => clearInterval(relogio);
  }, [visivel, angulo]);

  return (
    <div ref={ref} className="relative size-full overflow-hidden bg-ceu">
      <div className="absolute inset-x-0 bottom-0 h-14 border-t-8 border-[#b9c1c8] bg-asfalto">
        <div className="pontilhado mt-5 h-1" />
      </div>
      <Cancela angulo={angulo} className="absolute right-[10%] bottom-12 w-[84px]" classeDaHaste="text-[11px] max-w-[340px]" />
    </div>
  );
}

const INGRESSO = "M0 10Q0 0 10 0h200a14 14 0 0 0 28 0h52q10 0 10 10v110q0 10-10 10h-52a14 14 0 0 0-28 0H10q-10 0-10-10z";

/** IngressoSwap: dois ingressos trocam de lugar sem parar. */
function IngressosEmCena() {
  const reduzido = useReducedMotion();
  const troca = { duration: 4.4, repeat: Infinity, ease: "easeInOut" as const, times: [0, 0.18, 0.5, 0.68, 1] };
  return (
    <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="size-full bg-ceu" aria-hidden="true">
      {[
        { cor: "#ff5426", tinta: "#10161d", x: 170, y: 90, dx: 160, dy: 140 },
        { cor: "#ffffff", tinta: "#10161d", x: 330, y: 230, dx: -160, dy: -140 },
      ].map(({ cor, tinta, x, y, dx, dy }) => (
        <g key={cor} transform={`translate(${x} ${y})`}>
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={reduzido ? undefined : { x: [0, 0, dx, dx, 0], y: [0, 0, dy, dy, 0], rotate: [-7, -7, 7, 7, -7] }}
            transition={troca}
          >
            <path d={INGRESSO} fill="#0002" transform="translate(7 9)" />
            <path d={INGRESSO} fill={cor} />
            <path d="M224 20v90" stroke={tinta} strokeWidth="3" strokeDasharray="7 8" />
            <path d="M24 34h120M24 58h160M24 96h70" stroke={tinta} strokeWidth="10" />
            <path d="M246 24v82M256 24v82M263 24v82M275 24v82M282 24v82" stroke={tinta} strokeWidth="4" />
          </motion.g>
        </g>
      ))}
    </svg>
  );
}

function Fotos({ projeto }: { projeto: Projeto }) {
  if (projeto.arte === "cancela") return <CancelaEmCena />;
  if (projeto.arte === "ingressos") return <IngressosEmCena />;
  const tres = projeto.fotos.length === 3;
  return (
    <div className="grid size-full grid-cols-2 grid-rows-2 gap-1.5 bg-asfalto">
      {projeto.fotos.map((f, i) => (
        <div key={f.src} className={`overflow-hidden ${i === 0 || !tres ? "row-span-2" : ""}`}>
          {/* data-foto: desliza dentro da moldura conforme o carrossel anda */}
          <img data-foto src={f.src} alt={f.alt} draggable={false} className="h-full w-full scale-[1.18] object-cover will-change-transform" />
        </div>
      ))}
    </div>
  );
}

function Detalhes({ projeto }: { projeto: Projeto }) {
  return (
    <DialogContent className="max-h-[88svh] overflow-y-auto rounded-md p-6 sm:max-w-2xl md:p-9">
      <DialogHeader className="text-left">
        <DialogTitle className="text-4xl font-black tracking-tight">{projeto.cliente}</DialogTitle>
        <DialogDescription className="text-lg font-semibold">{projeto.tipo}</DialogDescription>
        <p className="text-muted-foreground">{projeto.origem}</p>
      </DialogHeader>
      {projeto.blocos.map((b) => (
        <div key={b.titulo}>
          <h4 className="font-extrabold">{b.titulo}</h4>
          <p className="mt-1">{b.texto}</p>
        </div>
      ))}
      <div>
        <h4 className="mb-2 font-extrabold">{projeto.lista.titulo}</h4>
        <ul>
          {projeto.lista.itens.map((c, i) => (
            <motion.li
              key={c}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 21, delay: 0.2 + i * 0.07 }}
              className="flex gap-3 border-t py-2.5 leading-snug"
            >
              <svg viewBox="0 0 24 24" className="size-6 shrink-0 rounded-sm bg-led" aria-hidden="true">
                <motion.path
                  d="M5 12.5l4.5 4.5L19 7.5"
                  fill="none"
                  stroke="#10161d"
                  strokeWidth="3.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.3, delay: 0.38 + i * 0.07 }}
                />
              </svg>
              {c}
            </motion.li>
          ))}
        </ul>
      </div>
    </DialogContent>
  );
}

export function Projetos() {
  const [api, setApi] = useState<CarouselApi>();
  const [atual, setAtual] = useState(0);

  const deslizarFotos = useCallback((a: NonNullable<CarouselApi>) => {
    const progresso = a.scrollProgress();
    const paradas = a.scrollSnapList();
    a.slideNodes().forEach((slide, i) => {
      const desvio = Math.max(-1, Math.min(1, ((paradas[i] ?? 0) - progresso) * (paradas.length - 1)));
      slide.style.setProperty("--desvio", String(desvio));
      for (const foto of slide.querySelectorAll<HTMLElement>("[data-foto]")) foto.style.translate = `${desvio * -8}% 0`;
    });
  }, []);

  useEffect(() => {
    if (!api) return;
    const marcar = () => setAtual(api.selectedScrollSnap());
    deslizarFotos(api);
    api.on("scroll", deslizarFotos).on("reInit", deslizarFotos).on("select", marcar);
    return () => {
      api.off("scroll", deslizarFotos).off("reInit", deslizarFotos).off("select", marcar);
    };
  }, [api, deslizarFotos]);

  return (
    <section id="projetos" className="overflow-x-clip bg-asfalto py-[clamp(64px,8vw,120px)] text-white">
      <Carousel setApi={setApi} opts={{ align: "center", containScroll: false }} aria-label="Projetos">
        <div className="faixa flex flex-wrap items-end justify-between gap-6">
          <div>
            <Titulo>Projetos</Titulo>
            <p className="mt-3 text-[#c5ced6]">Arraste para o lado.</p>
          </div>
          <div className="flex gap-2 text-foreground">
            <CarouselPrevious className="static size-12 translate-y-0 rounded-md" />
            <CarouselNext className="static size-12 translate-y-0 rounded-md" />
          </div>
        </div>
        <Surgir de="direita" className="mt-10">
          <CarouselContent className="cursor-grab active:cursor-grabbing">
            {PROJETOS.map((p) => (
              <CarouselItem key={p.id} className="basis-[88%] sm:basis-[76%] lg:basis-[min(66%,960px)]">
                <Dialog>
                  <Card className="h-full gap-0 overflow-hidden rounded-md border-0 py-0 shadow-none [transform:scale(calc(1-max(var(--desvio,0),-1*var(--desvio,0))*0.08))_rotate(calc(var(--desvio,0)*2deg))]">
                    <div className="aspect-[4/3] md:aspect-[16/9]">
                      <Fotos projeto={p} />
                    </div>
                    <CardHeader className="px-5 pt-6 md:px-8">
                      <CardTitle className="text-[clamp(1.9rem,4vw,3rem)] leading-none font-black tracking-tight">{p.cliente}</CardTitle>
                      <CardDescription className="text-lg leading-snug font-semibold">{p.tipo}</CardDescription>
                      <p className="text-muted-foreground">{p.origem}</p>
                    </CardHeader>
                    <CardFooter className="mt-auto px-5 pt-5 pb-6 md:px-8">
                      <DialogTrigger asChild>
                        <Button size="lg" className="group h-12 px-5 pt-3 text-base font-extrabold">
                          Ver o projeto
                          <ArrowUpRight className="mb-1 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </Button>
                      </DialogTrigger>
                    </CardFooter>
                  </Card>
                  <Detalhes projeto={p} />
                </Dialog>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Surgir>
        <div className="mt-8 flex justify-center">
          {PROJETOS.map((p, i) => (
            <button key={p.id} type="button" aria-label={`Ir para ${p.cliente}`} aria-current={i === atual ? "true" : undefined} onClick={() => api?.scrollTo(i)} className="grid h-11 cursor-pointer place-items-center px-1.5">
              <motion.span animate={{ width: i === atual ? 56 : 18, backgroundColor: i === atual ? "#ff5426" : "#ffffff" }} className="block h-2 rounded-sm" />
            </button>
          ))}
        </div>
      </Carousel>
    </section>
  );
}

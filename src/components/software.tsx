import { ArrowUpRight, Wrench } from "lucide-react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { Surgir, Titulo } from "@/components/surgir";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ESTOQUE, INGRESSOSWAP } from "@/content/site";
import { useMouseFino } from "@/hooks/use-mouse-fino";

function Tecnologias({ nomes }: { nomes: readonly string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias">
      {nomes.map((n) => (
        <li key={n}>
          <Badge className="h-8 rounded-sm bg-[#dbe1e6] px-2.5 pt-1 text-[15px] font-bold text-foreground">{n}</Badge>
        </li>
      ))}
    </ul>
  );
}

function Nome({ children }: { children: ReactNode }) {
  return <h3 className="text-[clamp(1.9rem,4vw,3rem)] leading-none font-black tracking-tight">{children}</h3>;
}

function Fora({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Button asChild size="lg" className="group mt-7 h-12 px-5 pt-3 text-base font-extrabold">
      <a href={href} target="_blank" rel="noopener">
        {children}
        <ArrowUpRight className="mb-1 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
      </a>
    </Button>
  );
}

type Registro = { id: number; saiu: boolean };

/** A ferramenta é arrastada (ou enviada pelo botão) entre o estoque e o técnico, e cada passagem fica anotada. */
function Estoque() {
  const trilho = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const fino = useMouseFino();
  const [comTecnico, setComTecnico] = useState(false);
  const [registros, setRegistros] = useState<Registro[]>([]);

  const levar = (saiu: boolean) => {
    if (saiu === comTecnico) return;
    setComTecnico(saiu);
    setRegistros((r) => [{ id: (r[0]?.id ?? 0) + 1, saiu }, ...r].slice(0, 3));
  };

  return (
    <article className="flex flex-col">
      <div className="rounded-md bg-secondary p-5 md:p-7">
        <div className="flex justify-between font-extrabold">
          <span>Estoque</span>
          <span>Técnico</span>
        </div>
        <div ref={trilho} className={`mt-2 flex h-20 rounded-md bg-white p-2 ${comTecnico ? "justify-end" : "justify-start"}`}>
          <motion.button
            type="button"
            layout
            drag="x"
            dragConstraints={trilho}
            dragElastic={0.05}
            dragMomentum={false}
            dragSnapToOrigin
            onDragEnd={(_, { offset }) => {
              const meio = (trilho.current?.offsetWidth ?? 0) / 3;
              if (offset.x > meio) levar(true);
              if (offset.x < -meio) levar(false);
            }}
            onTap={() => levar(!comTecnico)}
            whileHover={{ rotate: comTecnico ? 12 : -12 }}
            whileDrag={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            style={{ x }}
            aria-label={comTecnico ? "Devolver a ferramenta ao estoque" : "Entregar a ferramenta ao técnico"}
            className="grid size-16 cursor-grab touch-pan-y place-items-center rounded-md bg-refletivo active:cursor-grabbing"
          >
            <Wrench className="size-8" />
          </motion.button>
        </div>
        <div className="mt-4 h-[132px] overflow-hidden" aria-live="polite">
          {registros.length === 0 && <p className="text-muted-foreground">{fino ? "Arraste" : "Toque"} a ferramenta para registrar a saída.</p>}
          <ul>
            <AnimatePresence initial={false}>
              {registros.map((r) => (
                <motion.li key={r.id} layout initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="border-b border-[#b9c4ce] py-2 leading-snug">
                  <strong className="font-black">{r.saiu ? "Saída" : "Devolução"}</strong> registrada
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
      <Surgir className="mt-7">
        <Nome>{ESTOQUE.nome}</Nome>
        <p className="mt-4 text-lg leading-snug">{ESTOQUE.resumo}</p>
      </Surgir>
    </article>
  );
}

const INGRESSO = "M0 10Q0 0 10 0h200a14 14 0 0 0 28 0h52q10 0 10 10v110q0 10-10 10h-52a14 14 0 0 0-28 0H10q-10 0-10-10z";

/** IngressoSwap: dois ingressos trocam de lugar sem parar. */
function IngressosEmCena() {
  const ref = useRef<SVGSVGElement>(null);
  const reduzido = useReducedMotion();
  const parado = !useInView(ref) || reduzido;
  const troca = { duration: 4.4, repeat: Infinity, ease: "easeInOut" as const, times: [0, 0.18, 0.5, 0.68, 1] };
  return (
    <svg ref={ref} viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="size-full bg-ceu" aria-hidden="true">
      {[
        { cor: "#ff5426", tinta: "#10161d", x: 170, y: 90, dx: 160, dy: 140 },
        { cor: "#ffffff", tinta: "#10161d", x: 330, y: 230, dx: -160, dy: -140 },
      ].map(({ cor, tinta, x, y, dx, dy }) => (
        <g key={cor} transform={`translate(${x} ${y})`}>
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={parado ? undefined : { x: [0, 0, dx, dx, 0], y: [0, 0, dy, dy, 0], rotate: [-7, -7, 7, 7, -7] }}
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

function IngressoSwap() {
  return (
    <article className="flex flex-col">
      <div className="h-[290px] overflow-hidden rounded-md md:h-[318px]">
        <IngressosEmCena />
      </div>
      <Surgir className="mt-7">
        <Nome>{INGRESSOSWAP.nome}</Nome>
        <p className="mt-4 text-lg leading-snug">{INGRESSOSWAP.resumo}</p>
        <p className="mt-2 text-muted-foreground">{INGRESSOSWAP.origem}</p>
        <Tecnologias nomes={INGRESSOSWAP.tecnologias} />
        <Fora href={INGRESSOSWAP.repositorio}>Ver no GitHub</Fora>
      </Surgir>
    </article>
  );
}

export function Software() {
  return (
    <section className="faixa overflow-x-clip py-[clamp(72px,9vw,140px)]">
      <Titulo>Outros projetos</Titulo>
      <div className="mt-12 grid gap-16 lg:grid-cols-2 lg:gap-14">
        <Estoque />
        <IngressoSwap />
      </div>
    </section>
  );
}

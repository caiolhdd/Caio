import { cn } from "cn";
import { Play } from "lucide-react";
import { motion, motionValue, useInView, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { type RefObject, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useMouseFino } from "@/hooks/use-mouse-fino";

type Casa = [coluna: number, linha: number];

export type No = {
  id: string;
  /** Início e fim são arredondados, decisão é losango, o resto é etapa. */
  tipo?: "inicio" | "decisao";
  texto: string;
  nota?: string;
  /** Casa na grade larga (computador) e na alta (celular). */
  largo: Casa;
  alto: Casa;
};

export type DesenhoDeFluxo = {
  largo: { colunas: number; linhas: number };
  alto: { colunas: number; linhas: number };
  nos: No[];
  setas: [de: string, para: string, rotulo?: string][];
  /** Situações que podem ser percorridas, passo a passo. */
  caminhos: { nome: string; nos: string[] }[];
};

const PASSO_MS = 620;
const LINHA = 120;
const RAIO = 10;

type Ponto = { x: number; y: number };
type Caixa = Ponto & { w: number; h: number; dx: MotionValue<number>; dy: MotionValue<number> };

/** Linha em ângulo reto com cantos arredondados, saindo do lado que aponta para o destino. */
function tracar(a: Caixa, b: Caixa): { d: string; meio: Ponto } {
  const de = { x: a.x + a.dx.get(), y: a.y + a.dy.get() };
  const ate = { x: b.x + b.dx.get(), y: b.y + b.dy.get() };
  const deitada = Math.abs(ate.x - de.x) - (a.w + b.w) / 2 > Math.min(8, Math.abs(ate.y - de.y) - (a.h + b.h) / 2);
  const [p, q] = deitada ? (["x", "y"] as const) : (["y", "x"] as const);
  const [ta, tb] = deitada ? [a.w / 2, b.w / 2] : [a.h / 2, b.h / 2];
  const s = Math.sign(ate[p] - de[p]) || 1;
  const p1 = de[p] + s * ta;
  const p2 = ate[p] - s * (tb + 3);
  const q1 = de[q];
  const q2 = ate[q];
  const m = (p1 + p2) / 2;
  const v = Math.sign(q2 - q1);
  const r = Math.min(RAIO, Math.abs(q2 - q1) / 2, Math.abs(p2 - p1) / 2);
  const pt = (pp: number, qq: number) => (deitada ? `${pp} ${qq}` : `${qq} ${pp}`);
  const d =
    Math.abs(q2 - q1) < 1
      ? `M${pt(p1, q1)}L${pt(p2, q2)}`
      : `M${pt(p1, q1)}L${pt(m - s * r, q1)}Q${pt(m, q1)} ${pt(m, q1 + v * r)}L${pt(m, q2 - v * r)}Q${pt(m, q2)} ${pt(m + s * r, q2)}L${pt(p2, q2)}`;
  const mq = (q1 + q2) / 2;
  return { d, meio: deitada ? { x: m, y: mq } : { x: mq, y: m } };
}

function Seta({ a, b, rotulo, acesa, id }: { a: Caixa; b: Caixa; rotulo?: string; acesa: boolean; id: string }) {
  const d = useTransform(() => tracar(a, b).d);
  const mx = useTransform(() => tracar(a, b).meio.x);
  const my = useTransform(() => tracar(a, b).meio.y);
  const ry = useTransform(my, (v) => v - 12);
  const rx = useTransform(mx, (v) => v - 19);
  return (
    <g>
      <motion.path d={d} fill="none" className="stroke-[#a3ada8]" strokeWidth="1.5" markerEnd={`url(#${id}-apagada)`} />
      <motion.path
        d={d}
        fill="none"
        className="stroke-verde"
        strokeWidth="2.5"
        markerEnd={acesa ? `url(#${id}-acesa)` : undefined}
        initial={false}
        animate={{ pathLength: acesa ? 1 : 0, opacity: acesa ? 1 : 0 }}
        transition={{ duration: acesa ? 0.45 : 0.15 }}
      />
      {rotulo && (
        <>
          <motion.rect x={rx} y={ry} width="38" height="24" rx="6" className="fill-secondary" />
          <motion.text x={mx} y={my} dy="0.36em" textAnchor="middle" className={cn("text-[14px] font-semibold", acesa ? "fill-verde" : "fill-muted-foreground")}>
            {rotulo}
          </motion.text>
        </>
      )}
    </g>
  );
}

type Estado = "apagado" | "aceso" | "atual";

function Etapa({ no, caixa, estado, arrasta, limites }: { no: No; caixa: Caixa; estado: Estado; arrasta: boolean; limites: RefObject<HTMLDivElement | null> }) {
  const losango = no.tipo === "decisao";
  return (
    <motion.div
      drag={arrasta}
      dragConstraints={limites}
      dragElastic={0.1}
      dragMomentum={false}
      whileHover={arrasta ? { scale: 1.03 } : undefined}
      whileDrag={{ scale: 1.06, zIndex: 5 }}
      style={{ left: caixa.x - caixa.w / 2, top: caixa.y - caixa.h / 2, width: caixa.w, height: caixa.h, x: caixa.dx, y: caixa.dy }}
      className={cn(
        "absolute flex flex-col items-center justify-center px-2 text-center text-[15px] leading-[1.2] font-semibold transition-colors duration-300 select-none",
        arrasta && "cursor-grab active:cursor-grabbing",
        estado === "atual" && "text-white",
        !losango && "border-[1.5px] bg-white",
        !losango && (no.tipo === "inicio" ? "rounded-[28px]" : "rounded-md"),
        !losango && estado === "apagado" && "border-[#bcc5c0]",
        !losango && estado === "aceso" && "border-verde bg-accent",
        !losango && estado === "atual" && "border-verde bg-verde",
      )}
    >
      {losango && (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
          <path
            d="M50 1 99 50 50 99 1 50Z"
            vectorEffect="non-scaling-stroke"
            strokeWidth="1.5"
            strokeLinejoin="round"
            className={cn("transition-colors duration-300", estado === "apagado" ? "fill-white stroke-[#bcc5c0]" : estado === "aceso" ? "fill-accent stroke-verde" : "fill-verde stroke-verde")}
          />
        </svg>
      )}
      <span className={cn("relative", losango && "max-w-[94px]")}>{no.texto}</span>
      {no.nota && <span className={cn("relative mt-0.5 text-[13px] leading-tight font-normal", estado === "atual" ? "text-white" : "text-muted-foreground")}>{no.nota}</span>}
    </motion.div>
  );
}

/** Fluxograma que se percorre: cada situação acende o caminho, e as etapas podem ser arrastadas com o mouse. */
export function Fluxo({ id, desenho, titulo }: { id: string; desenho: DesenhoDeFluxo; titulo: string }) {
  const area = useRef<HTMLDivElement>(null);
  const [largura, setLargura] = useState(0);
  const [caminho, setCaminho] = useState(0);
  const [passo, setPasso] = useState(-1);
  const [rodada, setRodada] = useState(0);
  const visto = useInView(area, { once: true, amount: 0.45 });
  const reduzido = useReducedMotion();
  const arrasta = useMouseFino();

  useLayoutEffect(() => {
    const el = area.current!;
    const medir = () => setLargura(el.clientWidth);
    medir();
    const o = new ResizeObserver(medir);
    o.observe(el);
    return () => o.disconnect();
  }, []);

  const nosDoCaminho = desenho.caminhos[caminho]!.nos;
  const total = nosDoCaminho.length;

  // Anda sozinho uma vez, quando aparece; depois só quando pedirem
  useEffect(() => {
    if (!visto) return;
    if (reduzido) {
      setPasso(total);
      return;
    }
    setPasso(0);
    let i = 0;
    const relogio = setInterval(() => {
      i += 1;
      setPasso(i);
      if (i >= total) clearInterval(relogio);
    }, PASSO_MS);
    return () => clearInterval(relogio);
  }, [visto, caminho, rodada, total, reduzido]);

  const largo = largura >= desenho.largo.colunas * 168;
  const grade = largo ? desenho.largo : desenho.alto;
  const altura = grade.linhas * LINHA;
  const coluna = largura / grade.colunas;

  const estadoDe = (no: string): Estado => {
    const i = nosDoCaminho.indexOf(no);
    if (i < 0 || i > passo) return "apagado";
    return i === passo || (passo >= total && i === total - 1) ? "atual" : "aceso";
  };
  const acesa = (de: string, para: string) => {
    const i = nosDoCaminho.indexOf(para);
    return i > 0 && nosDoCaminho[i - 1] === de && i <= passo;
  };

  // Quanto cada etapa foi arrastada; as setas acompanham os mesmos valores
  const deslocamentos = useMemo(() => new Map(desenho.nos.map((n) => [n.id, { dx: motionValue(0), dy: motionValue(0) }])), [desenho]);
  const caixas = new Map(
    desenho.nos.map((no) => {
      const [c, l] = largo ? no.largo : no.alto;
      const losango = no.tipo === "decisao";
      const w = Math.min(losango ? 164 : 184, coluna - (largo ? 34 : 14), largura);
      return [no.id, { x: (c + 0.5) * coluna, y: (l + 0.5) * LINHA, w, h: losango ? 92 : 74, ...deslocamentos.get(no.id)! }] as const;
    }),
  );
  // Trocar entre a grade larga e a alta devolve as etapas ao lugar
  useEffect(() => {
    for (const { dx, dy } of deslocamentos.values()) {
      dx.set(0);
      dy.set(0);
    }
  }, [largo, deslocamentos]);

  return (
    <figure className="rounded-lg bg-secondary p-3 md:p-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label={`Situações: ${titulo}`}>
        {desenho.caminhos.map((c, i) => (
          <button
            key={c.nome}
            type="button"
            aria-pressed={i === caminho}
            onClick={() => {
              setCaminho(i);
              setRodada((r) => r + 1);
            }}
            className={cn(
              "relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-3.5 text-left text-[15px] leading-tight font-semibold transition-colors",
              i === caminho ? "text-white" : "bg-white hover:bg-accent",
            )}
          >
            {i === caminho && <motion.span layoutId={`caminho-${id}`} className="absolute inset-0 rounded-md bg-foreground" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
            <Play className="relative size-3.5 shrink-0 fill-current" aria-hidden="true" />
            <span className="relative">{c.nome}</span>
          </button>
        ))}
      </div>
      <div ref={area} className="relative mt-3" style={{ height: altura }} aria-hidden="true">
        {largura > 0 && (
          <>
            <svg width={largura} height={altura} className="absolute inset-0 overflow-visible">
              <defs>
                {(["apagada", "acesa"] as const).map((m) => (
                  <marker key={m} id={`${id}-${m}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
                    <path d="M0 0 10 5 0 10Z" className={m === "acesa" ? "fill-verde" : "fill-[#a3ada8]"} />
                  </marker>
                ))}
              </defs>
              {desenho.setas.map(([de, para, rotulo]) => (
                <Seta key={`${de}-${para}`} id={id} a={caixas.get(de)!} b={caixas.get(para)!} rotulo={rotulo} acesa={acesa(de, para)} />
              ))}
            </svg>
            {desenho.nos.map((no) => (
              <Etapa key={`${no.id}-${largo}`} no={no} caixa={caixas.get(no.id)!} estado={estadoDe(no.id)} arrasta={arrasta} limites={area} />
            ))}
          </>
        )}
      </div>
      <figcaption className="sr-only" aria-live="polite">
        {desenho.caminhos[caminho]!.nome}: {nosDoCaminho.map((n) => desenho.nos.find((x) => x.id === n)!.texto).join(", depois ")}.
      </figcaption>
    </figure>
  );
}

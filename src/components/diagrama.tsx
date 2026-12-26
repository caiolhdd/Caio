import "@xyflow/react/dist/base.css";
import { EdgeLabelRenderer, getSmoothStepPath, Handle, Position, ReactFlow, useInternalNode, useNodesState, type Edge, type EdgeProps, type InternalNode, type Node, type NodeProps } from "@xyflow/react";
import { cn } from "cn";
import { motion } from "motion/react";
import { useLayoutEffect, useMemo } from "react";
import { LINHA, type DesenhoDeFluxo, type No } from "@/components/fluxo";
import { useMouseFino } from "@/hooks/use-mouse-fino";

type Estado = "apagado" | "aceso" | "atual";
type NoEtapa = Node<{ no: No; estado: Estado }, "etapa">;
type ArestaCaminho = Edge<{ acesa: boolean; rotulo?: string }, "caminho">;

function Etapa({ data: { no, estado }, draggable, dragging }: NodeProps<NoEtapa>) {
  const losango = no.tipo === "decisao";
  return (
    <div
      className={cn(
        "relative flex size-full flex-col items-center justify-center px-2 text-center text-[15px] leading-[1.2] font-semibold transition-[color,background-color,border-color,box-shadow] duration-300 select-none",
        draggable && "cursor-grab",
        dragging && "cursor-grabbing",
        estado === "atual" && "text-white",
        !losango && "border-[1.5px] bg-background",
        !losango && (no.tipo === "inicio" ? "rounded-[26px]" : "rounded-md"),
        !losango && dragging && "shadow-lg",
        !losango && estado === "apagado" && "border-fio",
        !losango && estado === "aceso" && "border-azul bg-accent",
        !losango && estado === "atual" && "border-azul bg-azul",
      )}
    >
      <Handle type="target" position={Position.Left} isConnectable={false} className="pointer-events-none opacity-0" />
      <Handle type="source" position={Position.Right} isConnectable={false} className="pointer-events-none opacity-0" />
      {losango && (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
          <path
            d="M50 1 99 50 50 99 1 50Z"
            vectorEffect="non-scaling-stroke"
            strokeWidth="1.5"
            strokeLinejoin="round"
            className={cn("transition-colors duration-300", estado === "apagado" ? "fill-background stroke-fio" : estado === "aceso" ? "fill-accent stroke-azul" : "fill-azul stroke-azul")}
          />
        </svg>
      )}
      <span className={cn("relative", losango && "max-w-[94px]")}>{no.texto}</span>
      {no.nota && <span className={cn("relative mt-0.5 text-[13px] leading-tight font-medium", estado === "atual" ? "text-white" : "text-muted-foreground")}>{no.nota}</span>}
    </div>
  );
}

/** De que lado a seta sai e chega, conforme onde as duas etapas estão agora. */
function pontas(a: InternalNode, b: InternalNode) {
  const caixa = (n: InternalNode) => {
    const w = n.measured.width ?? 0;
    const h = n.measured.height ?? 0;
    return { x: n.internals.positionAbsolute.x + w / 2, y: n.internals.positionAbsolute.y + h / 2, w, h };
  };
  const de = caixa(a);
  const ate = caixa(b);
  const vaoX = Math.abs(ate.x - de.x) - (de.w + ate.w) / 2;
  const vaoY = Math.abs(ate.y - de.y) - (de.h + ate.h) / 2;
  if (vaoX > Math.min(8, vaoY)) {
    const s = Math.sign(ate.x - de.x) || 1;
    return {
      sourceX: de.x + (s * de.w) / 2,
      sourceY: de.y,
      sourcePosition: s > 0 ? Position.Right : Position.Left,
      targetX: ate.x - s * (ate.w / 2 + 3),
      targetY: ate.y,
      targetPosition: s > 0 ? Position.Left : Position.Right,
    };
  }
  const s = Math.sign(ate.y - de.y) || 1;
  return {
    sourceX: de.x,
    sourceY: de.y + (s * de.h) / 2,
    sourcePosition: s > 0 ? Position.Bottom : Position.Top,
    targetX: ate.x,
    targetY: ate.y - s * (ate.h / 2 + 3),
    targetPosition: s > 0 ? Position.Top : Position.Bottom,
  };
}

function Caminho({ id, source, target, data }: EdgeProps<ArestaCaminho>) {
  const a = useInternalNode(source);
  const b = useInternalNode(target);
  if (!a || !b) return null;
  const p = pontas(a, b);
  const [d, x, y] = getSmoothStepPath({ ...p, borderRadius: 10, offset: 12 });
  // Em linha reta o rótulo fica ao lado, para não cobrir a seta
  const deitada = Math.abs(p.sourceY - p.targetY) < 2;
  const reta = deitada || Math.abs(p.sourceX - p.targetX) < 2;
  const acesa = data?.acesa ?? false;
  const seta = `seta-${id}`;
  return (
    <>
      <defs>
        <marker id={seta} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
          <path d="M0 0 10 5 0 10Z" className={cn("transition-colors duration-300", acesa ? "fill-azul" : "fill-seta")} />
        </marker>
      </defs>
      <path d={d} fill="none" strokeWidth="1.5" className="stroke-seta" markerEnd={`url(#${seta})`} />
      <motion.path
        d={d}
        fill="none"
        strokeWidth="2.5"
        className="stroke-azul"
        initial={false}
        animate={{ pathLength: acesa ? 1 : 0, opacity: acesa ? 1 : 0 }}
        transition={{ duration: acesa ? 0.45 : 0.15 }}
      />
      {data?.rotulo && (
        <EdgeLabelRenderer>
          <span
            style={{ transform: `translate(-50%, -50%) translate(${x + (deitada ? 0 : reta ? 20 : 0)}px, ${y - (deitada ? 14 : 0)}px)` }}
            className={cn("absolute rounded px-1.5 text-sm leading-6 font-semibold", !reta && "bg-card", acesa ? "text-azul" : "text-muted-foreground")}
          >
            {data.rotulo}
          </span>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

const TIPOS_DE_NO = { etapa: Etapa };
const TIPOS_DE_ARESTA = { caminho: Caminho };

/** Põe cada etapa na casa dela, no tamanho que a largura permite. */
function posicionar(desenho: DesenhoDeFluxo, largura: number, largo: boolean): NoEtapa[] {
  const coluna = largura / (largo ? desenho.largo : desenho.alto).colunas;
  return desenho.nos.map((no) => {
    const [c, l] = largo ? no.largo : no.alto;
    const losango = no.tipo === "decisao";
    const width = Math.min(losango ? 164 : 188, coluna - (largo ? 34 : 14));
    const height = losango ? 92 : coluna < 160 ? 86 : 74;
    return { id: no.id, type: "etapa", width, height, position: { x: (c + 0.5) * coluna - width / 2, y: (l + 0.5) * LINHA - height / 2 }, data: { no, estado: "apagado" } };
  });
}

type Props = { id: string; desenho: DesenhoDeFluxo; largura: number; altura: number; largo: boolean; caminho: string[]; passo: number };

/** O desenho em si, com React Flow. Fica num pacote à parte, baixado depois do texto da página. */
export default function Diagrama({ id, desenho, largura, altura, largo, caminho, passo }: Props) {
  const [nos, setNos, aoMudarNos] = useNodesState<NoEtapa>([]);
  const arrasta = useMouseFino();
  const total = caminho.length;

  useLayoutEffect(() => {
    setNos(posicionar(desenho, largura, largo));
  }, [desenho, largura, largo, setNos]);

  const nosAcesos = useMemo(
    () =>
      nos.map((n) => {
        const i = caminho.indexOf(n.id);
        const atual = i === passo || (passo >= total && i === total - 1);
        const estado: Estado = i < 0 || i > passo ? "apagado" : atual ? "atual" : "aceso";
        return { ...n, data: { ...n.data, estado } };
      }),
    [nos, caminho, passo, total],
  );
  const arestas = useMemo<ArestaCaminho[]>(
    () =>
      desenho.setas.map(([source, target, rotulo]) => {
        const i = caminho.indexOf(target);
        const acesa = i > 0 && caminho[i - 1] === source && i <= passo;
        return { id: `${id}-${source}-${target}`, source, target, type: "caminho", data: { acesa, rotulo } };
      }),
    [desenho, id, caminho, passo],
  );

  return (
    <ReactFlow
      id={id}
      nodes={nosAcesos}
      edges={arestas}
      onNodesChange={aoMudarNos}
      nodeTypes={TIPOS_DE_NO}
      edgeTypes={TIPOS_DE_ARESTA}
      nodeExtent={[
        [0, 0],
        [largura, altura],
      ]}
      nodesDraggable={arrasta}
      nodesConnectable={false}
      nodesFocusable={false}
      edgesFocusable={false}
      elementsSelectable={false}
      panOnDrag={false}
      panOnScroll={false}
      zoomOnScroll={false}
      zoomOnPinch={false}
      zoomOnDoubleClick={false}
      preventScrolling={false}
      minZoom={1}
      maxZoom={1}
      forceColorMode="light"
    />
  );
}

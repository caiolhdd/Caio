import { useEffect, useRef } from "react";
import type { Cena } from "@/content/historias";
import { COLUNAS, RETRATO } from "./retrato";

type Alvo = { x: number; y: number; r: number };
type Forma = Cena | "livre";

const TINTA = [28, 22, 38];
const ROSA = [255, 184, 210];
const DURACAO = 1000;
const ATRASO = 420;
const AUREO = Math.PI * (3 - Math.sqrt(5));

/** O retrato: um ponto por dígito, do topo para a base. */
const PONTOS = [...RETRATO].flatMap((d, i) => (d === "0" ? [] : [{ coluna: i % COLUNAS, linha: Math.floor(i / COLUNAS), forca: Number(d) / 9 }]));
const LINHAS = RETRATO.length / COLUNAS;
const TOTAL = PONTOS.length;

function retrato(l: number, a: number): Alvo[] {
  const passo = Math.min((l * 0.94) / COLUNAS, (a * 0.96) / LINHAS);
  const x0 = (l - passo * COLUNAS) / 2;
  const y0 = a - passo * LINHAS;
  return PONTOS.map((p) => ({ x: x0 + (p.coluna + (p.linha % 2) / 2) * passo, y: y0 + p.linha * passo, r: Math.sqrt(p.forca) * passo * 0.6 }));
}

/** As cinco unidades do estoque, na base do desenho. */
function vagas(l: number, a: number) {
  const vao = Math.min(l / 5.6, a / 4.8);
  return Array.from({ length: 5 }, (_, i) => ({ x: l / 2 + (i - 2) * vao, y: a * 0.82, r: vao * 0.42 }));
}

/** Vinte pedidos: cada um é um disco de pontos. Os aceitos descem para as vagas. */
function pedidos(l: number, a: number, aceitos: number): Alvo[] {
  const lugares = vagas(l, a);
  const raio = lugares[0].r * 0.78;
  const vaoY = Math.min(a * 0.155, raio * 2.9);
  const porPedido = TOTAL / 20;
  return PONTOS.map((_, i) => {
    const pedido = Math.min(19, Math.floor(i / porPedido));
    const n = i - Math.floor(pedido * porPedido);
    const vaga = lugares[pedido % 5];
    const entrou = pedido < aceitos;
    const empilhado = aceitos > 5 ? Math.floor(pedido / 5) : 0;
    const cx = vaga.x + (entrou ? [0, 0.14, -0.12, 0.08][empilhado] * raio : 0);
    const cy = entrou ? vaga.y - empilhado * raio * 1.72 : a * 0.11 + Math.floor(pedido / 5) * vaoY;
    const d = Math.sqrt((n + 0.5) / porPedido);
    const recusado = aceitos > 0 && !entrou;
    return { x: cx + Math.cos(n * AUREO) * d * raio, y: cy + Math.sin(n * AUREO) * d * raio, r: recusado ? 0.55 : raio * 0.062 * (1.15 - d * 0.45) };
  });
}

/** Um algarismo grande, desenhado com todos os pontos. */
function algarismo(texto: string, l: number, a: number): Alvo[] {
  const tela = document.createElement("canvas");
  tela.width = Math.ceil(l);
  tela.height = Math.ceil(a);
  const c = tela.getContext("2d", { willReadFrequently: true })!;
  const corpo = Math.min(a * 1.02, l * 1.25);
  c.font = `700 ${corpo}px "Host Grotesk Variable", "Segoe UI", sans-serif`;
  c.textAlign = "center";
  const m = c.measureText(texto);
  c.fillText(texto, l / 2, (a + m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  const { data } = c.getImageData(0, 0, tela.width, tela.height);
  const dentro = (x: number, y: number) => data[(Math.floor(y) * tela.width + Math.floor(x)) * 4 + 3] > 128;
  let area = 0;
  for (let y = 0; y < a; y += 4) for (let x = 0; x < l; x += 4) if (dentro(x, y)) area += 16;
  const passo = Math.sqrt(area / TOTAL) * 1.03; // um pouco mais de vão: todo lugar do algarismo recebe um ponto
  const celulas: Alvo[] = [];
  for (let j = 0, y = passo / 2; y < a; y += passo, j++) {
    for (let x = ((j % 2) * passo) / 2; x < l; x += passo) if (dentro(x, y)) celulas.push({ x, y, r: passo * (0.3 + 0.3 * (y / a)) });
  }
  return PONTOS.map((_, i) => celulas[Math.floor((i * celulas.length) / TOTAL)] ?? { x: l / 2, y: a / 2, r: 0 });
}

function alvos(forma: Forma, l: number, a: number): Alvo[] {
  switch (forma) {
    case "retrato":
      return retrato(l, a);
    case "vinte":
      return pedidos(l, a, 0);
    case "livre":
      return pedidos(l, a, 20);
    case "trava":
      return pedidos(l, a, 5);
    case "cinco":
      return algarismo("5", l, a);
    case "zero":
      return algarismo("0", l, a);
  }
}

/** Os mesmos pontos desenham o retrato e cada cena da história. Só gasta processamento enquanto algo se move. */
export function Pontos({ forma, rotulo, className }: { forma: Forma; rotulo: string; className?: string }) {
  const tela = useRef<HTMLCanvasElement>(null);
  const mudar = useRef<(f: Forma) => void>(undefined);

  useEffect(() => {
    const el = tela.current!;
    const c = el.getContext("2d")!;
    const calmo = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: -999, y: -999 };
    let l = 0;
    let a = 0;
    let atual: Forma = "retrato";
    let de: Alvo[] = [];
    let para: Alvo[] = [];
    let agora: Alvo[] = [];
    let [corDe, corPara, aneisDe, aneisPara] = [0, 0, 0, 0];
    let inicio = -1e9;
    let quadro = 0;

    const desenhar = (t: number) => {
      quadro = 0;
      const passado = t - inicio;
      const geral = Math.min(1, Math.max(0, passado / (DURACAO + ATRASO)));
      const cor = corDe + (corPara - corDe) * geral;
      const aneis = aneisDe + (aneisPara - aneisDe) * geral;
      const rgb = TINTA.map((v, i) => Math.round(v + (ROSA[i] - v) * cor)).join(" ");
      c.clearRect(0, 0, l, a);
      c.fillStyle = c.strokeStyle = `rgb(${rgb})`;
      if (aneis > 0.01) {
        c.globalAlpha = aneis;
        c.lineWidth = 2;
        for (const v of vagas(l, a)) {
          c.beginPath();
          c.arc(v.x, v.y, v.r, 0, 7);
          c.stroke();
        }
        c.globalAlpha = 1;
      }
      c.beginPath();
      for (let i = 0; i < TOTAL; i++) {
        const k = Math.min(1, Math.max(0, (passado - ((i * 7919) % ATRASO)) / DURACAO));
        const e = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
        const p = agora[i];
        p.x = de[i].x + (para[i].x - de[i].x) * e;
        p.y = de[i].y + (para[i].y - de[i].y) * e;
        p.r = de[i].r + (para[i].r - de[i].r) * e;
        let { x, y } = p;
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 8100 && d2 > 0) {
          const d = Math.sqrt(d2);
          const f = ((90 - d) / 90) ** 2 * 34;
          x += (dx / d) * f;
          y += (dy / d) * f;
        }
        if (p.r < 0.15) continue;
        c.moveTo(x + p.r, y);
        c.arc(x, y, p.r, 0, 7);
      }
      c.fill();
      if (geral < 1) pedir();
    };
    const pedir = () => {
      quadro ||= requestAnimationFrame(desenhar);
    };

    const medir = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      l = width;
      a = height;
      const dpr = Math.min(devicePixelRatio, 2);
      el.width = Math.round(l * dpr);
      el.height = Math.round(a * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      para = alvos(atual, l, a);
      de = para;
      agora = para.map((p) => ({ ...p }));
      inicio = -1e9;
      desenhar(performance.now());
    };

    mudar.current = (f) => {
      if (f === atual || !l) return;
      const t = performance.now();
      const geral = Math.min(1, (t - inicio) / (DURACAO + ATRASO));
      atual = f;
      de = agora.map((p) => ({ ...p }));
      para = alvos(f, l, a);
      corDe += (corPara - corDe) * geral;
      corPara = f === "retrato" ? 0 : 1;
      aneisDe += (aneisPara - aneisDe) * geral;
      aneisPara = f === "vinte" || f === "livre" || f === "trava" ? 1 : 0;
      inicio = calmo.matches ? -1e9 : t;
      pedir();
    };

    const mover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || calmo.matches) return;
      const caixa = el.getBoundingClientRect();
      mouse.x = e.clientX - caixa.left;
      mouse.y = e.clientY - caixa.top;
      pedir();
    };
    const sair = () => {
      mouse.x = mouse.y = -999;
      pedir();
    };
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    el.addEventListener("pointermove", mover);
    el.addEventListener("pointerleave", sair);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(quadro);
      el.removeEventListener("pointermove", mover);
      el.removeEventListener("pointerleave", sair);
    };
  }, []);

  useEffect(() => mudar.current?.(forma), [forma]);

  return <canvas ref={tela} role="img" aria-label={rotulo} className={className} />;
}

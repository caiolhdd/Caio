import { useEffect, useRef } from "react";
import type { Cena } from "@/content/historias";
import { COLUNAS, RETRATO } from "./retrato";

type Alvo = { x: number; y: number; r: number };
export type Nomes = { dias: string[]; ligacao: string[] };
type Rotulo = { texto: string; x: number; y: number; lado: CanvasTextAlign };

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

/** O lugar de cada hora: oito por linha, um dia em cada linha. */
function grade(l: number, a: number) {
  const margem = 68;
  const vao = Math.min((l - margem) / 8, a / 4.4);
  const x0 = (l - margem - vao * 8) / 2 + margem;
  const y0 = (a - vao * 4) / 2;
  return { vao, x0, y0 };
}

/** De 3 a 4 dias de trabalho: um disco por hora. O quarto dia aparece mais fraco. */
function dias(l: number, a: number): Alvo[] {
  const { vao, x0, y0 } = grade(l, a);
  const porHora = TOTAL / 32;
  const raio = vao * 0.4;
  return PONTOS.map((_, i) => {
    const hora = Math.min(31, Math.floor(i / porHora));
    const n = i - Math.floor(hora * porHora);
    const d = Math.sqrt((n + 0.5) / porHora) * raio;
    const quarto = hora >= 24;
    return { x: x0 + ((hora % 8) + 0.5) * vao + Math.cos(n * AUREO) * d, y: y0 + (Math.floor(hora / 8) + 0.5) * vao + Math.sin(n * AUREO) * d, r: raio * (quarto ? 0.034 : 0.072) };
  });
}

/** Onde ficam os dois sistemas, em cima, e o banco de dados, embaixo. */
function sistemas(l: number, a: number) {
  const m = Math.min(l * 0.3, a * 0.24);
  return { m, telas: [l * 0.22, l * 0.78].map((x) => ({ x, y: a * 0.24 })), banco: { x: l / 2, y: a * 0.75 } };
}

/** Duas telas de sistema e um banco de dados, com uma seta de cada tela para o banco. */
function ligacao(l: number, a: number): Alvo[] {
  const { m, telas, banco } = sistemas(l, a);
  return preencher(l, a, (c) => {
    for (const { x, y } of telas) {
      const [e, topo] = [x - m / 2, y - m * 0.36];
      c.beginPath();
      c.roundRect(e, topo, m, m * 0.15, [m * 0.07, m * 0.07, 0, 0]);
      c.roundRect(e, topo + m * 0.19, m, m * 0.53, [0, 0, m * 0.07, m * 0.07]);
      c.fill();
      // Seta: desce da tela e entra pelo lado do banco
      const lado = Math.sign(x - banco.x);
      const ponta = banco.x + lado * m * 0.62;
      c.lineWidth = m * 0.05;
      c.beginPath();
      c.moveTo(x, y + m * 0.46);
      c.lineTo(x, banco.y - m * 0.16);
      c.quadraticCurveTo(x, banco.y, x - lado * m * 0.16, banco.y);
      c.lineTo(ponta + lado * m * 0.1, banco.y);
      c.stroke();
      c.beginPath();
      c.moveTo(ponta, banco.y);
      c.lineTo(ponta + lado * m * 0.15, banco.y - m * 0.11);
      c.lineTo(ponta + lado * m * 0.15, banco.y + m * 0.11);
      c.fill();
    }
    // Banco: três fatias de cilindro
    for (let k = 0; k < 3; k++) {
      const y = banco.y + (k - 1) * m * 0.29;
      c.beginPath();
      c.ellipse(banco.x, y - m * 0.08, m * 0.46, m * 0.1, 0, Math.PI, 0, k > 0);
      c.lineTo(banco.x + m * 0.46, y + m * 0.09);
      c.ellipse(banco.x, y + m * 0.09, m * 0.46, m * 0.1, 0, 0, Math.PI);
      c.fill();
    }
  });
}

/** O que vai escrito no desenho, para ele se explicar sozinho. */
function rotulos(forma: Cena, nomes: Nomes, l: number, a: number): Rotulo[] {
  if (forma === "dias") {
    const { vao, x0, y0 } = grade(l, a);
    return nomes.dias.map((texto, i) => ({ texto, x: x0 - 14, y: y0 + (i + 0.5) * vao, lado: "right" }));
  }
  if (forma === "ligacao") {
    const { m, telas, banco } = sistemas(l, a);
    return [...telas.map((x) => ({ x: x.x, y: x.y - m * 0.36 - 18 })), { x: banco.x, y: banco.y + m * 0.5 + 18 }].map((x, i) => ({ ...x, texto: nomes.ligacao[i], lado: "center" }));
  }
  return [];
}

/** Espalha todos os pontos por dentro do que for desenhado. */
function preencher(l: number, a: number, desenho: (c: CanvasRenderingContext2D) => void): Alvo[] {
  const tela = document.createElement("canvas");
  tela.width = Math.ceil(l);
  tela.height = Math.ceil(a);
  const c = tela.getContext("2d", { willReadFrequently: true })!;
  desenho(c);
  const { data } = c.getImageData(0, 0, tela.width, tela.height);
  const dentro = (x: number, y: number) => data[(Math.floor(y) * tela.width + Math.floor(x)) * 4 + 3] > 128;
  let area = 0;
  for (let y = 0; y < a; y += 2) for (let x = 0; x < l; x += 2) if (dentro(x, y)) area += 4;
  const passo = Math.sqrt(area / TOTAL) * 1.03; // um pouco mais de vão: todo lugar do desenho recebe um ponto
  const celulas: Alvo[] = [];
  for (let j = 0, y = passo / 2; y < a; y += passo, j++) {
    for (let x = ((j % 2) * passo) / 2; x < l; x += passo) if (dentro(x, y)) celulas.push({ x, y, r: passo * (0.3 + 0.3 * (y / a)) });
  }
  return PONTOS.map((_, i) => celulas[Math.floor((i * celulas.length) / TOTAL)] ?? { x: l / 2, y: a / 2, r: 0 });
}

/** Um texto curto e grande. */
function letreiro(texto: string, l: number, a: number): Alvo[] {
  return preencher(l, a, (c) => {
    const fonte = (corpo: number) => `700 ${corpo}px "Host Grotesk Variable", "Segoe UI", sans-serif`;
    c.font = fonte(100);
    c.font = fonte(Math.min(a * 1.02, (l * 96) / c.measureText(texto).width));
    c.textAlign = "center";
    const m = c.measureText(texto);
    c.fillText(texto, l / 2, (a + m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  });
}

function alvos(forma: Cena, l: number, a: number): Alvo[] {
  switch (forma) {
    case "retrato":
      return retrato(l, a);
    case "dias":
      return dias(l, a);
    case "ligacao":
      return ligacao(l, a);
    case "horas":
      return letreiro("3h", l, a);
  }
}

/** Os mesmos pontos desenham o retrato e cada cena da história. Só gasta processamento enquanto algo se move. */
export function Pontos({ forma, nomes, rotulo, className }: { forma: Cena; nomes: Nomes; rotulo: string; className?: string }) {
  const tela = useRef<HTMLCanvasElement>(null);
  const mudar = useRef<(f: Cena) => void>(undefined);
  const escritos = useRef(nomes);

  useEffect(() => {
    const el = tela.current!;
    const c = el.getContext("2d")!;
    const calmo = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: -999, y: -999 };
    let l = 0;
    let a = 0;
    let atual: Cena = "retrato";
    let de: Alvo[] = [];
    let para: Alvo[] = [];
    let agora: Alvo[] = [];
    let [corDe, corPara] = [0, 0];
    let textosDe: Rotulo[] = [];
    let textosPara: Rotulo[] = [];
    let inicio = -1e9;
    let quadro = 0;

    const desenhar = (t: number) => {
      quadro = 0;
      const passado = t - inicio;
      const geral = Math.min(1, Math.max(0, passado / (DURACAO + ATRASO)));
      const cor = corDe + (corPara - corDe) * geral;
      const rgb = TINTA.map((v, i) => Math.round(v + (ROSA[i] - v) * cor)).join(" ");
      c.clearRect(0, 0, l, a);
      c.fillStyle = `rgb(${rgb})`;
      c.font = '600 17px "Host Grotesk Variable", "Segoe UI", sans-serif';
      c.textBaseline = "middle";
      for (const [textos, forca] of [[textosDe, 1 - geral * 3], [textosPara, geral * 3 - 2]] as const) {
        if (forca <= 0) continue;
        c.globalAlpha = forca;
        for (const x of textos) {
          c.textAlign = x.lado;
          c.fillText(x.texto, x.x, x.y);
        }
      }
      c.globalAlpha = 1;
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
      textosDe = [];
      textosPara = rotulos(atual, escritos.current, l, a);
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
      textosDe = textosPara;
      textosPara = rotulos(f, escritos.current, l, a);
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

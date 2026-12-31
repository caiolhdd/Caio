import { type RefObject, useEffect, useRef } from "react";
import type { Cena } from "@/content/historias";
import { COLUNAS, RETRATO } from "./retrato";

type Alvo = { x: number; y: number; r: number };
export type Nomes = { dias: string[]; ligacao: string[] };
type Rotulo = { texto: string; x: number; y: number; lado: CanvasTextAlign };

/** Quanto os pontos se espalham no tempo: uns saem antes, outros depois. */
const ATRASO = 0.45;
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

/** O retrato se desfaz: os pontos descem um pouco e quase somem. */
function solto(l: number, a: number): Alvo[] {
  return retrato(l, a).map((p, i) => ({ x: p.x, y: p.y + a * (0.08 + (((i * 7919) % 997) / 997) * 0.3), r: p.r * 0.12 }));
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
    case "solto":
      return solto(l, a);
    case "dias":
      return dias(l, a);
    case "ligacao":
      return ligacao(l, a);
    case "horas":
      return letreiro("3h", l, a);
  }
}

const entre = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Os mesmos pontos desenham o retrato e cada cena da história. Quem manda é a rolagem: eles param onde a
 * pessoa para e voltam quando ela sobe. Só gasta processamento enquanto algo se move na tela.
 * Com `passos`, a primeira cena muda enquanto a seção chega e as outras seguem os textos; sem eles, muda enquanto a seção sai.
 */
export function Pontos({ cenas, passos, nomes, cor, rotulo, className }: { cenas: Cena[]; passos?: RefObject<HTMLElement | null>; nomes?: Nomes; cor: string; rotulo: string; className?: string }) {
  const tela = useRef<HTMLCanvasElement>(null);
  const props = useRef({ cenas, nomes });

  useEffect(() => {
    const { cenas, nomes } = props.current;
    const el = tela.current!;
    const secao = el.closest("section")!;
    const c = el.getContext("2d")!;
    const tinta = getComputedStyle(el).color;
    const calmo = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: -999, y: -999 };
    let l = 0;
    let a = 0;
    let formas: Alvo[][] = [];
    let textos: Rotulo[][] = [];
    let meta = 0; // onde a rolagem está: 0 é o retrato, 1 a primeira cena, 1.5 o meio do caminho para a segunda
    let lugar = -1; // onde o desenho está, sempre alcançando a rolagem
    let quadro = 0;
    let antes = 0;

    const pedir = () => {
      quadro ||= requestAnimationFrame(desenhar);
    };

    const desenhar = (agora: number) => {
      quadro = 0;
      const dt = Math.min(50, agora - antes || 16);
      antes = agora;
      const falta = meta - lugar;
      lugar = Math.abs(falta) < 0.001 ? meta : lugar + falta * (1 - Math.exp(-dt / 110));

      c.clearRect(0, 0, l, a);
      c.fillStyle = tinta;
      c.font = '600 17px "Host Grotesk Variable", "Segoe UI", sans-serif';
      c.textBaseline = "middle";
      textos.forEach((grupo, i) => {
        c.globalAlpha = entre(1 - Math.abs(lugar - i) * 6);
        if (!c.globalAlpha) return;
        for (const x of grupo) {
          c.textAlign = x.lado;
          c.fillText(x.texto, x.x, x.y);
        }
      });
      c.globalAlpha = 1;

      const n = Math.min(formas.length - 2, Math.floor(lugar));
      const [de, para] = [formas[n], formas[n + 1]];
      const f = lugar - n;
      c.beginPath();
      for (let i = 0; i < TOTAL; i++) {
        const k = entre(f * (1 + ATRASO) - (((i * 7919) % 997) / 997) * ATRASO);
        const e = k * k * (3 - 2 * k);
        const raio = de[i].r + (para[i].r - de[i].r) * e;
        if (raio < 0.15) continue;
        // No meio do caminho os pontos fazem uma curva, em vez de cortar em linha reta
        const curva = Math.sin(e * Math.PI) * 26 * ((i % 2) * 2 - 1);
        let x = de[i].x + (para[i].x - de[i].x) * e + curva;
        let y = de[i].y + (para[i].y - de[i].y) * e - Math.abs(curva) * 0.6;
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 8100 && d2 > 0) {
          const d = Math.sqrt(d2);
          const forca = ((90 - d) / 90) ** 2 * 34;
          x += (dx / d) * forca;
          y += (dy / d) * forca;
        }
        // Ponto miúdo vira quadradinho: ninguém nota, e custa bem menos para desenhar
        if (raio < 1.25) c.rect(x - raio * 0.89, y - raio * 0.89, raio * 1.78, raio * 1.78);
        else {
          c.moveTo(x + raio, y);
          c.arc(x, y, raio, 0, 7);
        }
      }
      c.fill();
      if (lugar !== meta) pedir();
    };

    /** Em que ponto da história a tela está, pelos centros dos textos. Perto de cada texto o desenho espera. */
    const daHistoria = (topo: number, passos: HTMLElement) => {
      const linha = innerHeight * (innerWidth < 1024 ? 0.7 : 0.5);
      const centros = [...passos.children].map((p) => {
        const b = p.getBoundingClientRect();
        return b.top + b.height / 2 - linha;
      });
      const i = centros.findLastIndex((x) => x <= 0);
      if (i < 0) return entre((0.6 - topo / innerHeight) / 0.5);
      if (i === centros.length - 1) return i + 1;
      return i + 1 + entre((-centros[i] / (centros[i + 1] - centros[i]) - 0.22) / 0.56);
    };

    const ler = () => {
      const { top, bottom } = secao.getBoundingClientRect();
      if (!l || bottom < 0 || top > innerHeight) return;
      const historia = passos?.current;
      if (historia) meta = calmo.matches ? Math.max(1, Math.round(daHistoria(top, historia))) : daHistoria(top, historia);
      else meta = calmo.matches ? 0 : entre((-top / innerHeight - 0.05) / 0.6);
      if (lugar < 0 || calmo.matches) lugar = meta;
      pedir();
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
      formas = cenas.map((f) => alvos(f, l, a));
      textos = cenas.map((f) => (nomes ? rotulos(f, nomes, l, a) : []));
      ler();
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
    document.fonts.ready.then(medir);
    addEventListener("scroll", ler, { passive: true });
    el.addEventListener("pointermove", mover);
    el.addEventListener("pointerleave", sair);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(quadro);
      removeEventListener("scroll", ler);
      el.removeEventListener("pointermove", mover);
      el.removeEventListener("pointerleave", sair);
    };
  }, [passos]);

  return <canvas ref={tela} role="img" aria-label={rotulo} className={className} style={{ color: cor }} />;
}

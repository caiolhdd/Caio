import marcas from "./marcas.json";

export type Posto = "ponto" | "nr1" | "integracao" | "acesso" | "camera" | "cancela" | "sensores";
/** As cenas que abrem cada parte: os sistemas e a instalação. */
export type Abertura = "sistema" | "geral";
type Cena = Abertura | Posto;
type Caixa = { x: number; y: number; w: number; h: number };

/** Quadros por cena. A câmera anda um pouco em cada um, e é isso que separa o que está perto do que está longe. */
const QUADROS = 22;
const ULTIMO = QUADROS - 1;
/** Onde cada equipamento está em cada quadro, de 0 a 1. Sai do `cenas/quadros.py`. */
const MARCAS: Record<Cena, Partial<Record<Posto, number[]>>[]> = marcas;
/** O que já aparece na cena de abertura e dá para clicar. */
export const naAbertura = (abertura: Abertura) => Object.keys(MARCAS[abertura][0]!) as Posto[];
/** Abaixo desta largura o cartão do serviço fica embaixo da cena, e não ao lado. */
const ESTREITA = 768;
type Enquadramento = {
  /** O pedaço que não pode sair da tela quando ela corta a cena, de 0 (esquerda ou alto) a 1. */
  x: number;
  /** No celular cabe menos da cena: quando são dois valores, ela desliza de um ao outro durante a ação. */
  celular: number | [number, number];
  y: number;
  /** Quanto tempo a ação leva quando é repetida. */
  dura: number;
};
const CENAS: Record<Cena, Enquadramento> = {
  sistema: { x: 0.9, celular: 0.93, y: 1, dura: 4500 },
  ponto: { x: 0.8, celular: 0.97, y: 0.4, dura: 2600 },
  nr1: { x: 0.8, celular: [0.72, 0.79], y: 0.3, dura: 2600 },
  integracao: { x: 1, celular: [0.76, 1], y: 0.5, dura: 2600 },
  geral: { x: 0.6, celular: 0.67, y: 1, dura: 1500 },
  acesso: { x: 0.7, celular: 0.76, y: 0.5, dura: 1500 },
  camera: { x: 0.8, celular: 0.9, y: 0, dura: 1500 },
  cancela: { x: 0.7, celular: 0.84, y: 0.7, dura: 1500 },
  sensores: { x: 0.6, celular: 0.6, y: 0.7, dura: 1500 },
};

/**
 * A abertura anda sozinha: faz a ação, espera, volta e descansa.
 * No celular ela fica embaixo do texto: `texto` é a altura dele, e `usa`, a parte da imagem com desenho, de baixo para cima.
 * `teto` limita a altura da imagem, em larguras da tela, para o assunto caber.
 */
const ABERTURAS: Record<Abertura, { texto: number; usa: number; teto: number; espera: number; volta: number; descansa: number }> = {
  sistema: { texto: 352, usa: 0.53, teto: 1.4, espera: 5000, volta: 700, descansa: 600 },
  geral: { texto: 256, usa: 0.69, teto: 1.6, espera: 2700, volta: 1500, descansa: 2300 },
};

const limitar = (v: number) => Math.min(1, Math.max(0, v));
const rampa = (v: number, de: number, ate: number) => limitar((v - de) / (ate - de));
const suave = (t: number) => t * t * (3 - 2 * t);

export const endereco = (pasta: string, quadro: number, pequena: boolean) => `/img/cenas/${pasta}/${pequena ? "p" : "g"}${String(quadro).padStart(2, "0")}.webp`;

/** Os quadros de uma cena. O primeiro e o último chegam antes, para a cena nunca aparecer vazia. */
class Rolo {
  private readonly prontos: (HTMLImageElement | undefined)[] = [];

  constructor(cena: Cena, pequena: boolean, aoChegar: () => void) {
    const ordem = [0, ULTIMO, ...Array.from({ length: ULTIMO - 1 }, (_, i) => i + 1)];
    for (const q of ordem) {
      const img = new Image();
      img.src = endereco(cena, q, pequena);
      img.decode().then(
        () => {
          this.prontos[q] = img;
          aoChegar();
        },
        () => {}, // um quadro que falhou é coberto pelo vizinho
      );
    }
  }

  /** O quadro pedido ou, enquanto ele não chega, o mais perto. */
  em(quadro: number) {
    for (let d = 0; d < QUADROS; d++) {
      const img = this.prontos[quadro - d] ?? this.prontos[quadro + d];
      if (img) return img;
    }
    return undefined;
  }
}

/** Passa as cenas desenhadas num canvas, comandadas pela posição da página. */
export class Filme {
  private readonly tela: CanvasRenderingContext2D;
  private readonly cenas: Cena[];
  private readonly rolos = new Map<number, Rolo>();
  private readonly medidor: ResizeObserver;
  private readonly fundo: string;
  private readonly andou: number[];
  private tamanho = { w: 0, h: 0 };
  private posicao = 0;
  private acao?: { cena: number; desde: number };
  private visaoDaCamera?: HTMLImageElement;
  private pelaCamera = { quer: false, tem: 0 };
  private mouse = { x: 0, y: 0, querX: 0, querY: 0 };
  private quadro = 0;
  private antes = 0;
  private comeco = 0;
  private desenhado = "";
  /** Recebe onde cada equipamento está na tela. */
  aoMarcar?: (posto: Posto, x: number, y: number) => void;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    /** Com "reduzir movimento", cada cena já aparece no fim da ação e nada anda sozinho. */
    private readonly parado: boolean,
    private readonly abertura: Abertura,
    postos: Posto[],
  ) {
    this.tela = canvas.getContext("2d", { alpha: false })!;
    this.cenas = [abertura, ...postos];
    this.andou = this.cenas.map(() => 0);
    this.fundo = getComputedStyle(canvas).getPropertyValue("--color-ceu");
    this.medidor = new ResizeObserver(() => this.medir());
    this.medidor.observe(canvas);
    this.medir();
  }

  private get estreita() {
    return this.tamanho.w < ESTREITA;
  }

  private medir() {
    const [w, h, nitidez] = [this.canvas.clientWidth, this.canvas.clientHeight, Math.min(devicePixelRatio, 2)];
    this.tamanho = { w, h };
    this.canvas.width = Math.round(w * nitidez);
    this.canvas.height = Math.round(h * nitidez);
    this.tela.setTransform(nitidez, 0, 0, nitidez, 0, 0);
    this.desenhado = "";
  }

  /** Só a cena da vez e as vizinhas ficam na memória; o resto volta do cache do navegador. */
  private carregar() {
    const aqui = Math.round(this.posicao);
    for (const i of this.rolos.keys()) if (Math.abs(i - aqui) > 1) this.rolos.delete(i);
    for (const i of [aqui, aqui + 1, aqui - 1]) {
      const cena = this.cenas[i];
      if (cena && !this.rolos.has(i)) this.rolos.set(i, new Rolo(cena, this.estreita, () => (this.desenhado = "")));
    }
  }

  /** Longe da tela, as imagens saem da memória. */
  guardar() {
    this.rolos.clear();
  }

  /** Espera o primeiro quadro chegar, para o canvas entrar no lugar da imagem sem piscar. */
  async abrir() {
    const img = new Image();
    img.src = endereco(this.abertura, 0, this.estreita);
    await img.decode();
    this.carregar();
  }

  ligar() {
    if (this.quadro) return;
    this.antes = this.comeco = performance.now();
    const passo = (agora: number) => {
      this.quadro = requestAnimationFrame(passo);
      this.andar(agora);
    };
    this.quadro = requestAnimationFrame(passo);
  }

  desligar() {
    cancelAnimationFrame(this.quadro);
    this.quadro = 0;
  }

  fechar() {
    this.desligar();
    this.medidor.disconnect();
    this.rolos.clear();
  }

  /** Em que ponto da página se está, contado em paradas. Devolve se a vista da câmera continua aberta. */
  irPara(posicao: number) {
    this.posicao = posicao;
    if (this.cenas[Math.round(posicao)] !== "camera") this.pelaCamera.quer = false;
    this.carregar();
    return this.pelaCamera.quer;
  }

  /** Repete a ação da cena. Na câmera, troca para o que ela enxerga. */
  acionar(posto: Posto) {
    if (posto === "camera") {
      this.visaoDaCamera ??= Object.assign(new Image(), { src: endereco("pela-camera", 0, this.estreita) });
      this.pelaCamera.quer = !this.pelaCamera.quer;
    } else {
      this.acao = { cena: this.cenas.indexOf(posto), desde: performance.now() };
    }
    return this.pelaCamera.quer;
  }

  /** O mouse desloca a cena de leve, de -1 a 1. */
  olhar(x: number, y: number) {
    if (!this.parado) Object.assign(this.mouse, { querX: x, querY: y });
  }

  /** O equipamento debaixo do ponteiro. Numa parada, a cena inteira aciona o serviço dela. */
  em(clientX: number, clientY: number): Posto | undefined {
    const aqui = Math.round(this.posicao);
    if (aqui > 0) return this.cenas[aqui] as Posto;
    const { left, top } = this.canvas.getBoundingClientRect();
    return this.marcasDe(0).find(([, x, y]) => Math.hypot(x - clientX + left, y - clientY + top) < 44)?.[0];
  }

  private marcasDe(i: number): [Posto, number, number][] {
    const c = this.caixa(i);
    const quadros: Partial<Record<Posto, number[]>>[] = MARCAS[this.cenas[i]!];
    return Object.entries(quadros[this.quadroDe(i)]!).map(([posto, [x, y]]) => [posto as Posto, c.x + x! * c.w, c.y + y! * c.h]);
  }

  private quadroDe(i: number) {
    return Math.round(this.andou[i]! * ULTIMO);
  }

  /** Onde a imagem da cena cai na tela: cobre o espaço dela, sem perder o que importa. */
  private caixa(i: number): Caixa {
    const { w: W, h: H } = this.tamanho;
    const foco = CENAS[this.cenas[i]!];
    const { texto, usa, teto } = ABERTURAS[this.abertura];
    const altura = !this.estreita ? H : i === 0 ? Math.min(W * teto, (H - texto) / usa) : H * 0.62;
    const alto = this.estreita && i === 0 ? H - altura : 0;
    // Um respiro para o mouse e, na saída, a aproximação que leva à próxima cena
    const zoom = this.parado ? 1 : 1.025 + 0.06 * suave(rampa(this.posicao, i + 0.15, i + 0.6));
    const base = Math.max(W / 16, altura / 9);
    const [w, h] = [16 * base * zoom, 9 * base * zoom];
    const [de, ate] = !this.estreita ? [foco.x, foco.x] : typeof foco.celular === "number" ? [foco.celular, foco.celular] : foco.celular;
    return { x: (W - w) * (de + (ate - de) * this.andou[i]!) - this.mouse.x * W * 0.008, y: alto + (altura - h) * foco.y, w, h };
  }

  private querDe(i: number, agora: number) {
    if (this.acao?.cena === i) {
      const t = (agora - this.acao.desde) / CENAS[this.cenas[i]!].dura;
      if (t < 1) return this.parado ? Number(t > 0.5) : suave(t);
      this.acao = undefined;
    }
    if (this.parado) return 1;
    if (i > 0) return rampa(this.posicao, i - 0.5, i - 0.04);
    const { espera, volta, descansa } = ABERTURAS[this.abertura];
    const { dura } = CENAS[this.abertura];
    const t = (agora - this.comeco) % (dura + espera + volta + descansa);
    const sozinha = Math.min(t / dura, 1 - rampa(t, dura + espera, dura + espera + volta));
    return Math.max(suave(limitar(sozinha)), rampa(this.posicao, 0, 0.25));
  }

  private andar(agora: number) {
    const dt = Math.min(0.05, Math.max(0, (agora - this.antes) / 1000));
    this.antes = agora;
    const chegar = (tem: number, quer: number, ritmo: number) => (this.parado || Math.abs(quer - tem) < 0.001 ? quer : tem + (quer - tem) * (1 - Math.exp(-ritmo * dt)));
    for (const i of this.andou.keys()) this.andou[i] = chegar(this.andou[i]!, this.querDe(i, agora), this.acao?.cena === i ? 30 : 12);
    this.mouse.x = chegar(this.mouse.x, this.mouse.querX, 5);
    this.mouse.y = chegar(this.mouse.y, this.mouse.querY, 5);
    this.pelaCamera.tem = chegar(this.pelaCamera.tem, Number(this.pelaCamera.quer), 9);
    this.desenhar();
  }

  /** De quais cenas a tela é feita agora, da de trás para a da frente, e quanto cada uma aparece. */
  private camadas() {
    const lista: { i: number; forca: number }[] = [];
    for (const i of this.cenas.keys()) {
      const bruta = i === 0 ? 1 : rampa(this.posicao, i - 0.66, i - 0.44);
      const forca = this.parado ? Number(bruta >= 0.5) : suave(bruta);
      if (forca === 0 || !this.rolos.get(i)?.em(this.quadroDe(i))) continue;
      if (forca === 1) lista.length = 0;
      lista.push({ i, forca });
    }
    return lista;
  }

  private desenhar() {
    const camadas = this.camadas();
    const retrato = JSON.stringify([camadas.map(({ i, forca }) => [i, forca, this.quadroDe(i), this.caixa(i)]), this.pelaCamera.tem]);
    if (retrato === this.desenhado) return;
    this.desenhado = retrato;
    const { w: W, h: H } = this.tamanho;
    for (const { i, forca } of camadas) {
      this.tela.globalAlpha = forca;
      this.tela.fillStyle = this.fundo;
      this.tela.fillRect(0, 0, W, H);
      const c = this.caixa(i);
      this.tela.drawImage(this.rolos.get(i)!.em(this.quadroDe(i))!, c.x, c.y, c.w, c.h);
      if (this.cenas[i] === "camera" && this.pelaCamera.tem > 0 && this.visaoDaCamera?.complete) {
        this.tela.globalAlpha = forca * this.pelaCamera.tem;
        this.tela.drawImage(this.visaoDaCamera, c.x, c.y, c.w, c.h);
        this.tela.globalAlpha = forca;
      }
      if (this.estreita && i > 0) this.desmanchar(c.y + c.h);
    }
    this.tela.globalAlpha = 1;
    if (!this.aoMarcar) return;
    for (const [posto, x, y] of this.marcasDe(Math.round(this.posicao))) this.aoMarcar(posto, x, y);
  }

  /** No celular a cena termina atrás do cartão; a borda some no fundo da página. */
  private desmanchar(fim: number) {
    const comeco = fim - 90;
    const g = this.tela.createLinearGradient(0, comeco, 0, fim);
    g.addColorStop(0, `${this.fundo}00`); // a mesma cor do fundo, em hexadecimal, sem opacidade
    g.addColorStop(1, this.fundo);
    this.tela.fillStyle = g;
    this.tela.fillRect(0, comeco, this.tamanho.w, 91);
  }
}

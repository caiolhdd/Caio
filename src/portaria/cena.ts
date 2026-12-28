import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Pessoa, type Aparencia } from "./pessoa";

export type Posto = "ponto" | "integracao" | "acesso" | "camera" | "cancela" | "sensores";

/** De onde a câmera olha em cada parada. */
type Vista = { de: [number, number, number]; para: [number, number, number]; lente: number };
const GERAL: Vista = { de: [4.4, 10, 24.5], para: [-0.3, 0.9, -1.2], lente: 27 };
const VISTAS: Record<Posto, Vista> = {
  cancela: { de: [0.6, 3.4, 11.4], para: [-6.2, 1.2, 0.2], lente: 30 },
  sensores: { de: [-9.7, 4.7, 7.4], para: [-5.8, 0.4, 0.3], lente: 33 },
  acesso: { de: [4.5, 2.2, 4.7], para: [0.6, 1.3, 0.25], lente: 32 },
  camera: { de: [4.6, 1.15, 5], para: [1.7, 2.45, 0.4], lente: 32 },
  ponto: { de: [5.7, 2.2, 3.6], para: [3.35, 1.35, -1.9], lente: 36 },
  integracao: { de: [6.75, 2.4, 0.3], para: [6.2, 1.15, -3.4], lente: 41 },
};
const OLHO_DA_CAMERA: Vista = { de: [1.9, 2.55, 0.75], para: [-3.4, 0, 3.2], lente: 62 };

/** Onde se clica: a caixa em volta de cada equipamento e o ponto que o marca. */
const ALVOS: Record<Posto, { centro: [number, number, number]; tamanho: [number, number, number]; ponto: [number, number, number] }> = {
  ponto: { centro: [3.6, 1.1, -1.5], tamanho: [2.8, 2.1, 1.2], ponto: [2.36, 1.72, -1.25] },
  integracao: { centro: [6.72, 1.08, -3.7], tamanho: [0.8, 2, 0.9], ponto: [6.72, 2.15, -3.4] },
  acesso: { centro: [0.75, 1.3, 0.4], tamanho: [2.5, 2.5, 1.3], ponto: [1.02, 1.83, 0.2] },
  camera: { centro: [1.9, 3, 0.6], tamanho: [0.7, 0.6, 0.7], ponto: [1.9, 2.85, 0.75] },
  cancela: { centro: [-6.3, 0.8, 0.3], tamanho: [4, 1.2, 0.5], ponto: [-4.75, 1.15, 0.3] },
  sensores: { centro: [-6.3, 0.2, -0.3], tamanho: [4.6, 0.5, 3.2], ponto: [-6.45, 0.05, -0.75] },
};

/** O laço cortado no asfalto, com os cantos chanfrados, e o rabicho até a cancela. */
const LACO: [number, number][] = [[-4.98, 0.12], [-5.3, -0.1], [-5.6, -0.32], [-5.6, -1.2], [-5.8, -1.4], [-7.2, -1.4], [-7.4, -1.2], [-7.4, -0.3], [-7.2, -0.1], [-5.82, -0.1], [-5.6, -0.32]];
/** Onde ficam as fotocélulas: os dois postes e a linha do feixe. */
const FEIXE = { esquerda: -8.3, direita: -4.55, altura: 0.4, z: 1.15 } as const;

/** O lugar de cada um na fila do ponto, do relógio para trás. */
const FILA: [number, number][] = [[3.0, -1.5], [3.72, -1.5], [4.44, -1.5]];
const OLHAR = { relogio: -Math.PI / 2, parede: Math.PI, rua: -Math.PI / 2 } as const;
/** Em quantos pedaços o fio é desenhado: é o que faz ele crescer aos poucos. */
const PEDACOS = 220;
const TECNICO_PARADO: [number, number] = [-3.72, 0.75];

const EQUIPE = {
  fila: [
    { pele: "#8a5a3c", cabelo: "#17120f", camisa: "#2f6fed", calca: "#28323a", cracha: true },
    { pele: "#e2ae8a", cabelo: "#5a3220", camisa: "#f2f2ee", calca: "#39464d", cracha: true },
    { pele: "#5f3b28", cabelo: "#100d0c", camisa: "#e2574c", calca: "#22292e", cracha: true },
  ],
  visita: { pele: "#c98d66", cabelo: "#241812", camisa: "#0f9d6a", calca: "#2b353b" },
  tecnico: { pele: "#a86f4b", cabelo: "#17120f", camisa: "#ff7a1a", calca: "#26343f", capacete: true },
} satisfies Record<string, Aparencia | Aparencia[]>;

const COR = {
  parede: "#eef0ee",
  piso: "#cfd5d6",
  asfalto: "#4b5357",
  grafite: "#1b2225",
  aco: "#aab3b6",
  amarelo: "#ffc21a",
  verde: "#16d67a",
  vermelho: "#ff4a3d",
} as const;

const mat = (color: string, roughness = 0.6, metalness = 0) => new T.MeshStandardMaterial({ color, roughness, metalness });
const luz = (color: string, forca = 1.6) => new T.MeshStandardMaterial({ color: "#000", emissive: color, emissiveIntensity: forca });
const aproximar = (atual: number, alvo: number, ritmo: number, dt: number) => T.MathUtils.damp(atual, alvo, ritmo, dt);
const suave = (t: number) => t * t * (3 - 2 * t);

export class Portaria {
  private readonly render: T.WebGLRenderer;
  private readonly cena = new T.Scene();
  private readonly olho = new T.PerspectiveCamera(30, 1, 0.1, 120);
  private readonly alvo = new T.Vector3();
  private readonly medidor: ResizeObserver;
  private readonly descartar: { dispose(): void }[] = [];
  private readonly leds = new Map<string, T.MeshStandardMaterial>();
  private readonly sol = new T.DirectionalLight("#fff4e2", 2.7);
  private readonly caixas: T.Mesh[] = [];
  private readonly raio = new T.Raycaster();
  /** Quanto a pessoa girou a portaria com o mouse, e para onde está indo. */
  private giro = new T.Vector2();
  private querGiro = new T.Vector2();
  private sombraDe = "";
  private nitidez = Math.min(devicePixelRatio, 2);
  private lentos = 0;
  private medidos = 0;
  /** Recebe, a cada quadro, onde cada equipamento está na tela. */
  aoMarcar?: (posto: Posto, x: number, y: number) => void;
  private readonly mat = {
    parede: mat(COR.parede, 0.85),
    piso: mat(COR.piso, 0.9),
    asfalto: mat(COR.asfalto, 0.95),
    grafite: mat(COR.grafite, 0.38, 0.25),
    aco: mat(COR.aco, 0.32, 0.85),
    branco: mat("#ffffff", 0.35),
    amarelo: mat(COR.amarelo, 0.55),
    verde: mat("#10a45c", 0.45),
    vidro: new T.MeshStandardMaterial({ color: "#26343a", roughness: 0.08, metalness: 0.6 }),
    ledDaHaste: luz(COR.vermelho),
    ledDoLeitor: luz("#ffffff", 0.5),
  };

  private readonly vistas: Vista[];
  private readonly etapaDaCamera: number;
  private haste!: T.Group;
  private van!: T.Group;
  private porta!: T.Group;
  private domo!: T.Group;
  private cone!: T.Mesh;
  private registro!: { tela: T.CanvasTexture; relogio: T.CanvasTexture };
  private fila: Pessoa[] = [];
  private visita!: Pessoa;
  /** A luz do leitor no rosto de quem está sendo identificado. */
  private leitura!: T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>;
  private lendo = 0;
  private tecnico!: Pessoa;
  private feixe!: T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>;
  private fio!: T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>;
  /** Quanto do laço já foi passado, de 0 a 1, e se as fotocélulas estão ligadas. */
  private passado = 1;
  private ligado = { fio: 1, feixe: true };
  private instalando = false;
  private batendo = false;
  private semBater = 0;
  private rostos!: { espera: T.Texture; liberado: T.Texture };
  private visor!: T.MeshBasicMaterial;
  private pulsos: { ponto: T.Mesh; curva: T.CurvePath<T.Vector3>; fase: number }[] = [];

  private etapa = 0;
  private etapaSuave = 0;
  private pelaCamera = 0;
  private quer = { haste: 0, van: -4.7, porta: 0, pelaCamera: 0 };
  private vanEsperando = false;
  private envio = 0;
  private percorrido = 0;
  private relogios = new Set<ReturnType<typeof setTimeout>>();
  private quadro = 0;
  private antes = 0;
  private tempo = 0;
  private estreito = false;

  constructor(
    canvas: HTMLCanvasElement,
    private readonly parado: boolean,
    /** A ordem das paradas é a dos serviços na página. */
    private readonly postos: Posto[],
  ) {
    this.vistas = [GERAL, ...postos.map((p) => VISTAS[p])];
    this.etapaDaCamera = postos.indexOf("camera") + 1;
    this.render = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    this.render.shadowMap.enabled = true;
    this.render.shadowMap.type = T.PCFShadowMap;
    this.render.toneMapping = T.NeutralToneMapping;
    this.iluminar();
    this.terreno();
    this.cancela();
    this.predio();
    this.acesso();
    this.vigilancia();
    this.sala();
    this.sensores();
    this.pessoas();
    this.cabos();
    for (const grupo of [this.cena, this.haste, this.van, this.porta]) this.fundir(grupo);
    for (const posto of postos) {
      const { centro, tamanho } = ALVOS[posto];
      const caixa = new T.Mesh(new T.BoxGeometry(...tamanho));
      caixa.position.set(...centro);
      caixa.visible = false;
      caixa.name = posto;
      caixa.updateMatrixWorld();
      this.caixas.push(caixa);
    }
    this.medidor = new ResizeObserver(() => this.medir());
    this.medidor.observe(canvas);
    this.medir();
  }

  /* ---------- Peças ---------- */

  /** Junta as peças paradas que têm o mesmo material: a placa de vídeo recebe dezenas de desenhos em vez de centenas. */
  private fundir(grupo: T.Object3D) {
    const lotes = new Map<string, T.Mesh[]>();
    const soltas = new Set<T.Object3D>(this.pulsos.map((p) => p.ponto));
    for (const peca of grupo.children) {
      if (!(peca instanceof T.Mesh) || soltas.has(peca) || !(peca.material instanceof T.MeshStandardMaterial)) continue;
      const chave = `${peca.material.uuid}${peca.castShadow}`;
      lotes.set(chave, [...(lotes.get(chave) ?? []), peca]);
    }
    for (const pecas of lotes.values()) {
      if (pecas.length < 2) continue;
      const geometrias = pecas.map((p) => {
        p.updateMatrix();
        const g: T.BufferGeometry = p.geometry.index ? p.geometry.toNonIndexed() : p.geometry.clone();
        return g.applyMatrix4(p.matrix);
      });
      const [modelo] = pecas;
      const unica = new T.Mesh(mergeGeometries(geometrias), modelo!.material);
      unica.castShadow = modelo!.castShadow;
      unica.receiveShadow = true;
      for (const g of geometrias) g.dispose();
      for (const p of pecas) p.geometry.dispose();
      grupo.remove(...pecas);
      grupo.add(unica);
    }
  }

  /** Um material por cor e força de led. */
  private led(cor: string, forca: number) {
    const chave = cor + forca;
    const m = this.leds.get(chave) ?? luz(cor, forca);
    this.leds.set(chave, m);
    return m;
  }

  private caixa(m: T.Material, [l, a, p]: [number, number, number], [x, y, z]: [number, number, number], raio = 0.02, dono: T.Object3D = this.cena) {
    const menor = Math.min(l, a, p);
    const peca = new T.Mesh(raio ? new RoundedBoxGeometry(l, a, p, 4, Math.min(raio, menor * 0.49)) : new T.BoxGeometry(l, a, p), m);
    peca.position.set(x, y, z);
    peca.castShadow = peca.receiveShadow = true;
    dono.add(peca);
    return peca;
  }

  private cilindro(m: T.Material, raio: number, altura: number, [x, y, z]: [number, number, number], eixo: "x" | "y" | "z" = "y", dono: T.Object3D = this.cena) {
    const peca = new T.Mesh(new T.CylinderGeometry(raio, raio, altura, 32), m);
    if (eixo === "x") peca.rotation.z = Math.PI / 2;
    if (eixo === "z") peca.rotation.x = Math.PI / 2;
    peca.position.set(x, y, z);
    peca.castShadow = peca.receiveShadow = true;
    dono.add(peca);
    return peca;
  }

  private iluminar() {
    const pmrem = new T.PMREMGenerator(this.render);
    const ambiente = new RoomEnvironment();
    const mapa = pmrem.fromScene(ambiente, 0.04);
    this.cena.environment = mapa.texture;
    this.cena.environmentIntensity = 0.55;
    ambiente.dispose();
    pmrem.dispose();
    this.descartar.push(mapa);

    const { sol } = this;
    sol.position.set(-9, 15, 11);
    sol.castShadow = true;
    sol.shadow.autoUpdate = false;
    sol.shadow.mapSize.set(2048, 2048);
    sol.shadow.radius = 5;
    sol.shadow.normalBias = 0.03;
    Object.assign(sol.shadow.camera, { left: -13, right: 13, top: 12, bottom: -12, near: 1, far: 45 });
    this.cena.add(sol, new T.HemisphereLight("#eaf4ff", "#b9c0bd", 0.55));
  }

  private terreno() {
    const { piso, asfalto, amarelo, branco } = this.mat;
    // A sombra cai direto na página: o fundo é o do próprio site
    const chao = new T.Mesh(new T.PlaneGeometry(90, 90), new T.ShadowMaterial({ opacity: 0.17 }));
    chao.rotation.x = -Math.PI / 2;
    chao.position.y = -0.34;
    chao.receiveShadow = true;
    this.cena.add(chao);

    this.caixa(asfalto, [16.4, 0.3, 12], [-0.4, -0.19, -0.6], 0.12);
    this.caixa(piso, [12, 0.16, 6.9], [1.7, 0.02, -2.4], 0.05);
    this.caixa(amarelo, [12.02, 0.17, 0.13], [1.7, 0.02, 1.08], 0.03);
    this.caixa(amarelo, [0.13, 0.17, 6.9], [-4.24, 0.02, -2.4], 0.03);
    for (let i = 0; i < 5; i++) this.caixa(branco, [0.1, 0.01, 1.1], [-6.4, -0.037, -5.4 + i * 2.3], 0).castShadow = false;
    for (let i = 0; i < 6; i++) this.caixa(branco, [0.32, 0.01, 1.5], [-1.1 + i * 0.62, -0.037, 2.6], 0).castShadow = false;
  }

  private cancela() {
    const { grafite, branco, amarelo, ledDaHaste, aco } = this.mat;
    const x = -4.75;
    const z = 0.2;
    this.caixa(grafite, [0.42, 1.06, 0.36], [x, 0.5, z], 0.07);
    this.caixa(ledDaHaste, [0.43, 0.045, 0.37], [x, 0.93, z], 0.02).castShadow = false;
    this.haste = new T.Group();
    this.haste.position.set(x, 0.82, z + 0.24);
    this.caixa(grafite, [0.3, 0.24, 0.1], [-0.05, 0, 0], 0.05, this.haste);
    this.caixa(branco, [3.3, 0.1, 0.055], [-1.75, 0, 0.01], 0.025, this.haste);
    for (let i = 0; i < 5; i++) this.caixa(amarelo, [0.26, 0.102, 0.058], [-0.75 - i * 0.6, 0, 0.01], 0.01, this.haste);
    this.caixa(ledDaHaste, [3.2, 0.018, 0.02], [-1.75, 0.055, 0.01], 0.008, this.haste).castShadow = false;
    this.cena.add(this.haste);
    // Apoio da ponta e fotocélulas
    this.caixa(aco, [0.09, 0.78, 0.09], [-8.1, 0.32, z + 0.25], 0.02);
    for (const px of [-4.5, -8.35]) {
      this.caixa(grafite, [0.1, 0.55, 0.1], [px, 0.2, z + 0.95], 0.02);
      this.caixa(ledDaHaste, [0.04, 0.05, 0.02], [px, 0.4, z + 1.005], 0.005);
    }

    // Van de entrega
    const van = new T.Group();
    this.caixa(branco, [1.5, 1.12, 2.35], [0, 1.0, -0.45], 0.14, van);
    this.caixa(branco, [1.5, 0.62, 3.3], [0, 0.66, 0], 0.13, van);
    const cabine = this.caixa(this.mat.vidro, [1.36, 0.56, 0.9], [0, 1.16, 0.62], 0.16, van);
    cabine.rotation.x = -0.34;
    this.caixa(branco, [1.4, 0.08, 0.72], [0, 1.52, 0.42], 0.04, van);
    this.caixa(grafite, [1.52, 0.16, 3.32], [0, 0.37, 0], 0.06, van);
    this.caixa(grafite, [0.72, 0.12, 0.03], [0, 0.63, 1.645], 0.02, van);
    for (const lado of [-1, 1]) {
      this.caixa(this.led("#fff6dc", 1.2), [0.26, 0.13, 0.04], [lado * 0.55, 0.72, 1.64], 0.03, van);
      this.caixa(grafite, [0.1, 0.18, 0.12], [lado * 0.82, 1.08, 0.8], 0.03, van);
      this.caixa(this.mat.vidro, [0.02, 0.36, 0.5], [lado * 0.745, 1.18, 0.38], 0.01, van);
      for (const eixo of [-1.0, 1.05]) {
        this.cilindro(grafite, 0.29, 0.2, [lado * 0.68, 0.27, eixo], "x", van);
        this.cilindro(aco, 0.15, 0.21, [lado * 0.685, 0.27, eixo], "x", van);
      }
    }
    van.position.set(-6.45, -0.04, this.quer.van);
    this.van = van;
    this.cena.add(van);
  }

  private predio() {
    const { parede, aco, grafite } = this.mat;
    const topo = 3.1;
    // Fachada com o vão da porta (x de -0.5 a 0.5) e a sala aberta à direita
    this.caixa(parede, [2.9, topo, 0.18], [-1.97, 0.1 + topo / 2, 0], 0.01);
    this.caixa(parede, [1.75, topo, 0.18], [1.4, 0.1 + topo / 2, 0], 0.01);
    this.caixa(parede, [1.06, 0.78, 0.18], [0, topo - 0.29, 0], 0.01);
    this.caixa(parede, [0.18, topo, 4.4], [-3.33, 0.1 + topo / 2, -2.1], 0.01);
    this.caixa(parede, [0.16, topo, 4.3], [2.2, 0.1 + topo / 2, -2.1], 0.01);
    this.caixa(parede, [10.7, topo, 0.18], [1.95, 0.1 + topo / 2, -4.3], 0.01);
    this.caixa(parede, [0.16, topo, 4.3], [7.25, 0.1 + topo / 2, -2.1], 0.01);
    this.caixa(grafite, [6.4, 0.16, 5.7], [-0.45, topo + 0.18, -1.7], 0.03);
    // Rufo e pilar da marquise
    this.caixa(this.mat.amarelo, [6.42, 0.05, 0.04], [-0.45, topo + 0.18, 1.155], 0.01);
    this.cilindro(aco, 0.05, topo, [2.55, 0.1 + topo / 2, 0.95]);
    this.caixa(this.mat.piso, [4.9, 0.05, 4.1], [4.72, 0.11, -2.1], 0.01);
  }

  private acesso() {
    const { aco, grafite, verde, ledDoLeitor } = this.mat;
    // Porta de grade, com dobradiça à esquerda
    this.porta = new T.Group();
    this.porta.position.set(-0.48, 0.1, 0.02);
    for (const [l, a, x, y] of [
      [0.96, 0.07, 0.48, 0.05],
      [0.96, 0.07, 0.48, 2.17],
      [0.07, 2.18, 0.035, 1.11],
      [0.07, 2.18, 0.925, 1.11],
      [0.96, 0.07, 0.48, 1.08],
    ] as const)
      this.caixa(grafite, [l, a, 0.06], [x, y, 0], 0.01, this.porta);
    for (let i = 1; i < 10; i++) this.caixa(aco, [0.014, 2.1, 0.014], [i * 0.094, 1.1, 0], 0, this.porta);
    for (let i = 1; i < 20; i++) this.caixa(aco, [0.9, 0.014, 0.014], [0.48, i * 0.106, 0], 0, this.porta);
    this.caixa(aco, [0.05, 0.3, 0.09], [0.86, 1.1, 0.06], 0.02, this.porta);
    this.cena.add(this.porta);
    // Eletroímã no batente
    this.caixa(aco, [0.42, 0.09, 0.08], [0.2, 2.24, -0.09], 0.015);
    this.caixa(ledDoLeitor, [0.05, 0.02, 0.01], [0.2, 2.25, 0.1], 0.004);

    // Leitor facial
    this.rostos = { espera: this.desenharRosto(false), liberado: this.desenharRosto(true) };
    this.visor = new T.MeshBasicMaterial({ map: this.rostos.espera, toneMapped: false });
    this.caixa(grafite, [0.27, 0.5, 0.075], [1.02, 1.5, 0.13], 0.035);
    const tela = new T.Mesh(new T.PlaneGeometry(0.225, 0.36), this.visor);
    tela.position.set(1.02, 1.53, 0.169);
    this.cena.add(tela);
    this.cilindro(this.mat.vidro, 0.013, 0.01, [1.02, 1.735, 0.17], "z");
    // Botoeira de emergência
    this.caixa(verde, [0.19, 0.19, 0.1], [1.72, 1.32, 0.14], 0.025);
    this.cilindro(this.mat.branco, 0.052, 0.04, [1.72, 1.32, 0.2], "z");
    // Caixa hermética
    this.caixa(aco, [0.52, 0.4, 0.17], [1.38, 2.35, 0.17], 0.03);
    for (const [cx, cy] of [[-0.21, 0.15], [0.21, 0.15], [-0.21, -0.15], [0.21, -0.15]] as const) this.cilindro(grafite, 0.016, 0.01, [1.38 + cx, 2.35 + cy, 0.258], "z");
    // Eletrodutos
    this.cilindro(aco, 0.022, 0.62, [1.02, 2.04, 0.12]);
    this.cilindro(aco, 0.022, 0.75, [1.72, 1.78, 0.12]);
    this.cilindro(aco, 0.022, 0.24, [1.18, 2.35, 0.12], "x");
    this.cilindro(aco, 0.022, 0.24, [1.66, 2.15, 0.12], "x");
    this.cilindro(aco, 0.022, 0.65, [1.38, 2.85, 0.12]);
  }

  private desenharRosto(ok: boolean) {
    const c = document.createElement("canvas");
    c.width = 270;
    c.height = 432;
    const g = c.getContext("2d")!;
    g.fillStyle = ok ? "#0f9d58" : "#10181b";
    g.fillRect(0, 0, 270, 432);
    g.strokeStyle = "#fff";
    g.lineWidth = 11;
    g.lineCap = g.lineJoin = "round";
    g.beginPath();
    if (ok) {
      g.arc(135, 190, 78, 0, 7);
      g.moveTo(98, 192);
      g.lineTo(125, 220);
      g.lineTo(174, 163);
    } else {
      g.ellipse(135, 190, 58, 78, 0, 0, 7);
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
        g.moveTo(135 + sx * 98, 190 + sy * 78);
        g.lineTo(135 + sx * 98, 190 + sy * 118);
        g.lineTo(135 + sx * 58, 190 + sy * 118);
      }
    }
    g.stroke();
    g.fillStyle = "#fff";
    g.font = "600 32px sans-serif";
    g.textAlign = "center";
    g.fillText(ok ? "Liberado" : "Olhe aqui", 135, 382);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    this.descartar.push(t);
    return t;
  }

  private vigilancia() {
    const { branco, vidro, grafite } = this.mat;
    this.cilindro(branco, 0.19, 0.07, [1.9, 3.14, 0.6]);
    this.domo = new T.Group();
    this.domo.position.set(1.9, 3.03, 0.6);
    const esfera = new T.Mesh(new T.SphereGeometry(0.165, 40, 28), branco);
    this.domo.add(esfera);
    this.cilindro(grafite, 0.1, 0.04, [0, 0, 0.145], "z", this.domo);
    this.cilindro(vidro, 0.055, 0.03, [0, 0.01, 0.168], "z", this.domo);
    this.caixa(vidro, [0.07, 0.03, 0.02], [0, -0.065, 0.16], 0.005, this.domo);
    // Campo de visão
    const geo = new T.ConeGeometry(1.5, 4.6, 48, 1, true);
    geo.translate(0, -2.3, 0);
    geo.rotateX(-Math.PI / 2);
    this.cone = new T.Mesh(geo, new T.MeshBasicMaterial({ color: COR.verde, transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide }));
    this.domo.add(this.cone);
    // Ela gira o tempo todo: sem sombra própria, a sombra da cena não precisa ser refeita a cada quadro
    this.domo.traverse((o) => (o.castShadow = false));
    this.domo.rotation.order = "YXZ";
    this.domo.rotation.x = 0.5;
    this.cena.add(this.domo);
  }

  private sala() {
    const { grafite, aco, branco, vidro } = this.mat;
    // Tela grande na parede do fundo e relógio de ponto na lateral: mostram a mesma batida
    this.caixa(grafite, [3.5, 1.86, 0.09], [4.35, 1.95, -4.13], 0.05);
    this.registro = { tela: this.lousa(1360, 700), relogio: this.lousa(420, 300) };
    const visor = (mapa: T.Texture, l: number, a: number) => {
      const v = new T.Mesh(new T.PlaneGeometry(l, a), new T.MeshBasicMaterial({ map: mapa, toneMapped: false }));
      this.cena.add(v);
      return v;
    };
    visor(this.registro.tela, 3.38, 1.74).position.set(4.35, 1.95, -4.08);
    this.caixa(grafite, [0.09, 0.44, 0.36], [2.32, 1.33, -1.25], 0.035);
    const relogio = visor(this.registro.relogio, 0.29, 0.207);
    relogio.position.set(2.368, 1.41, -1.25);
    relogio.rotation.y = Math.PI / 2;
    this.caixa(this.led(COR.verde, 1.5), [0.01, 0.018, 0.2], [2.366, 1.2, -1.25], 0.004).castShadow = false;
    this.cilindro(aco, 0.02, 1.5, [2.31, 2.3, -1.25]);
    this.mostrarBatida(false);
    // Mesa e notebook
    this.caixa(branco, [2.3, 0.06, 0.85], [4.2, 0.86, -2.75], 0.02);
    for (const px of [3.15, 5.25]) this.caixa(grafite, [0.05, 0.74, 0.7], [px, 0.48, -2.75], 0.01);
    this.caixa(aco, [0.52, 0.02, 0.36], [4.0, 0.9, -2.75], 0.008);
    const tampa = this.caixa(aco, [0.52, 0.34, 0.016], [4.0, 1.06, -2.56], 0.008);
    tampa.rotation.x = 0.28;
    this.cilindro(branco, 0.04, 0.1, [4.75, 0.94, -2.8]);
    // Rack
    this.caixa(grafite, [0.72, 1.9, 0.75], [6.72, 1.08, -3.7], 0.03);
    for (let i = 0; i < 9; i++) {
      this.caixa(vidro, [0.6, 0.13, 0.02], [6.72, 0.4 + i * 0.17, -3.32], 0.008);
      for (let j = 0; j < 4; j++) this.caixa(this.led(COR.verde, i % 3 ? 1.4 : 0.35), [0.022, 0.022, 0.01], [6.5 + j * 0.06, 0.4 + i * 0.17, -3.305], 0.004).castShadow = false;
    }
  }

  private lousa(largura: number, altura: number) {
    const c = document.createElement("canvas");
    c.width = largura;
    c.height = altura;
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 8;
    this.descartar.push(t);
    return t;
  }

  /** A batida aparece no relógio de ponto e na tela da sala ao mesmo tempo. */
  private mostrarBatida(ok: boolean) {
    const hora = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    for (const t of [this.registro.relogio, this.registro.tela]) {
      const { width: l, height: a } = t.image as HTMLCanvasElement;
      const g = (t.image as HTMLCanvasElement).getContext("2d")!;
      g.fillStyle = ok ? "#0f9d58" : "#10181b";
      g.fillRect(0, 0, l, a);
      g.fillStyle = "#fff";
      g.textAlign = "center";
      g.font = `600 ${a * 0.46}px "Host Grotesk Variable", sans-serif`;
      g.fillText(hora, l / 2, a * 0.55);
      g.font = `500 ${a * 0.125}px "Host Grotesk Variable", sans-serif`;
      g.fillText(ok ? "Ponto registrado" : "Aproxime o crachá", l / 2, a * 0.8);
      t.needsUpdate = true;
    }
  }

  private sensores() {
    const curva = new T.CurvePath<T.Vector3>();
    const v = LACO.map(([x, z]) => new T.Vector3(x, 0, z));
    for (let i = 1; i < v.length; i++) curva.add(new T.LineCurve3(v[i - 1]!, v[i]!));
    // O corte no asfalto, aberto, e o fio que vai dentro dele
    const corte = new T.Mesh(new T.TubeGeometry(curva, PEDACOS, 0.06, 6), new T.MeshBasicMaterial({ color: "#1d2427" }));
    corte.scale.y = 0.06;
    corte.position.y = -0.034;
    this.fio = new T.Mesh(new T.TubeGeometry(curva, PEDACOS, 0.028, 6), new T.MeshBasicMaterial({ toneMapped: false }));
    this.fio.position.y = -0.022;
    this.feixe = new T.Mesh(new T.CylinderGeometry(0.014, 0.014, 1, 8).rotateZ(Math.PI / 2), new T.MeshBasicMaterial({ toneMapped: false, transparent: true, opacity: 0.8 }));
    this.feixe.position.set(0, FEIXE.altura, FEIXE.z);
    this.cena.add(corte, this.fio, this.feixe);
  }

  private pessoas() {
    // Sombra de contato desenhada: quem anda o tempo todo não faz a sombra da cena ser refeita
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const mancha = g.createRadialGradient(64, 64, 6, 64, 64, 62);
    mancha.addColorStop(0, "rgb(16 24 27 / 0.5)");
    mancha.addColorStop(1, "rgb(16 24 27 / 0)");
    g.fillStyle = mancha;
    g.fillRect(0, 0, 128, 128);
    const mapa = new T.CanvasTexture(c);
    this.descartar.push(mapa);
    const sombra = new T.MeshBasicMaterial({ map: mapa, transparent: true, depthWrite: false });
    const piso = (x: number, z: number) => (x < -4.24 || x > 7.7 || z > 1.08 ? -0.04 : x > 2.27 && z < -0.05 ? 0.135 : 0.1);
    const criar = (a: Aparencia, [x, z]: [number, number], rumo: number) => {
      const p = new Pessoa(a, sombra, piso).por(x, z, rumo);
      this.cena.add(p.grupo);
      return p;
    };
    this.fila = EQUIPE.fila.map((a, i) => criar(a, FILA[i]!, OLHAR.relogio));
    this.visita = criar(EQUIPE.visita, [1.02, 0.92], OLHAR.parede);
    const facho = new T.ConeGeometry(0.2, 0.62, 4, 1, true).rotateY(Math.PI / 4).rotateX(-Math.PI / 2);
    this.leitura = new T.Mesh(facho, new T.MeshBasicMaterial({ color: COR.verde, transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide }));
    this.leitura.position.set(1.02, 1.68, 0.48);
    this.cena.add(this.leitura);
    this.tecnico = criar(EQUIPE.tecnico, TECNICO_PARADO, OLHAR.rua);
  }

  /** O cabo que liga tudo: cancela, porta, câmera e sala. */
  private cabos() {
    const trajetos: [number, number, number][][] = [
      [[-4.55, 0.14, 0.2], [-3.75, 0.14, 0.2], [-3.75, 0.14, 0.62], [6.95, 0.14, 0.62], [6.95, 0.16, -3.3]],
      [[1.38, 3.05, 0.13], [2.32, 3.05, 0.13], [2.32, 3.05, -4.15], [6.72, 3.05, -4.15], [6.72, 2.05, -4.0]],
    ];
    const trilho = this.mat.grafite;
    trajetos.forEach((pontos, i) => {
      const curva = new T.CurvePath<T.Vector3>();
      const v = pontos.map((p) => new T.Vector3(...p));
      for (let k = 1; k < v.length; k++) {
        const [a, b] = [v[k - 1]!, v[k]!];
        curva.add(new T.LineCurve3(a, b));
        const d = b.clone().sub(a);
        this.caixa(trilho, [Math.abs(d.x) + 0.07, Math.abs(d.y) + 0.07, Math.abs(d.z) + 0.07], a.clone().lerp(b, 0.5).toArray() as [number, number, number], 0.02);
      }
      for (let n = 0; n < 4; n++) {
        const ponto = this.caixa(this.led(COR.verde, 2.4), [0.14, 0.095, 0.14], [0, 0, 0], 0.04);
        ponto.castShadow = false;
        this.pulsos.push({ ponto, curva, fase: n / 4 + i * 0.12 });
      }
    });
  }

  /* ---------- Comandos ---------- */

  private depois(ms: number, fazer: () => void) {
    const r = setTimeout(() => {
      this.relogios.delete(r);
      fazer();
    }, ms);
    this.relogios.add(r);
  }

  /** O primeiro da fila passa o crachá, sai, e a fila anda. */
  private bater() {
    if (this.batendo || this.fila.some((p) => p.andando)) return;
    this.batendo = true;
    this.semBater = 0;
    const [primeiro, ...resto] = this.fila as [Pessoa, ...Pessoa[]];
    primeiro.pose = "estender";
    this.depois(420, () => {
      this.mostrarBatida(true);
      this.envio = 1;
    });
    this.depois(1500, () => {
      const [ux, uz] = FILA.at(-1)!;
      primeiro.ir([[3.05, -0.75], [ux + 0.75, -0.7], [ux + 0.8, uz], [ux, uz]], OLHAR.relogio);
      this.fila = [...resto, primeiro];
      this.depois(500, () => {
        resto.forEach((p, i) => p.ir([FILA[i]!], OLHAR.relogio));
        this.batendo = false;
      });
    });
    this.depois(2600, () => this.mostrarBatida(false));
  }

  /** Olha para o leitor, é reconhecido, entra, e a porta fecha atrás. */
  private identificar() {
    if (this.quer.porta || this.visita.andando) return;
    this.envio = 1;
    this.lendo = 1;
    this.depois(900, () => {
      this.lendo = 0;
      this.visor.map = this.rostos.liberado;
      this.mat.ledDoLeitor.emissive.set(COR.verde);
      this.quer.porta = 1;
      this.depois(650, () => this.visita.ir([[0.35, 0.95], [0.12, 0.35], [0.12, -1.5]], OLHAR.parede, () => this.receberOutro()));
    });
  }

  private receberOutro() {
    this.quer.porta = 0;
    this.visor.map = this.rostos.espera;
    this.mat.ledDoLeitor.emissive.set("#ffffff");
    this.visita.grupo.visible = false;
    this.depois(this.parado ? 0 : 900, () => {
      this.visita.grupo.visible = true;
      this.visita.por(3.6, 3.4, OLHAR.parede).ir([[1.6, 1.7], [1.02, 0.92]], OLHAR.parede);
    });
  }

  /** O técnico liga as fotocélulas, passa o fio do laço, e um veículo testa os dois. */
  private instalar() {
    if (this.instalando || this.quer.haste) return;
    this.instalando = true;
    this.ligado = { fio: 0, feixe: false };
    this.passado = 0;
    const t = this.tecnico;
    const trabalhar = (ms: number, feito: () => void) => {
      t.pose = "agachar";
      t.trabalhando = true;
      this.depois(this.parado ? 0 : ms, feito);
    };
    t.ir([[-4.0, 1.0]], OLHAR.rua, () =>
      trabalhar(1500, () => {
        this.ligado.feixe = true;
        this.depois(this.parado ? 0 : 500, () =>
          t.ir([[-4.0, -0.75], [-5.12, -0.75]], OLHAR.rua, () => {
            this.ligado.fio = 1;
            trabalhar(2700, () =>
              t.ir([[-4.0, -0.75], [-3.8, 0.3], TECNICO_PARADO], OLHAR.rua, () => {
                this.instalando = false;
                this.acionar("cancela");
              }),
            );
          }),
        );
      }),
    );
  }

  /** Liga o equipamento da parada, como o botão de verdade faria. */
  acionar(posto: Posto) {
    if (posto === "cancela") {
      if (this.quer.haste || this.instalando) return this.quer.pelaCamera === 1;
      this.quer.haste = 1;
      this.mat.ledDaHaste.emissive.set(COR.verde);
      this.vanEsperando = true;
      this.envio = 1;
    } else if (posto === "acesso") {
      this.identificar();
    } else if (posto === "camera") {
      this.quer.pelaCamera = this.quer.pelaCamera ? 0 : 1;
    } else if (posto === "integracao") {
      this.envio = 1;
    } else if (posto === "sensores") {
      this.instalar();
    } else {
      this.bater();
    }
    return this.quer.pelaCamera === 1;
  }

  /** 0 é a vista geral; de 1 em diante, as paradas. Aceita o meio do caminho. */
  irPara(etapa: number) {
    this.etapa = T.MathUtils.clamp(etapa, 0, this.vistas.length - 1);
    if (Math.abs(this.etapa - this.etapaDaCamera) > 0.45) this.quer.pelaCamera = 0;
    return this.quer.pelaCamera === 1;
  }

  /** O equipamento sob o ponteiro (coordenadas da tela). */
  em(x: number, y: number): Posto | undefined {
    const r = this.render.domElement.getBoundingClientRect();
    this.raio.setFromCamera(new T.Vector2(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2), this.olho);
    return this.raio.intersectObjects(this.caixas, false)[0]?.object.name as Posto | undefined;
  }

  /** Vira a portaria com o mouse. Os valores são frações de volta, com limite para não passar por trás da parede. */
  girar(x: number, y: number) {
    this.querGiro.set(T.MathUtils.clamp(x, -0.62, 0.62), T.MathUtils.clamp(y, -0.22, 0.22));
  }

  ligar() {
    if (this.quadro) return;
    this.antes = performance.now();
    const passo = (agora: number) => {
      this.quadro = requestAnimationFrame(passo);
      this.poupar(agora - this.antes);
      // O primeiro quadro pode trazer um horário anterior ao de agora
      this.desenhar(T.MathUtils.clamp((agora - this.antes) / 1000, 0, 0.05));
      this.antes = agora;
    };
    this.quadro = requestAnimationFrame(passo);
  }

  /** Placa fraca: baixa a nitidez aos poucos até o movimento ficar liso. */
  private poupar(ms: number) {
    if (ms > 200) return;
    this.medidos++;
    if (ms > 21) this.lentos++;
    if (this.medidos < 45) return;
    if (this.lentos > 20 && this.nitidez > 1) {
      this.nitidez = Math.max(1, this.nitidez - 0.25);
      this.medir();
    }
    this.medidos = this.lentos = 0;
  }

  desligar() {
    cancelAnimationFrame(this.quadro);
    this.quadro = 0;
  }

  fechar() {
    this.desligar();
    this.medidor.disconnect();
    for (const r of this.relogios) clearTimeout(r);
    this.cena.traverse((o) => {
      if (!(o instanceof T.Mesh)) return;
      o.geometry.dispose();
      for (const m of [o.material].flat()) m.dispose();
    });
    for (const c of this.caixas) c.geometry.dispose();
    for (const d of this.descartar) d.dispose();
    this.render.dispose();
  }

  /* ---------- Quadro ---------- */

  private medir() {
    const { clientWidth: l, clientHeight: a } = this.render.domElement;
    if (!l || !a) return;
    this.render.setPixelRatio(this.nitidez);
    this.render.setSize(l, a, false);
    this.estreito = l < 900;
    this.desenhar(0);
  }

  private enquadrar() {
    const { clientWidth: l, clientHeight: a } = this.render.domElement;
    const i = Math.min(this.vistas.length - 2, Math.floor(this.etapaSuave));
    const t = suave(this.etapaSuave - i);
    const [v, w] = [this.vistas[i]!, this.vistas[i + 1]!];
    const p = suave(this.pelaCamera);
    const de = new T.Vector3(...v.de).lerp(new T.Vector3(...w.de), t).lerp(new T.Vector3(...OLHO_DA_CAMERA.de), p);
    this.alvo.set(...v.para).lerp(new T.Vector3(...w.para), t).lerp(new T.Vector3(...OLHO_DA_CAMERA.para), p);
    const lente = T.MathUtils.lerp(T.MathUtils.lerp(v.lente, w.lente, t), OLHO_DA_CAMERA.lente, p);
    // Tela estreita: afasta para o assunto caber na largura
    const geral = Math.max(0, 1 - this.etapaSuave);
    const proporcao = l / a;
    const folga = Math.max(1, (T.MathUtils.lerp(0.95, 1.75, geral) / proporcao) ** 0.85);
    const braco = new T.Spherical().setFromVector3(de.sub(this.alvo).multiplyScalar(T.MathUtils.lerp(folga, 1, p)));
    // Na vista geral gira mais; perto do equipamento, só um pouco
    const liberdade = T.MathUtils.lerp(0.3, 1, geral) * (1 - p);
    braco.theta -= this.giro.x * liberdade;
    braco.phi = T.MathUtils.clamp(braco.phi - this.giro.y * liberdade, 0.5, 1.75);
    this.olho.position.setFromSpherical(braco).add(this.alvo);
    this.olho.fov = lente;
    this.olho.aspect = proporcao;
    this.olho.lookAt(this.alvo);
    // O texto fica à esquerda no computador e embaixo no celular; o assunto vai para o lado livre
    const [dx, dy] = this.estreito ? [0, T.MathUtils.lerp(0.2, -0.24, geral)] : [T.MathUtils.lerp(-0.17 - Math.max(0, 1350 - l) / 4200, 0, geral), T.MathUtils.lerp(0, -0.215 - Math.max(0, (780 - a) / 1500), geral)];
    this.olho.setViewOffset(l, a, dx * l * (1 - p), dy * a * (1 - p), l, a);
  }

  /** Pessoas, laço e feixe. */
  private mover(dt: number, ritmo: number) {
    // Só mexe quem pode aparecer na parada
    const longe = (posto: Posto, alcance: number) => this.etapaSuave > 0.9 && Math.abs(this.etapaSuave - this.postos.indexOf(posto) - 1) > alcance;
    const naFila = !longe("ponto", 1.4);
    for (const p of this.fila) {
      p.grupo.visible = naFila;
      if (naFila) p.passo(dt, ritmo);
    }
    this.visita.passo(dt, ritmo);
    this.tecnico.passo(dt, ritmo);
    this.leitura.material.opacity = aproximar(this.leitura.material.opacity, this.lendo * (0.38 + Math.sin(this.tempo * 16) * 0.12), 14 * ritmo, dt);
    this.leitura.visible = this.leitura.material.opacity > 0.01;
    this.semBater += dt;
    if (!this.parado && naFila && this.semBater > 3.4) this.bater();

    this.passado = this.parado ? this.ligado.fio : Math.min(this.ligado.fio, this.passado + dt / 2.5);
    this.fio.geometry.setDrawRange(0, Math.round(this.passado * PEDACOS) * 36);
    const z = this.van.position.z;
    this.fio.material.color.set(Math.abs(z + 0.75) < 2.2 ? COR.verde : "#ff9a3c");
    const cortado = Math.abs(z - FEIXE.z) < 1.65;
    const fim = cortado ? -5.7 : FEIXE.esquerda;
    this.feixe.visible = this.ligado.feixe;
    this.feixe.scale.x = FEIXE.direita - fim;
    this.feixe.position.x = (FEIXE.direita + fim) / 2;
    this.feixe.material.color.set(cortado ? COR.amarelo : COR.vermelho);
  }

  private desenhar(dt: number) {
    const ritmo = this.parado ? 1000 : 1;
    this.tempo += this.parado ? 0 : dt;
    this.etapaSuave = aproximar(this.etapaSuave, this.etapa, 5 * ritmo, dt || 1);
    this.pelaCamera = aproximar(this.pelaCamera, this.quer.pelaCamera, 4 * ritmo, dt);
    this.haste.rotation.z = aproximar(this.haste.rotation.z, this.quer.haste * -1.42, 4.5 * ritmo, dt);
    this.van.position.z = aproximar(this.van.position.z, this.quer.van, 1.9 * ritmo, dt);
    // A van só anda com a haste no alto, e a haste só desce depois que ela passou
    if (this.vanEsperando && this.haste.rotation.z < -1.15) {
      this.vanEsperando = false;
      this.quer.van = this.quer.van < 0 ? 3.4 : -4.7;
    } else if (this.quer.haste && !this.vanEsperando && Math.abs(this.van.position.z - this.quer.van) < 0.25) {
      this.quer.haste = 0;
      this.mat.ledDaHaste.emissive.set(COR.vermelho);
    }
    this.porta.rotation.y = aproximar(this.porta.rotation.y, this.quer.porta * 1.35, 4 * ritmo, dt);
    this.giro.x = aproximar(this.giro.x, this.querGiro.x, 6 * ritmo, dt);
    this.giro.y = aproximar(this.giro.y, this.querGiro.y, 6 * ritmo, dt);
    this.domo.rotation.y = -0.75 + Math.sin(this.tempo * 0.5) * 0.7;
    const naCamera = Math.max(0, 1 - Math.abs(this.etapaSuave - this.etapaDaCamera) * 2) * (1 - this.pelaCamera);
    const cone = this.cone.material as T.MeshBasicMaterial;
    cone.opacity = 0.2 * naCamera;
    this.domo.visible = this.pelaCamera < 0.5;
    // "Enviar os dados" acelera o que corre no cabo e volta ao ritmo normal
    this.envio = Math.max(0, this.envio - dt / 3);
    this.percorrido += this.parado ? 0 : dt * (0.07 + this.envio * 0.5);
    for (const { ponto, curva, fase } of this.pulsos) ponto.position.copy(curva.getPoint((fase + this.percorrido) % 1));
    this.mover(dt, ritmo);
    this.enquadrar();
    // A sombra só é refeita quando algo que faz sombra se mexe
    const sombra = [this.haste.rotation.z, this.van.position.z, this.porta.rotation.y].map((n) => n.toFixed(3)).join();
    if (sombra !== this.sombraDe) {
      this.sombraDe = sombra;
      this.sol.shadow.needsUpdate = true;
    }
    this.render.render(this.cena, this.olho);
    if (this.aoMarcar) {
      const { clientWidth: l, clientHeight: a } = this.render.domElement;
      for (const posto of this.postos) {
        const v = new T.Vector3(...ALVOS[posto].ponto).project(this.olho);
        this.aoMarcar(posto, ((v.x + 1) / 2) * l, ((1 - v.y) / 2) * a);
      }
    }
  }
}

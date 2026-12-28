import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type Aparencia = { pele: string; cabelo: string; camisa: string; calca: string; capacete?: boolean; cracha?: boolean };
export type Pose = "livre" | "estender" | "agachar";
type Ponto = [x: number, z: number];

const VELOCIDADE = 1.3;
const { damp } = T.MathUtils;

/** O caminho mais curto entre dois ângulos. */
const virar = (atual: number, alvo: number, dt: number) => {
  const falta = T.MathUtils.euclideanModulo(alvo - atual + Math.PI, Math.PI * 2) - Math.PI;
  return damp(atual, atual + falta, 9, dt);
};

/** Quem anda pela portaria: caminha por pontos, estende o crachá e se agacha para trabalhar. Olha para +z quando `rumo` é 0. */
export class Pessoa {
  readonly grupo = new T.Group();
  pose: Pose = "livre";
  /** Mexe a mão, como quem aperta um parafuso. */
  trabalhando = false;
  private readonly corpo = new T.Group();
  private readonly pernas: { quadril: T.Group; joelho: T.Group }[] = [];
  private readonly bracos: { ombro: T.Group; cotovelo: T.Group }[] = [];
  private rumo = 0;
  private caminho: Ponto[] = [];
  private aoChegar?: () => void;
  private passada = 0;
  private embalo = 0;
  private tempo = Math.random() * 9;

  constructor(
    { pele, cabelo, camisa, calca, capacete, cracha }: Aparencia,
    sombra: T.Material,
    /** A altura do piso em cada lugar. */
    private readonly piso: (x: number, z: number) => number,
  ) {
    const m = (color: string, roughness = 0.75) => new T.MeshStandardMaterial({ color, roughness });
    const [mPele, mCabelo, mCamisa, mCalca, mSapato] = [m(pele, 0.6), m(cabelo, 0.8), m(camisa), m(calca), m("#1b2225", 0.5)];
    const peca = (dono: T.Object3D, geo: T.BufferGeometry, material: T.Material, x: number, y: number, z: number) => {
      const p = new T.Mesh(geo, material);
      p.position.set(x, y, z);
      dono.add(p);
      return p;
    };
    const junta = (dono: T.Object3D, x: number, y: number, z = 0) => {
      const g = new T.Group();
      g.position.set(x, y, z);
      dono.add(g);
      return g;
    };

    const chao = new T.Mesh(new T.PlaneGeometry(0.95, 0.95), sombra);
    chao.rotation.x = -Math.PI / 2;
    chao.position.y = 0.012;
    this.grupo.add(chao, this.corpo);

    peca(this.corpo, new RoundedBoxGeometry(0.42, 0.58, 0.25, 5, 0.11), mCamisa, 0, 1.17, 0);
    peca(this.corpo, new RoundedBoxGeometry(0.37, 0.2, 0.235, 4, 0.08), mCalca, 0, 0.9, 0);
    peca(this.corpo, new T.CylinderGeometry(0.055, 0.06, 0.12, 16), mPele, 0, 1.48, 0);
    const cabeca = junta(this.corpo, 0, 1.63);
    peca(cabeca, new T.SphereGeometry(0.128, 28, 20), mPele, 0, 0, 0).scale.set(0.92, 1.12, 1);
    for (const lado of [-1, 1]) peca(cabeca, new T.SphereGeometry(0.015, 10, 8), mSapato, lado * 0.045, 0.012, 0.12);
    if (capacete) {
      const amarelo = m("#ffc21a", 0.4);
      peca(cabeca, new T.SphereGeometry(0.152, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), amarelo, 0, 0.045, 0);
      peca(cabeca, new T.CylinderGeometry(0.19, 0.19, 0.016, 28), amarelo, 0, 0.05, 0.025);
      const faixa = m("#f2f5f3", 0.4);
      for (const y of [1.08, 1.24]) peca(this.corpo, new RoundedBoxGeometry(0.428, 0.035, 0.258, 3, 0.017), faixa, 0, y, 0);
    } else {
      const topo = peca(cabeca, new T.SphereGeometry(0.142, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56), mCabelo, 0, 0.03, -0.016);
      topo.rotation.x = -0.42;
    }

    for (const lado of [-1, 1]) {
      const quadril = junta(this.corpo, lado * 0.095, 0.86);
      peca(quadril, new T.CapsuleGeometry(0.078, 0.3, 6, 14), mCalca, 0, -0.2, 0);
      const joelho = junta(quadril, 0, -0.41);
      peca(joelho, new T.CapsuleGeometry(0.064, 0.28, 6, 14), mCalca, 0, -0.19, 0);
      peca(joelho, new RoundedBoxGeometry(0.115, 0.085, 0.26, 3, 0.038), mSapato, 0, -0.405, 0.055);
      this.pernas.push({ quadril, joelho });

      const ombro = junta(this.corpo, lado * 0.245, 1.38);
      ombro.rotation.z = lado * 0.07;
      peca(ombro, new T.CapsuleGeometry(0.058, 0.2, 6, 14), mCamisa, 0, -0.125, 0);
      const cotovelo = junta(ombro, 0, -0.27);
      peca(cotovelo, new T.CapsuleGeometry(0.044, 0.2, 6, 14), mPele, 0, -0.12, 0);
      peca(cotovelo, new T.SphereGeometry(0.052, 14, 10), mPele, 0, -0.265, 0);
      this.bracos.push({ ombro, cotovelo });
    }
    if (cracha) {
      const mao = this.bracos[1]!.cotovelo;
      peca(mao, new RoundedBoxGeometry(0.115, 0.17, 0.012, 2, 0.006), m("#ffffff", 0.4), 0, -0.37, 0.01);
      peca(mao, new T.BoxGeometry(0.117, 0.045, 0.014), m("#10a45c", 0.5), 0, -0.425, 0.01);
    }
  }

  get andando() {
    return this.caminho.length > 0;
  }

  por(x: number, z: number, rumo: number) {
    this.grupo.position.set(x, this.piso(x, z), z);
    this.grupo.rotation.y = this.rumo = rumo;
    this.caminho = [];
    return this;
  }

  /** Anda pelos pontos, vira para `rumo` e avisa que chegou. */
  ir(caminho: Ponto[], rumo: number, aoChegar?: () => void) {
    this.pose = "livre";
    this.trabalhando = false;
    this.caminho = [...caminho];
    this.rumo = rumo;
    this.aoChegar = aoChegar;
  }

  passo(dt: number, ritmo: number) {
    const { position: p, rotation: r } = this.grupo;
    this.tempo += dt;
    let resta = VELOCIDADE * ritmo * dt;
    let rumo = this.rumo;
    const anda = this.andando;
    while (resta > 0 && this.caminho.length) {
      const [x, z] = this.caminho[0]!;
      const [dx, dz] = [x - p.x, z - p.z];
      const d = Math.hypot(dx, dz);
      if (d > 0.01) rumo = Math.atan2(dx, dz);
      const k = d > resta ? resta / d : 1;
      p.x += dx * k;
      p.z += dz * k;
      resta -= d;
      if (k === 1) this.caminho.shift();
    }
    p.y = damp(p.y, this.piso(p.x, p.z), 14, dt);
    r.y = virar(r.y, rumo, dt * ritmo);
    if (anda && !this.andando) {
      const fim = this.aoChegar;
      this.aoChegar = undefined;
      fim?.();
    }

    this.passada += anda ? dt * VELOCIDADE * 4.6 : 0;
    this.embalo = damp(this.embalo, anda ? 1 : 0, 10, dt);
    const agacha = this.pose === "agachar";
    const estende = this.pose === "estender";
    const v = 9 * ritmo;
    this.corpo.position.y = damp(this.corpo.position.y, agacha ? -0.42 : Math.abs(Math.cos(this.passada)) * 0.03 * this.embalo + Math.sin(this.tempo * 1.7) * 0.004, v, dt);
    this.corpo.rotation.x = damp(this.corpo.rotation.x, agacha ? 0.16 : 0, v, dt);
    this.pernas.forEach(({ quadril, joelho }, i) => {
      const s = Math.sin(this.passada + i * Math.PI);
      const c = Math.cos(this.passada + i * Math.PI);
      quadril.rotation.x = damp(quadril.rotation.x, agacha ? (i ? -1.55 : -0.05) : -s * 0.52 * this.embalo, 2 * v, dt);
      joelho.rotation.x = damp(joelho.rotation.x, agacha ? 1.45 : Math.max(0, c) * 0.85 * this.embalo, 2 * v, dt);
    });
    this.bracos.forEach(({ ombro, cotovelo }, i) => {
      const s = Math.sin(this.passada + i * Math.PI);
      const giro = this.trabalhando ? Math.sin(this.tempo * 11) * 0.12 : 0;
      const [o, c] = agacha ? [-0.95 + giro, -0.55 - giro] : estende && i ? [-1.3, -0.12] : [s * 0.45 * this.embalo, -0.16 - 0.25 * this.embalo];
      ombro.rotation.x = damp(ombro.rotation.x, o, 2 * v, dt);
      cotovelo.rotation.x = damp(cotovelo.rotation.x, c, 2 * v, dt);
    });
  }
}

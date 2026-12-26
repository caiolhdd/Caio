import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ANGULO_ABERTA, Cancela, moverHaste } from "@/components/cancela";
import { Button } from "@/components/ui/button";
import { Van } from "@/components/van";
import { useMouseFino } from "@/hooks/use-mouse-fino";

const NOME = "Caio Gomes";
const SUAVE = { stiffness: 90, damping: 18 };

type Ponteiro = { x: MotionValue<number>; y: MotionValue<number> };

/** Letra que engrossa perto do mouse e pode ser puxada. */
function Letra({ letra, ordem, ponteiro, arrasta }: { letra: string; ordem: number; ponteiro: Ponteiro; arrasta: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const alvo = useTransform(() => {
    const px = ponteiro.x.get();
    const py = ponteiro.y.get();
    if (!ref.current || px < 0) return 900;
    const r = ref.current.getBoundingClientRect();
    const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
    return Math.max(250, Math.min(900, 1000 - d * 1.7));
  });
  const peso = useSpring(alvo, { stiffness: 200, damping: 22 });
  const estilo = useMotionTemplate`"wght" ${peso}`;

  return (
    <motion.span
      ref={ref}
      aria-hidden
      drag={arrasta}
      dragSnapToOrigin
      dragTransition={{ bounceStiffness: 260, bounceDamping: 9 }}
      whileDrag={{ scale: 1.12, zIndex: 5 }}
      initial={{ y: -260, opacity: 0, rotate: ordem % 2 ? 24 : -24 }}
      animate={{ y: 0, opacity: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 170, damping: 13, delay: 0.1 + ordem * 0.05 }}
      style={{ fontVariationSettings: estilo }}
      className={`relative inline-block select-none ${arrasta ? "cursor-grab active:cursor-grabbing" : ""}`}
    >
      {letra}
    </motion.span>
  );
}

export function Topo() {
  const secao = useRef<HTMLElement>(null);
  const cena = useRef<HTMLDivElement>(null);
  const fino = useMouseFino();
  const reduzido = useReducedMotion();
  const [aberta, setAberta] = useState(false);
  const [reconheceu, setReconheceu] = useState(false);
  const [largura, setLargura] = useState(() => window.innerWidth);

  // Mouse: em pixels para as letras, de -1 a 1 para a profundidade da cena
  const ponteiro = { x: useMotionValue(-1), y: useMotionValue(-1) };
  const mx = useSpring(0, SUAVE);
  const my = useSpring(0, SUAVE);
  const longe = useTransform(mx, (v) => v * -14);
  const perto = useTransform(mx, (v) => v * -34);
  const nuvens = useTransform(mx, (v) => v * 26);
  const giraY = useTransform(mx, (v) => v * 16);
  const giraX = useTransform(my, (v) => v * -12);
  const olhoX = useTransform(mx, (v) => v * 7);

  // Rolagem: a van sai da esquerda, passa pela cancela e vai embora
  const { scrollYProgress } = useScroll({ target: secao, offset: ["start start", "end end"] });
  const larguraDaVan = largura < 768 ? 210 : 320;
  const saida = largura < 768 ? 46 - larguraDaVan : Math.max(16, largura * 0.05);
  const destino = useTransform(scrollYProgress, [0.04, 0.92], [saida, largura + 40]);
  const vanX = useSpring(destino, { stiffness: 120, damping: 24 });
  const textoY = useTransform(scrollYProgress, [0.25, 0.9], [0, -120]);
  const textoOpaco = useTransform(scrollYProgress, [0.45, 0.9], [1, 0]);

  const angulo = useMotionValue(0);
  const mudar = (abrir: boolean) => {
    setAberta(abrir);
    setReconheceu(true);
    if (reduzido) angulo.set(abrir ? ANGULO_ABERTA : 0);
    else moverHaste(angulo, abrir);
  };

  useEffect(() => {
    const espera = setTimeout(() => {
      if (!angulo.isAnimating() && angulo.get() === 0) mudar(true);
    }, 1500);
    const medir = () => setLargura(window.innerWidth);
    window.addEventListener("resize", medir);
    return () => {
      clearTimeout(espera);
      window.removeEventListener("resize", medir);
    };
    // Só na chegada: o leitor reconhece e abre
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.06 && !aberta) mudar(true);
  });

  return (
    <header ref={secao} id="topo" className="relative h-[210svh]">
      <div
        ref={cena}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          ponteiro.x.set(e.clientX);
          ponteiro.y.set(e.clientY);
          mx.set((e.clientX / window.innerWidth) * 2 - 1);
          my.set((e.clientY / window.innerHeight) * 2 - 1);
        }}
        onPointerLeave={() => {
          ponteiro.x.set(-1);
          mx.set(0);
          my.set(0);
        }}
        className="sticky top-0 isolate h-svh min-h-[560px] overflow-hidden bg-ceu [--rua:84px] md:[--rua:128px]"
      >
        <motion.svg style={{ x: nuvens }} viewBox="0 0 1440 300" className="absolute top-[12%] -z-10 w-[110%] min-w-[900px]" aria-hidden="true">
          <g fill="#8db9f2">
            <motion.path animate={reduzido ? undefined : { x: [0, 60, 0] }} transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }} d="M780 92c0-26 34-34 50-18 14-30 64-26 72 6 30-8 50 26 26 40H792c-20 0-24-22-12-28z" />
            <motion.path animate={reduzido ? undefined : { x: [0, -70, 0] }} transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }} d="M1150 210c0-20 28-26 40-14 12-24 52-20 58 6 24-6 40 20 20 32h-108c-16 0-20-18-10-24z" />
          </g>
        </motion.svg>
        <div className="absolute inset-x-[-4%] bottom-[var(--rua)] -z-10 h-[34%]" aria-hidden="true">
          <motion.svg style={{ x: longe }} viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
            <path className="fill-ceu-claro" d="M0 170C120 150 170 90 260 96s120 74 220 70 130-60 190-58 80 40 150 44 60-120 130-126 80 110 140 122 130-34 200-30 100 34 150 34v138H0z" />
          </motion.svg>
          <motion.svg style={{ x: perto }} viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
            <path className="fill-ceu-fundo" d="M0 214c140-34 250-26 380-6s230-30 360-22 210 40 340 22 240-28 360-4v56H0z" />
          </motion.svg>
        </div>
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[var(--rua)] border-t-10 border-[#b9c1c8] bg-asfalto" aria-hidden="true">
          <div className="pontilhado absolute inset-x-0 top-1/2 h-1.5" />
        </div>

        <motion.div style={{ y: textoY, opacity: textoOpaco }} className="faixa pointer-events-none relative z-10 *:pointer-events-auto pt-[clamp(88px,15svh,150px)]">
          <h1 aria-label={NOME} className="w-fit text-[clamp(3.3rem,16.5vw,5.5rem)] leading-[0.9] font-black tracking-[-0.045em] whitespace-nowrap md:text-[clamp(5rem,9.6vw,9rem)]">
            {NOME.split("").map((l, i) =>
              l === " " ? <span key={i}> </span> : <Letra key={i} letra={l} ordem={i} ponteiro={ponteiro} arrasta={fino} />,
            )}
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.75 }}
            className="mt-5 max-w-[530px]"
          >
            <p className="text-xl leading-tight font-extrabold text-balance md:text-[26px]">Desenvolvedor full stack no Rio de Janeiro</p>
            <p className="mt-3 leading-snug font-semibold md:leading-normal">
              Crio sistemas que organizam o dia a dia das empresas.{" "}
              <span className="max-md:[@media(max-height:779px)]:hidden">Hoje sou o principal desenvolvedor do INUGG, sistema de ponto, NR-1 e denúncias.</span>
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Button asChild size="lg" className="h-12 px-3 text-[15px] font-extrabold sm:px-5 sm:text-base">
                <motion.a href="#projetos" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  Ver meus 7 projetos
                </motion.a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 border-0 px-3 text-[15px] font-extrabold sm:px-5 sm:text-base">
                <motion.a href="#skills" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  Ver minhas skills
                </motion.a>
              </Button>
            </div>
          </motion.div>
        </motion.div>

        {/* Leitor facial: acompanha o mouse e abre a cancela */}
        <div className="absolute bottom-[calc(var(--rua)-10px)] left-4 z-10 grid max-md:[@media(max-height:599px)]:hidden w-[156px] max-md:[@media(max-height:779px)]:w-[120px] justify-items-center [perspective:700px] md:right-[calc(max(5vw,(100vw-1240px)/2)+210px)] md:left-auto md:w-[212px]">
          <motion.button
            type="button"
            aria-pressed={aberta}
            aria-label="Leitor facial: abrir ou fechar a cancela"
            onClick={() => mudar(!aberta)}
            whileTap={{ scale: 0.94 }}
            style={{ rotateX: giraX, rotateY: giraY }}
            className="grid w-full cursor-pointer justify-items-center gap-2.5 rounded-[20px] bg-[#0c1116] px-3 pt-4 pb-4 text-white shadow-[inset_-8px_0_0_#1d262f,inset_0_2px_0_#46525e] md:gap-3"
          >
            <span className="relative block h-2.5 w-14 rounded-full bg-[#1e2730]" aria-hidden="true">
              <motion.span style={{ x: olhoX }} className="absolute top-0.5 left-3 size-1.5 rounded-full bg-[#7fa8cf]" />
              <motion.span style={{ x: olhoX }} className="absolute top-0.5 right-3 size-1.5 rounded-full bg-[#c94a4a]" />
            </span>
            <span className={`relative overflow-hidden rounded-full p-1.5 transition-colors duration-300 ${aberta ? "bg-led" : "bg-refletivo"}`}>
              <img src="/img/caio.jpg" width={286} height={286} alt="Retrato de Caio Gomes" draggable={false} className="size-[112px] rounded-full max-md:[@media(max-height:779px)]:size-[80px] md:size-[158px]" />
              {!reconheceu && (
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 h-1 bg-led"
                  animate={reduzido ? undefined : { top: ["8%", "90%", "8%"] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </span>
            <span className="text-[15px] leading-tight font-extrabold md:text-base" aria-live="polite">
              {aberta ? "Acesso liberado" : reconheceu ? "Toque para abrir" : "Reconhecendo"}
            </span>
          </motion.button>
          <span className="h-10 w-7 max-md:[@media(max-height:779px)]:h-5 bg-[linear-gradient(90deg,#dfe4e8_60%,#a9b3bc_60%)] md:h-[clamp(60px,13svh,130px)]" aria-hidden="true" />
        </div>

        <Cancela
          angulo={angulo}
          aoSoltar={mudar}
          className="absolute! right-4 bottom-[calc(var(--rua)-12px)] w-[84px] md:right-[max(5vw,calc((100vw-1240px)/2))] md:w-[120px]"
          classeDaHaste="max-w-[52vw] text-[11px] md:max-w-[78vw] md:text-base"
        />

        <motion.div style={{ x: vanX }} className="pointer-events-none absolute bottom-1 left-0 z-20 md:bottom-3" aria-hidden="true">
          <Van x={vanX} className="w-[210px] md:w-[320px]" />
        </motion.div>
      </div>
    </header>
  );
}

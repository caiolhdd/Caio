import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Portaria, Posto } from "./cena";

/** Fica parado no meio de cada parada e só viaja entre uma e outra. */
const comPausa = (x: number) => {
  const parada = Math.floor(x);
  return parada + Math.min(1, Math.max(0, (x - parada - 0.3) / 0.55));
};

/** De quanto em quanto tempo uma van chega na vista geral. */
const VAN_A_CADA = 7000;

/**
 * Liga a portaria em 3D à rolagem, ao mouse e ao toque. O 3D baixa depois da página e só desenha enquanto está à vista;
 * sem WebGL, fica a imagem da portaria.
 */
export function usePortaria(postos: Posto[]) {
  const palco = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const marcas = useRef(new Map<Posto, HTMLElement>());
  const cena = useRef<Portaria>(null);
  const arrasto = useRef<{ x: number; y: number; andou: boolean }>(null);
  const [pronta, setPronta] = useState(false);
  const [pelaCamera, setPelaCamera] = useState(false);
  const [parada, setParada] = useState(0);
  const [sob, setSob] = useState<Posto>();

  useEffect(() => {
    let cancelado = false;
    let limpar = () => {};
    const montar = async () => {
      const { Portaria } = await import("./cena");
      if (cancelado || !palco.current || !canvas.current) return;
      const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const p = new Portaria(canvas.current, parado, postos);
      cena.current = p;
      p.aoMarcar = (posto, x, y) => {
        const marca = marcas.current.get(posto);
        if (marca) marca.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      };
      const vistos = new Set<Posto>();
      let chegou = 0;
      let visivel = false;
      const rolar = () => {
        const { top } = palco.current!.getBoundingClientRect();
        const etapas = [...palco.current!.querySelectorAll<HTMLElement>("[data-etapa]")];
        // Posição medida em etapas, qualquer que seja a altura de cada uma
        let x = etapas.length - 1;
        for (const [i, e] of etapas.entries()) {
          const inicio = e.offsetTop + top;
          if (inicio + e.offsetHeight > 0) {
            x = i + Math.max(0, -inicio / e.offsetHeight);
            break;
          }
        }
        const etapa = comPausa(x);
        setPelaCamera(p.irPara(etapa));
        chegou = Math.round(etapa);
        setParada(chegou);
        // Ao chegar, o equipamento funciona uma vez sozinho
        const posto = postos[chegou - 1];
        if (!parado && posto && posto !== "camera" && posto !== "sistema" && Math.abs(etapa - chegou) < 0.05 && !vistos.has(posto)) {
          vistos.add(posto);
          p.acionar(posto);
        }
      };
      const naTela = new IntersectionObserver(([e]) => {
        visivel = e!.isIntersecting;
        if (visivel) p.ligar();
        else p.desligar();
      });
      naTela.observe(palco.current);
      const vans = parado ? undefined : setInterval(() => visivel && chegou === 0 && !document.hidden && p.acionar("cancela"), VAN_A_CADA);
      addEventListener("scroll", rolar, { passive: true });
      rolar();
      setPronta(true);
      limpar = () => {
        clearInterval(vans);
        naTela.disconnect();
        removeEventListener("scroll", rolar);
        p.fechar();
        cena.current = null;
      };
    };
    montar().catch((erro: unknown) => console.warn("Portaria em 3D indisponível, fica a imagem.", erro));
    return () => {
      cancelado = true;
      limpar();
    };
  }, [postos]);

  const acionar = (posto: Posto) => setPelaCamera(cena.current?.acionar(posto) ?? false);

  /** Na vista geral o clique leva ao serviço; na parada, liga o equipamento. */
  const tocar = (posto: Posto) => {
    if (postos[parada - 1] === posto) acionar(posto);
    else document.querySelector<HTMLAnchorElement>(`a[data-ir="${posto}"]`)?.click();
  };

  const ponteiro = {
    onPointerDown: (e: PointerEvent) => {
      arrasto.current = { x: e.clientX, y: e.clientY, andou: false };
      if (e.pointerType === "mouse") e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent) => {
      const a = arrasto.current;
      if (a) {
        const [dx, dy] = [e.clientX - a.x, e.clientY - a.y];
        if (Math.hypot(dx, dy) > 6) a.andou = true;
        if (a.andou) cena.current?.girar(dx * 0.0026, e.pointerType === "mouse" ? dy * 0.0014 : 0);
      } else {
        setSob(cena.current?.em(e.clientX, e.clientY));
        cena.current?.girar((e.clientX / innerWidth - 0.5) * 0.16, (e.clientY / innerHeight - 0.5) * 0.05);
      }
    },
    onPointerUp: (e: PointerEvent) => {
      const clicou = arrasto.current && !arrasto.current.andou;
      arrasto.current = null;
      cena.current?.girar(0, 0);
      const posto = clicou && cena.current?.em(e.clientX, e.clientY);
      if (posto) tocar(posto);
    },
    onPointerCancel: () => {
      arrasto.current = null;
      cena.current?.girar(0, 0);
    },
    onPointerLeave: () => {
      setSob(undefined);
      if (!arrasto.current) cena.current?.girar(0, 0);
    },
  };
  const marcar = (posto: Posto) => (e: HTMLElement | null) => {
    if (e) marcas.current.set(posto, e);
    else marcas.current.delete(posto);
  };
  return { palco, canvas, pronta, pelaCamera, parada, sob, acionar, ponteiro, marcar };
}

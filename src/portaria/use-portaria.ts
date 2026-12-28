import { useEffect, useRef, useState } from "react";
import type { Portaria, Posto } from "./cena";

/** Fica parado no meio de cada parada e só viaja entre uma e outra. */
const comPausa = (x: number) => {
  const parada = Math.floor(x);
  return parada + Math.min(1, Math.max(0, (x - parada - 0.3) / 0.55));
};

/**
 * Liga a portaria em 3D à rolagem. O 3D baixa depois da página e só desenha enquanto está à vista;
 * sem WebGL, fica a imagem da portaria.
 */
export function usePortaria(postos: Posto[]) {
  const palco = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cena = useRef<Portaria>(null);
  const [pronta, setPronta] = useState(false);
  const [pelaCamera, setPelaCamera] = useState(false);

  useEffect(() => {
    let cancelado = false;
    let limpar = () => {};
    const montar = async () => {
      const { Portaria } = await import("./cena");
      if (cancelado || !palco.current || !canvas.current) return;
      const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const p = new Portaria(canvas.current, parado);
      cena.current = p;
      const vistos = new Set<number>();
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
        // Ao chegar, a cancela e a porta funcionam uma vez sozinhas
        const chegou = Math.round(etapa);
        if (!parado && (chegou === 1 || chegou === 2) && Math.abs(etapa - chegou) < 0.05 && !vistos.has(chegou)) {
          vistos.add(chegou);
          p.acionar(postos[chegou - 1]!);
        }
      };
      const naTela = new IntersectionObserver(([e]) => (e!.isIntersecting ? p.ligar() : p.desligar()));
      naTela.observe(palco.current);
      addEventListener("scroll", rolar, { passive: true });
      rolar();
      setPronta(true);
      limpar = () => {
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
  return { palco, canvas, pronta, pelaCamera, acionar };
}

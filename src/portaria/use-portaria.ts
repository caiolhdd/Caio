import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Filme, type Abertura, type Posto } from "./filme";

/**
 * Liga as cenas da portaria à rolagem, ao mouse e ao toque. Só desenha enquanto está à vista;
 * se os quadros não chegarem, fica a imagem da portaria.
 */
export function usePortaria(abertura: Abertura, postos: Posto[]) {
  const palco = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const marcas = useRef(new Map<Posto, HTMLElement>());
  const filme = useRef<Filme>(null);
  const toque = useRef<{ x: number; y: number }>(null);
  const [pronta, setPronta] = useState(false);
  const [pelaCamera, setPelaCamera] = useState(false);
  const [parada, setParada] = useState(0);
  const [sob, setSob] = useState<Posto>();

  useEffect(() => {
    const [area, tela] = [palco.current!, canvas.current!];
    const f = new Filme(tela, matchMedia("(prefers-reduced-motion: reduce)").matches, abertura, postos);
    filme.current = f;
    f.aoMarcar = (posto, x, y) => {
      const marca = marcas.current.get(posto);
      if (marca) marca.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };
    /** A posição é medida em etapas, qualquer que seja a altura de cada uma. */
    const rolar = () => {
      const { top } = area.getBoundingClientRect();
      const etapas = [...area.querySelectorAll<HTMLElement>("[data-etapa]")];
      let x = etapas.length - 1;
      for (const [i, e] of etapas.entries()) {
        const inicio = e.offsetTop + top;
        if (inicio + e.offsetHeight > 0) {
          // Depois da última etapa não há outra cena: ela fica até sair da tela
          x = Math.min(etapas.length - 1, i + Math.max(0, -inicio / e.offsetHeight));
          break;
        }
      }
      setPelaCamera(f.irPara(x));
      setParada(Math.round(x));
    };
    const naTela = new IntersectionObserver(([e]) => (e!.isIntersecting ? f.ligar() : f.desligar()));
    let [cancelado, aberto, perto] = [false, false, false];
    const abrir = async () => {
      aberto = true;
      try {
        await f.abrir();
      } catch (erro) {
        console.warn("As cenas não chegaram, fica a imagem.", erro);
        return;
      }
      if (cancelado) return;
      rolar();
      naTela.observe(area);
      setPronta(true);
    };
    // As imagens só baixam quando a parte está a uma tela de distância
    const aoLado = new IntersectionObserver(
      ([e]) => {
        perto = e!.isIntersecting;
        if (perto && !aberto) void abrir();
        else if (perto) rolar();
        else f.guardar();
      },
      { rootMargin: "100% 0px" },
    );
    const aoRolar = () => {
      if (perto) rolar();
    };
    addEventListener("scroll", aoRolar, { passive: true });
    aoLado.observe(area);
    return () => {
      cancelado = true;
      aoLado.disconnect();
      naTela.disconnect();
      removeEventListener("scroll", aoRolar);
      f.fechar();
      filme.current = null;
    };
  }, [abertura, postos]);

  const acionar = (posto: Posto) => setPelaCamera(filme.current?.acionar(posto) ?? false);

  /** Na vista geral o clique leva ao serviço; na parada, repete a ação da cena. */
  const tocar = (posto: Posto) => {
    if (postos[parada - 1] === posto) acionar(posto);
    else document.querySelector<HTMLAnchorElement>(`a[data-ir="${posto}"]`)?.click();
  };

  const ponteiro = {
    onPointerDown: (e: PointerEvent) => {
      toque.current = { x: e.clientX, y: e.clientY };
    },
    onPointerMove: (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setSob(filme.current?.em(e.clientX, e.clientY));
      filme.current?.olhar((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    },
    onPointerUp: (e: PointerEvent) => {
      const de = toque.current;
      toque.current = null;
      // Quem arrastou estava rolando a página, não tocando no equipamento
      if (!de || Math.hypot(e.clientX - de.x, e.clientY - de.y) > 8) return;
      const posto = filme.current?.em(e.clientX, e.clientY);
      if (posto) tocar(posto);
    },
    onPointerCancel: () => {
      toque.current = null;
    },
    onPointerLeave: () => {
      setSob(undefined);
      filme.current?.olhar(0, 0);
    },
  };
  const marcar = (posto: Posto) => (e: HTMLElement | null) => {
    if (e) marcas.current.set(posto, e);
    else marcas.current.delete(posto);
  };
  return { palco, canvas, pronta, pelaCamera, parada, sob, acionar, ponteiro, marcar };
}

import { cn } from "cn";
import { useInView, useReducedMotion } from "motion/react";
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatedBackground } from "@/components/motion-primitives/animated-background";
import { DESLIZE, MARCA, OPCAO, TRILHO } from "@/components/segmentos";

const Diagrama = lazy(() => import("@/components/diagrama"));

type Casa = [coluna: number, linha: number];

export type No = {
  id: string;
  /** Início e fim são arredondados, decisão é losango, o resto é etapa. */
  tipo?: "inicio" | "decisao";
  texto: string;
  nota?: string;
  /** Casa na grade larga (computador) e na alta (celular). */
  largo: Casa;
  alto: Casa;
};

export type DesenhoDeFluxo = {
  largo: { colunas: number; linhas: number };
  alto: { colunas: number; linhas: number };
  nos: No[];
  setas: [de: string, para: string, rotulo?: string][];
  /** Situações que podem ser percorridas, passo a passo. */
  caminhos: { nome: string; nos: string[] }[];
};

const PASSO_MS = 620;
export const LINHA = 116;

/** Fluxograma que se percorre: cada situação acende o caminho, e as etapas podem ser arrastadas com o mouse. */
export function Fluxo({ id, desenho, titulo }: { id: string; desenho: DesenhoDeFluxo; titulo: string }) {
  const area = useRef<HTMLDivElement>(null);
  const [largura, setLargura] = useState(0);
  const [caminho, setCaminho] = useState(0);
  const [passo, setPasso] = useState(-1);
  const [rodada, setRodada] = useState(0);
  const visto = useInView(area, { once: true, amount: 0.4 });
  const reduzido = useReducedMotion();

  const largo = largura >= desenho.largo.colunas * 160;
  const altura = (largo ? desenho.largo : desenho.alto).linhas * LINHA;

  useLayoutEffect(() => {
    const el = area.current!;
    const medir = () => setLargura(el.clientWidth);
    medir();
    const o = new ResizeObserver(medir);
    o.observe(el);
    return () => o.disconnect();
  }, []);

  const nosDoCaminho = desenho.caminhos[caminho]!.nos;
  const total = nosDoCaminho.length;

  // Anda sozinho uma vez, quando aparece; depois só quando pedirem
  useEffect(() => {
    if (!visto) return;
    if (reduzido) {
      setPasso(total);
      return;
    }
    setPasso(0);
    let i = 0;
    const relogio = setInterval(() => {
      i += 1;
      setPasso(i);
      if (i >= total) clearInterval(relogio);
    }, PASSO_MS);
    return () => clearInterval(relogio);
  }, [visto, caminho, rodada, total, reduzido]);

  return (
    <figure>
      <div className={TRILHO} role="group" aria-label={`Situações: ${titulo}`}>
        <AnimatedBackground value={String(caminho)} className={MARCA} transition={DESLIZE}>
          {desenho.caminhos.map((c, i) => (
            <button
              key={c.nome}
              type="button"
              data-id={String(i)}
              aria-pressed={i === caminho}
              onClick={() => {
                setCaminho(i);
                setRodada((r) => r + 1);
              }}
              className={cn(OPCAO, i === caminho ? "text-white" : "hover:bg-background")}
            >
              {c.nome}
            </button>
          ))}
        </AnimatedBackground>
      </div>
      <div ref={area} className="mt-4" style={{ height: altura }}>
        {largura > 0 && (
          <Suspense>
            <Diagrama id={id} desenho={desenho} largura={largura} altura={altura} largo={largo} caminho={nosDoCaminho} passo={passo} />
          </Suspense>
        )}
      </div>
      <figcaption className="sr-only" aria-live="polite">
        {desenho.caminhos[caminho]!.nome}: {nosDoCaminho.map((n) => desenho.nos.find((x) => x.id === n)!.texto).join(", depois ")}.
      </figcaption>
    </figure>
  );
}

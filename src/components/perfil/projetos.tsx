import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PROJETOS as P, type Projeto } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { inclinar, Titulo } from "./movimento";

/** Os casos se empilham: o resultado no título, a tela inteira ao lado e como foi feito. */
export function Projetos() {
  const l = useLingua();
  return (
    <section id="projetos" className="faixa secao">
      <Titulo className="manchete max-w-[20ch]">{l(P.titulo)}</Titulo>
      <div className="pilha mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 lg:gap-8">
        {P.lista.map((x) => (
          <div key={x.id} id={x.id}>
            <Caso projeto={x} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Caso({ projeto: x }: { projeto: Projeto }) {
  const l = useLingua();
  const partes = [
    [P.problema, x.problema],
    [P.fiz, x.fiz],
    [P.hoje, x.hoje],
  ] as const;
  return (
    <article className="grid grid-cols-[minmax(0,1fr)] gap-8 rounded-[2rem] p-5 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-x-12 lg:gap-y-10 lg:p-12" style={{ background: x.cor }}>
      <div className="flex flex-col justify-center">
        <h3 className="text-[clamp(1.8rem,3vw,2.7rem)] leading-[1.08] font-[640] tracking-[-0.03em] text-balance">{l(x.resultado)}</h3>
        <p className="mt-4 text-pretty">
          <strong className="font-semibold">{x.nome}.</strong> {l(x.tipo)}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {x.tecnologias.map((n) => (
            <li key={n}>
              <Badge className="bg-white/65 px-3 py-1 text-base font-medium text-tinta">{n}</Badge>
            </li>
          ))}
        </ul>
        <Button asChild className="mt-6 h-11 self-start rounded-full px-5!">
          <a href={x.href} target="_blank" rel="noopener">
            {l(P.abrir)} <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      </div>
      <div className="tela-3d self-center">
        <Tela midia={x.midia} />
      </div>
      <dl className="grid gap-x-10 gap-y-6 lg:col-span-2 lg:grid-cols-3">
        {partes.map(([nome, texto]) => (
          <div key={nome[0]} className="border-t border-tinta/25 pt-4">
            <dt className="font-semibold">{l(nome)}</dt>
            <dd className="mt-1 text-pretty">{l(texto)}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

const QUADRO = "block h-auto w-full rounded-xl shadow-[0_12px_50px_#1c162633]";

/** A tela aparece inteira, sem corte em nenhum lado. */
function Tela({ midia: m }: { midia: Projeto["midia"] }) {
  const l = useLingua();
  if (m.tipo === "video") return <Filme midia={m} />;
  return <img src={m.src} alt={l(m.alt)} width={m.largura} height={m.altura} loading="lazy" className={`inclina ${QUADRO}`} {...inclinar} />;
}

/** Toca sem som quando aparece e para quando sai da tela. Quem pausa fica no controle; com "reduzir movimento", só toca a pedido. */
function Filme({ midia: m }: { midia: Projeto["midia"] }) {
  const l = useLingua();
  const video = useRef<HTMLVideoElement>(null);
  const pausado = useRef(false);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const v = video.current!;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const olho = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!pausado.current) v.play().catch(() => {});
      },
      { threshold: 0.6 },
    );
    olho.observe(v);
    return () => olho.disconnect();
  }, []);

  const alternar = () => {
    const v = video.current!;
    pausado.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="relative">
      <video ref={video} src={m.src} poster={m.capa} muted loop playsInline preload="none" onPlay={() => setTocando(true)} onPause={() => setTocando(false)} aria-label={l(m.alt)} width={m.largura} height={m.altura} className={QUADRO} />
      <Button onClick={alternar} aria-label={l(tocando ? P.pausar : P.tocar)} className="absolute right-3 bottom-3 size-12 rounded-full shadow-[0_4px_20px_#1c162655]">
        {tocando ? <Pause className="size-5 fill-current" aria-hidden="true" /> : <Play className="size-5 translate-x-px fill-current" aria-hidden="true" />}
      </Button>
    </div>
  );
}

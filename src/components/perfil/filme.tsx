import { Pause, Play } from "lucide-react";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { PROJETOS as P } from "@/content/historias";
import { useLingua } from "@/content/idioma";

/** Toca sem som quando aparece e para quando sai da tela. Quem pausa fica no controle; com "reduzir movimento", só toca a pedido. */
export function Filme({ capa, alt, ...resto }: { capa?: string; alt: string } & Pick<ComponentProps<"video">, "src" | "width" | "height" | "className">) {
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
      <video ref={video} poster={capa} muted loop playsInline preload="none" onPlay={() => setTocando(true)} onPause={() => setTocando(false)} aria-label={alt} {...resto} />
      <Button onClick={alternar} aria-label={l(tocando ? P.pausar : P.tocar)} className="absolute right-3 bottom-3 size-12 rounded-full shadow-[0_4px_20px_#1c162655]">
        {tocando ? <Pause className="size-5 fill-current" aria-hidden="true" /> : <Play className="size-5 translate-x-px fill-current" aria-hidden="true" />}
      </Button>
    </div>
  );
}

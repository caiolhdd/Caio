import "lenis/dist/lenis.css";
import Lenis from "lenis";
import { useEffect } from "react";

/** A roda do mouse anda em passos; aqui a página desliza entre eles. No toque e com "reduzir movimento", vale a rolagem do aparelho. */
export function RolagemSuave() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.11, prevent: () => document.body.hasAttribute("data-scroll-locked") });
    return () => lenis.destroy();
  }, []);
  return null;
}

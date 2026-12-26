import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { SECOES } from "@/content/site";

/** Menu fixo: a marca laranja desliza até a seção visível e a haste no topo mede a rolagem. */
export function Menu() {
  const [atual, setAtual] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const recorte = useTransform(scrollYProgress, (v) => `inset(0 ${100 - v * 100}% 0 0)`);

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setAtual(e.target.id);
          else setAtual((a) => (a === e.target.id ? null : a));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const { id } of SECOES) {
      const secao = document.getElementById(id);
      if (secao) observador.observe(secao);
    }
    return () => observador.disconnect();
  }, []);

  return (
    <>
      <motion.div aria-hidden style={{ clipPath: recorte }} className="haste fixed inset-x-0 top-0 z-50 h-2 text-[10px]" />
      <motion.nav
        aria-label="Principal"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.3 }}
        className="fixed top-4 left-1/2 z-40 flex -translate-x-1/2 rounded-md bg-foreground p-1 text-white"
      >
        {SECOES.map(({ id, nome }) => (
          <Button
            key={id}
            asChild
            variant="ghost"
            className="relative h-10 px-2 text-[13px] font-bold hover:bg-white/10 hover:text-white min-[400px]:px-3 min-[400px]:text-[15px] sm:px-4"
          >
            <a href={`#${id}`} aria-current={atual === id ? "true" : undefined} className={atual === id ? "text-foreground hover:text-foreground!" : ""}>
              {atual === id && (
                <motion.span layoutId="secao" className="absolute inset-0 rounded-md bg-refletivo" transition={{ type: "spring", stiffness: 320, damping: 28 }} />
              )}
              <span className="relative pt-0.5">{nome}</span>
            </a>
          </Button>
        ))}
      </motion.nav>
    </>
  );
}

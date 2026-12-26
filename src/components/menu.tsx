import { Menu as Barras, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { CONTATO, SECOES } from "@/content/site";

/** Menu fixo: a marca laranja desliza até a seção visível e a haste no topo mede a rolagem. */
export function Menu() {
  const [atual, setAtual] = useState<string | null>(null);
  const [aberto, setAberto] = useState(false);
  const destino = useRef("");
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

  useEffect(() => {
    if (!aberto) return;
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [aberto]);

  return (
    <>
      <motion.div aria-hidden style={{ clipPath: recorte }} className="haste fixed inset-x-0 top-0 z-50 h-2 text-[10px]" />
      <motion.nav
        aria-label="Principal"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.3 }}
        className="fixed top-4 left-1/2 z-40 hidden -translate-x-1/2 lg:flex rounded-md bg-foreground p-1 text-white"
      >
        {SECOES.map(({ id, nome }) => (
          <Button
            key={id}
            asChild
            variant="ghost"
            className="relative h-10 px-4 text-[15px] font-bold hover:bg-white/10 hover:text-white"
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

      {/* Celular: cada item diz o que tem lá */}
      <AnimatePresence>
        {aberto && (
          <motion.button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAberto(false)}
            className="fixed inset-0 z-40 bg-foreground/60 lg:hidden"
          />
        )}
      </AnimatePresence>
      <nav aria-label="Principal" className="fixed inset-x-4 top-4 z-40 rounded-md bg-foreground text-white lg:hidden">
        <div className="flex justify-between p-1">
          <Button variant="ghost" aria-expanded={aberto} onClick={() => setAberto(!aberto)} className="h-11 px-3 text-base font-extrabold hover:bg-white/10 hover:text-white">
            {aberto ? <X className="size-5" /> : <Barras className="size-5" />}
            <span className="pt-1">{aberto ? "Fechar" : (SECOES.find((s) => s.id === atual)?.nome ?? "Menu")}</span>
          </Button>
          <Button asChild className="h-11 bg-refletivo px-4 text-base font-extrabold text-foreground hover:bg-refletivo">
            <a href={CONTATO.whatsapp} target="_blank" rel="noopener">
              <MessageCircle className="size-5" />
              <span className="pt-1">WhatsApp</span>
            </a>
          </Button>
        </div>
        {/* Rola só depois de fechar: a saída da lista interrompe a rolagem suave */}
        <AnimatePresence
          initial={false}
          onExitComplete={() => {
            if (destino.current) window.location.hash = destino.current;
            destino.current = "";
          }}
        >
          {aberto && (
            <motion.ul
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="max-h-[calc(100svh-90px)] overflow-y-auto"
            >
              {SECOES.map((s, i) => (
                <motion.li key={s.id} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }} className="border-t border-[#46525e]">
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      destino.current = s.id;
                      setAberto(false);
                    }}
                    className="block px-4 py-2.5 leading-tight">
                    <span className="block text-xl font-black">{s.nome}</span>
                    <span className="block text-[#c5ced6]">{s.resumo}</span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}

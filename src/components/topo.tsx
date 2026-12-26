import { MessageCircle } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { Busca } from "@/components/busca";
import { ELO, Elo } from "@/components/elo";
import { Button } from "@/components/ui/button";
import { CONTATO, SECOES } from "@/content/site";

function useSecaoVisivel() {
  const [atual, setAtual] = useState("");
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setAtual(e.target.id);
          else setAtual((a) => (a === e.target.id ? "" : a));
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const { id } of SECOES) {
      const secao = document.getElementById(id);
      if (secao) observador.observe(secao);
    }
    return () => observador.disconnect();
  }, []);
  return atual;
}

export function Cabecalho() {
  const atual = useSecaoVisivel();
  const { scrollYProgress } = useScroll();
  const leitura = useSpring(scrollYProgress, { stiffness: 200, damping: 34 });
  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="faixa flex h-16 items-center justify-between gap-4">
        <a href="#inicio" className="flex min-h-11 items-center text-lg font-bold tracking-tight">
          Caio Gomes
        </a>
        <nav aria-label="Principal" className="flex items-center gap-1">
          {SECOES.map(({ id, nome }) => (
            <a key={id} href={`#${id}`} aria-current={atual === id ? "true" : undefined} className="relative flex h-11 items-center px-3 text-[15px] font-semibold max-lg:hidden">
              {nome}
              {atual === id && <motion.span layoutId="secao" className="absolute inset-x-3 bottom-1.5 h-0.5 bg-verde" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
            </a>
          ))}
          <Busca />
        </nav>
      </div>
      <motion.div aria-hidden="true" style={{ scaleX: leitura }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-verde" />
      <div className="border-b" aria-hidden="true" />
    </header>
  );
}

export function Inicio() {
  return (
    <section id="inicio" className="faixa grid items-center gap-x-16 gap-y-8 pt-[clamp(40px,8vw,104px)] pb-[clamp(56px,8vw,104px)] md:grid-cols-[1fr_300px]">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}>
        <img src="/img/caio.jpg" width={286} height={286} alt="Retrato de Caio Gomes" className="mb-6 size-20 rounded-full md:hidden" />
        <h1 className="text-[clamp(2.2rem,5.4vw,4.1rem)] leading-[1.03] font-bold tracking-[-0.04em] text-balance">Caio Gomes desenvolve sistemas que as empresas usam todo dia.</h1>
        <p className="mt-6 max-w-[660px] text-[clamp(1.1rem,1.7vw,1.3rem)] leading-[1.55] text-pretty">
          Sou desenvolvedor full stack no Rio de Janeiro e o principal desenvolvedor do{" "}
          <Elo href="#inugg" foto="/img/inugg-indicadores.webp">
            INUGG
          </Elo>
          , sistema de ponto, NR-1 e denúncias. Também conheço o outro lado: já instalei controle de acesso na{" "}
          <Elo href="#technipfmc" foto="/img/technip-leitor.jpg">
            TechnipFMC
          </Elo>{" "}
          e cancelas na{" "}
          <Elo href="#vibra" foto="/img/vibra-cancela.jpg">
            Vibra Energia
          </Elo>
          .
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Button asChild className="h-12 px-5 text-base font-semibold max-sm:w-full">
            <a href={CONTATO.whatsapp} target="_blank" rel="noopener">
              <MessageCircle className="size-5" /> Chamar no WhatsApp
            </a>
          </Button>
          {[
            ["LinkedIn", CONTATO.linkedin],
            ["GitHub", CONTATO.github],
          ].map(([nome, href]) => (
            <a key={nome} href={href} target="_blank" rel="me noopener" className={`inline-flex min-h-11 items-center ${ELO}`}>
              {nome}
            </a>
          ))}
        </div>
      </motion.div>
      <motion.img
        src="/img/caio-campo.jpg"
        width={900}
        height={1125}
        alt="Caio com o capacete da Inumerável Soluções em uma área industrial"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.12 }}
        className="aspect-[4/5] w-full max-w-[300px] rounded-lg object-cover max-md:hidden"
      />
    </section>
  );
}

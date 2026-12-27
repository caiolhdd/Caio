import { MessageCircle } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { Busca } from "@/components/busca";
import { Elo } from "@/components/elo";
import { CONTORNO } from "@/components/segmentos";
import { Button } from "@/components/ui/button";
import { CONTATO, EMPRESAS, SECOES } from "@/content/site";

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
    <header className="sticky top-0 z-40 bg-background">
      <div className="faixa flex h-16 items-center justify-between gap-4">
        <a href="#inicio" className="flex min-h-11 items-center text-lg font-bold tracking-tight">
          Caio Gomes
        </a>
        <nav aria-label="Principal" className="flex items-center gap-1">
          {SECOES.map(({ id, nome }) => (
            <a key={id} href={`#${id}`} aria-current={atual === id ? "true" : undefined} className="relative flex h-11 items-center px-3 text-[15px] font-semibold max-lg:hidden">
              {nome}
              {atual === id && <motion.span layoutId="secao" className="absolute inset-x-3 bottom-1.5 h-0.5 bg-azul" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
            </a>
          ))}
          <Busca />
        </nav>
      </div>
      <motion.div aria-hidden="true" style={{ scaleX: leitura }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-azul" />
      <div className="border-b" aria-hidden="true" />
    </header>
  );
}

export function Inicio() {
  return (
    <>
      <section id="inicio" className="faixa grid items-center gap-x-14 gap-y-9 pt-8 pb-10 lg:grid-cols-[1.05fr_1fr] md:py-[clamp(48px,6vw,76px)]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}>
          <div className="mb-6 flex items-center gap-3.5">
            <img src="/img/caio-rosto.jpg" width={240} height={240} alt="Retrato de Caio Gomes" className="size-16 rounded-full" />
            <p className="leading-snug">
              <strong className="block text-lg">Caio Gomes</strong>
              <span className="text-muted-foreground">Rio de Janeiro</span>
            </p>
          </div>
          <h1 className="text-[clamp(2.4rem,4.6vw,3.6rem)] leading-[1.04] font-bold tracking-[-0.032em] text-balance">Desenvolvedor full stack que resolve problemas de empresas</h1>
          <p className="mt-5 max-w-[640px] text-[clamp(1.1rem,1.6vw,1.3rem)] leading-normal text-pretty text-muted-foreground">
            Sou o principal desenvolvedor do{" "}
            <Elo href="#inugg" foto="/img/inugg-indicadores.webp">
              INUGG
            </Elo>
            , sistema de ponto, NR-1 e denúncias. Em campo, resolvi o controle de acesso da{" "}
            <Elo href="#technipfmc" foto="/img/technip-leitor.jpg">
              TechnipFMC
            </Elo>{" "}
            e a entrada de veículos da{" "}
            <Elo href="#vibra" foto="/img/vibra-cancela.jpg">
              Vibra Energia
            </Elo>
            .
          </p>
          <p className="mt-4 font-semibold">PHP, Java, JavaScript, TypeScript, Vue.js, MySQL, PostgreSQL e Linux</p>
          <div className="mt-7 flex gap-3 max-sm:flex-col">
            <Button asChild className="h-12 px-5 text-base font-semibold">
              <a href={CONTATO.whatsapp} target="_blank" rel="noopener">
                <MessageCircle className="size-5" /> Chamar no WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" className={CONTORNO}>
              <a href="#projetos">Ver projetos</a>
            </Button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}>
          <a href="#inugg" className="group block overflow-hidden rounded-xl bg-trilho pt-5 pl-5 md:pt-8 md:pl-8">
            <img
              src="/img/inugg-bi.webp"
              width={1180}
              height={600}
              alt="Tela de BI do INUGG, que compara horas extras e risco psicossocial por setor"
              className="h-[230px] w-full rounded-tl-lg object-cover object-left-top transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1 md:h-[360px]"
            />
          </a>
          <p className="mt-3 text-[15px] text-muted-foreground">BI do INUGG: jornada e risco de cada setor</p>
        </motion.div>
      </section>
      <section aria-labelledby="empresas" className="border-y">
        <div className="faixa grid items-baseline gap-x-8 gap-y-1.5 py-6 md:grid-cols-[180px_1fr]">
          <h2 id="empresas" className="text-muted-foreground">
            Empresas que atendi
          </h2>
          <ul className="flex flex-wrap gap-x-7 gap-y-1 text-lg font-semibold md:text-xl">
            {EMPRESAS.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

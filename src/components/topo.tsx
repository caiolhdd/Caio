import { Menu, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Botoeira, Cancela, useCancela } from "@/components/cancela";
import { Marcas } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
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

function MenuDoCelular() {
  const [aberto, setAberto] = useState(false);
  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="-mr-3 h-11 px-3 text-base font-bold hover:bg-black/10 md:hidden">
          <Menu className="size-5" /> Menu
        </Button>
      </DialogTrigger>
      <DialogContent className="top-0 max-w-full translate-y-0 gap-0 rounded-none border-0 bg-placa px-5 pt-5 pb-8" onCloseAutoFocus={(e) => e.preventDefault()}>
        <DialogTitle className="text-xl font-extrabold">Caio Gomes</DialogTitle>
        <DialogDescription className="sr-only">Seções do site</DialogDescription>
        <nav aria-label="Principal" className="mt-5 grid">
          {SECOES.map(({ id, nome }) => (
            <a key={id} href={`#${id}`} onClick={() => setAberto(false)} className="border-t-2 border-asfalto py-3.5 text-3xl font-extrabold tracking-tight">
              {nome}
            </a>
          ))}
        </nav>
      </DialogContent>
    </Dialog>
  );
}

export function Cabecalho() {
  const atual = useSecaoVisivel();
  return (
    <header className="faixa sticky top-0 z-40 flex h-16 items-center justify-between gap-4 bg-placa">
      <a href="#inicio" className="flex min-h-11 items-center text-xl font-extrabold tracking-tight">
        Caio Gomes
      </a>
      <nav aria-label="Principal" className="-mr-3 flex max-md:hidden">
        {SECOES.map(({ id, nome }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={atual === id ? "true" : undefined}
            className="flex h-11 items-center px-3 font-bold decoration-[3px] underline-offset-8 hover:underline aria-[current]:underline"
          >
            {nome}
          </a>
        ))}
      </nav>
      <MenuDoCelular />
    </header>
  );
}

export function Inicio() {
  const cancela = useCancela();
  return (
    <>
      <section id="inicio" className="overflow-clip bg-placa">
        <div className="faixa relative grid md:min-h-[min(calc(100svh-176px),780px)] md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="relative z-20 pt-7 md:pt-[clamp(24px,3.4vw,52px)] md:pb-[156px]">
            <h1 className="text-[clamp(3.1rem,6.8vw,6.3rem)] leading-[0.92] font-extrabold tracking-[-0.045em] text-balance">Do cabo na parede à tela do sistema</h1>
            <p className="mt-6 max-w-[34rem] text-[clamp(1.15rem,1.6vw,1.35rem)] leading-snug font-medium text-pretty">
              Sou desenvolvedor full stack no Rio de Janeiro. Faço o INUGG, sistema de ponto, NR-1 e denúncias, e já instalei cancela, câmera e controle de acesso em grandes empresas.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2">
              <Button asChild className="h-14 px-6 text-lg font-bold has-[>svg]:px-6">
                <a href={`${CONTATO.whatsapp}?text=${encodeURIComponent(CONTATO.mensagem)}`} target="_blank" rel="noopener">
                  <MessageCircle className="size-5" /> Chamar no WhatsApp
                </a>
              </Button>
              <a href="#sistemas" className="elo inline-flex min-h-11 items-center">
                Ver o que eu fiz
              </a>
            </div>
          </div>
          <div className="relative max-md:mt-6 max-md:h-[400px]">
            <img
              src="/img/retrato.png"
              width={820}
              height={1263}
              fetchPriority="high"
              alt="Retrato de Caio Gomes em retícula preta"
              className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom max-md:left-[42%] md:h-[96%] md:max-w-full md:-translate-x-[54%]"
            />
          </div>
          <Cancela aberta={cancela.aberta} />
        </div>
        <div className="faixa flex h-28 items-center bg-asfalto">
          <Botoeira {...cancela} />
        </div>
      </section>
      <section aria-labelledby="empresas" className="faixa pt-14 md:pt-20">
        <h2 id="empresas" className="subtitulo">
          Empresas que atendi em campo
        </h2>
        <Marcas logos={EMPRESAS} className="surgir mt-8 grid grid-cols-2 gap-x-8 md:grid-cols-4 md:gap-y-12" />
      </section>
    </>
  );
}

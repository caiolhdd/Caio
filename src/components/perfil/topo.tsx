import { ArrowDown, Download, Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PERFIL } from "@/content/perfil";
import { CONTATO } from "@/content/site";

const SECOES = [
  { id: "projetos", nome: "Projetos" },
  { id: "experiencia", nome: "Experiência" },
  { id: "sobre", nome: "Sobre" },
  { id: "contato", nome: "Contato" },
] as const;

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="faixa fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between bg-led">
      <a href="#inicio" className="flex min-h-11 items-center text-xl font-bold tracking-[-0.03em]">
        Caio Gomes
      </a>
      <nav aria-label="Principal" className="-mr-3.5 flex max-md:hidden">
        {SECOES.map(({ id, nome }) => (
          <a key={id} href={`#${id}`} className="flex h-11 items-center rounded-md px-3.5 text-base font-medium transition-colors hover:bg-grafite hover:text-white">
            {nome}
          </a>
        ))}
      </nav>
      <Dialog open={aberto} onOpenChange={setAberto}>
        <DialogTrigger asChild>
          <Button variant="ghost" className="-mr-3 size-11 hover:bg-grafite/10 md:hidden" aria-label="Abrir o menu">
            <Menu className="size-6" />
          </Button>
        </DialogTrigger>
        <DialogContent className="top-0 max-w-full translate-y-0 gap-0 rounded-none border-0 px-5 pt-5 pb-6" onCloseAutoFocus={(e) => e.preventDefault()}>
          <DialogTitle className="text-xl font-bold tracking-[-0.03em]">Caio Gomes</DialogTitle>
          <DialogDescription className="sr-only">Seções da página</DialogDescription>
          <nav aria-label="Principal" className="mt-4 grid divide-y">
            {SECOES.map(({ id, nome }) => (
              <a key={id} href={`#${id}`} onClick={() => setAberto(false)} className="py-4 text-2xl font-semibold tracking-tight">
                {nome}
              </a>
            ))}
          </nav>
        </DialogContent>
      </Dialog>
    </header>
  );
}

/** O retrato em pontos é a marca do site: o mesmo ponto conta os dados dos projetos. */
export function Topo() {
  return (
    <section id="inicio" className="faixa grid overflow-hidden bg-led pt-16 md:min-h-[min(100svh,820px)] md:grid-cols-[1.25fr_1fr] md:gap-x-10">
      <div className="self-center pt-8 pb-8 md:py-14">
        <h1 className="text-[clamp(3.6rem,9.6vw,9rem)] leading-[0.86] font-[700] tracking-[-0.035em]">
          Caio
          <br />
          Gomes
        </h1>
        <p className="mt-5 text-[clamp(1.5rem,2.5vw,2.2rem)] leading-tight font-[650] tracking-[-0.03em]">{PERFIL.cargo}</p>
        <p className="mt-4 max-w-[36rem] text-lg leading-snug text-pretty md:text-xl md:leading-snug">{PERFIL.resumo}</p>
        <p className="mt-3 max-w-[36rem] leading-snug text-pretty">{PERFIL.base}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild className="h-13 px-6 text-lg has-[>svg]:px-6">
            <a href="#projetos">
              Ver projetos <ArrowDown />
            </a>
          </Button>
          <Button asChild variant="outline" className="h-13 border-grafite bg-transparent px-6 text-lg shadow-none hover:bg-grafite hover:text-white has-[>svg]:px-6">
            <a href={PERFIL.curriculo} download>
              Currículo em inglês <Download />
            </a>
          </Button>
        </div>
        <p className="mt-3 flex gap-6">
          <a href={CONTATO.linkedin} target="_blank" rel="me noopener" className="elo inline-flex min-h-11 items-center">
            LinkedIn
          </a>
          <a href={CONTATO.github} target="_blank" rel="me noopener" className="elo inline-flex min-h-11 items-center">
            GitHub
          </a>
        </p>
      </div>
      <div className="relative max-md:h-[108vw]">
        <img
          src="/img/retrato.png"
          width={820}
          height={1263}
          alt="Retrato de Caio Gomes"
          fetchPriority="high"
          className="absolute top-0 left-1/2 w-full max-w-[560px] -translate-x-1/2 md:top-auto md:bottom-0 md:h-[96%] md:w-full md:max-w-none md:object-contain md:object-bottom"
        />
      </div>
    </section>
  );
}

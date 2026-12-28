import { Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const SECOES = [
  { id: "servicos", nome: "Sistemas" },
  { id: "projetos", nome: "Projetos" },
  { id: "instalacao", nome: "Instalação" },
  { id: "quem", nome: "Quem faz" },
] as const;

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="faixa fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between gap-3 border-b max-[374px]:gap-1 border-grafite/10 bg-white">
      <a href="#inicio" className="flex min-h-11 items-center text-xl whitespace-nowrap max-[374px]:text-lg font-bold tracking-[-0.03em]">
        Caio Gomes
      </a>
      <div className="flex items-center gap-1">
        <nav aria-label="Principal" className="mr-3 flex max-md:hidden">
          {SECOES.map(({ id, nome }) => (
            <a key={id} href={`#${id}`} className="flex h-11 items-center rounded-md px-3.5 text-base font-medium transition-colors hover:bg-secondary">
              {nome}
            </a>
          ))}
        </nav>
        <Button asChild className="h-11 px-5 text-base max-sm:px-4 max-[374px]:px-2.5 max-[374px]:text-sm">
          <a href="#orcamento">Pedir orçamento</a>
        </Button>
        <Dialog open={aberto} onOpenChange={setAberto}>
          <DialogTrigger asChild>
            <Button variant="ghost" className="-mr-3 size-11 md:hidden" aria-label="Abrir o menu">
              <Menu className="size-6" />
            </Button>
          </DialogTrigger>
          <DialogContent className="top-0 max-w-full translate-y-0 gap-0 rounded-none border-0 px-5 pt-5 pb-6" onCloseAutoFocus={(e) => e.preventDefault()}>
            <DialogTitle className="text-xl font-bold tracking-[-0.03em]">Caio Gomes</DialogTitle>
            <DialogDescription className="sr-only">Seções do site</DialogDescription>
            <nav aria-label="Principal" className="mt-4 grid divide-y">
              {SECOES.map(({ id, nome }) => (
                <a key={id} href={`#${id}`} onClick={() => setAberto(false)} className="py-4 text-2xl font-semibold tracking-tight">
                  {nome}
                </a>
              ))}
            </nav>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}

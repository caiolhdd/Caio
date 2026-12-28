import { cn } from "cn";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { Marca } from "@/components/logo";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CAMPO, type Projeto } from "@/content/site";

function Detalhe({ projeto: p }: { projeto: Projeto }) {
  const s = p.solucoes[0]!;
  return (
    <>
      <DialogHeader className="pr-10 text-left">
        {p.logo && <Marca logo={{ ...p.logo, nome: "" }} area={3600} className="mb-3 self-start" />}
        <DialogTitle className="text-3xl leading-tight font-[650] tracking-tight">{p.nome}</DialogTitle>
        <DialogDescription className="text-lg">{p.tipo}</DialogDescription>
      </DialogHeader>
      <p className="text-lg leading-snug">
        {s.problema} {s.fiz} {s.resultado}
      </p>
      {p.fotos && (
        <div className={cn("grid gap-2 md:gap-3", p.fotos.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
          {p.fotos.map((f) => (
            <img key={f.src} src={f.src} alt={f.alt} className="aspect-[3/4] w-full rounded-md object-cover" />
          ))}
        </div>
      )}
      {p.blocos?.map((b) => (
        <div key={b.titulo} className="leading-snug">
          <h4 className="font-semibold">{b.titulo}</h4>
          <p className="mt-1.5">{b.texto}</p>
        </div>
      ))}
      {p.lista && (
        <div>
          <h4 className="mb-2 font-semibold">{p.lista.titulo}</h4>
          <ul>
            {p.lista.itens.map((c) => (
              <li key={c} className="flex gap-3 border-t py-2.5 leading-snug">
                <Check className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

/** A instalação aberta fica no endereço (#technipfmc): dá para mandar o link, e o voltar fecha. */
function useObraDoEndereco() {
  const [obraAberta, setObra] = useState<Projeto>();
  useEffect(() => {
    const ler = () => setObra(CAMPO.find((p) => `#${p.id}` === location.hash));
    ler();
    window.addEventListener("hashchange", ler);
    window.addEventListener("popstate", ler);
    return () => {
      window.removeEventListener("hashchange", ler);
      window.removeEventListener("popstate", ler);
    };
  }, []);
  const fechar = () => {
    history.replaceState(null, "", location.pathname + location.search);
    setObra(undefined);
  };
  return [obraAberta, fechar] as const;
}

/** Janela com as fotos, os equipamentos e o que foi conferido em cada instalação. */
export function Obras() {
  const [aberta, fechar] = useObraDoEndereco();
  return (
    <Dialog open={!!aberta} onOpenChange={(a) => !a && fechar()}>
      <DialogContent
        className="max-h-[92svh] gap-7 overflow-y-auto p-5 max-sm:max-w-[calc(100%-1rem)] sm:max-w-3xl md:p-9"
        onCloseAutoFocus={(e) => e.preventDefault()}
        onOpenAutoFocus={(e) => {
          // O foco vai para a janela, não para o primeiro link
          e.preventDefault();
          (e.currentTarget as HTMLElement).focus();
        }}
      >
        {aberta && <Detalhe key={aberta.id} projeto={aberta} />}
      </DialogContent>
    </Dialog>
  );
}

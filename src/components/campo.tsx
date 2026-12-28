import { cn } from "cn";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Marca } from "@/components/logo";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CAMPO, type Projeto } from "@/content/site";

const obra = (id: string) => CAMPO.find((p) => p.id === id)!;

function Obra({ projeto: p, className, texto, children }: { projeto: Projeto; className?: string; texto?: string; children?: ReactNode }) {
  return (
    <article id={p.id} className={cn("surgir group relative isolate flex flex-col overflow-hidden rounded-lg p-6 md:p-8", className)}>
      {children}
      <div className={cn("flex flex-1 flex-col", texto)}>
        <h3 className="subtitulo">{p.nome}</h3>
        <p className="mt-1.5 leading-snug font-semibold">{p.tipo}</p>
        <p className="mt-4 mb-5 leading-snug">{p.solucoes[0]!.resultado}</p>
        {/* O link cobre o cartão inteiro */}
        <a href={`#${p.id}`} className="mt-auto inline-flex min-h-11 items-center gap-2 self-start font-bold after:absolute after:inset-0">
          Ver a instalação <span className="sr-only">{p.nome}</span>
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-1.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function Detalhe({ projeto: p }: { projeto: Projeto }) {
  const s = p.solucoes[0]!;
  return (
    <>
      <DialogHeader className="pr-10 text-left">
        {p.logo && <Marca logo={{ ...p.logo, nome: "" }} area={3600} className="mb-3 self-start" />}
        <DialogTitle className="text-3xl leading-tight font-extrabold tracking-tight">{p.nome}</DialogTitle>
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
          <h4 className="font-extrabold">{b.titulo}</h4>
          <p className="mt-1.5">{b.texto}</p>
        </div>
      ))}
      {p.lista && (
        <div>
          <h4 className="mb-2 font-extrabold">{p.lista.titulo}</h4>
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

export function Campo() {
  const [aberta, fechar] = useObraDoEndereco();
  return (
    <section id="campo" className="faixa pb-[clamp(64px,8vw,120px)]">
      <h2 className="titulo">Eu também instalo</h2>
      <p className="mt-4 max-w-[40rem] text-xl leading-snug">Liderei a instalação de câmeras e cancelas pela Inumerável Soluções. Hoje programo sabendo como o equipamento funciona.</p>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Obra projeto={obra("vibra")} className="min-h-[540px] bg-placa md:row-span-2 md:min-h-[680px]" texto="max-w-[62%]">
          <img
            src="/img/cancela.png"
            width={140}
            height={638}
            alt="Cancela CAME com a haste erguida e o led verde aceso"
            loading="lazy"
            className="absolute right-4 bottom-0 -z-10 h-full w-auto md:right-8"
          />
        </Obra>
        <Obra projeto={obra("technipfmc")} className="bg-concreto lg:col-span-2" texto="lg:max-w-[54%]">
          <img
            src="/img/leitor.png"
            width={269}
            height={344}
            alt="Leitor facial e botoeira verde ligados por eletroduto metálico"
            loading="lazy"
            className="-mt-6 mb-6 h-[250px] w-auto self-center lg:absolute lg:top-0 lg:right-8 lg:-z-10 lg:m-0 lg:h-[86%] lg:max-h-[344px]"
          />
        </Obra>
        <Obra projeto={obra("cftv")} className="bg-asfalto text-white">
          <img
            src="/img/camera.png"
            width={268}
            height={254}
            alt="Câmera dome Intelbras"
            loading="lazy"
            className="mb-5 h-[170px] w-auto self-end transition-transform duration-500 group-hover:-rotate-12"
          />
        </Obra>
        <Obra projeto={obra("obramax")} className="border-2 border-asfalto">
          <div className="mb-5 flex h-[170px] items-center">
            <Marca logo={{ ...obra("obramax").logo!, nome: "" }} area={15000} className="h-auto max-w-full" />
          </div>
        </Obra>
      </div>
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
    </section>
  );
}

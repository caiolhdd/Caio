import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Logotipo } from "@/components/logo";
import { CONTORNO, NOME } from "@/components/segmentos";
import { Resolvido } from "@/components/solucao";
import { Surgir } from "@/components/surgir";
import { Telas } from "@/components/telas";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CAMPO, SOFTWARE, type Projeto } from "@/content/site";

function Papel({ projeto: p }: { projeto: Projeto }) {
  if (!p.papel && !p.tecnologias) return null;
  return (
    <dl className="mt-5 grid gap-4 leading-normal">
      {p.papel && (
        <div>
          <dt className="font-bold">Meu papel</dt>
          <dd className="text-muted-foreground">{p.papel}</dd>
        </div>
      )}
      {p.tecnologias && (
        <div>
          <dt className="font-bold">Feito com</dt>
          <dd className="text-muted-foreground">{new Intl.ListFormat("pt-BR").format(p.tecnologias)}</dd>
        </div>
      )}
    </dl>
  );
}

function Painel({ projeto: p, children }: { projeto: Projeto; children: ReactNode }) {
  return (
    <article id={p.id} className="overflow-hidden rounded-xl bg-card">
      <div className="grid lg:grid-cols-[minmax(0,390px)_minmax(0,1fr)]">
        <div className="p-5 md:p-9">
          {p.logo && <Logotipo logo={p.logo} className="mb-4" />}
          <h3 className={NOME}>{p.nome}</h3>
          <p className="mt-1 leading-snug text-muted-foreground">{p.tipo}</p>
          <Papel projeto={p} />
          {p.link && (
            <Button asChild variant="outline" className={`${CONTORNO} mt-6 max-sm:w-full`}>
              <a href={p.link.href} target="_blank" rel="noopener">
                {p.link.texto} <ArrowUpRight />
              </a>
            </Button>
          )}
          {p.lista && (
            <Button asChild variant="outline" className={`${CONTORNO} mt-6 max-sm:w-full`}>
              <a href={`#${p.id}`}>Ver equipamentos e testes</a>
            </Button>
          )}
        </div>
        {children}
      </div>
      {p.id === "inugg" && (
        <div className="border-t p-5 md:p-9">
          <h4 className="mb-5 text-xl font-bold tracking-tight">Problemas que eu resolvi no INUGG</h4>
          <ul className="grid gap-9 @container md:gap-5">
            {p.solucoes.map((x) => (
              <li key={x.problema}>
                <Resolvido solucao={x} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

function Lado({ projeto: p }: { projeto: Projeto }) {
  return (
    <div className="border-t p-5 md:p-9 lg:border-t-0 lg:border-l">
      <Resolvido solucao={p.solucoes[0]!} />
    </div>
  );
}

function Cartao({ projeto: p }: { projeto: Projeto }) {
  const capa = p.fotos?.[0];
  return (
    <article id={p.id} className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-card transition-shadow duration-300 focus-within:shadow-lg hover:shadow-lg">
      {capa && (
        <div className="aspect-[16/10] overflow-hidden">
          <img src={capa.src} alt={capa.alt} loading="lazy" className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 lg:p-7">
        {p.logo && <Logotipo logo={p.logo} className="mb-4" />}
        <h3 className="text-2xl leading-tight font-bold tracking-tight">{p.nome}</h3>
        <p className="mt-1 leading-snug text-muted-foreground">{p.tipo}</p>
        <dl className="mt-4 mb-4 grid gap-3 leading-snug">
          <div>
            <dt className="font-bold">Problema</dt>
            <dd>{p.solucoes[0]!.problema}</dd>
          </div>
          <div>
            <dt className="font-bold">Resultado</dt>
            <dd>{p.solucoes[0]!.resultado}</dd>
          </div>
        </dl>
        {/* O link cobre o cartão inteiro */}
        <a href={`#${p.id}`} className="mt-auto inline-flex min-h-11 items-center gap-2 self-start font-bold text-azul after:absolute after:inset-0">
          Ver como resolvi <span className="sr-only">{p.nome}</span> <ArrowRight className="size-4.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function Detalhe({ projeto: p }: { projeto: Projeto }) {
  return (
    <>
      <DialogHeader className="pr-10 text-left">
        {p.logo && <Logotipo logo={p.logo} className="mb-2 self-start" />}
        <DialogTitle className={NOME}>{p.nome}</DialogTitle>
        <DialogDescription className="text-[17px]">{p.tipo}</DialogDescription>
      </DialogHeader>
      <Resolvido solucao={p.solucoes[0]!} />
      {p.fotos && (
        <div className={`grid gap-2 md:gap-3 ${p.fotos.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
          {p.fotos.map((f) => (
            <img key={f.src} src={f.src} alt={f.alt} className={`w-full rounded-lg object-cover ${p.fotos!.length === 3 ? "aspect-[3/4]" : "aspect-square"}`} />
          ))}
        </div>
      )}
      {p.blocos?.map((b) => (
        <div key={b.titulo}>
          <h4 className="font-bold">{b.titulo}</h4>
          <p className="mt-1 text-muted-foreground">{b.texto}</p>
        </div>
      ))}
      {p.lista && (
        <div>
          <h4 className="mb-2 font-bold">{p.lista.titulo}</h4>
          <ul>
            {p.lista.itens.map((c) => (
              <li key={c} className="flex gap-3 border-t py-2.5 leading-snug">
                <Check className="mt-0.5 size-5 shrink-0 text-azul" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

/** O projeto aberto fica no endereço (#technipfmc): dá para mandar o link, e o voltar fecha. */
function useProjetoDoEndereco() {
  const ler = () => CAMPO.find((p) => `#${p.id}` === location.hash);
  const [projeto, setProjeto] = useState(ler);
  useEffect(() => {
    const mudou = () => setProjeto(ler());
    window.addEventListener("hashchange", mudou);
    window.addEventListener("popstate", mudou);
    return () => {
      window.removeEventListener("hashchange", mudou);
      window.removeEventListener("popstate", mudou);
    };
  }, []);
  const fechar = () => {
    history.replaceState(null, "", location.pathname + location.search);
    setProjeto(undefined);
  };
  return [projeto, fechar] as const;
}

export function Projetos() {
  const [aberto, fechar] = useProjetoDoEndereco();
  return (
    <section id="projetos" className="faixa secao">
      <h2 className="titulo">Projetos</h2>
      <div className="mt-7 grid grid-cols-[minmax(0,1fr)] gap-5">
        {SOFTWARE.map((p) => (
          <Surgir key={p.id}>
            <Painel projeto={p}>
              {p.id === "inugg" ? <Telas /> : <Lado projeto={p} />}
            </Painel>
          </Surgir>
        ))}
      </div>
      <h2 className="titulo mt-[clamp(52px,6vw,76px)]">Projetos em campo</h2>
      <p className="mt-3 max-w-[660px] text-lg leading-snug text-muted-foreground">Liderei a instalação de CFTV e cancelas pela Inumerável Soluções. Hoje programo sabendo como o equipamento funciona.</p>
      <div className="mt-7 grid gap-5 md:grid-cols-3">
        {CAMPO.filter((p) => p.fotos).map((p, i) => (
          <Surgir key={p.id} atraso={i * 0.08} className="h-full">
            <Cartao projeto={p} />
          </Surgir>
        ))}
      </div>
      {CAMPO.filter((p) => !p.fotos).map((p) => (
        <Surgir key={p.id} className="mt-5">
          <Painel projeto={p}>
            <Lado projeto={p} />
          </Painel>
        </Surgir>
      ))}
      <Dialog open={!!aberto} onOpenChange={(a) => !a && fechar()}>
        <DialogContent className="max-h-[92svh] gap-7 overflow-y-auto rounded-xl bg-card p-5 max-sm:max-w-[calc(100%-1rem)] sm:max-w-4xl md:p-9" onCloseAutoFocus={(e) => e.preventDefault()}
          onOpenAutoFocus={(e) => {
            // O foco vai para a janela, não para o primeiro link
            e.preventDefault();
            (e.currentTarget as HTMLElement).focus();
          }}
        >
          {aberto && <Detalhe key={aberto.id} projeto={aberto} />}
        </DialogContent>
      </Dialog>
    </section>
  );
}

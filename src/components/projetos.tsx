import { ArrowUpRight, Check, ListChecks } from "lucide-react";
import { Fluxo } from "@/components/fluxo";
import { Surgir } from "@/components/surgir";
import { Telas } from "@/components/telas";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CAMPO, SOFTWARE, type Foto, type Projeto } from "@/content/site";

/** Equipamentos, infraestrutura e o que foi conferido na entrega. */
function Entrega({ projeto }: { projeto: Projeto }) {
  if (!projeto.blocos || !projeto.lista) return null;
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="mt-6 h-11 px-4 text-[15px] font-semibold shadow-none">
          <ListChecks /> Ver equipamentos e testes
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[88svh] overflow-y-auto rounded-lg p-6 sm:max-w-2xl md:p-9">
        <DialogHeader className="text-left">
          <DialogTitle className="text-3xl font-bold tracking-tight">{projeto.nome}</DialogTitle>
          <DialogDescription className="text-[17px]">{projeto.tipo}</DialogDescription>
        </DialogHeader>
        {projeto.blocos.map((b) => (
          <div key={b.titulo}>
            <h4 className="font-bold">{b.titulo}</h4>
            <p className="mt-1">{b.texto}</p>
          </div>
        ))}
        <div>
          <h4 className="mb-1 font-bold">{projeto.lista.titulo}</h4>
          <ul>
            {projeto.lista.itens.map((c) => (
              <li key={c} className="flex gap-3 border-t py-2.5 leading-snug">
                <Check className="mt-0.5 size-5 shrink-0 text-verde" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Fotos({ fotos }: { fotos: Foto[] }) {
  return (
    <div className={`grid gap-2 md:gap-3 ${fotos.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
      {fotos.map((f) => (
        <div key={f.src} className={`overflow-hidden rounded-lg ${fotos.length === 3 ? "aspect-[3/4]" : "aspect-square"}`}>
          <img src={f.src} alt={f.alt} loading="lazy" className="size-full object-cover transition-transform duration-500 ease-out hover:scale-[1.04]" />
        </div>
      ))}
    </div>
  );
}

function Caso({ projeto: p }: { projeto: Projeto }) {
  return (
    <article id={p.id} className="grid gap-x-14 gap-y-7 border-t py-[clamp(40px,5vw,72px)] lg:grid-cols-[4fr_8fr]">
      <div>
        <Surgir className="lg:sticky lg:top-24">
          <h3 className="text-[clamp(1.6rem,2.6vw,2rem)] leading-[1.1] font-bold tracking-[-0.025em]">{p.nome}</h3>
          <p className="mt-1.5 leading-snug text-muted-foreground">{p.tipo}</p>
          <dl className="mt-5 grid gap-4 leading-normal">
            <div>
              <dt className="font-bold">Para que serve</dt>
              <dd>{p.utilidade}</dd>
            </div>
            <div>
              <dt className="font-bold">O que eu fiz</dt>
              <dd>{p.fiz}</dd>
            </div>
            {p.tecnologias && (
              <div>
                <dt className="font-bold">Feito com</dt>
                <dd>{p.tecnologias.join(" e ")}</dd>
              </div>
            )}
          </dl>
          {p.link && (
            <Button asChild className="mt-6 h-11 px-4 text-[15px] font-semibold">
              <a href={p.link.href} target="_blank" rel="noopener">
                {p.link.texto} <ArrowUpRight />
              </a>
            </Button>
          )}
          <Entrega projeto={p} />
        </Surgir>
      </div>
      <div className="min-w-0">
        {p.fluxo && (
          <Surgir>
            <Fluxo id={p.id} desenho={p.fluxo} titulo={p.nome} />
          </Surgir>
        )}
        {p.id === "inugg" && <Telas />}
        {p.fotos && (
          <Surgir className={p.fluxo ? "mt-3" : ""}>
            <Fotos fotos={p.fotos} />
          </Surgir>
        )}
      </div>
    </article>
  );
}

export function Projetos() {
  return (
    <section id="projetos" className="faixa pt-[clamp(56px,8vw,104px)]">
      <h2 className="titulo">Projetos de software</h2>
      <div className="mt-8">
        {SOFTWARE.map((p) => (
          <Caso key={p.id} projeto={p} />
        ))}
      </div>
      <h2 className="titulo mt-[clamp(24px,4vw,56px)]">Projetos em campo</h2>
      <p className="mt-3 max-w-[640px] text-lg leading-snug">Liderei a instalação de CFTV e cancelas pela Inumerável Soluções. Hoje programo sabendo como o equipamento funciona.</p>
      <div className="mt-8">
        {CAMPO.map((p) => (
          <Caso key={p.id} projeto={p} />
        ))}
      </div>
    </section>
  );
}

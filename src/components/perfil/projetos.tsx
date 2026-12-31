import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PROJETOS, type Projeto } from "@/content/historias";
import { useLingua } from "@/content/idioma";

/** Um problema por aba: o que havia, o que o Caio fez e como ficou. */
export function Projetos() {
  const l = useLingua();
  const [aberto, setAberto] = useState<string>(PROJETOS.lista[0].id);

  // A busca e links antigos abrem um projeto pelo endereço (#inugg)
  useEffect(() => {
    const pelaUrl = () => {
      const id = location.hash.slice(1);
      if (!PROJETOS.lista.some((x) => x.id === id)) return;
      setAberto(id);
      document.getElementById("projetos")?.scrollIntoView();
    };
    pelaUrl();
    addEventListener("hashchange", pelaUrl);
    return () => removeEventListener("hashchange", pelaUrl);
  }, []);

  return (
    <section id="projetos" className="faixa secao">
      <h2 className="manchete">{l(PROJETOS.titulo)}</h2>
      <Tabs value={aberto} onValueChange={setAberto} className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6">
        <TabsList className="-mx-5 flex h-auto! w-[calc(100%+2.5rem)] justify-start gap-2 overflow-x-auto rounded-none bg-transparent p-0 px-5 [scrollbar-width:none] sm:mx-0 sm:w-full sm:px-0">
          {PROJETOS.lista.map((x) => (
            <TabsTrigger
              key={x.id}
              value={x.id}
              className="h-12 flex-none rounded-full border-border px-5 text-base font-semibold text-tinta hover:bg-neblina data-[state=active]:border-tinta data-[state=active]:bg-tinta data-[state=active]:text-white"
            >
              {l(x.nome)}
            </TabsTrigger>
          ))}
        </TabsList>
        {PROJETOS.lista.map((x) => (
          <TabsContent key={x.id} value={x.id} forceMount className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:slide-in-from-bottom-3 data-[state=active]:duration-500 data-[state=inactive]:hidden motion-reduce:animate-none!">
            <Painel projeto={x} />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

function Painel({ projeto: x }: { projeto: Projeto }) {
  const l = useLingua();
  return (
    <article className="grid overflow-hidden rounded-[2rem]" style={{ background: x.cor }}>
      <div className="grid gap-x-16 gap-y-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:p-14">
        <h3 className="text-[clamp(1.8rem,3.2vw,2.9rem)] leading-[1.08] font-[620] tracking-[-0.03em] text-balance">{l(x.problema)}</h3>
        <div className="grid content-start gap-4 text-pretty">
          <p>{l(x.fiz)}</p>
          <p className="font-semibold">{l(x.resultado)}</p>
          <ul className="mt-1 flex flex-wrap gap-2">
            {x.tecnologias.map((n) => (
              <li key={n}>
                <Badge className="bg-white/65 px-3 py-1 text-base font-medium text-tinta">{n}</Badge>
              </li>
            ))}
          </ul>
          <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
            {x.href && (
              <Button asChild className="h-11 rounded-full px-5!">
                <a href={x.href} target="_blank" rel="noopener">
                  {l(PROJETOS.abrir)} <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            )}
            <p className="basis-60 grow text-base leading-snug">{l(x.tipo)}</p>
          </div>
        </div>
      </div>
      <Midia midia={x.midia} />
    </article>
  );
}

function Midia({ midia: m }: { midia: Projeto["midia"] }) {
  const l = useLingua();
  if (m.tipo === "tempo")
    return (
      <div className="grid gap-x-16 gap-y-10 px-6 pb-8 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:px-14 lg:pb-14">
        <Horas titulo={l(m.antes)} total={32} certas={24} />
        <Horas titulo={l(m.depois)} total={3} certas={3} />
        <p className="text-base lg:col-span-2">{l(m.nota)}</p>
      </div>
    );
  const quadro = "mx-6 block h-auto w-[calc(100%-3rem)] rounded-t-2xl shadow-[0_-10px_60px_#1c162626] sm:mx-10 sm:w-[calc(100%-5rem)] lg:mx-14 lg:w-[calc(100%-7rem)]";
  return m.tipo === "video" ? (
    <video src={m.src} poster={m.capa} controls muted playsInline preload="none" aria-label={l(m.alt)} width={1280} height={800} className={quadro} />
  ) : (
    <img src={m.src} alt={l(m.alt)} width={1200} height={750} loading="lazy" className={quadro} />
  );
}

/** Um ponto por hora de trabalho, oito por linha: um dia em cada linha. */
function Horas({ titulo, total, certas }: { titulo: string; total: number; certas: number }) {
  return (
    <div>
      <p className="text-[clamp(1.8rem,3.2vw,2.9rem)] leading-tight font-[660] tracking-[-0.03em]">{titulo}</p>
      <div className="mt-5 grid max-w-[34rem] grid-cols-8 gap-2 sm:gap-3" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={cn("aspect-square rounded-full bg-tinta", i >= certas && "opacity-30")} />
        ))}
      </div>
    </div>
  );
}

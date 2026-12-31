import { ArrowUpRight, Copy } from "lucide-react";
import { use, useState } from "react";
import { toast } from "sonner";
import { Moldura } from "@/components/perfil/moldura";
import { Titulo } from "@/components/perfil/movimento";
import { Conversa } from "@/components/skills/conversa";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useLingua } from "@/content/idioma";
import { Idioma, type Perfil } from "@/content/perfil";
import { GRUPOS, INSTALAR, PAGINA as P, REPO_SKILLS, type Skill, SKILLS } from "@/content/skills";

export function PaginaSkills({ textos }: { textos: Perfil }) {
  return (
    <Moldura textos={textos} outro={textos.outro.lang === "en" ? "/skills" : "/pt/skills"}>
      <Abertura />
      <Catalogo />
      <Metodo />
    </Moldura>
  );
}

function Abertura() {
  const l = useLingua();
  return (
    <section className="bg-rosa">
      <div className="faixa grid gap-x-16 gap-y-10 pt-28 pb-16 lg:grid-cols-[1fr_minmax(0,560px)] lg:pt-36 lg:pb-24">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <h1 className="text-[clamp(2.7rem,5.8vw,5.4rem)] leading-[0.96] font-[660] tracking-[-0.05em] text-balance">{l(P.titulo)}</h1>
          <p className="mt-6 max-w-[34ch] text-[clamp(1.3rem,1.8vw,1.6rem)] leading-snug font-medium text-pretty">{l(P.resumo)}</p>
          <p className="mt-5 max-w-[48ch] text-pretty">{l(P.oQueE)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-12 rounded-full px-6!">
              <a href="#historias">{l(P.ver)}</a>
            </Button>
            <Button asChild variant="outline" className="h-12 rounded-full border-tinta bg-transparent px-6! hover:bg-white/50">
              <a href={REPO_SKILLS} target="_blank" rel="noopener">
                {l(P.codigo)} <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
        <Conversa />
      </div>
    </section>
  );
}

/** Cada skill entra pelo pedido que abre a história dela. */
function Catalogo() {
  const t = use(Idioma);
  const l = useLingua();
  const [grupo, setGrupo] = useState("todas");
  return (
    <section id="historias" className="faixa secao">
      <Titulo>{l(P.catalogo)}</Titulo>
      <p className="mt-5 max-w-[56ch] text-xl leading-relaxed text-pretty">{l(P.catalogoTexto)}</p>
      <ToggleGroup type="single" value={grupo} onValueChange={(g) => setGrupo(g || "todas")} spacing={2} className="mt-8 flex-wrap">
        {[{ id: "todas", nome: P.todas }, ...GRUPOS].map((g) => (
          <ToggleGroupItem key={g.id} value={g.id} className="h-11 rounded-full border border-border px-5 text-base font-semibold data-[state=on]:border-tinta data-[state=on]:bg-tinta data-[state=on]:text-white">
            {l(g.nome)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <ul className="mt-6 grid gap-5 md:grid-cols-2">
        {SKILLS.filter((s) => grupo === "todas" || s.grupo === grupo).map((s) => (
          <li key={s.pasta} className="chegar md:last:odd:col-span-2 md:even:[--baixo:170px]">
            <a href={`${t.skills}/${s.pasta}`} className="group flex h-full flex-col rounded-[2rem] bg-neblina p-6 transition-colors hover:bg-rosa sm:p-8">
              <Capa skill={s} />
              <span className="relative self-start rounded-2xl rounded-bl-sm bg-tinta px-4 py-3 leading-snug text-white ring-6 ring-neblina transition-shadow group-hover:ring-rosa text-pretty">{l(s.pedido)}</span>
              <h3 className="mt-6 text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.1] font-[620] tracking-[-0.03em] text-balance">{l(s.promessa)}</h3>
              <p className="mt-3 mb-6 text-pretty">{l(s.resumo)}</p>
              <span className="elo mt-auto group-hover:decoration-2">
                {l(P.ler)}: {l(s.nome)}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** O que a skill produziu, sempre inteiro: o que não tem a forma do quadro flutua sobre a própria imagem desfocada. */
function Capa({ skill: s }: { skill: Skill }) {
  const m = s.midia;
  const src = m.tipo === "video" ? `/video/skills/${s.pasta}.jpg` : m.tipo === "imagem" ? m.src : m.tipo === "comparacao" ? "/img/skills/carrossel-capa.webp" : undefined;
  if (!src) return null;
  return (
    <span className="relative isolate mb-5 block aspect-[16/9] w-full overflow-clip rounded-2xl bg-white">
      {m.tipo === "video" && <img src={src} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full scale-125 object-cover opacity-60 blur-2xl" />}
      <img src={src} alt="" loading="lazy" className="absolute inset-0 m-auto max-h-[calc(100%-1.75rem)] max-w-[calc(100%-1.75rem)] rounded-lg shadow-[0_6px_24px_#1c162633]" />
    </span>
  );
}

function Metodo() {
  const l = useLingua();
  return (
    <section className="bg-tinta text-white">
      <div className="faixa secao">
        <Titulo>{l(P.metodo)}</Titulo>
        <ul className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {P.regras.map((r) => (
            <li key={r.nome[0]} className="chegar">
              <h3 className="subtitulo text-rosa">{l(r.nome)}</h3>
              <p className="mt-2 text-white/85 text-pretty">{l(r.texto)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-20 grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Titulo>{l(P.provas)}</Titulo>
            <p className="mt-5 text-xl leading-relaxed text-white/85 text-pretty">{l(P.provasTexto)}</p>
          </div>
          <Instalar />
        </div>
      </div>
    </section>
  );
}

function Instalar() {
  const l = useLingua();
  return (
    <div>
      <Titulo>{l(P.instalar)}</Titulo>
      <Tabs defaultValue="0" className="mt-6 gap-4">
        <TabsList className="h-auto! flex-wrap justify-start gap-1 bg-white/10">
          {INSTALAR.map((i, n) => (
            <TabsTrigger key={i.codigo} value={String(n)} className="h-11 flex-none rounded-xl px-4 text-base text-white/85 hover:text-white data-[state=active]:bg-white data-[state=active]:text-tinta">
              {l(i.nome)}
            </TabsTrigger>
          ))}
        </TabsList>
        {INSTALAR.map((i, n) => (
          <TabsContent key={i.codigo} value={String(n)}>
            <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
              <pre className="min-w-0 flex-1 overflow-x-auto py-2 font-mono text-base leading-relaxed" tabIndex={0}>
                <code>{i.codigo}</code>
              </pre>
              <Button variant="ghost" className="size-11 shrink-0 rounded-full hover:bg-white/15 hover:text-white" aria-label={l(P.copiar)} onClick={() => navigator.clipboard.writeText(i.codigo).then(() => toast.success(l(P.copiado)))}>
                <Copy className="size-5" />
              </Button>
            </div>
            <p className="mt-3 text-white/85 text-pretty">{l(i.texto)}</p>
          </TabsContent>
        ))}
      </Tabs>
      <p className="mt-3 text-white/85 text-pretty">{l(P.idioma)}</p>
    </div>
  );
}

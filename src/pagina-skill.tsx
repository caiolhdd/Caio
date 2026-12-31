import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Hand, X } from "lucide-react";
import { type ReactNode, use } from "react";
import { Moldura } from "@/components/perfil/moldura";
import { Titulo } from "@/components/perfil/movimento";
import { Midia } from "@/components/skills/midia";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { useLingua } from "@/content/idioma";
import { Idioma, type Perfil } from "@/content/perfil";
import { HISTORIA as H, REPO_SKILLS, type Skill, SKILLS } from "@/content/skills";

export function PaginaSkill({ textos, pasta }: { textos: Perfil; pasta: string }) {
  const i = SKILLS.findIndex((s) => s.pasta === pasta);
  if (i < 0) throw new Error(`Skill desconhecida: ${pasta}`);
  const skill = SKILLS[i];
  return (
    <Moldura textos={textos} outro={`${textos.outro.lang === "en" ? "" : "/pt"}/skills/${pasta}`}>
      <Capa skill={skill} />
      <Enredo skill={skill} />
      <Oficio skill={skill} />
      <Provas skill={skill} />
      <Proxima skill={SKILLS[(i + 1) % SKILLS.length]} />
    </Moldura>
  );
}

function Capa({ skill: s }: { skill: Skill }) {
  const t = use(Idioma);
  const l = useLingua();
  return (
    <header className="bg-rosa">
      <div className="faixa pt-24 pb-14 lg:pt-32 lg:pb-20">
        <a href={t.skills} className="elo inline-flex min-h-11 items-center gap-2">
          <ArrowLeft className="size-5" aria-hidden="true" /> {l(H.todas)}
        </a>
        <p className="mt-6 text-xl font-semibold">{l(s.nome)}</p>
        <h1 className="mt-2 max-w-[16ch] text-[clamp(2.7rem,6.6vw,6.2rem)] leading-[0.96] font-[660] tracking-[-0.05em] text-balance">{l(s.promessa)}</h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <p className="max-w-[46ch] text-xl leading-relaxed text-pretty">{l(s.resumo)}</p>
          <Button asChild className="h-12 rounded-full px-6!">
            <a href={`${REPO_SKILLS}/tree/main/${s.pasta}`} target="_blank" rel="noopener">
              {l(H.codigo)} <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}

/** Cena, pista, teste e resposta, com o resultado parado ao lado. */
function Enredo({ skill: s }: { skill: Skill }) {
  const l = useLingua();
  const larga = s.midia.tipo === "comparacao";
  const partes = [
    { nome: H.cena, texto: s.cena },
    { nome: H.pista, texto: s.pista },
    { nome: H.teste, texto: s.teste },
    { nome: H.resposta, texto: s.resposta },
  ];
  return (
    <section className="faixa secao">
      <div className={larga ? "" : "grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"}>
        <div className={larga ? "max-w-[860px]" : ""}>
          <Bubble variant="default" className="max-w-full">
            <BubbleContent className="rounded-3xl rounded-bl-md px-6 py-5 text-[clamp(1.2rem,1.7vw,1.45rem)] leading-snug text-pretty">{l(s.pedido)}</BubbleContent>
          </Bubble>
          <p className="mt-3 text-base text-muted-foreground">{l(s.origem)}</p>
          <div className="mt-14 grid gap-14">
            {partes.map((x) => (
              <div key={x.nome[0]} className="chegar [--baixo:60px]">
                <h2 className="text-lg font-semibold text-[#a8174f]">{l(x.nome)}</h2>
                <p className="mt-2 text-[clamp(1.35rem,2vw,1.75rem)] leading-[1.38] font-[450] tracking-[-0.012em] text-pretty">{l(x.texto)}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={larga ? "mt-14" : ""}>
          <div className={larga ? "" : "lg:sticky lg:top-28"}>
            <Midia skill={s} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Oficio({ skill: s }: { skill: Skill }) {
  const l = useLingua();
  return (
    <section className="bg-neblina">
      <div className="faixa secao grid gap-20">
        <div className="grid gap-x-20 gap-y-14 lg:grid-cols-2">
          <div>
            <Titulo>{l(H.pergunta)}</Titulo>
            <ul className="mt-8">
              {s.pergunta.map((q) => (
                <li key={q[0]} className="border-t border-tinta/20 py-4 text-xl leading-snug text-pretty">
                  {l(q)}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Titulo>{l(H.passos)}</Titulo>
            <ol className="mt-8 grid">
              {s.passos.map((x, i) => (
                <li key={x.nome[0]} className="relative grid grid-cols-[2.75rem_1fr] gap-x-4 pb-8 last:pb-0">
                  {i < s.passos.length - 1 && <span className="absolute top-11 bottom-0 left-[1.32rem] w-0.5 bg-tinta/20" aria-hidden="true" />}
                  <span className={`flex size-11 items-center justify-center rounded-full font-semibold ${x.para ? "bg-rosa" : "bg-white"}`}>{i + 1}</span>
                  <div className="pt-1.5">
                    <h3 className="subtitulo">{l(x.nome)}</h3>
                    <p className="mt-1.5 text-pretty">{l(x.texto)}</p>
                    {x.para && (
                      <p className="mt-2 flex items-center gap-2 font-semibold">
                        <Hand className="size-5" aria-hidden="true" /> {l(H.para)}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div>
          <Titulo>{l(H.regras)}</Titulo>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {s.regras.map((r) => (
              <li key={r.regra[0]} className="chegar rounded-[1.75rem] bg-white p-7">
                <h3 className="subtitulo">{l(r.regra)}</h3>
                <p className="mt-3 text-pretty">{l(r.porque)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const Lista = ({ titulo, children }: { titulo: string; children: ReactNode }) => (
  <div>
    <h2 className="subtitulo">{titulo}</h2>
    <ul className="mt-4 grid list-disc gap-2.5 pl-5">{children}</ul>
  </div>
);

function Provas({ skill: s }: { skill: Skill }) {
  const l = useLingua();
  return (
    <section className="faixa secao grid gap-x-20 gap-y-14 lg:grid-cols-[1.4fr_1fr]">
      {s.casos.length > 0 && (
        <div>
          <Titulo>{l(H.casos)}</Titulo>
          <Accordion type="single" collapsible defaultValue="0" className="mt-6">
            {s.casos.map((c, i) => (
              <AccordionItem key={c.pasta} value={String(i)}>
                <AccordionTrigger className="items-center py-5 text-xl leading-snug font-semibold hover:no-underline [&>svg]:size-6">{l(c.pedido)}</AccordionTrigger>
                <AccordionContent forceMount className="grid gap-4 pb-7 text-lg">
                  <p className="grid grid-cols-[1.5rem_1fr] gap-x-3 text-pretty">
                    <Check className="mt-0.5 size-6 text-[#13784a]" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold">{l(H.passa)}.</strong> {l(c.passa)}
                    </span>
                  </p>
                  <p className="grid grid-cols-[1.5rem_1fr] gap-x-3 text-pretty">
                    <X className="mt-0.5 size-6 text-[#a8174f]" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold">{l(H.reprova)}.</strong> {l(c.reprova)}
                    </span>
                  </p>
                  <a href={`${REPO_SKILLS}/tree/main/evals/${c.pasta}`} target="_blank" rel="noopener" className="elo inline-flex min-h-11 items-center gap-1 justify-self-start">
                    {l(H.arquivo)} <ArrowUpRight className="size-5" aria-hidden="true" />
                  </a>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
      <div className={s.casos.length ? "grid content-start gap-11" : "grid gap-11 md:grid-cols-3 lg:col-span-2"}>
        <Lista titulo={l(H.entrega)}>
          {s.entrega.map((e) => (
            <li key={e[0]} className="text-pretty">
              {l(e)}
            </li>
          ))}
        </Lista>
        <Lista titulo={l(H.limites)}>
          {s.limites.map((e) => (
            <li key={e[0]} className="text-pretty">
              {l(e)}
            </li>
          ))}
        </Lista>
        <div>
          <h2 className="subtitulo">{l(H.usa)}</h2>
          <p className="mt-3">{s.usa}</p>
        </div>
      </div>
    </section>
  );
}

function Proxima({ skill: s }: { skill: Skill }) {
  const t = use(Idioma);
  const l = useLingua();
  return (
    <a href={`${t.skills}/${s.pasta}`} className="group block bg-tinta text-white">
      <div className="faixa flex items-center gap-8 py-16 lg:py-24">
        <div className="min-w-0 flex-1">
          <p className="text-lg text-rosa">
            {l(H.proxima)}: {l(s.nome)}
          </p>
          <p className="manchete mt-2">{l(s.promessa)}</p>
        </div>
        <ArrowRight className="size-10 shrink-0 text-rosa transition-transform group-hover:translate-x-3 sm:size-14" aria-hidden="true" />
      </div>
    </a>
  );
}

import type { ReactNode } from "react";
import { ELO } from "@/components/elo";
import { Fluxo } from "@/components/fluxo";
import { Surgir } from "@/components/surgir";
import { CERTIFICADOS, EMPRESAS, EVENTO, EXPERIENCIAS, FORMACAO, MARCAS, PROJETOS, SKILLS, TRABALHO, TRAJETORIA } from "@/content/site";

const ESPACO = "py-[clamp(56px,8vw,104px)]";

export function Trabalho() {
  return (
    <section id="trabalho" className="faixa">
      <h2 className="titulo">Do problema ao sistema em uso</h2>
      <p className="mt-3 mb-7 max-w-[640px] text-lg leading-snug">É assim que eu ajudo uma empresa. Escolha uma situação para ver o caminho.</p>
      <Surgir>
        <Fluxo id="trabalho-fluxo" desenho={TRABALHO} titulo="como eu trabalho" />
      </Surgir>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className={`faixa ${ESPACO}`}>
      <h2 className="titulo">Skills e onde eu usei</h2>
      <ul className="mt-8 border-b">
        {SKILLS.map((s) => (
          <li key={s.nome} className="border-t">
            <Surgir className="grid gap-x-10 gap-y-2 py-5 md:grid-cols-[3fr_5fr_4fr]">
              <h3 className="text-xl leading-tight font-bold tracking-tight">{s.nome}</h3>
              <div className="leading-snug">
                <p className="font-semibold">{s.itens.join(", ")}</p>
                <p className="mt-1 text-muted-foreground">{s.faco}</p>
              </div>
              <p className="flex flex-wrap items-start gap-x-4 leading-snug max-md:-mt-1 md:justify-end">
                {s.onde.length === 0 && "Inumerável Soluções"}
                {s.onde.map((id) => (
                  <a key={id} href={`#${id}`} className={`inline-flex min-h-11 items-center md:-mt-2.5 ${ELO}`}>
                    {PROJETOS.find((p) => p.id === id)!.nome}
                  </a>
                ))}
              </p>
            </Surgir>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Linha({ quando, children }: { quando: string; children: ReactNode }) {
  return (
    <li className="border-t">
      <Surgir className="grid gap-x-10 gap-y-1 py-6 md:grid-cols-[3fr_9fr]">
        <p className="text-muted-foreground">{quando}</p>
        <div>{children}</div>
      </Surgir>
    </li>
  );
}

export function Experiencia() {
  return (
    <section id="experiencia" className="faixa">
      <h2 className="titulo">Experiência</h2>
      <p className="mt-3 max-w-[640px] text-lg leading-snug">{TRAJETORIA}</p>
      <ul className="mt-8 border-b">
        {EXPERIENCIAS.map((e) => (
          <Linha key={e.funcao} quando={e.periodo}>
            <h3 className="text-xl leading-tight font-bold tracking-tight">{e.funcao}</h3>
            <p className="mt-1 text-muted-foreground">{e.cargo}</p>
            <ul className="mt-3 grid gap-x-10 gap-y-2 leading-snug lg:grid-cols-2">
              {e.itens.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </Linha>
        ))}
        <Linha quando="Empresas que atendi como técnico">
          <p className="text-xl leading-snug font-semibold text-pretty">{EMPRESAS}</p>
        </Linha>
        <Linha quando="Marcas que eu conheço">
          <p className="text-xl leading-snug font-semibold text-pretty">{MARCAS}</p>
        </Linha>
      </ul>

      <h2 className="titulo mt-[clamp(56px,8vw,104px)]">Formação e certificados</h2>
      <ul className="mt-8 border-b">
        {FORMACAO.map((f) => (
          <Linha key={f.curso} quando={f.periodo}>
            <h3 className="text-xl leading-tight font-bold tracking-tight">{f.curso}</h3>
            <p className="mt-1">{f.onde}</p>
          </Linha>
        ))}
        {CERTIFICADOS.map((c) => (
          <Linha key={c.sigla} quando={c.quando}>
            <h3 className="text-xl leading-tight font-bold tracking-tight">
              {c.sigla}: {c.nome}
            </h3>
            <p className="mt-1">{c.onde}</p>
          </Linha>
        ))}
        <Linha quando={EVENTO.quando}>
          <h3 className="text-xl leading-tight font-bold tracking-tight">{EVENTO.nome}</h3>
          <p className="mt-1">
            {EVENTO.sobre}, em {EVENTO.onde}
          </p>
        </Linha>
      </ul>
    </section>
  );
}

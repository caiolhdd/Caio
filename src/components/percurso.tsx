import type { ReactNode } from "react";
import { ELO } from "@/components/elo";
import { Quadro } from "@/components/logo";
import { Surgir } from "@/components/surgir";
import { CERTIFICADOS, EVENTO, EXPERIENCIAS, FORMACAO, MARCAS, PROJETOS, SKILLS, TRABALHO, TRAJETORIA } from "@/content/site";

export function Trabalho() {
  return (
    <section id="trabalho" className="faixa secao">
      <h2 className="titulo">Como eu resolvo um problema</h2>
      <ol className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {TRABALHO.map((t, i) => (
          <li key={t.passo} className="h-full">
            <Surgir atraso={i * 0.12} className="h-full border-t-[3px] border-azul pt-4 leading-snug">
              <h3 className="text-xl leading-tight font-bold tracking-tight">{t.passo}</h3>
              <p className="mt-2">{t.texto}</p>
              <p className="mt-3 text-muted-foreground">{t.exemplo}</p>
            </Surgir>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="faixa secao">
      <h2 className="titulo">Skills e onde eu usei</h2>
      <ul className="mt-7 grid gap-x-14 lg:grid-cols-2">
        {SKILLS.map((s) => (
          <li key={s.nome} className="border-t">
            <Surgir className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[170px_1fr]">
              <h3 className="text-lg leading-snug font-bold">{s.nome}</h3>
              <div className="leading-snug">
                <p className="font-semibold">{s.itens.join(", ")}</p>
                <p className="mt-1 text-muted-foreground">{s.faco}</p>
                {s.onde.length > 0 && (
                  <p className="flex flex-wrap gap-x-4">
                    {s.onde.map((id) => (
                      <a key={id} href={`#${id}`} className={`inline-flex min-h-11 items-center ${ELO}`}>
                        {PROJETOS.find((p) => p.id === id)!.nome}
                      </a>
                    ))}
                  </p>
                )}
              </div>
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
    <section id="experiencia" className="faixa secao">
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
        <Linha quando="Marcas que eu conheço">
          <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-3">
            {MARCAS.map((m) => (
              <Quadro key={m.nome} logo={m} />
            ))}
          </ul>
        </Linha>
      </ul>

      <h2 className="titulo mt-[clamp(52px,6vw,76px)]">Formação e certificados</h2>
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

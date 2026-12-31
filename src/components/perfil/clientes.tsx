import { ArrowUpRight } from "lucide-react";
import { type FocusEvent, useRef } from "react";
import { CLIENTES as C } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { inclinar, Titulo, vars } from "./movimento";

/** Os sites dos clientes passam de lado enquanto a página desce, e voltam quando ela sobe. */
export function Clientes() {
  const l = useLingua();
  const secao = useRef<HTMLElement>(null);

  // Quem anda com Tab leva a página até o site em foco
  const acompanhar = (i: number) => (e: FocusEvent<HTMLElement>) => {
    const el = secao.current!;
    const sobra = el.offsetHeight - innerHeight;
    if (!e.currentTarget.matches(":focus-visible") || getComputedStyle(el.firstElementChild!).position !== "sticky") return;
    // Depois do salto que o próprio navegador dá ao focar
    requestAnimationFrame(() => scrollTo({ top: el.getBoundingClientRect().top + scrollY + (sobra * i) / (C.lista.length - 1), behavior: "instant" }));
  };

  return (
    <section ref={secao} id="clientes" className="secao-viva galeria bg-tinta text-white" style={vars({ "--n": C.lista.length })}>
      <div className="galeria-tela">
        <div className="faixa flex w-full flex-wrap items-end justify-between gap-x-12 gap-y-3 lg:flex-nowrap">
          <Titulo className="titulo-preso manchete max-w-[18ch]">{l(C.titulo)}</Titulo>
          <p className="max-w-[34ch] text-xl leading-snug text-white/85 text-pretty">{l(C.texto)}</p>
        </div>
        <div className="galeria-janela mt-8 lg:mt-10">
          <ul className="galeria-fita">
            {C.lista.map((c, i) => (
              <li key={c.id} className="galeria-item w-(--larg) shrink-0" style={vars({ "--i": i })}>
                <a href={c.href} target="_blank" rel="noopener" onFocus={acompanhar(i)} className="group block rounded-2xl">
                  <img src={`/img/clientes/${c.id}.webp`} alt={l(c.alt)} width={1280} height={800} loading="lazy" className="inclina h-auto w-full rounded-2xl" {...inclinar} />
                  <span className="mt-5 block text-[clamp(1.25rem,1.9vw,1.65rem)] leading-tight font-[620] tracking-[-0.02em] text-balance">{l(c.resultado)}</span>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-rosa group-hover:underline group-hover:underline-offset-4">
                    {c.nome} <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

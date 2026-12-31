import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import { type ReactNode, use } from "react";
import { Idioma } from "@/content/perfil";

export const TITULO = "text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.05] font-[650] tracking-[-0.04em] text-balance";
export const SUBTITULO = "text-[1.35rem] leading-tight font-[650] tracking-[-0.02em]";

/** A peça da página: um retângulo de cor. `largo` ocupa as duas colunas. */
export function Bloco({ id, largo, className, children }: { id?: string; largo?: boolean; className?: string; children: ReactNode }) {
  return (
    <article id={id} className={cn("flex min-w-0 scroll-mt-5 flex-col rounded-[1.6rem] p-5 sm:p-8", largo && "xl:col-span-2", className)}>
      {children}
    </article>
  );
}

/** Nome e tipo do projeto. Com link, o nome inteiro abre o projeto. */
export function Titulo({ nome, tipo, href }: { nome: string; tipo?: string; href?: string }) {
  const t = use(Idioma);
  return (
    <header>
      <h3 className="text-[1.75rem] leading-tight font-[650] tracking-[-0.03em] text-balance">
        {href ? (
          <a href={href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:underline hover:decoration-2 hover:underline-offset-4">
            {nome} <ArrowUpRight className="size-6 shrink-0" aria-label={t.abreEmOutraAba} />
          </a>
        ) : (
          nome
        )}
      </h3>
      {tipo && <p className="mt-0.5 leading-snug text-pretty">{tipo}</p>}
    </header>
  );
}

export const Texto = ({ children }: { children: string }) => <p className="mt-4 leading-snug text-pretty">{children}</p>;

export const Tecnologias = ({ children }: { children: string }) => <p className="mt-3 text-base leading-snug font-semibold text-pretty">{children}</p>;

export const Codigo = ({ rotulo, children }: { rotulo: string; children: string }) => (
  <pre tabIndex={0} aria-label={rotulo} className="min-w-0 overflow-x-auto rounded-xl bg-tinta p-5 font-mono text-[0.95rem] leading-relaxed text-white sm:p-7">
    <code>{children}</code>
  </pre>
);

export function Tela({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} width={1440} height={900} loading="lazy" className={cn("h-auto w-full rounded-xl", className)} />;
}

import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

/** A peça da página: um retângulo de cor. `largo` ocupa as duas colunas. */
export function Bloco({ id, largo, className, children }: { id?: string; largo?: boolean; className?: string; children: ReactNode }) {
  return (
    <article id={id} className={cn("flex min-w-0 scroll-mt-5 flex-col rounded-[1.6rem] p-5 sm:p-8", largo && "xl:col-span-2", className)}>
      {children}
    </article>
  );
}

/** Nome e tipo do projeto. Com link, o nome inteiro abre o projeto. */
export function Titulo({ nome, tipo, href }: { nome: string; tipo: string; href?: string }) {
  return (
    <header>
      <h3 className="text-[1.75rem] leading-tight font-[650] tracking-[-0.03em]">
        {href ? (
          <a href={href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:underline hover:decoration-2 hover:underline-offset-4">
            {nome} <ArrowUpRight className="size-6 shrink-0" aria-label="abre em outra aba" />
          </a>
        ) : (
          nome
        )}
      </h3>
      <p className="mt-0.5 leading-snug text-pretty">{tipo}</p>
    </header>
  );
}

export const Tecnologias = ({ children }: { children: string }) => <p className="mt-3 text-base leading-snug font-semibold text-pretty">{children}</p>;

export function Tela({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} width={1440} height={900} loading="lazy" className={cn("h-auto w-full rounded-xl", className)} />;
}

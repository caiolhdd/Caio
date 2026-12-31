import { ArrowUpRight, Copy, Download } from "lucide-react";
import { type ReactNode, StrictMode } from "react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { FIM } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { CURRICULO, Idioma, type Perfil } from "@/content/perfil";
import { CONTATO } from "@/content/site";
import { Titulo } from "./movimento";
import { Topo, useCopiarEmail } from "./topo";

/** O que toda página do perfil tem: idioma, barra, contato e avisos. */
export function Moldura({ textos, outro = textos.outro.href, children }: { textos: Perfil; outro?: string; children: ReactNode }) {
  return (
    <StrictMode>
      <Idioma value={textos}>
        <Topo outro={outro} />
        <main id="conteudo" className="overflow-x-clip bg-white text-tinta">
          {children}
        </main>
        <Fim textos={textos} />
        <Toaster position="bottom-center" />
      </Idioma>
    </StrictMode>
  );
}

function Fim({ textos: t }: { textos: Perfil }) {
  const l = useLingua();
  const copiar = useCopiarEmail();
  const elos = [
    { nome: "LinkedIn", href: CONTATO.linkedin },
    { nome: "GitHub", href: CONTATO.github },
    { nome: "WhatsApp", href: CONTATO.whatsapp },
  ];
  return (
    <footer id="contato" className="bg-rosa text-tinta">
      <div className="faixa secao">
        <Titulo className="text-[clamp(2.8rem,7.4vw,7rem)] leading-[0.95] font-[660] tracking-[-0.05em] text-balance">{l(FIM.titulo)}</Titulo>
        <p className="mt-6 max-w-[44ch] text-xl leading-relaxed text-pretty">{l(FIM.texto)}</p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button className="h-14 rounded-full px-7! text-lg" onClick={copiar}>
            {l(FIM.copiar)} <Copy aria-hidden="true" />
          </Button>
          <Button asChild variant="outline" className="h-14 rounded-full border-tinta bg-transparent px-7! text-lg hover:bg-white/50">
            <a href={CURRICULO} download>
              {t.cartao.curriculo} <Download aria-hidden="true" />
            </a>
          </Button>
        </div>
        <ul className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-tinta/25 pt-6">
          <li>
            <a href={`mailto:${CONTATO.email}`} className="elo inline-flex min-h-11 items-center">
              {CONTATO.email}
            </a>
          </li>
          {elos.map((e) => (
            <li key={e.nome}>
              <a href={e.href} target="_blank" rel="me noopener" className="elo inline-flex min-h-11 items-center gap-1">
                {e.nome} <ArrowUpRight className="size-4" aria-label={t.abreEmOutraAba} />
              </a>
            </li>
          ))}
          <li className="sm:ml-auto">
            <a href="/servicos" className="elo inline-flex min-h-11 items-center">
              {t.sobre.servicos}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

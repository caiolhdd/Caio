import { cn } from "cn";
import { ArrowDown, MessageCircle, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICOS, zap, type Servico } from "@/content/servicos";
import { CAMPO } from "@/content/site";
import { usePortaria } from "@/portaria/use-portaria";

const POSTOS = SERVICOS.map((s) => s.posto);

function Parada({ servico: s, acao, pronta, acionar }: { servico: Servico; acao: string; pronta: boolean; acionar: () => void }) {
  const obras = s.obras.map((id) => CAMPO.find((p) => p.id === id)!);
  return (
    <section id={s.posto} data-etapa className="faixa flex h-[130svh]">
      <div className="pointer-events-auto sticky top-16 flex h-[calc(100svh-4rem)] w-full items-end pb-4 md:max-w-[440px] md:items-center md:pb-0">
        <div className="w-full rounded-2xl bg-white p-5 shadow-[0_24px_60px_-24px_rgb(16_24_27/0.35)] md:p-8">
          <h3 className="text-[clamp(1.7rem,2.9vw,2.5rem)] leading-[1.04] font-[650] tracking-[-0.035em] text-balance">{s.nome}</h3>
          <p className="mt-3 leading-snug text-pretty md:mt-4">{s.texto}</p>
          {obras.length > 0 ? (
            <p className="mt-3 leading-snug md:mt-4">
              Veja a instalação:{" "}
              {obras.map((o, i) => (
                <span key={o.id}>
                  {i > 0 && " e "}
                  <a href={`#${o.id}`} className="elo -my-2 inline-block py-2">
                    {o.id === "cftv" ? "fotos das câmeras" : o.nome}
                  </a>
                </span>
              ))}
            </p>
          ) : (
            <p className="mt-3 md:mt-4">
              <a href="#sistemas" className="elo -my-2 inline-block py-2">
                Veja o INUGG por dentro
              </a>
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2 md:mt-6">
            <Button asChild className="h-12 grow px-4 text-base has-[>svg]:px-4">
              <a href={zap(`Olá, Caio! Quero um orçamento de: ${s.curto}.`)} target="_blank" rel="noopener">
                <MessageCircle /> Pedir orçamento
              </a>
            </Button>
            {pronta && (
              <Button variant="secondary" onClick={acionar} className="h-12 grow px-4 text-base has-[>svg]:px-4">
                <Play /> {acao}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** O topo e os serviços: a câmera anda pela portaria enquanto a página rola. */
export function Servicos() {
  const { palco, canvas, pronta, pelaCamera, acionar } = usePortaria(POSTOS);
  return (
    <div ref={palco} className="relative grid grid-cols-[minmax(0,1fr)] bg-ceu pt-16 *:[grid-area:1/1]">
      <div className="sticky top-16 h-[calc(100svh-4rem)] self-start overflow-hidden" aria-hidden="true">
        <picture>
          <source media="(max-width: 899px)" srcSet="/img/portaria-celular.webp" />
          <img src="/img/portaria.webp" alt="" fetchPriority="high" className={cn("absolute inset-0 size-full object-cover transition-opacity duration-500", pronta && "opacity-0")} />
        </picture>
        <canvas ref={canvas} className={cn("absolute inset-0 size-full opacity-0 transition-opacity duration-500", pronta && "opacity-100")} />
      </div>
      <div className="pointer-events-none relative">
        <section id="inicio" data-etapa className="faixa h-[110svh] pt-[clamp(20px,4.5vh,56px)]">
          <h1 className="text-[clamp(2.35rem,min(6.6vw,11.5vh),6.4rem)] min-[375px]:max-md:text-[2.75rem] leading-[0.96] font-[650] tracking-[-0.05em]">
            Instalo o equipamento.
            <br />
            Programo o sistema.
          </h1>
          <div className="mt-5 flex flex-wrap items-start justify-between gap-x-12 gap-y-5 md:mt-7">
            <p className="max-w-[35rem] text-[clamp(1.1rem,1.5vw,1.3rem)] leading-snug text-pretty">
              Cancela, controle de acesso e câmera funcionando na sua empresa, no Rio de Janeiro. E o sistema que você precisa, feito pela mesma pessoa.
            </p>
            <div className="pointer-events-auto flex gap-2 max-[374px]:*:px-2.5!">
              <Button asChild className="h-12 px-4 text-base md:h-14 md:px-6 md:text-lg">
                <a href="#orcamento">Pedir orçamento</a>
              </Button>
              <Button asChild variant="secondary" className="h-12 bg-white px-4 text-base hover:bg-white/70 has-[>svg]:px-4 md:h-14 md:text-lg md:has-[>svg]:px-6">
                <a href="#servicos">
                  Ver os serviços <ArrowDown className="max-[374px]:hidden" />
                </a>
              </Button>
            </div>
          </div>
        </section>
        <div id="servicos">
          <h2 className="sr-only">Serviços</h2>
          {SERVICOS.map((s) => (
            <Parada key={s.posto} servico={s} pronta={pronta} acao={s.posto === "camera" && pelaCamera ? "Sair da câmera" : s.acao} acionar={() => acionar(s.posto)} />
          ))}
        </div>
      </div>
    </div>
  );
}

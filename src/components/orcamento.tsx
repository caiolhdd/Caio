import { Check, Copy, MessageCircle } from "lucide-react";
import { useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { mensagemDoPedido, SERVICOS, zap, type Pedido } from "@/content/servicos";
import { CONTATO } from "@/content/site";

async function copiarEmail() {
  try {
    await navigator.clipboard.writeText(CONTATO.email);
    toast.success("E-mail copiado");
  } catch {
    toast.error(`Não deu para copiar. O e-mail é ${CONTATO.email}`);
  }
}

const CAMPO = "mt-2 w-full rounded-lg border border-[#7c898e] bg-white px-4 text-lg text-foreground placeholder:text-[#66757b]";

/** Monta o pedido e abre o WhatsApp com a mensagem pronta. Nada é gravado aqui. */
export function Orcamento() {
  const id = useId();
  const [pedido, setPedido] = useState<Pedido>({ servicos: [], cidade: "", detalhe: "" });
  const alternar = (s: string) => setPedido((p) => ({ ...p, servicos: p.servicos.includes(s) ? p.servicos.filter((x) => x !== s) : [...p.servicos, s] }));
  return (
    <footer id="orcamento" className="faixa secao grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-10 bg-grafite text-white lg:grid-cols-[1fr_1.1fr]">
      <div>
        <h2 className="text-[clamp(2.4rem,6.4vw,6rem)] leading-[0.95] font-[650] tracking-[-0.05em] text-balance">Peça seu orçamento</h2>
        <p className="mt-5 max-w-[30rem] text-xl leading-snug text-pretty">Marque o que você precisa. A mensagem chega pronta no meu WhatsApp, e a conversa começa por ali.</p>
        <div className="mt-8 grid justify-items-start">
          <a href={zap(CONTATO.mensagem)} target="_blank" rel="noopener" className="elo inline-flex min-h-11 items-center">
            {CONTATO.telefone}
          </a>
          <span className="flex flex-wrap items-center gap-x-2">
            <a href={`mailto:${CONTATO.email}`} className="elo inline-flex min-h-11 items-center">
              {CONTATO.email}
            </a>
            <Button variant="ghost" onClick={copiarEmail} className="h-11 px-3 text-base hover:bg-white/10 hover:text-white">
              <Copy /> Copiar
            </Button>
          </span>
        </div>
      </div>
      <div className="rounded-2xl bg-white p-5 text-foreground md:p-8">
        <fieldset>
          <legend className="font-semibold">Do que você precisa?</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {SERVICOS.map(({ curto }) => {
              const marcado = pedido.servicos.includes(curto);
              return (
                <label
                  key={curto}
                  className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-[#7c898e] px-4 leading-tight sm:first:col-span-2 font-medium transition-colors hover:bg-secondary has-checked:border-grafite has-checked:bg-grafite has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3"
                >
                  <input type="checkbox" checked={marcado} onChange={() => alternar(curto)} className="sr-only" />
                  <span className="grid size-6 shrink-0 place-items-center rounded border border-current">{marcado && <Check className="size-4 text-led" strokeWidth={3.5} aria-hidden="true" />}</span>
                  {curto}
                </label>
              );
            })}
          </div>
        </fieldset>
        <label htmlFor={`${id}-cidade`} className="mt-5 block font-semibold">
          Cidade ou bairro
        </label>
        <input
          id={`${id}-cidade`}
          value={pedido.cidade}
          onChange={(e) => setPedido({ ...pedido, cidade: e.target.value })}
          autoComplete="address-level2"
          placeholder="Ex.: Santa Cruz, Rio de Janeiro"
          className={`${CAMPO} h-13`}
        />
        <label htmlFor={`${id}-detalhe`} className="mt-5 block font-semibold">
          Conte um pouco do caso
        </label>
        <textarea
          id={`${id}-detalhe`}
          value={pedido.detalhe}
          onChange={(e) => setPedido({ ...pedido, detalhe: e.target.value })}
          rows={3}
          placeholder="Ex.: um controle de pedidos ligado ao financeiro"
          className={`${CAMPO} py-3 leading-snug`}
        />
        <Button asChild className="mt-6 h-16 w-full bg-led px-6 text-lg font-semibold text-grafite hover:bg-[#3be393] has-[>svg]:px-6">
          <a href={zap(mensagemDoPedido(pedido))} target="_blank" rel="noopener">
            <MessageCircle className="size-6" /> Enviar pelo WhatsApp
          </a>
        </Button>
      </div>
    </footer>
  );
}

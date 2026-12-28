import { Copy, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CONTATO, EM_INGLES } from "@/content/site";

async function copiarEmail() {
  try {
    await navigator.clipboard.writeText(CONTATO.email);
    toast.success("E-mail copiado");
  } catch {
    toast.error(`Não deu para copiar. O e-mail é ${CONTATO.email}`);
  }
}

export function Contato() {
  return (
    <footer id="contato" className="faixa secao bg-placa">
      <h2 className="text-[clamp(2.8rem,8vw,7rem)] leading-[0.92] font-extrabold tracking-[-0.045em] text-balance">Me conte o que precisa ser resolvido</h2>
      <Button asChild className="mt-9 h-16 px-7 text-xl font-bold has-[>svg]:px-7 max-sm:w-full max-sm:px-4 max-sm:text-lg">
        <a href={`${CONTATO.whatsapp}?text=${encodeURIComponent(CONTATO.mensagem)}`} target="_blank" rel="noopener">
          <MessageCircle className="size-6" /> WhatsApp {CONTATO.telefone}
        </a>
      </Button>
      <div className="mt-6 flex flex-wrap items-center gap-x-7">
        <span className="flex flex-wrap items-center gap-x-1">
          <a href={`mailto:${CONTATO.email}`} className="elo inline-flex min-h-11 items-center">
            {CONTATO.email}
          </a>
          <Button variant="ghost" onClick={copiarEmail} className="h-11 px-3 text-base font-semibold hover:bg-black/10 max-sm:-ml-3">
            <Copy /> Copiar
          </Button>
        </span>
        <a href={CONTATO.linkedin} target="_blank" rel="me noopener" className="elo inline-flex min-h-11 items-center">
          LinkedIn
        </a>
        <a href={CONTATO.github} target="_blank" rel="me noopener" className="elo inline-flex min-h-11 items-center">
          GitHub
        </a>
      </div>
      <div lang="en" className="mt-16 max-w-[44rem] border-t-2 border-asfalto pt-5 leading-snug">
        <h3 className="font-extrabold">In English</h3>
        <p className="mt-2">{EM_INGLES.join(" ")}</p>
      </div>
    </footer>
  );
}

import { Copy, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { ELO } from "@/components/elo";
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
    <footer id="contato" className="faixa mt-[clamp(56px,8vw,104px)] grid gap-x-16 gap-y-12 bg-secondary py-[clamp(56px,8vw,104px)] lg:grid-cols-[7fr_5fr]">
      <div>
        <h2 className="titulo">Sua empresa precisa de um desenvolvedor?</h2>
        <p className="mt-3 text-lg leading-snug">Me conte o que precisa ser resolvido.</p>
        <Button asChild className="mt-7 h-13 px-6 text-lg font-semibold max-sm:w-full">
          <a href={`${CONTATO.whatsapp}?text=${encodeURIComponent("Olá, Caio! Vi seu site.")}`} target="_blank" rel="noopener">
            <MessageCircle className="size-5" /> WhatsApp {CONTATO.telefone}
          </a>
        </Button>
        <div className="mt-5 flex flex-wrap items-center gap-x-3">
          <a href={`mailto:${CONTATO.email}`} className={`inline-flex min-h-11 items-center ${ELO}`}>
            {CONTATO.email}
          </a>
          <Button variant="ghost" onClick={copiarEmail} className="h-11 px-3 text-[15px]">
            <Copy /> Copiar e-mail
          </Button>
        </div>
        <div className="flex gap-x-6">
          <a href={CONTATO.linkedin} target="_blank" rel="me noopener" className={`inline-flex min-h-11 items-center ${ELO}`}>
            LinkedIn
          </a>
          <a href={CONTATO.github} target="_blank" rel="me noopener" className={`inline-flex min-h-11 items-center ${ELO}`}>
            GitHub
          </a>
        </div>
      </div>
      <div lang="en">
        <h3 className="text-xl font-bold tracking-tight">In English</h3>
        {EM_INGLES.map((p) => (
          <p key={p} className="mt-3 leading-normal">
            {p}
          </p>
        ))}
      </div>
    </footer>
  );
}

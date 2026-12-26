import { Copy, MessageCircle } from "lucide-react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";
import { toast } from "sonner";
import { Surgir, Titulo } from "@/components/surgir";
import { Button } from "@/components/ui/button";
import { Van } from "@/components/van";
import { CONTATO, EM_INGLES } from "@/content/site";

/** O botão é atraído pelo mouse. */
function Ima({ children, className }: { children: ReactNode; className?: string }) {
  const x = useSpring(0, { stiffness: 220, damping: 14 });
  const y = useSpring(0, { stiffness: 220, damping: 14 });
  return (
    <motion.div
      style={{ x, y }}
      whileTap={{ scale: 0.95 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.25);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const GRANDE = "h-16 w-full px-6! text-lg font-extrabold [&_svg]:size-6!";

async function copiarEmail() {
  try {
    await navigator.clipboard.writeText(CONTATO.email);
    toast.success("E-mail copiado");
  } catch {
    toast.error(`Não deu para copiar. O e-mail é ${CONTATO.email}`);
  }
}

export function Contato() {
  const rua = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  return (
    <footer id="contato" className="overflow-x-clip bg-ceu">
      <div className="faixa grid gap-14 pt-[clamp(64px,8vw,120px)] pb-16 lg:grid-cols-[7fr_5fr] lg:gap-24">
        <div>
          <Titulo>Vamos conversar</Titulo>
          <Surgir className="mt-9 grid gap-3 sm:grid-cols-2">
            <Ima className="sm:col-span-2">
              <Button asChild className={GRANDE}>
                <a href={`${CONTATO.whatsapp}?text=${encodeURIComponent("Olá, Caio! Vi seu site.")}`} target="_blank" rel="noopener">
                  <MessageCircle /> <span className="pt-1">WhatsApp {CONTATO.telefone}</span>
                </a>
              </Button>
            </Ima>
            <div className="flex items-center gap-2 sm:col-span-2">
              <Ima className="min-w-0 flex-1">
                <Button asChild variant="outline" className={`${GRANDE} border-0 px-3! text-base sm:text-lg`}>
                  <a href={`mailto:${CONTATO.email}`}>
                    <span className="pt-1">{CONTATO.email}</span>
                  </a>
                </Button>
              </Ima>
              <Ima>
                <Button variant="outline" aria-label="Copiar e-mail" onClick={copiarEmail} className={`${GRANDE} w-16 border-0 px-0!`}>
                  <Copy />
                </Button>
              </Ima>
            </div>
            <Ima>
              <Button asChild variant="outline" className={`${GRANDE} border-0`}>
                <a href={CONTATO.linkedin} target="_blank" rel="me noopener">
                  <span className="pt-1">LinkedIn /caiogomes0</span>
                </a>
              </Button>
            </Ima>
            <Ima>
              <Button asChild variant="outline" className={`${GRANDE} border-0`}>
                <a href={CONTATO.github} target="_blank" rel="me noopener">
                  <span className="pt-1">GitHub /caiogomes0</span>
                </a>
              </Button>
            </Ima>
          </Surgir>
        </div>
        <Surgir de="direita">
          <div lang="en">
            <h3 className="text-2xl font-black">In English</h3>
            {EM_INGLES.map((p) => (
              <p key={p} className="mt-3 leading-snug font-semibold">
                {p}
              </p>
            ))}
          </div>
        </Surgir>
      </div>

      {/* A van do topo, agora na mão de quem visita */}
      <div ref={rua} className="relative mt-24 h-24 border-t-10 border-[#b9c1c8] bg-asfalto md:h-32" aria-hidden="true">
        <div className="pontilhado absolute inset-x-0 top-1/2 h-1.5" />
        <motion.div
          drag="x"
          dragConstraints={rua}
          dragElastic={0.1}
          dragTransition={{ bounceStiffness: 200, bounceDamping: 18, power: 0.7 }}
          style={{ x }}
          className="absolute bottom-1 left-0 cursor-grab active:cursor-grabbing md:bottom-3"
        >
          <Van x={x} className="w-[210px] md:w-[320px]" />
        </motion.div>
      </div>
    </footer>
  );
}

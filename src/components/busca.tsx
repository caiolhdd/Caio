import { Command } from "cmdk";
import { ArrowUpRight, Hash, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CONTATO, PROJETOS, SECOES, SKILLS } from "@/content/site";

const ITEM = "flex min-h-12 cursor-pointer items-center gap-3 rounded-md px-3 py-2 leading-tight data-[selected=true]:bg-accent [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground";
const GRUPO = "p-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-sm [&_[cmdk-group-heading]]:text-muted-foreground";

const CONTATOS = [
  { nome: `WhatsApp ${CONTATO.telefone}`, href: CONTATO.whatsapp },
  { nome: `E-mail ${CONTATO.email}`, href: `mailto:${CONTATO.email}` },
  { nome: "LinkedIn", href: CONTATO.linkedin },
  { nome: "GitHub", href: CONTATO.github },
];

/** Menu do site inteiro: Ctrl K no computador, "Menu" no celular. */
export function Busca() {
  const [aberta, setAberta] = useState(false);
  const destino = useRef("");

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      setAberta((a) => !a);
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, []);

  const ir = (id: string) => {
    destino.current = id;
    setAberta(false);
  };

  return (
    <>
      <Button variant="outline" onClick={() => setAberta(true)} className="h-11 px-3.5 text-[15px] font-semibold shadow-none">
        <Search aria-hidden="true" />
        <span className="lg:hidden">Menu</span>
        <span className="max-lg:hidden">Buscar</span>
        <kbd className="font-sans text-sm font-normal text-muted-foreground max-lg:hidden">Ctrl K</kbd>
      </Button>
      <Dialog open={aberta} onOpenChange={setAberta}>
        <DialogContent
          showCloseButton={false}
          // Rola só depois de fechar: aberta, a janela prende a rolagem da página
          onCloseAutoFocus={(e) => {
            if (!destino.current) return;
            e.preventDefault();
            const id = destino.current;
            destino.current = "";
            // Mudar o endereço rola até a seção e abre o projeto; repetir o mesmo só rola
            if (location.hash === `#${id}`) document.getElementById(id)?.scrollIntoView();
            else location.hash = id;
          }}
          className="top-4 translate-y-0 gap-0 overflow-hidden rounded-lg p-0 sm:top-[12vh] sm:max-w-xl"
        >
          <DialogTitle className="sr-only">Buscar no site</DialogTitle>
          <DialogDescription className="sr-only">Projetos, skills e contatos</DialogDescription>
          <Command loop label="Buscar no site">
            <div className="flex items-center gap-3 border-b px-5">
              <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <Command.Input placeholder="Projeto, skill ou contato" className="h-14 w-full bg-transparent text-[17px] outline-none focus-visible:outline-none placeholder:text-muted-foreground" />
              <button type="button" onClick={() => setAberta(false)} className="min-h-11 cursor-pointer text-[15px] font-semibold">
                Fechar
              </button>
            </div>
            <Command.List className="max-h-[min(62svh,520px)] overflow-y-auto overscroll-contain">
              <Command.Empty className="p-6 text-center text-muted-foreground">Nada com esse nome.</Command.Empty>
              <Command.Group heading="Ir para" className={GRUPO}>
                {SECOES.map((s) => (
                  <Command.Item key={s.id} value={s.nome} onSelect={() => ir(s.id)} className={ITEM}>
                    <Hash /> {s.nome}
                  </Command.Item>
                ))}
              </Command.Group>
              <Command.Group heading="Projetos" className={GRUPO}>
                {PROJETOS.map((p) => (
                  <Command.Item key={p.id} value={`${p.nome} ${p.tipo}`} onSelect={() => ir(p.id)} className={ITEM}>
                    <Hash />
                    <span>
                      <span className="block font-semibold">{p.nome}</span>
                      <span className="text-[15px] text-muted-foreground">{p.tipo}</span>
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
              <Command.Group heading="Contato" className={GRUPO}>
                {CONTATOS.map((c) => (
                  <Command.Item
                    key={c.nome}
                    value={c.nome}
                    onSelect={() => {
                      setAberta(false);
                      window.open(c.href, c.href.startsWith("mailto") ? "_self" : "_blank", "noopener");
                    }}
                    className={ITEM}
                  >
                    <ArrowUpRight /> {c.nome}
                  </Command.Item>
                ))}
              </Command.Group>
              <Command.Group heading="Skills" className={GRUPO}>
                {SKILLS.map((s) => (
                  <Command.Item key={s.nome} value={`${s.nome} ${s.itens.join(" ")}`} onSelect={() => ir("skills")} className={ITEM}>
                    <Hash />
                    <span>
                      <span className="block font-semibold">{s.nome}</span>
                      <span className="text-[15px] text-muted-foreground">{s.itens.join(", ")}</span>
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}

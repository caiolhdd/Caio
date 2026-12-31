import { Copy, Download, Menu, Search } from "lucide-react";
import { use, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CLIENTES, FIM, FINANCEIRO, MENU, PROJETOS } from "@/content/historias";
import { useLingua } from "@/content/idioma";
import { CURRICULO, Idioma } from "@/content/perfil";
import { CONTATO } from "@/content/site";
import { SKILLS } from "@/content/skills";

export function useCopiarEmail() {
  const l = useLingua();
  return () =>
    navigator.clipboard.writeText(CONTATO.email).then(
      () => toast.success(l(FIM.copiado)),
      () => toast(CONTATO.email),
    );
}

const semAcento = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Só entra o que tem todas as palavras digitadas. O filtro padrão aceita letras soltas e traz resultado demais. */
const contem = (valor: string, busca: string) => {
  const texto = semAcento(valor);
  return semAcento(busca).split(/\s+/).every((palavra) => texto.includes(palavra)) ? 1 : 0;
};

/** A seção que está no meio da tela, para o menu dizer onde a pessoa está. */
function useSecaoAtual() {
  const [atual, setAtual] = useState("");
  useEffect(() => {
    const olho = new IntersectionObserver(
      (vistas) => {
        for (const { target, isIntersecting } of vistas) setAtual((a) => (isIntersecting ? target.id : a === target.id ? "" : a));
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const s of document.querySelectorAll("main > section[id], footer[id]")) olho.observe(s);
    return () => olho.disconnect();
  }, []);
  return atual;
}

/** A barra que acompanha a página: seções, busca, idioma e currículo. `outro` é a mesma página na outra língua. */
export function Topo({ outro }: { outro: string }) {
  const t = use(Idioma);
  const l = useLingua();
  const copiar = useCopiarEmail();
  const [busca, setBusca] = useState(false);
  const naTela = useSecaoAtual();
  const atual = outro.includes("/skills") ? "skills" : naTela;

  useEffect(() => {
    const atalho = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      setBusca((b) => !b);
    };
    addEventListener("keydown", atalho);
    return () => removeEventListener("keydown", atalho);
  }, []);

  const secoes = [
    { id: "resumo", nome: t.secoes.resumo, href: `${t.inicio}#resumo` },
    { id: "projetos", nome: t.secoes.projetos, href: `${t.inicio}#projetos` },
    { id: "clientes", nome: t.secoes.clientes, href: `${t.inicio}#clientes` },
    { id: "experiencia", nome: t.secoes.experiencia, href: `${t.inicio}#experiencia` },
    { id: "skills", nome: t.secoes.skills, href: t.skills },
    { id: "contato", nome: t.secoes.contato, href: `${t.inicio}#contato` },
  ];
  const ir = (href: string) => () => {
    setBusca(false);
    location.assign(href);
  };

  return (
    <>
      <a href="#conteudo" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-white px-5 py-3 font-semibold focus:translate-y-0">
        {l(MENU.pular)}
      </a>
      <div className="progresso pointer-events-none fixed inset-x-0 top-0 z-50 h-1 origin-left scale-x-0 bg-[#a8174f]" aria-hidden="true" />
      <header className="faixa pointer-events-none fixed inset-x-0 top-3 z-40">
        <div className="pointer-events-auto flex h-14 items-center gap-1 rounded-full bg-white/92 pr-2 pl-5 text-tinta shadow-[0_1px_0_#1c162614,0_8px_30px_#1c162614] backdrop-blur-md">
          <a href={t.inicio} className="flex min-h-11 shrink-0 items-center text-lg font-[680] tracking-[-0.03em]">
            Caio Gomes
          </a>
          <span className="mr-auto min-w-0 truncate pl-2 text-base text-muted-foreground max-[359px]:invisible lg:invisible" aria-hidden="true">
            {secoes.find((s) => s.id === atual)?.nome}
          </span>
          <nav aria-label={t.cartao.menu} className="hidden items-center lg:flex">
            {secoes.map((s) => (
              <a key={s.href} href={s.href} aria-current={atual === s.id ? "location" : undefined} className="flex min-h-11 items-center rounded-full px-3 text-base font-medium transition-colors duration-300 hover:bg-neblina aria-[current]:bg-rosa max-[1180px]:first:hidden">
                {s.nome}
              </a>
            ))}
          </nav>
          <Button variant="ghost" className="size-11 rounded-full" onClick={() => setBusca(true)} aria-label={l(MENU.buscarTudo)} title="Ctrl K">
            <Search className="size-5" />
          </Button>
          <a href={outro} lang={t.outro.lang} hrefLang={t.outro.lang} className="hidden min-h-11 items-center rounded-full px-3 text-base font-medium hover:bg-neblina sm:flex">
            {t.outro.nome}
          </a>
          <Button asChild className="hidden h-11 rounded-full px-5! lg:inline-flex">
            <a href={CURRICULO} download>
              {l(MENU.curriculo)} <Download aria-hidden="true" />
            </a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" className="size-11 rounded-full lg:hidden" aria-label={l(MENU.menu)}>
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[86vw] px-3" aria-describedby={undefined}>
              <SheetHeader className="pt-6">
                <SheetTitle className="text-2xl">Caio Gomes</SheetTitle>
              </SheetHeader>
              <nav className="grid px-1">
                {secoes.map((s) => (
                  <SheetClose asChild key={s.href}>
                    <a href={s.href} className="flex min-h-14 items-center rounded-xl px-3 text-2xl font-semibold tracking-[-0.02em] hover:bg-neblina">
                      {s.nome}
                    </a>
                  </SheetClose>
                ))}
                <a href={outro} lang={t.outro.lang} hrefLang={t.outro.lang} className="flex min-h-14 items-center rounded-xl px-3 text-2xl font-semibold tracking-[-0.02em] hover:bg-neblina">
                  {t.outro.nome}
                </a>
              </nav>
              <Button asChild className="mx-4 mt-2 h-12 rounded-full">
                <a href={CURRICULO} download>
                  {t.cartao.curriculo} <Download aria-hidden="true" />
                </a>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <CommandDialog filter={contem} open={busca} onOpenChange={setBusca} title={l(MENU.buscarTudo)} description={l(MENU.digite)}>
        <CommandInput placeholder={l(MENU.digite)} />
        <CommandList className="max-h-[60svh]">
          <CommandEmpty>{l(MENU.nada)}</CommandEmpty>
          <CommandGroup heading={l(MENU.paginas)}>
            {secoes.map((s) => (
              <CommandItem key={s.href} onSelect={ir(s.href)}>
                {s.nome}
              </CommandItem>
            ))}
            <CommandItem value={`${l(FINANCEIRO.nome)} ${l(FINANCEIRO.nomes.ligacao)} ${FINANCEIRO.tecnologias}`} onSelect={ir(`${t.inicio}#${FINANCEIRO.id}`)}>
              {l(FINANCEIRO.nome)}
            </CommandItem>
            {PROJETOS.lista.map((x) => (
              <CommandItem key={x.id} value={`${x.nome} ${l(x.tipo)} ${x.tecnologias.join(" ")}`} onSelect={ir(`${t.inicio}#${x.id}`)}>
                {x.nome}
              </CommandItem>
            ))}
            {CLIENTES.lista.map((x) => (
              <CommandItem key={x.id} value={`${x.nome} ${l(x.alt)} Mobyze`} onSelect={ir(x.href)}>
                {x.nome}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading={t.secoes.skills}>
            {SKILLS.map((s) => (
              <CommandItem key={s.pasta} value={`${l(s.nome)} ${l(s.promessa)} ${l(s.resumo)}`} onSelect={ir(`${t.skills}/${s.pasta}`)}>
                {l(s.nome)}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading={l(MENU.contato)}>
            <CommandItem
              onSelect={() => {
                setBusca(false);
                copiar();
              }}
            >
              <Copy /> {l(FIM.copiar)}
            </CommandItem>
            <CommandItem onSelect={ir(CONTATO.linkedin)}>LinkedIn</CommandItem>
            <CommandItem onSelect={ir(CONTATO.github)}>GitHub</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}

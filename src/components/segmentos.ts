/** Aparência comum dos seletores: situações do fluxograma e telas do INUGG. */
export const TRILHO = "flex h-auto! w-full flex-wrap justify-start gap-1 rounded-lg bg-trilho p-1 md:w-fit";
export const OPCAO = "min-h-11 flex-auto cursor-pointer items-center justify-center rounded-md px-3 text-center text-[15px] leading-tight font-semibold transition-colors md:flex-none md:px-4";
export const MARCA = "rounded-md bg-azul";
export const DESLIZE = { type: "spring", stiffness: 380, damping: 36 } as const;

/** Botão de contorno e nome de projeto, iguais em toda a página. */
export const CONTORNO = "h-12 max-w-full border-[1.5px] border-foreground bg-transparent px-5 text-base font-semibold shadow-none hover:bg-foreground hover:text-background";
export const NOME = "text-[clamp(1.7rem,2.6vw,2rem)] leading-[1.1] font-bold tracking-[-0.02em]";

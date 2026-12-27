import { cn } from "cn";
import type { Logo } from "@/content/site";

/** Mesma área para todas: logo larga fica mais baixa, logo quadrada fica mais alta. */
function medidas(logo: Logo, area: number) {
  const proporcao = logo.largura! / logo.altura!;
  const altura = Math.sqrt(area / proporcao);
  return { width: Math.round(altura * proporcao), height: Math.round(altura) };
}

/** Uma empresa ou marca. Sem logo oficial, vai o nome escrito. */
export function Quadro({ logo }: { logo: Logo }) {
  const comNome = !logo.src || logo.simbolo;
  return (
    <li className={cn("flex h-24 items-center justify-center gap-3 rounded-lg px-4 md:h-28", logo.escuro ? "bg-foreground" : "bg-white")}>
      {logo.src && (
        <img
          src={logo.src}
          {...medidas(logo, logo.simbolo ? 1900 : 4400)}
          alt={logo.simbolo ? "" : logo.nome}
          loading="lazy"
          className={cn("object-contain", logo.simbolo ? "shrink-0" : "h-auto max-h-[80%] max-w-full")}
        />
      )}
      {comNome && <span className={cn("leading-tight font-semibold text-balance max-md:text-[15px]", !logo.src && "text-center")}>{logo.nome}</span>}
    </li>
  );
}

/** Logo ao lado do nome do projeto. O nome já está escrito, então ela é só imagem. */
export function Logotipo({ logo, className }: { logo: Logo; className?: string }) {
  return (
    <span className={cn("flex h-14 w-fit items-center rounded-lg bg-white px-3", className)}>
      <img src={logo.src} {...medidas(logo, 2100)} alt="" loading="lazy" className="max-h-11 w-auto object-contain" />
    </span>
  );
}

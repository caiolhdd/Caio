import { cn } from "cn";
import type { Logo } from "@/content/site";

/** Mesma área para todas: logo larga fica mais baixa, logo quadrada fica mais alta. */
function medidas(logo: Logo, area: number) {
  const proporcao = logo.largura! / logo.altura!;
  const altura = Math.sqrt(area / proporcao);
  return { width: Math.round(altura * proporcao), height: Math.round(altura) };
}

/** Logo direto na página, sem quadro. O arquivo não tem fundo. */
export function Marca({ logo, area = 4200, className }: { logo: Logo; area?: number; className?: string }) {
  return <img src={logo.src} {...medidas(logo, area)} alt={logo.nome} loading="lazy" className={cn("shrink-0 object-contain", className)} />;
}

/** Fileira de empresas ou marcas. Sem logo oficial, vai o nome escrito. */
export function Marcas({ logos, area, className }: { logos: Logo[]; area?: number; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-12 gap-y-8", className)}>
      {logos.map((logo) => (
        <li key={logo.nome} className="flex items-center gap-3">
          {logo.src && <Marca logo={logo.simbolo ? { ...logo, nome: "" } : logo} area={logo.simbolo ? 1900 : area} />}
          {(!logo.src || logo.simbolo) && <span className="max-w-[13rem] leading-tight font-bold text-balance">{logo.nome}</span>}
        </li>
      ))}
    </ul>
  );
}

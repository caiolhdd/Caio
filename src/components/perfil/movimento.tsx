import { cn } from "cn";
import type { ComponentProps, CSSProperties, PointerEvent } from "react";

/** Variáveis de CSS no style. */
export const vars = (v: Record<`--${string}`, string | number>) => v as CSSProperties;

/** Um título cujas palavras sobem conforme a rolagem, e descem de volta. */
export function Titulo({ nivel: Nivel = "h2", className, children, ...resto }: { nivel?: "h1" | "h2"; children: string } & Omit<ComponentProps<"h2">, "children">) {
  return (
    <Nivel className={cn("titulo-vivo", className ?? "manchete")} {...resto}>
      {children.split(" ").map((palavra, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="palavra" style={vars({ "--i": i })}>
            <span>{palavra}</span>
          </span>
        </span>
      ))}
    </Nivel>
  );
}

/** Quem recebe isto inclina na direção do mouse. */
export const inclinar = {
  onPointerMove: (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const c = el.getBoundingClientRect();
    el.style.setProperty("--ry", `${((e.clientX - c.left) / c.width - 0.5) * 9}deg`);
    el.style.setProperty("--rx", `${(0.5 - (e.clientY - c.top) / c.height) * 9}deg`);
  },
  onPointerLeave: (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  },
};

import { cn } from "cn";
import { useMotionValueEvent, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";

const LONGE = 180;
const TOPO = 24;

/** Abre no botão ou quando a pessoa desce a página. Voltando ao topo, fecha, menos se foi ela que abriu. */
export function useCancela() {
  const [aberta, setAberta] = useState(false);
  const pelaPessoa = useRef(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    if (y > LONGE) setAberta(true);
    else if (y < TOPO && !pelaPessoa.current) setAberta(false);
  });
  const alternar = () => {
    pelaPessoa.current = !aberta;
    setAberta(!aberta);
  };
  return { aberta, alternar };
}

/** A haste atravessa a tela e gira no gabinete, à direita. Fica sobre a pista. */
export function Cancela({ aberta }: { aberta: boolean }) {
  const led = cn("transition-colors duration-300", aberta ? "text-livre" : "text-faixa");
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
      <m.div
        initial={false}
        animate={{ rotate: aberta ? 82 : 0 }}
        transition={{ type: "spring", stiffness: 42, damping: 13 }}
        style={{ transformOrigin: "calc(100% - 28px) 50%" }}
        className="haste absolute right-[calc(5vw+6px)] bottom-[92px] h-6 w-[110vw] rounded-l-sm md:right-[calc(5vw+22px)] md:bottom-[92px] md:h-9"
      >
        <span className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 bg-asfalto md:h-2.5">
          <span className={cn("leds absolute inset-0", led)} />
        </span>
      </m.div>
      <div className="absolute right-[5vw] bottom-0 h-[132px] w-[68px] rounded-t-md bg-asfalto md:h-[152px] md:w-[104px]">
        <span className={cn("absolute inset-x-0 top-3 h-1.5 bg-current md:top-4 md:h-2", led)} />
        <span className="absolute bottom-[78px] left-1/2 size-12 -translate-x-1/2 rounded-md border-2 border-[#44474c] bg-[#26282b] md:bottom-[74px] md:size-[72px]" />
      </div>
    </div>
  );
}

/** Botoeira de verdade: aperta e a cancela abre. */
export function Botoeira({ aberta, alternar }: { aberta: boolean; alternar: () => void }) {
  return (
    <button type="button" onClick={alternar} className="group flex min-h-14 cursor-pointer items-center gap-4 rounded-md text-left font-bold text-white">
      <span className="grid size-14 shrink-0 place-items-center rounded-md bg-[#3a3d42]">
        <span
          className={cn(
            "size-9 rounded-full shadow-[0_4px_0_rgb(0_0_0/0.55)] transition-[translate,box-shadow,background-color] group-hover:brightness-110 group-active:translate-y-1 group-active:shadow-none",
            aberta ? "bg-faixa" : "bg-livre",
          )}
        />
      </span>
      {aberta ? "Fechar a cancela" : "Abrir a cancela"}
    </button>
  );
}

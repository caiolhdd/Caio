import { Check } from "lucide-react";
import { CAMPO } from "@/content/site";

const technip = CAMPO.find((p) => p.id === "technipfmc")!;
/** Os testes de funcionamento da lista real da TechnipFMC. */
const TESTES = technip.lista!.itens.slice(5);

export function Entrega() {
  return (
    <section id="entrega" className="faixa secao grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
      <div>
        <h2 className="titulo">Só entrego depois de testar</h2>
        <p className="mt-5 max-w-[34rem] text-xl leading-snug text-pretty">Equipamento na parede não basta. Na TechnipFMC, cada ponto de acesso passou por esta conferência:</p>
        <ul className="mt-7">
          {TESTES.map((t) => (
            <li key={t} className="flex gap-4 border-t py-3.5 leading-snug last:border-b">
              <Check className="size-6 shrink-0 text-[#0b8a4c]" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
        <a href="#technipfmc" className="elo mt-4 inline-flex min-h-11 items-center">
          Ver a instalação completa
        </a>
      </div>
      <div className="grid grid-cols-[1.35fr_1fr] gap-3 md:gap-4">
        {technip.fotos!.map((f, i) => (
          <img key={f.src} src={f.src} alt={f.alt} loading="lazy" className={i === 0 ? "row-span-2 size-full rounded-2xl object-cover" : "aspect-[4/5] w-full rounded-2xl object-cover"} />
        ))}
      </div>
    </section>
  );
}

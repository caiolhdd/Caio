import { cn } from "cn";
import { Check, MessageCircle } from "lucide-react";
import { Marcas } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { zap } from "@/content/servicos";
import { EMPRESAS } from "@/content/site";

export function Empresas() {
  return (
    <section aria-labelledby="empresas" className="faixa py-14 md:py-20">
      <h2 id="empresas" className="subtitulo">
        Empresas que já atendi em campo
      </h2>
      <Marcas logos={EMPRESAS} area={3900} className="mt-8 grid grid-cols-2 gap-x-8 md:grid-cols-4 md:gap-y-12" />
    </section>
  );
}

type Dor = { dor: string; resolve: string };

/** O que tira o sono do RH e como o sistema resolve. Só entra o que o INUGG já faz. */
const PONTO: Dor[] = [
  { dor: "O fechamento do mês consome dias de planilha", resolve: "O sistema calcula jornada, atraso, falta, hora extra e banco de horas. O fechamento sai pronto para a folha." },
  { dor: "A hora extra só aparece na hora de pagar", resolve: "O gestor acompanha horas extras e faltas durante o mês e age antes do fechamento." },
  { dor: "O funcionário não concorda com o cartão", resolve: "Cada um consulta o próprio ponto no portal e assina o cartão pelo sistema." },
  { dor: "Chega um processo trabalhista, e falta o registro da jornada", resolve: "As marcações e os cartões assinados ficam guardados num lugar só, prontos para consulta." },
];

const NR1: Dor[] = [
  { dor: "Ninguém sabe como medir risco psicossocial", resolve: "A equipe responde a um questionário, e você vê quais setores e funções precisam de atenção." },
  { dor: "O plano de ação não sai do papel", resolve: "Cada ação tem responsável e prazo. Você sabe o que andou e o que está parado." },
  { dor: "A auditoria pede, e os documentos estão espalhados", resolve: "Os relatórios saem do sistema, com a avaliação e as ações tomadas." },
  { dor: "Quem sofre assédio tem medo de contar", resolve: "O canal de denúncias não identifica a pessoa. Ela acompanha o caso com protocolo e senha." },
];

/** A dor grande, para a pessoa se reconhecer; a resposta logo abaixo. */
function Dores({ itens }: { itens: Dor[] }) {
  return (
    <ul>
      {itens.map((d) => (
        <li key={d.dor} className="surgir border-t border-current/25 py-7 last:pb-0 md:py-9">
          <h3 className="text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.08] font-[650] tracking-[-0.03em] text-balance">{d.dor}</h3>
          <p className="mt-3 flex max-w-[36rem] gap-3 text-lg leading-snug text-pretty">
            <Check className="mt-0.5 size-6 shrink-0" strokeWidth={3} aria-hidden="true" />
            {d.resolve}
          </p>
        </li>
      ))}
    </ul>
  );
}

function Pedir({ servico, children }: { servico: string; children: string }) {
  return (
    <Button asChild className="mt-7 h-14 max-w-full px-6 text-lg has-[>svg]:px-6 max-[374px]:text-base max-[374px]:has-[>svg]:px-4">
      <a href={zap(`Olá, Caio! Quero um orçamento de: ${servico}.`)} target="_blank" rel="noopener">
        <MessageCircle /> {children}
      </a>
    </Button>
  );
}

const BLOCO = "faixa secao grid grid-cols-[minmax(0,1fr)] gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.15fr]";

export function Sistemas() {
  return (
    <>
      <section id="sistemas" className={cn(BLOCO, "bg-secondary")}>
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="titulo">Tire o RH da planilha de ponto</h2>
          <p className="mt-5 max-w-[32rem] text-xl leading-snug text-pretty">Batida esquecida, conta refeita, discussão sobre hora extra. O ponto eletrônico resolve isso todo dia, não só no fechamento.</p>
          <Pedir servico="Sistema de ponto">Quero um sistema de ponto</Pedir>
          <img
            src="/img/projetos/fila.webp"
            width={1440}
            height={1200}
            alt="Ilustração: na fila do ponto, uma funcionária passa o crachá e a batida é registrada"
            loading="lazy"
            className="mt-10 h-auto w-full max-w-[34rem] rounded-2xl"
          />
        </div>
        <Dores itens={PONTO} />
      </section>

      <section id="riscos" className={cn(BLOCO, "bg-led")}>
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="titulo">Cuide da <span className="whitespace-nowrap">NR-1</span> antes que o problema vire afastamento</h2>
          <p className="mt-5 max-w-[32rem] text-xl leading-snug text-pretty">
            Sobrecarga, pressão e assédio agora entram no gerenciamento de riscos da empresa. O sistema mostra onde agir e guarda o que foi feito.
          </p>
          <Pedir servico="Sistema para a NR-1">Quero cuidar da NR-1</Pedir>
        </div>
        <Dores itens={NR1} />
      </section>

      <section id="sob-medida" className="faixa secao grid grid-cols-[minmax(0,1fr)] items-end gap-x-20 gap-y-8 lg:grid-cols-[1.15fr_1fr]">
        <h2 className="titulo">Seu processo não cabe num sistema pronto? Eu programo o seu.</h2>
        <div>
          <p className="max-w-[34rem] text-xl leading-snug text-pretty">
            Telas, regras, banco de dados e servidor do jeito que a sua empresa trabalha. Já fiz gestão de pessoas, fechamento financeiro e controle de estoque.
          </p>
          <Pedir servico="Sistema sob medida">Quero um sistema sob medida</Pedir>
        </div>
      </section>
    </>
  );
}

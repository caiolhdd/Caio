import { Check, FileText, Pause, RotateCcw } from "lucide-react";
import { type FormEvent, type ReactNode, useState } from "react";
import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { Message, MessageContent } from "@/components/ui/message";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace";
import { type Par, useLingua } from "@/content/idioma";
import { CONVERSA as C } from "@/content/skills";

const Fala = ({ minha, children }: { minha?: boolean; children: ReactNode }) => (
  <Message align={minha ? "end" : "start"} className="animate-in duration-500 fade-in slide-in-from-bottom-2 motion-reduce:animate-none">
    <MessageContent>
      <Bubble variant={minha ? "default" : "muted"} align={minha ? "end" : "start"} className="max-w-[88%]">
        <BubbleContent className="rounded-2xl px-4 py-3 text-lg leading-snug">{children}</BubbleContent>
      </Bubble>
    </MessageContent>
  </Message>
);

/** O caso de teste "não inventa preço": quem visita faz o papel de quem pediu o orçamento. */
export function Conversa() {
  const l = useLingua();
  const [vez, setVez] = useState(0);
  return (
    <section aria-label={l(C.titulo)} className="rounded-[2rem] bg-white p-4 text-tinta shadow-[0_20px_70px_#1c162630] sm:p-6">
      <Marker className="justify-between text-base">
        <MarkerContent>{l(C.aviso)}</MarkerContent>
      </Marker>
      <Dialogo key={vez} recomecar={() => setVez((v) => v + 1)} />
    </section>
  );
}

function Dialogo({ recomecar }: { recomecar: () => void }) {
  const l = useLingua();
  const [escolha, setEscolha] = useState<{ preco: string; vezes: number }>();
  const [pronto, setPronto] = useState(false);

  const dinheiro = (v: number) => `R$\u00a0${v.toLocaleString(l(["en-US", "pt-BR"]))}`;
  const com = (texto: Par, v: Record<string, string | number>) => l(texto).replace(/\{(\w+)\}/g, (_, k: string) => String(v[k]));

  const valor = Number(escolha?.preco);
  const semHistorico = escolha?.preco === "custo";
  const naoDivide = !semHistorico && !!escolha && (valor * 100) % escolha.vezes !== 0;
  const vezes = naoDivide ? 3 : (escolha?.vezes ?? 1);
  const parcelas = vezes === 1 ? l(C.vista) : com(C.vezes, { n: vezes, valor: dinheiro(valor / vezes) });

  const responder = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const r = new FormData(e.currentTarget);
    setEscolha({ preco: String(r.get("preco")), vezes: Number(r.get("parcelas")) });
  };

  return (
    <div className="mt-4 grid gap-4" aria-live="polite">
      <Fala minha>{l(C.pedido)}</Fala>
      <Trace className="px-1">
        <TraceLine>
          <TraceIcon>
            <Check />
          </TraceIcon>
          <TraceTitle>{l(C.leu)}</TraceTitle>
        </TraceLine>
        {!pronto && (
          <TraceLine className="text-[#a8174f]">
            <TraceIcon>
              <Pause />
            </TraceIcon>
            <TraceTitle>{l(C.parou)}</TraceTitle>
          </TraceLine>
        )}
      </Trace>
      <Fala>{l(C.resposta)}</Fala>
      {!escolha && (
        <Questionnaire onSubmit={responder} className="gap-4 rounded-2xl border p-4">
          <QuestionnaireItem name="preco" required>
            <QuestionnaireTitle className="text-lg">{l(C.p1)}</QuestionnaireTitle>
            <QuestionnaireChoices className="gap-2">
              {C.p1opcoes.map((o, i) => (
                <QuestionnaireChoice key={o.valor} value={o.valor} defaultChecked={i === 0}>
                  <span className="font-medium">{l(o.nome)}</span>
                  <QuestionnaireChoiceDescription>{l(o.dica)}</QuestionnaireChoiceDescription>
                </QuestionnaireChoice>
              ))}
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireItem name="parcelas" required>
            <QuestionnaireTitle className="text-lg">{l(C.p2)}</QuestionnaireTitle>
            <QuestionnaireChoices className="gap-2">
              {C.p2opcoes.map((o, i) => (
                <QuestionnaireChoice key={o.valor} value={o.valor} defaultChecked={i === 1}>
                  <span className="font-medium">{l(o.nome)}</span>
                </QuestionnaireChoice>
              ))}
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireActions>
            <QuestionnairePrevious className="h-11 rounded-full">{l(C.voltar)}</QuestionnairePrevious>
            <QuestionnaireNext className="h-11 rounded-full px-6">{l(C.continuar)}</QuestionnaireNext>
            <QuestionnaireSubmit className="h-11 rounded-full px-6">{l(C.responder)}</QuestionnaireSubmit>
          </QuestionnaireActions>
        </Questionnaire>
      )}
      {escolha && (
        <>
          <Fala minha>{l(C.p1opcoes.find((o) => o.valor === escolha.preco)!.nome)}</Fala>
          {semHistorico ? (
            <Fala>{l(C.semHistorico)}</Fala>
          ) : (
            <Fala>
              {com(C.tabela, { valor: dinheiro(valor) })}
              {naoDivide && <span className="mt-2 block">{com(C.naoDivide, { valor: dinheiro(valor), n: escolha.vezes })}</span>}
            </Fala>
          )}
          {!semHistorico && !pronto && (
            <Button className="h-12 justify-self-end rounded-full px-6!" onClick={() => setPronto(true)}>
              {l(naoDivide ? C.usar3 : C.confirmo)}
            </Button>
          )}
        </>
      )}
      {pronto && (
        <>
          <Fala minha>{l(naoDivide ? C.usar3 : C.confirmo)}</Fala>
          <Fala>{l(C.pronto)}</Fala>
          <Attachment className="animate-in duration-500 zoom-in-95 fade-in motion-reduce:animate-none">
            <AttachmentMedia>
              <FileText />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{l(C.arquivo)}</AttachmentTitle>
              <AttachmentDescription>
                {dinheiro(valor)}, {parcelas}
              </AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        </>
      )}
      {escolha && (pronto || semHistorico) && (
        <Button variant="outline" className="h-11 justify-self-start rounded-full px-5!" onClick={recomecar}>
          <RotateCcw aria-hidden="true" /> {l(C.recomecar)}
        </Button>
      )}
    </div>
  );
}

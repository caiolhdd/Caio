import type { Posto } from "@/portaria/cena";
import { CONTATO } from "./site";

export type Servico = {
  posto: Posto;
  nome: string;
  /** Como aparece no pedido de orçamento. */
  curto: string;
  texto: string;
  /** O que o botão faz na portaria em 3D. */
  acao: string;
  /** Instalações reais (ids de CAMPO). */
  obras: string[];
};

export const SERVICOS: Servico[] = [
  {
    posto: "cancela",
    nome: "Cancelas e portões automáticos",
    curto: "Cancela ou portão",
    texto: "Instalo a cancela, o motor do portão, as fotocélulas e as botoeiras. O sensor percebe o veículo, e a haste não fecha em cima dele.",
    acao: "Abrir a cancela",
    obras: ["vibra", "obramax"],
  },
  {
    posto: "acesso",
    nome: "Controle de acesso",
    curto: "Controle de acesso",
    texto: "Instalo o leitor facial, o eletroímã, o sensor de porta aberta e a botoeira de emergência. Só entra quem está cadastrado, e a saída libera na hora.",
    acao: "Passar pela porta",
    obras: ["technipfmc"],
  },
  {
    posto: "camera",
    nome: "Câmeras de segurança",
    curto: "Câmeras",
    texto: "Instalo as câmeras para você acompanhar o que acontece na empresa e proteger as pessoas e o patrimônio.",
    acao: "Ver pela câmera",
    obras: ["cftv"],
  },
  {
    posto: "sistema",
    nome: "Sistemas e integrações",
    curto: "Sistema ou integração",
    texto: "Programo o sistema do jeito que a sua empresa trabalha e ligo aos programas que ela já usa. Acaba o trabalho de digitar a mesma coisa duas vezes.",
    acao: "Trocar a tela",
    obras: [],
  },
];

export const zap = (mensagem: string) => `${CONTATO.whatsapp}?text=${encodeURIComponent(mensagem)}`;

export type Pedido = { servicos: string[]; cidade: string; detalhe: string };

/** A mensagem que chega no WhatsApp. Só entra o que a pessoa preencheu. */
export function mensagemDoPedido({ servicos, cidade, detalhe }: Pedido) {
  return [
    "Olá, Caio! Vi seu site e quero um orçamento.",
    servicos.length > 0 && `Preciso de: ${servicos.join(", ")}`,
    cidade.trim() && `Cidade: ${cidade.trim()}`,
    detalhe.trim(),
  ]
    .filter(Boolean)
    .join("\n");
}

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
  /** Onde a página mostra um caso desse serviço. */
  prova?: { href: string; texto: string };
};

export const SERVICOS: Servico[] = [
  {
    posto: "sistema",
    nome: "Sistemas sob medida",
    curto: "Sistema sob medida",
    texto: "Programo o sistema do jeito que a sua empresa trabalha: telas, regras, banco de dados e servidor. O INUGG, na tela, é um que eu desenvolvo.",
    acao: "Trocar a tela",
    prova: { href: "#sistemas", texto: "Veja o INUGG por dentro" },
    obras: [],
  },
  {
    posto: "integracao",
    nome: "Integrações e automação",
    curto: "Integração ou automação",
    texto: "Ligo os programas que a sua empresa já usa. O dado entra uma vez e chega sozinho aonde precisa, sem ninguém digitar de novo.",
    acao: "Enviar os dados",
    prova: { href: "#financeiro", texto: "Veja o financeiro que caiu para 3 horas" },
    obras: [],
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
    posto: "cancela",
    nome: "Cancelas e portões automáticos",
    curto: "Cancela ou portão",
    texto: "Instalo a cancela, o motor do portão, as fotocélulas e as botoeiras. O sensor percebe o veículo, e a haste não fecha em cima dele.",
    acao: "Abrir a cancela",
    obras: ["vibra", "obramax"],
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

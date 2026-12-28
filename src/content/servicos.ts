import type { Posto } from "@/portaria/filme";
import { CONTATO } from "./site";

export type Servico = {
  posto: Posto;
  nome: string;
  /** Como aparece no pedido de orçamento. */
  curto: string;
  texto: string;
  /** O que o botão faz na cena do serviço. */
  acao: string;
  /** Instalações reais (ids de CAMPO). */
  obras: string[];
  /** Onde a página mostra um caso desse serviço. */
  prova?: { href: string; texto: string };
};

/** O que eu programo. Vem primeiro na página. */
export const SISTEMAS: Servico[] = [
  {
    posto: "ponto",
    nome: "Sistema de ponto eletrônico",
    curto: "Sistema de ponto",
    texto: "Seu RH não precisa fechar o mês na planilha. A pessoa bate o ponto, o cartão se preenche sozinho e as horas saem calculadas para a folha.",
    acao: "Preencher o cartão",
    prova: { href: "#sistemas", texto: "Veja o que ele resolve" },
    obras: [],
  },
  {
    posto: "nr1",
    nome: "Sistema para a NR-1",
    curto: "Sistema para a NR-1",
    texto: "A equipe responde ao questionário, você vê quais setores precisam de atenção, e cada ação ganha responsável e prazo.",
    acao: "Mapear os riscos",
    prova: { href: "#riscos", texto: "Veja o que ele resolve" },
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
];

/** O que eu instalo. */
export const INSTALACOES: Servico[] = [
  {
    posto: "acesso",
    nome: "Controle de acesso",
    curto: "Controle de acesso",
    texto: "Instalo o leitor facial, o eletroímã, o sensor de porta aberta e a botoeira de emergência. Só entra quem está cadastrado, e a saída libera na hora.",
    acao: "Identificar a pessoa",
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
    texto: "Instalo a cancela, o motor do portão, as botoeiras e o controle remoto. O veículo entra e sai sem ninguém abrir o portão com a mão.",
    acao: "Abrir a cancela",
    obras: ["vibra", "obramax"],
  },
  {
    posto: "sensores",
    nome: "Fotocélula e laço indutivo",
    curto: "Fotocélula ou laço",
    texto: "Passo o laço no piso, alinho as fotocélulas e ligo tudo na placa da cancela. Com veículo na passagem, a haste não desce.",
    acao: "Instalar os sensores",
    obras: ["obramax", "vibra"],
  },
];

/** O que dá para marcar no pedido. */
export const OPCOES = [...SISTEMAS.map((s) => s.curto), "Sistema sob medida", ...INSTALACOES.map((s) => s.curto)];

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

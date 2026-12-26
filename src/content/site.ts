// Todo o texto do site. Fontes: LinkedIn, README do GitHub (caiogomes0) e documentação do IngressoSwap.

export const CONTATO = {
  email: "caio.gomes10x@gmail.com",
  telefone: "(21) 99017-5667",
  whatsapp: "https://wa.me/5521990175667",
  linkedin: "https://www.linkedin.com/in/caiogomes0",
  github: "https://github.com/caiogomes0",
} as const;

export const SECOES = [
  { id: "projetos", nome: "Projetos" },
  { id: "experiencia", nome: "Experiência" },
  { id: "formacao", nome: "Formação" },
  { id: "contato", nome: "Contato" },
] as const;

export const AREAS = [
  {
    id: "codigo",
    nome: "No código",
    resumo:
      "Lidero a área de desenvolvimento da Inumerável Soluções e evoluo o produto SaaS próprio da empresa, em todas as camadas da aplicação.",
    itens: ["Java", "PHP", "TypeScript", "JavaScript", "Vue.js", "HTML", "CSS", "UX e UI", "MySQL", "PostgreSQL", "Linux", "Servidores", "Git", "n8n", "Inteligência artificial"],
  },
  {
    id: "campo",
    nome: "Em campo",
    resumo:
      "Planejo e coordeno projetos de controle de acesso e CFTV, do levantamento de infraestrutura até a entrega final.",
    itens: ["Controle de acesso", "Controle de ponto", "Leitor facial", "Eletroímã", "Cancelas", "Automatizador de portão", "CFTV", "Redes", "Cabeamento", "Gestão de equipe", "Manutenção preventiva"],
  },
] as const;

export const SOBRE =
  "Gosto de transitar entre áreas diferentes: código, campo e pessoas. É nesse cruzamento que costumo entregar mais valor.";

export type Foto = { src: string; alt: string };

export type Projeto = {
  id: string;
  cliente: string;
  tipo: string;
  origem: string;
  fotos: Foto[];
  /** Ilustração animada de quem não tem foto. */
  arte?: "cancela" | "ingressos";
  blocos: { titulo: string; texto: string }[];
  lista: { titulo: string; itens: string[] };
};

const INUMERAVEL = "Pela Inumerável Soluções";
const CONFERIDO = "Conferido em cada instalação";

export const PROJETOS: Projeto[] = [
  {
    id: "ingressoswap",
    cliente: "IngressoSwap",
    tipo: "Sistema de compra e venda de ingressos",
    origem: "TCC do curso técnico em Informática, em trio, 2024",
    fotos: [],
    arte: "ingressos",
    blocos: [
      {
        titulo: "O que é",
        texto: "Um intermediador entre quem anuncia e quem compra ingressos de shows, concertos, jogos, exposições e teatro.",
      },
      {
        titulo: "Como foi feito",
        texto: "Aplicação em Java com banco de dados PostgreSQL. Acesso a dados, modelos, regras de negócio e telas ficam em pacotes separados.",
      },
    ],
    lista: {
      titulo: "O que dá para fazer",
      itens: [
        "Criar conta e entrar no sistema",
        "Anunciar um ingresso com evento, data e preço",
        "Buscar ingressos por evento, local e data",
        "Ver os detalhes e comprar um ingresso anunciado",
      ],
    },
  },
  {
    id: "technipfmc",
    cliente: "TechnipFMC",
    tipo: "Controle de acesso",
    origem: INUMERAVEL,
    fotos: [
      { src: "/img/technip-caixa.jpg", alt: "Caixa hermética e fonte instaladas na parede, ao lado de uma porta gradeada" },
      { src: "/img/technip-leitor.jpg", alt: "Leitor facial e botoeira verde ligados por eletroduto metálico" },
      { src: "/img/technip-acesso.jpg", alt: "Ponto de acesso completo, com portão, leitor e botoeira" },
    ],
    blocos: [
      {
        titulo: "Em cada ponto de acesso",
        texto: "IDFace, IDProx (interno), eletroímã Intelbras FE-2050, sensor de porta aberta PA110, botoeira de emergência e mola aérea.",
      },
      {
        titulo: "Infraestrutura",
        texto: "Ponto de rede estruturada (UTP Cat5e ou superior) próximo ao IDFace, caixa de passagem hermética para conexões e fonte, e eletrodutos metálicos, canaletas ou conduítes conforme o ambiente.",
      },
    ],
    lista: {
      titulo: CONFERIDO,
      itens: [
        "IDFace fixado na posição externa e conectado à rede e à energia",
        "IDProx fixado na posição interna e comunicando com o IDFace",
        "Sensor PA110 instalado e comunicando com a caixa hermética",
        "Botoeira de emergência instalada e acessível",
        "Passagens de cabo organizadas nos eletrodutos e canaletas",
        "Porta trava com o eletroímã quando o IDFace está em standby",
        "IDFace reconhece o usuário e abre a porta",
        "PA110 alerta se a porta ficar aberta",
        "Botoeira libera a porta imediatamente ao acionar",
        "Proteção contra chuva onde necessário",
      ],
    },
  },
  {
    id: "vibra",
    cliente: "Vibra Energia",
    tipo: "Cancelas GT8 e automatizador de portão CAME",
    origem: INUMERAVEL,
    fotos: [
      { src: "/img/vibra-cancela.jpg", alt: "Cancela CAME com a haste erguida e o LED verde aceso" },
      { src: "/img/vibra-portao.jpg", alt: "Automatizador de portão CAME e quadro de comando instalados em uma grade verde" },
    ],
    blocos: [
      {
        titulo: "Equipamentos instalados",
        texto: "Cancela automática CAME GT8, fotocélula de segurança, automatizador de portão AX5024 (motores M1 e M2), quadro de comando ZLX24SA 230V ou ZLX24SR 120V, antena e botoeiras.",
      },
      {
        titulo: "Infraestrutura",
        texto: "Cabo de sinal de 4 vias (0,5 mm²) para as fotocélulas, alimentação AC (3G × 1,5 mm² ou 3G × 2,5 mm²) com aterramento obrigatório, caixas de passagem e derivação, e eletrodutos, canaletas ou organizadores de fios.",
      },
    ],
    lista: {
      titulo: CONFERIDO,
      itens: [
        "Suportes do pilar e do portão nivelados, soldados ou parafusados na cota e no alinhamento corretos",
        "Motores M1 e M2 acoplados com pino e casquilho lubrificados",
        "Haste e LED da GT8 instalados e conectados à placa de comando",
      ],
    },
  },
  {
    id: "obramax",
    cliente: "Obramax",
    tipo: "Instalação de cancelas GT4 (CAME)",
    origem: INUMERAVEL,
    fotos: [],
    arte: "cancela",
    blocos: [{ titulo: "Equipamentos instalados", texto: "Cancelas GT4, botoeiras, totem e controle remoto." }],
    lista: {
      titulo: CONFERIDO,
      itens: [
        "Mola instalada e ajustada conforme o manual",
        "Acrílicos laterais encaixados e borracha de vedação cortada rente",
        "Placa AF do controle remoto instalada e controles cadastrados",
        "Detector de laço indutivo (DTM / Matrix) conectado conforme o diagrama dos bornes de comando",
        "Delay de fechamento configurado conforme o alinhamento com o cliente",
        "Botoeiras, controles remotos e laços indutivos testados com a presença do cliente",
      ],
    },
  },
];

export const EMPRESAS = [
  "TechnipFMC",
  "Tupperware",
  "Vibra Energia",
  "Norsk Hydro",
  "Princesa Supermercados",
  "Terminal Rodoviário de Cargas (Duque de Caxias)",
] as const;

export const EXPERIENCIAS = [
  {
    cargo: "Assistente de Manutenção",
    empresa: "Inumerável Soluções",
    periodo: "mar. de 2026 até hoje",
    itens: [
      "Lidero a área de desenvolvimento e atuo como dev full stack",
      "Lidero a área técnica, como referência nas decisões de infraestrutura, software e execução em campo",
      "Desenvolvo e evoluo o produto SaaS próprio da empresa",
      "Planejo e coordeno projetos de controle de acesso e CFTV",
      "Gerencio equipe técnica e terceirizados",
      "Estruturei o controle de estoque, com solicitação e rastreabilidade de peças e materiais",
    ],
  },
  {
    cargo: "Auxiliar Técnico",
    empresa: "Inumerável Soluções",
    periodo: "ago. de 2025 a fev. de 2026",
    itens: [
      "Principal responsável pela área de software e desenvolvimento",
      "Treinamentos, apresentações comerciais e implantações de sistemas",
      "Visitas técnicas e manutenções preventivas e corretivas nos clientes",
      "Treinamento de estagiários",
      "Apoio na criação e administração de ordens de serviço",
    ],
  },
  {
    cargo: "Estagiário de TI",
    empresa: "Inumerável Soluções",
    periodo: "mar. a jul. de 2025",
    itens: [
      "Desenvolvimento web com HTML, CSS, JavaScript e Vue.js no front-end e PHP no back-end",
      "Manipulação e consulta de bancos de dados relacionais",
      "Atendimento ao cliente e suporte remoto",
      "Inteligência artificial para automatizar tarefas",
      "Relatórios, planilhas e fechamento de folha de clientes",
    ],
  },
  {
    cargo: "Suporte Técnico",
    empresa: "ETESC / FAETEC, estágio",
    periodo: "abr. a out. de 2024",
    itens: [
      "Página em HTML, CSS e JavaScript, com servidor web, para facilitar o acesso aos diários escolares digitalizados",
      "Manutenção preventiva e corretiva de computadores",
      "Formatação e configuração de sistemas operacionais, softwares e periféricos",
      "Produção de vídeos institucionais e apresentações",
      "Atualização do inventário de equipamentos",
    ],
  },
] as const;

export const FORMACAO = [
  { curso: "Ciência da Computação", onde: "Bacharelado na Anhanguera, 4º período", periodo: "2025 a 2029" },
  { curso: "Técnico em Informática", onde: "Curso técnico integrado na FAETEC Santa Cruz", periodo: "2022 a 2024" },
] as const;

export const CERTIFICADOS = [
  { sigla: "NR 10", nome: "Eletricidade básico", onde: "Edune Cursos", quando: "2026" },
  { sigla: "CAME", nome: "Instalação e manutenção de cancelas", onde: "CAME", quando: "Abril de 2026" },
  { sigla: "NR 35", nome: "Trabalho em altura", onde: "Edune Cursos", quando: "2026" },
] as const;

export const EM_INGLES = [
  "Responsible for the technical team. I lead project planning and technical execution.",
  "I build the company’s back-end, front-end, database, and server infrastructure.",
  "Field experience in installation, maintenance, and support for time-and-attendance and access control equipment at large companies.",
] as const;

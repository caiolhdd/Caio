// Todo o texto do site. Fontes: o que o Caio contou, o LinkedIn dele, inugg.com.br e a documentação do IngressoSwap.

export const CONTATO = {
  email: "caio.gomes10x@gmail.com",
  telefone: "(21) 99107-5667",
  whatsapp: "https://wa.me/5521991075667",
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
    resumo: "Construo o back-end, o front-end, o banco de dados e o servidor. É o que faço todo dia no INUGG.",
    itens: ["Java", "PHP", "TypeScript", "JavaScript", "Vue.js", "HTML", "CSS", "UX e UI", "MySQL", "PostgreSQL", "Linux", "Servidores", "Git", "n8n", "Inteligência artificial"],
  },
  {
    id: "campo",
    nome: "Em campo",
    resumo: "Liderei a instalação de CFTV e cancelas e atendi grandes empresas. Conheço de perto quem usa o sistema que eu programo.",
    itens: ["Controle de acesso", "Controle de ponto", "Leitor facial", "Eletroímã", "Cancelas", "Automatizador de portão", "CFTV", "Redes", "Cabeamento", "Gestão de equipe", "Manutenção preventiva"],
  },
] as const;

export const SOBRE =
  "Gosto de transitar entre áreas diferentes: código, campo e pessoas. É nesse cruzamento que costumo entregar mais valor.";

export type Foto = { src: string; alt: string };

/** Instalação feita em um cliente. */
export type Projeto = {
  id: string;
  cliente: string;
  tipo: string;
  fotos: Foto[];
  /** Ilustração animada de quem não tem foto. */
  arte?: "cancela";
  blocos: { titulo: string; texto: string }[];
  lista?: { titulo: string; itens: string[] };
};

const CONFERIDO = "Conferido em cada instalação";

export const INUGG = {
  papel: "Sou o principal desenvolvedor do INUGG, o sistema de gestão de pessoas da Inumerável Soluções.",
  site: "https://inugg.com.br",
  modulos: [
    {
      id: "indicadores",
      nome: "Indicadores",
      texto: "Transforma as marcações do ponto em respostas para quem decide.",
      itens: ["Jornada cumprida, pontualidade, ausências e horas extras", "Banco de horas com projeção", "Metas da própria empresa e comparação com o período anterior"],
      alt: "Painel de indicadores do INUGG com gráficos de jornada, horas extras, banco de horas e ausência",
    },
    {
      id: "bi",
      nome: "BI",
      texto: "Cruza a jornada do ponto com os riscos medidos pelo módulo de NR-1.",
      itens: ["Horas extras, faltas e jornada comparadas ao risco de cada setor", "Pontos de atenção do período", "Resumo em PDF e envio mensal por e-mail"],
      alt: "Tela do BI do INUGG que compara horas extras e risco psicossocial por setor",
    },
    {
      id: "secullum",
      nome: "Integração",
      texto: "Traz os dados da Secullum pela API, sem recadastrar nada.",
      itens: ["Funcionários, horários, batidas e afastamentos", "Prévia antes de gravar", "Atualização automática a cada 30 minutos"],
      alt: "Tela do INUGG para escolher o que importar da Secullum",
    },
    {
      id: "ponto",
      nome: "Ponto",
      texto: "Da batida no relógio ao espelho pronto para a folha.",
      itens: ["Apuração de faltas, atrasos, horas extras e DSR", "Portal do funcionário e do gestor", "Assinatura digital do cartão de ponto"],
      alt: "Página do módulo de ponto eletrônico do INUGG",
    },
    {
      id: "nr1",
      nome: "NR-1",
      texto: "Organiza a gestão dos riscos psicossociais do começo ao fim.",
      itens: ["Questionário por setor e função", "Planos de ação com responsável e prazo", "Relatórios prontos para auditoria"],
      alt: "Página do módulo de NR-1 do INUGG",
    },
    {
      id: "denuncias",
      nome: "Denúncias",
      texto: "Um canal para relatar sem se identificar.",
      itens: ["Protocolo e senha para acompanhar", "Conversa com quem denunciou, sem quebrar o anonimato", "Acesso restrito aos responsáveis por cada caso"],
      alt: "Página do canal de denúncias do INUGG",
    },
  ],
} as const;

export const ESTOQUE = {
  nome: "Controle de estoque",
  resumo: "Estruturei o controle de estoque da Inumerável Soluções, com solicitação e rastreabilidade de peças e materiais.",
} as const;

export const INGRESSOSWAP = {
  nome: "IngressoSwap",
  resumo: "Compra e venda de ingressos entre pessoas: anunciar, buscar por evento, local e data, e comprar.",
  origem: "Projeto final do curso técnico em Informática, em trio, 2024",
  repositorio: "https://github.com/caiogomes0/IngressoSwap",
  tecnologias: ["Java", "PostgreSQL"],
} as const;

export const PROJETOS: Projeto[] = [
  {
    id: "technipfmc",
    cliente: "TechnipFMC",
    tipo: "Controle de acesso",
    fotos: [
      { src: "/img/technip-caixa.jpg", alt: "Caixa hermética e fonte instaladas na parede, ao lado de uma porta gradeada" },
      { src: "/img/technip-leitor.jpg", alt: "Leitor facial e botoeira verde ligados por eletroduto metálico" },
      { src: "/img/technip-sensor.jpg", alt: "Sensor sonoro instalado em uma coluna, ao lado da placa de saída" },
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
    id: "cftv",
    cliente: "CFTV",
    tipo: "Instalação de câmeras de segurança",
    fotos: [
      { src: "/img/cftv-intelbras.jpg", alt: "Câmera dome Intelbras branca instalada no teto" },
      { src: "/img/cftv-luz.jpg", alt: "Câmera dome instalada no teto, ao lado de uma luminária redonda" },
      { src: "/img/cftv-teto.jpg", alt: "Câmera dome instalada no teto, vista de baixo" },
    ],
    blocos: [{ titulo: "Equipamentos instalados", texto: "Câmeras dome Intelbras, fixadas no teto." }],
  },
  {
    id: "vibra",
    cliente: "Vibra Energia",
    tipo: "Cancelas GT8 e automatizador de portão CAME",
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
  "Vibra Energia",
  "Tramontina",
  "Obramax",
  "Tupperware",
  "Norsk Hydro",
  "Terminal Rodoviário de Cargas (Duque de Caxias)",
  "Princesa Supermercados",
] as const;

export const MARCAS = [
  { nome: "Control iD" },
  { nome: "Telemática Sistemas Inteligentes" },
  { nome: "Topdata" },
  { nome: "ZKTeco" },
  { nome: "CAME", detalhe: "Fiz o curso de instalação e manutenção de cancelas em São Paulo" },
] as const satisfies readonly { nome: string; detalhe?: string }[];

export const TRAJETORIA =
  "Entrei na Inumerável Soluções como estagiário, em 2025. Hoje sou o principal desenvolvedor do sistema da empresa.";

export const EXPERIENCIAS = [
  {
    funcao: "Desenvolvedor principal do INUGG",
    cargo: "Assistente de Manutenção, Inumerável Soluções",
    periodo: "mar. de 2026 até hoje",
    itens: [
      "Desenvolvo e evoluo o INUGG, do banco de dados à tela",
      "Liderei a instalação de CFTV e cancelas",
      "Coordenei a área técnica, com equipe própria e terceirizados",
      "Estruturei o controle de estoque, com rastreabilidade de peças e materiais",
    ],
  },
  {
    funcao: "Responsável pelo software e técnico de campo",
    cargo: "Auxiliar Técnico, Inumerável Soluções",
    periodo: "ago. de 2025 a fev. de 2026",
    itens: [
      "Fui o principal responsável pela área de software e desenvolvimento",
      "Atendi grandes indústrias, com visitas técnicas e manutenções",
      "Conduzi implantações de sistemas, treinamentos e apresentações comerciais",
      "Treinei estagiários",
    ],
  },
  {
    funcao: "Desenvolvimento web e suporte",
    cargo: "Estagiário de TI, Inumerável Soluções",
    periodo: "mar. a jul. de 2025",
    itens: [
      "Desenvolvi com HTML, CSS, JavaScript e Vue.js no front-end e PHP no back-end",
      "Fiz o fechamento da folha de ponto de clientes",
      "Dei suporte técnico remoto",
      "Usei inteligência artificial para automatizar tarefas",
    ],
  },
  {
    funcao: "Suporte técnico",
    cargo: "Estágio na ETESC / FAETEC",
    periodo: "abr. a out. de 2024",
    itens: [
      "Criei uma página com servidor web para facilitar o acesso aos diários escolares digitalizados",
      "Fiz manutenção de computadores e formatação de sistemas",
      "Produzi vídeos institucionais e apresentações",
      "Atualizei o inventário de equipamentos",
    ],
  },
] as const;

export const FORMACAO = [
  { curso: "Ciência da Computação", onde: "Bacharelado na Anhanguera, 4º período", periodo: "2025 a 2029" },
  { curso: "Técnico em Informática", onde: "Curso técnico integrado na FAETEC Santa Cruz", periodo: "2022 a 2024" },
] as const;

export const EVENTO = { nome: "Exposec", onde: "São Paulo", sobre: "Feira Internacional de Segurança", quando: "Junho de 2026" } as const;

export const CERTIFICADOS = [
  { sigla: "NR 10", nome: "Eletricidade básico", onde: "Edune Cursos", quando: "2026" },
  { sigla: "CAME", nome: "Instalação e manutenção de cancelas", onde: "São Paulo", quando: "Abril de 2026" },
  { sigla: "NR 35", nome: "Trabalho em altura", onde: "Edune Cursos", quando: "2026" },
] as const;

export const EM_INGLES = [
  "I am the main developer of INUGG, a people management system with time tracking, compliance, and analytics modules.",
  "I build the back-end, front-end, database, and server infrastructure.",
  "Before that, I worked in the field with time-and-attendance and access control equipment at large companies.",
] as const;

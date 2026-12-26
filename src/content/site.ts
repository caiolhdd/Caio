// Todo o texto do site. Fontes: o que o Caio contou, o LinkedIn dele, inugg.com.br e a documentação do IngressoSwap.

export const CONTATO = {
  email: "caio.gomes10x@gmail.com",
  telefone: "(21) 99107-5667",
  whatsapp: "https://wa.me/5521991075667",
  linkedin: "https://www.linkedin.com/in/caiogomes0",
  github: "https://github.com/caiogomes0",
} as const;


export const SECOES = [
  { id: "utilidade", nome: "O que eu faço", resumo: "Como posso ajudar a sua empresa" },
  { id: "projetos", nome: "Projetos", resumo: "Os sete, de software e em campo" },
  { id: "inugg", nome: "INUGG", resumo: "O sistema que eu desenvolvo hoje" },
  { id: "skills", nome: "Skills", resumo: "O que eu sei e onde já usei" },
  { id: "experiencia", nome: "Experiência", resumo: "De estagiário a desenvolvedor principal" },
  { id: "campo", nome: "Em campo", resumo: "Controle de acesso, CFTV e cancelas" },
  { id: "formacao", nome: "Formação", resumo: "Faculdade, curso técnico e certificados" },
  { id: "contato", nome: "Contato", resumo: "WhatsApp, e-mail, LinkedIn e GitHub" },
] as const;

/** Grupo de skills: `onde` diz em que trabalho elas foram usadas; `projeto` leva até ele. */
export type Grupo = { nome: string; serve: string; itens: string[]; onde: { texto: string; projeto?: string }[] };

export const AREAS: { id: "codigo" | "campo"; nome: string; grupos: Grupo[] }[] = [
  {
    id: "codigo",
    nome: "Programação",
    grupos: [
      {
        nome: "Front-end",
        serve: "Crio as telas que as pessoas usam todo dia.",
        itens: ["JavaScript", "TypeScript", "Vue.js", "HTML", "CSS", "UX e UI"],
        onde: [{ texto: "Telas do INUGG", projeto: "inugg" }, { texto: "HTML, CSS, JavaScript e Vue.js desde o estágio na Inumerável Soluções" }],
      },
      {
        nome: "Back-end",
        serve: "Escrevo as regras e as integrações que fazem o sistema funcionar.",
        itens: ["Java", "PHP"],
        onde: [{ texto: "Back-end do INUGG", projeto: "inugg" }, { texto: "Java no IngressoSwap", projeto: "ingressoswap" }, { texto: "PHP desde o estágio na Inumerável Soluções" }],
      },
      {
        nome: "Banco de dados",
        serve: "Organizo os dados para que nada se perca e tudo seja encontrado.",
        itens: ["MySQL", "PostgreSQL"],
        onde: [{ texto: "Banco de dados do INUGG", projeto: "inugg" }, { texto: "PostgreSQL no IngressoSwap", projeto: "ingressoswap" }],
      },
      {
        nome: "Servidores",
        serve: "Coloco o sistema no ar e cuido dele lá.",
        itens: ["Linux", "Servidores", "Git"],
        onde: [{ texto: "Servidor do INUGG", projeto: "inugg" }, { texto: "Servidor web dos diários escolares digitalizados, na ETESC" }],
      },
      {
        nome: "Automação e IA",
        serve: "Passo para o computador as tarefas que se repetem.",
        itens: ["n8n", "Inteligência artificial"],
        onde: [{ texto: "Automação de tarefas com inteligência artificial na Inumerável Soluções" }],
      },
    ],
  },
  {
    id: "campo",
    nome: "Campo",
    grupos: [
      {
        nome: "Controle de acesso",
        serve: "Instalo o que decide quem entra e quem não entra.",
        itens: ["Controle de acesso", "Leitor facial", "Eletroímã"],
        onde: [{ texto: "Pontos de acesso da TechnipFMC", projeto: "technipfmc" }],
      },
      {
        nome: "Cancelas e portões",
        serve: "Automatizo a entrada e a saída de veículos.",
        itens: ["Cancelas", "Automatizador de portão"],
        onde: [{ texto: "Cancelas e portão da Vibra Energia", projeto: "vibra" }, { texto: "Cancelas da Obramax", projeto: "obramax" }, { texto: "Curso da CAME em São Paulo" }],
      },
      {
        nome: "CFTV e redes",
        serve: "Instalo câmeras e a rede que liga tudo.",
        itens: ["CFTV", "Redes", "Cabeamento"],
        onde: [{ texto: "Instalação de câmeras", projeto: "cftv" }, { texto: "Rede estruturada da TechnipFMC", projeto: "technipfmc" }],
      },
      {
        nome: "Controle de ponto",
        serve: "Conheço o ponto da batida no relógio até a folha.",
        itens: ["Controle de ponto"],
        onde: [{ texto: "Módulo de ponto do INUGG", projeto: "inugg" }, { texto: "Fechamento da folha de ponto de clientes" }],
      },
      {
        nome: "Liderança técnica",
        serve: "Organizo a equipe, as visitas e as manutenções.",
        itens: ["Gestão de equipe", "Manutenção preventiva"],
        onde: [{ texto: "Coordenação da área técnica, com equipe própria e terceirizados" }, { texto: "Visitas técnicas e manutenções em grandes indústrias" }],
      },
    ],
  },
];

/** O que uma empresa ganha com ele, com a prova ao lado. */
export const UTILIDADES: { titulo: string; texto: string; prova: string; projeto?: string }[] = [
  { titulo: "Crio o sistema da empresa", texto: "Faço da tela ao servidor e continuo evoluindo depois que ele entra no ar.", prova: "INUGG, gestão de pessoas", projeto: "inugg" },
  { titulo: "Ligo um sistema ao outro", texto: "Os dados passam sozinhos e ninguém precisa cadastrar tudo de novo.", prova: "Integração do INUGG com a Secullum", projeto: "inugg" },
  { titulo: "Automatizo tarefas repetidas", texto: "Uso n8n e inteligência artificial para a equipe gastar tempo com o que importa.", prova: "Automação na Inumerável Soluções" },
  { titulo: "Organizo processos", texto: "Transformo pedido solto em registro que dá para consultar.", prova: "Controle de estoque", projeto: "estoque" },
  { titulo: "Implanto e ensino a usar", texto: "Apresento o sistema, treino as pessoas e dou suporte.", prova: "Implantações e treinamentos na Inumerável Soluções" },
  { titulo: "Entendo o equipamento", texto: "Já instalei leitor facial, câmera e cancela, então sei como o sistema funciona na prática.", prova: "TechnipFMC, controle de acesso", projeto: "technipfmc" },
];

export const SOBRE =
  "Gosto de transitar entre áreas diferentes: código, campo e pessoas. É nesse cruzamento que costumo entregar mais valor.";

export type Foto = { src: string; alt: string };

/** Instalação feita em um cliente. */
export type Projeto = {
  id: string;
  cliente: string;
  tipo: string;
  /** Para que o cliente usa. */
  utilidade: string;
  fiz: string;
  /** Texto do botão: diz o que se vai ver. */
  botao: string;
  fotos: Foto[];
  /** Ilustração animada de quem não tem foto. */
  arte?: "cancela";
  blocos: { titulo: string; texto: string }[];
  lista?: { titulo: string; itens: string[] };
};

const CONFERIDO = "Conferido em cada instalação";

export const INUGG = {
  id: "inugg",
  nome: "INUGG",
  tipo: "Sistema de gestão de pessoas",
  utilidade: "Reúne ponto, NR-1, denúncias e indicadores. A empresa acompanha a jornada, cuida dos riscos e decide com dados.",
  fiz: "Sou o principal desenvolvedor. Faço o back-end, o front-end, o banco de dados e o servidor.",
  botao: "Ver as telas do INUGG",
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
      nome: "Integração Secullum",
      texto: "Traz os dados da Secullum pela API, sem recadastrar nada.",
      itens: ["Funcionários, horários, batidas e afastamentos", "Prévia antes de gravar", "Atualização automática a cada 30 minutos"],
      alt: "Tela do INUGG para escolher o que importar da Secullum",
    },
    {
      id: "ponto",
      nome: "Controle de ponto",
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
      nome: "Canal de denúncias",
      texto: "Um canal para relatar sem se identificar.",
      itens: ["Protocolo e senha para acompanhar", "Conversa com quem denunciou, sem quebrar o anonimato", "Acesso restrito aos responsáveis por cada caso"],
      alt: "Página do canal de denúncias do INUGG",
    },
  ],
} as const;

export const ESTOQUE = {
  id: "estoque",
  nome: "Controle de estoque",
  tipo: "Peças e materiais da Inumerável Soluções",
  utilidade: "Mostra quem pediu cada peça e para onde ela foi, da saída do estoque até a devolução.",
  fiz: "Estruturei o controle, com solicitação e rastreabilidade de peças e materiais.",
  botao: "Testar o controle de estoque",
} as const;

export const INGRESSOSWAP = {
  id: "ingressoswap",
  nome: "IngressoSwap",
  tipo: "Compra e venda de ingressos entre pessoas",
  utilidade: "Quem não vai mais a um evento anuncia o ingresso. Quem quer ir encontra por evento, local e data, e compra.",
  fiz: "Desenvolvi em trio, como projeto final do curso técnico em Informática, em 2024.",
  botao: "Conhecer o IngressoSwap",
  repositorio: "https://github.com/caiogomes0/IngressoSwap",
  tecnologias: ["Java", "PostgreSQL"],
} as const;

export const PROJETOS: Projeto[] = [
  {
    id: "technipfmc",
    cliente: "TechnipFMC",
    tipo: "Controle de acesso",
    utilidade: "Só entra quem o leitor facial reconhece. A porta trava sozinha e um alarme avisa se ela ficar aberta.",
    fiz: "Instalei leitores, eletroímãs, sensores e botoeiras de emergência, e testei cada ponto.",
    botao: "Ver o controle de acesso",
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
    utilidade: "As câmeras mostram o que acontece no local, para a empresa acompanhar e proteger pessoas e patrimônio.",
    fiz: "Liderei a instalação e coloquei câmeras dome Intelbras.",
    botao: "Ver as câmeras instaladas",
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
    utilidade: "Controla a entrada e a saída de veículos sem ninguém abrir o portão com a mão.",
    fiz: "Instalei a cancela, o automatizador do portão, as fotocélulas de segurança e as botoeiras.",
    botao: "Ver as cancelas e o portão",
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
    utilidade: "Libera a passagem por botoeira ou controle remoto e detecta o veículo que está na cancela.",
    fiz: "Instalei as cancelas, configurei o tempo de fechamento e testei tudo com o cliente.",
    botao: "Ver as cancelas GT4",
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

/** Lista de tudo o que ele fez; cada linha leva até o projeto. */
export const INDICE: { grupo: string; projetos: { id: string; nome: string; tipo: string; utilidade: string; botao: string }[] }[] = [
  { grupo: "Software", projetos: [INUGG, INGRESSOSWAP, ESTOQUE] },
  { grupo: "Em campo", projetos: PROJETOS.map((p) => ({ ...p, nome: p.cliente })) },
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

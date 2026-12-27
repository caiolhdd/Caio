// Todo o texto do site. Fontes: o que o Caio contou, o LinkedIn e o currículo dele, inugg.com.br e a documentação do IngressoSwap.
export const CONTATO = {
  email: "caio.gomes10x@gmail.com",
  telefone: "(21) 99107-5667",
  whatsapp: "https://wa.me/5521991075667",
  linkedin: "https://www.linkedin.com/in/caiogomes0",
  github: "https://github.com/caiogomes0",
} as const;

export const SECOES = [
  { id: "trabalho", nome: "Como resolvo" },
  { id: "projetos", nome: "Projetos" },
  { id: "skills", nome: "Skills" },
  { id: "experiencia", nome: "Experiência" },
  { id: "contato", nome: "Contato" },
] as const;

/** Um problema, o que o Caio fez e como ficou. */
export type Solucao = { problema: string; fiz: string; resultado: string };

/** Como ele resolve um problema, com o exemplo real de cada passo. */
export const TRABALHO = [
  { passo: "Entendo o problema", texto: "Converso com quem vive o problema e vejo como o trabalho acontece.", exemplo: "Fiz visitas técnicas em grandes indústrias e o fechamento da folha de ponto de clientes." },
  { passo: "Aproveito o que já existe", texto: "Se a empresa já tem um sistema bom, eu integro em vez de refazer.", exemplo: "O INUGG busca funcionários e batidas na API da Secullum, sem recadastrar nada." },
  { passo: "Desenvolvo a solução", texto: "Faço o banco de dados, as regras de negócio, as telas e a publicação no servidor.", exemplo: "No INUGG, cuido do back-end, do front-end, do banco e do servidor." },
  { passo: "Acompanho o uso", texto: "Implanto, treino as pessoas e melhoro o sistema com o que aparece no dia a dia.", exemplo: "Conduzi implantações e treinamentos, e continuo evoluindo o INUGG." },
] as const;

/** O que mudou na empresa, só com números que o Caio informou ou que estão no site do INUGG. */
export const IMPACTO = {
  principal: { antes: "3 a 4 dias", depois: "3 horas", oque: "para fechar o mês no financeiro", como: "Liguei os sistemas da empresa e automatizei boletos, baixas e cobranças.", projeto: "financeiro" },
  outros: [
    { numero: "30 minutos", oque: "é o intervalo em que o INUGG atualiza o ponto sozinho, sem recadastrar funcionários.", projeto: "inugg" },
    { numero: "6 módulos", oque: "no ar no INUGG, do controle de ponto ao canal de denúncias.", projeto: "inugg" },
    { numero: "8 empresas", oque: "atendidas em campo, entre indústria, energia, varejo e logística.", projeto: "projetos" },
  ],
} as const;

export type Logo = {
  nome: string;
  src?: string;
  largura?: number;
  altura?: number;
  /** Logo clara, que só se lê sobre fundo escuro. */
  escuro?: boolean;
  /** Só o símbolo: o nome vai escrito ao lado. */
  simbolo?: boolean;
};

export type Foto = { src: string; alt: string };

export type Projeto = {
  id: string;
  nome: string;
  logo?: Logo;
  tipo: string;
  /** Papel do Caio, quando a solução sozinha não diz. */
  papel?: string;
  solucoes: Solucao[];
  tecnologias?: string[];
  link?: { href: string; texto: string };
  fotos?: Foto[];
  blocos?: { titulo: string; texto: string }[];
  lista?: { titulo: string; itens: string[] };
};

const LOGOS = {
  technipfmc: { nome: "TechnipFMC", src: "/img/logos/technipfmc.svg", largura: 223, altura: 41 },
  vibra: { nome: "Vibra Energia", src: "/img/logos/vibra.webp", largura: 300, altura: 300 },
  obramax: { nome: "Obramax", src: "/img/logos/obramax.webp", largura: 400, altura: 112 },
} satisfies Record<string, Logo>;

const CONFERIDO = "Conferido em cada instalação";

export const SOFTWARE: Projeto[] = [
  {
    id: "inugg",
    nome: "INUGG",
    logo: { nome: "INUGG", src: "/img/logos/inugg.webp", largura: 160, altura: 160 },
    tipo: "Sistema de gestão de pessoas da Inumerável Soluções",
    papel: "Sou o principal desenvolvedor. Faço o back-end, o front-end, o banco de dados e o servidor.",
    solucoes: [
      { problema: "Os dados do ponto ficam na Secullum, e recadastrar tudo em outro sistema dá trabalho.", fiz: "Integrei o INUGG à API da Secullum, com prévia antes de gravar.", resultado: "Funcionários, horários e batidas se atualizam sozinhos a cada 30 minutos." },
      { problema: "Faltas, atrasos e horas extras precisam estar certos antes de fechar a folha.", fiz: "Desenvolvi a apuração da jornada, o espelho de ponto e os portais do funcionário e do gestor.", resultado: "O cartão sai apurado, com assinatura digital, pronto para a folha." },
      { problema: "A NR-1 exige que a empresa cuide dos riscos psicossociais.", fiz: "Criei o questionário por setor e função e os planos de ação com responsável e prazo.", resultado: "A empresa sabe onde agir e tem relatórios prontos para auditoria." },
      { problema: "Quem quer denunciar tem medo de se expor.", fiz: "Fiz um canal com protocolo, senha e conversa sem identificação.", resultado: "A pessoa acompanha o caso, e só os responsáveis têm acesso." },
    ],
    tecnologias: ["PHP", "TypeScript", "React", "PostgreSQL"],
    link: { href: "https://inugg.com.br", texto: "Abrir o site do INUGG" },
  },
  {
    id: "financeiro",
    nome: "Automação do financeiro",
    tipo: "Integração entre Bling, GestãoClick e o banco da Inumerável Soluções",
    solucoes: [
      { problema: "Fechar o mês levava de 3 a 4 dias, com boletos, baixas e cobranças feitos à mão.", fiz: "Integrei os dois ERPs ao banco e automatizei a emissão, a baixa e a cobrança.", resultado: "O mesmo fechamento passou a levar cerca de 3 horas." },
    ],
    tecnologias: ["PHP", "TypeScript", "React", "PostgreSQL"],
  },
  {
    id: "ingressoswap",
    nome: "IngressoSwap",
    tipo: "Compra e venda de ingressos entre pessoas",
    papel: "Desenvolvi em trio, como projeto final do curso técnico em Informática, em 2024.",
    solucoes: [
      { problema: "Quem desiste de um evento fica com o ingresso parado, e quem quer ir não sabe onde comprar.", fiz: "Criamos um sistema em que um anuncia e o outro busca por evento, local e data.", resultado: "O ingresso chega a quem vai usar." },
    ],
    tecnologias: ["Java", "PostgreSQL"],
    link: { href: "https://github.com/caiogomes0/IngressoSwap", texto: "Ver a documentação no GitHub" },
  },
  {
    id: "estoque",
    nome: "Controle de estoque",
    tipo: "Peças e materiais da Inumerável Soluções",
    solucoes: [
      { problema: "Era preciso saber quem pediu cada peça e para onde ela foi.", fiz: "Estruturei o controle, com solicitação e registro de cada saída.", resultado: "Peças e materiais têm rastreabilidade, do pedido ao destino." },
    ],
  },
];

export const CAMPO: Projeto[] = [
  {
    id: "technipfmc",
    nome: "TechnipFMC",
    logo: LOGOS.technipfmc,
    tipo: "Controle de acesso",
    solucoes: [
      { problema: "Só pessoas autorizadas podem entrar, e a porta não pode ficar aberta.", fiz: "Instalei leitor facial, eletroímã, sensor de porta aberta e botoeira de emergência, e testei cada ponto.", resultado: "A porta abre só para quem é reconhecido, avisa se ficar aberta e libera na emergência." },
    ],
    fotos: [
      { src: "/img/technip-caixa.jpg", alt: "Caixa hermética e fonte instaladas na parede, ao lado de uma porta gradeada" },
      { src: "/img/technip-leitor.jpg", alt: "Leitor facial e botoeira verde ligados por eletroduto metálico" },
      { src: "/img/technip-sensor.jpg", alt: "Sensor sonoro instalado em uma coluna, ao lado da placa de saída" },
    ],
    blocos: [
      {
        titulo: "Em cada ponto de acesso",
        texto: "iDFace (externo), iDProx (interno), fechadura eletroímã Intelbras FE 20150, sensor de porta aberta PA-110, botoeira de emergência e mola aérea.",
      },
      {
        titulo: "Infraestrutura",
        texto: "Ponto de rede estruturada (UTP Cat5e ou superior) próximo ao iDFace, caixa de passagem hermética para conexões e fonte, e eletrodutos metálicos, canaletas ou conduítes conforme o ambiente.",
      },
    ],
    lista: {
      titulo: CONFERIDO,
      itens: [
        "iDFace fixado na posição externa e conectado à rede e à energia",
        "iDProx fixado na posição interna e comunicando com o iDFace",
        "Sensor PA-110 instalado e comunicando com a caixa hermética",
        "Botoeira de emergência instalada e acessível",
        "Passagens de cabo organizadas nos eletrodutos e canaletas",
        "Porta trava com o eletroímã enquanto o iDFace aguarda leitura",
        "iDFace reconhece o usuário e abre a porta",
        "PA-110 alerta se a porta ficar aberta",
        "Botoeira libera a porta imediatamente ao acionar",
        "Proteção contra chuva onde necessário",
      ],
    },
  },
  {
    id: "cftv",
    nome: "CFTV",
    tipo: "Instalação de câmeras de segurança",
    solucoes: [
      { problema: "A empresa precisa ver o que acontece no local.", fiz: "Liderei a instalação e coloquei câmeras dome Intelbras.", resultado: "As imagens ajudam a proteger as pessoas e o patrimônio." },
    ],
    fotos: [
      { src: "/img/cftv-intelbras.jpg", alt: "Câmera dome Intelbras branca instalada no teto" },
      { src: "/img/cftv-luz.jpg", alt: "Câmera dome instalada no teto, ao lado de uma luminária redonda" },
      { src: "/img/cftv-teto.jpg", alt: "Câmera dome instalada no teto, vista de baixo" },
    ],
  },
  {
    id: "vibra",
    nome: "Vibra Energia",
    logo: LOGOS.vibra,
    tipo: "Cancela GARD GT8 e automatizador de portão CAME",
    solucoes: [
      { problema: "Veículos precisam entrar e sair sem ninguém abrir o portão com a mão.", fiz: "Instalei a cancela, o automatizador do portão, as fotocélulas e as botoeiras.", resultado: "A entrada abre pela botoeira, e a fotocélula protege quem está passando." },
    ],
    fotos: [
      { src: "/img/vibra-cancela.jpg", alt: "Cancela CAME com a haste erguida e o LED verde aceso" },
      { src: "/img/vibra-portao.jpg", alt: "Automatizador de portão CAME e quadro de comando instalados em uma grade verde" },
    ],
    blocos: [
      {
        titulo: "Equipamentos instalados",
        texto: "Cancela automática CAME GARD GT8, fotocélula de segurança, automatizador de portão AX5024 (motores M1 e M2), quadro de comando da linha ZLX24, antena e botoeiras.",
      },
      {
        titulo: "Infraestrutura",
        texto: "Cabo de sinal de 4 vias (0,5 mm²) para as fotocélulas, alimentação AC com aterramento, caixas de passagem e derivação, e eletrodutos, canaletas ou organizadores de fios.",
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
    nome: "Obramax",
    logo: LOGOS.obramax,
    tipo: "Cancelas GARD GT4 da CAME",
    solucoes: [
      { problema: "A cancela precisa liberar a passagem e não pode fechar sobre um veículo.", fiz: "Instalei as cancelas, liguei o detector de laço e configurei o tempo de fechamento.", resultado: "Abre por botoeira ou controle remoto e percebe o veículo parado. Testei tudo com o cliente." },
    ],
    blocos: [{ titulo: "Equipamentos instalados", texto: "Cancelas GARD GT4, botoeiras, totem e controle remoto." }],
    lista: {
      titulo: CONFERIDO,
      itens: [
        "Mola instalada e ajustada conforme o manual",
        "Acrílicos laterais encaixados e borracha de vedação cortada rente",
        "Placa AF do controle remoto instalada e controles cadastrados",
        "Detector de laço indutivo (DTM / Matrix) conectado conforme o diagrama dos bornes de comando",
        "Tempo de fechamento configurado como combinado com o cliente",
        "Botoeiras, controles remotos e laços indutivos testados com a presença do cliente",
      ],
    },
  },
];

export const PROJETOS = [...SOFTWARE, ...CAMPO];

/** Telas públicas do INUGG, uma por módulo. */
export const TELAS = {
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

/** Skills por assunto. `onde` aponta para o projeto em que foram usadas. */
export const SKILLS: { nome: string; itens: string[]; faco: string; onde: string[] }[] = [
  { nome: "Front-end", itens: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vue.js", "UI e UX"], faco: "Crio as telas que as pessoas usam todo dia.", onde: ["inugg", "financeiro"] },
  { nome: "Back-end", itens: ["Java", "PHP"], faco: "Escrevo as regras de negócio e as integrações com APIs.", onde: ["inugg", "financeiro", "ingressoswap"] },
  { nome: "Banco de dados", itens: ["MySQL", "PostgreSQL"], faco: "Modelo as tabelas e escrevo as consultas.", onde: ["inugg", "ingressoswap"] },
  { nome: "Infraestrutura e versionamento", itens: ["Linux", "Administração de servidores", "Git"], faco: "Publico o sistema, cuido do servidor e controlo as versões do código.", onde: ["inugg"] },
  { nome: "Automação", itens: ["n8n", "Ferramentas de IA"], faco: "Passo para o computador as tarefas que se repetem.", onde: ["financeiro"] },
  { nome: "Controle de acesso e ponto", itens: ["Leitor facial", "Fechadura eletroímã", "Relógio de ponto"], faco: "Instalo o que decide quem entra e quem não entra.", onde: ["technipfmc"] },
  { nome: "Cancelas, CFTV e redes", itens: ["Cancelas", "Automatizador de portão", "Câmeras", "Cabeamento estruturado"], faco: "Automatizo entradas e instalo câmeras e a rede que liga tudo.", onde: ["vibra", "obramax", "cftv"] },
  { nome: "Liderança técnica", itens: ["Gestão de equipe", "Manutenção preventiva"], faco: "Organizo a equipe, as visitas e as manutenções.", onde: [] },
];

export const EMPRESAS: Logo[] = [
  LOGOS.technipfmc,
  LOGOS.vibra,
  LOGOS.obramax,
  { nome: "Tramontina", src: "/img/logos/tramontina.svg", largura: 160, altura: 24 },
  { nome: "Tupperware", src: "/img/logos/tupperware.webp", largura: 488, altura: 91 },
  { nome: "Norsk Hydro", src: "/img/logos/hydro.svg", largura: 160, altura: 160 },
  { nome: "Princesa Supermercados", src: "/img/logos/princesa.webp", largura: 359, altura: 300 },
  { nome: "Terminal Rodoviário de Cargas, Duque de Caxias" },
];

export const MARCAS: Logo[] = [
  { nome: "Control iD", src: "/img/logos/controlid.webp", largura: 142, altura: 24, escuro: true },
  { nome: "Telemática Sistemas Inteligentes", src: "/img/logos/telematica.webp", largura: 160, altura: 160, simbolo: true },
  { nome: "Topdata", src: "/img/logos/topdata.svg", largura: 174, altura: 40 },
  { nome: "ZKTeco", src: "/img/logos/zkteco.png", largura: 211, altura: 49, escuro: true },
  { nome: "CAME", src: "/img/logos/came.svg", largura: 138, altura: 36 },
];

export const TRAJETORIA = "Entrei na Inumerável Soluções como estagiário, em 2025. Hoje sou o principal desenvolvedor do sistema da empresa.";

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

export const CERTIFICADOS = [
  { sigla: "NR-10", nome: "Segurança em eletricidade, curso básico", onde: "Edune Cursos", quando: "2026" },
  { sigla: "CAME", nome: "Instalação e manutenção de cancelas", onde: "São Paulo", quando: "Abril de 2026" },
  { sigla: "NR-35", nome: "Trabalho em altura", onde: "Edune Cursos", quando: "2026" },
] as const;

export const EVENTO = { nome: "Exposec", onde: "São Paulo", sobre: "Feira Internacional de Segurança", quando: "Junho de 2026" } as const;

export const EM_INGLES = [
  "I am the main developer of INUGG, a people management system with modules for time tracking, NR-1 psychosocial risk, anonymous reporting and analytics.",
  "I build the back-end, front-end, database and server infrastructure.",
  "Before that, I worked in the field with time-and-attendance and access control equipment at large companies.",
] as const;

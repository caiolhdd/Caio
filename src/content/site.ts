// Todo o texto do site. Fontes: o que o Caio contou, o LinkedIn dele, inugg.com.br e a documentação do IngressoSwap.
import type { DesenhoDeFluxo } from "@/components/fluxo";

export const CONTATO = {
  email: "caio.gomes10x@gmail.com",
  telefone: "(21) 99107-5667",
  whatsapp: "https://wa.me/5521991075667",
  linkedin: "https://www.linkedin.com/in/caiogomes0",
  github: "https://github.com/caiogomes0",
} as const;

export const SECOES = [
  { id: "projetos", nome: "Projetos" },
  { id: "trabalho", nome: "Como trabalho" },
  { id: "skills", nome: "Skills" },
  { id: "experiencia", nome: "Experiência" },
  { id: "contato", nome: "Contato" },
] as const;

/** Do pedido ao sistema em uso: o que uma empresa ganha ao chamar o Caio. */
export const TRABALHO: DesenhoDeFluxo = {
  largo: { colunas: 6, linhas: 3 },
  alto: { colunas: 2, linhas: 6 },
  nos: [
    { id: "problema", tipo: "inicio", texto: "A empresa tem um problema", largo: [0, 1], alto: [0.5, 0] },
    { id: "entendo", texto: "Entendo o processo", nota: "Com quem usa", largo: [1, 1], alto: [0.5, 1] },
    { id: "existe", tipo: "decisao", texto: "Já existe um sistema?", largo: [2, 1], alto: [0.5, 2] },
    { id: "integro", texto: "Integro", nota: "Os dados passam sozinhos", largo: [3, 0], alto: [0, 3] },
    { id: "crio", texto: "Crio do zero", nota: "Tela, regra, banco e servidor", largo: [3, 2], alto: [1, 3] },
    { id: "noar", texto: "Coloco no ar", nota: "E continuo evoluindo", largo: [4, 1], alto: [0.5, 4] },
    { id: "treino", tipo: "inicio", texto: "Treino e dou suporte", largo: [5, 1], alto: [0.5, 5] },
  ],
  setas: [
    ["problema", "entendo"],
    ["entendo", "existe"],
    ["existe", "integro", "Sim"],
    ["existe", "crio", "Não"],
    ["integro", "noar"],
    ["crio", "noar"],
    ["noar", "treino"],
  ],
  caminhos: [
    { nome: "Criar do zero", nos: ["problema", "entendo", "existe", "crio", "noar", "treino"] },
    { nome: "Integrar o que já existe", nos: ["problema", "entendo", "existe", "integro", "noar", "treino"] },
  ],
};

export type Foto = { src: string; alt: string };

export type Projeto = {
  id: string;
  nome: string;
  tipo: string;
  /** Para que quem contrata usa. */
  utilidade: string;
  fiz: string;
  tecnologias?: string[];
  link?: { href: string; texto: string };
  fluxo?: DesenhoDeFluxo;
  fotos?: Foto[];
  blocos?: { titulo: string; texto: string }[];
  lista?: { titulo: string; itens: string[] };
};

/** Entrada de veículos: o mesmo caminho, com o sensor e o comando de cada cliente. */
const cancela = (comando: string, sensor: string, fecha?: string): DesenhoDeFluxo => ({
  largo: { colunas: 3, linhas: 3 },
  alto: { colunas: 2, linhas: 5 },
  nos: [
    { id: "veiculo", tipo: "inicio", texto: "Veículo chega", largo: [0, 0], alto: [0.5, 0] },
    { id: "comando", texto: comando, largo: [1, 0], alto: [0.5, 1] },
    { id: "abre", texto: "Cancela abre", largo: [2, 0], alto: [0.5, 2] },
    { id: "sensor", tipo: "decisao", texto: sensor, largo: [2, 1], alto: [0.5, 3] },
    { id: "espera", texto: "Fica aberta", largo: [1, 1], alto: [0, 4] },
    { id: "fecha", tipo: "inicio", texto: "Cancela fecha", ...(fecha && { nota: fecha }), largo: [2, 2], alto: [1, 4] },
  ],
  setas: [
    ["veiculo", "comando"],
    ["comando", "abre"],
    ["abre", "sensor"],
    ["sensor", "espera", "Sim"],
    ["sensor", "fecha", "Não"],
  ],
  caminhos: [
    { nome: "Veículo já passou", nos: ["veiculo", "comando", "abre", "sensor", "fecha"] },
    { nome: "Veículo ainda está ali", nos: ["veiculo", "comando", "abre", "sensor", "espera"] },
  ],
});

const CONFERIDO = "Conferido em cada instalação";

export const SOFTWARE: Projeto[] = [
  {
    id: "inugg",
    nome: "INUGG",
    tipo: "Sistema de gestão de pessoas da Inumerável Soluções",
    utilidade: "Reúne ponto, NR-1, denúncias e indicadores. A empresa acompanha a jornada, cuida dos riscos e decide com dados.",
    fiz: "Sou o principal desenvolvedor. Faço o back-end, o front-end, o banco de dados e o servidor.",
    link: { href: "https://inugg.com.br", texto: "Abrir o site do INUGG" },
    fluxo: {
      largo: { colunas: 4, linhas: 3 },
      alto: { colunas: 2, linhas: 5 },
      nos: [
        { id: "secullum", tipo: "inicio", texto: "Secullum", nota: "Equipe e batidas", largo: [0, 0], alto: [0, 0] },
        { id: "ponto", texto: "Ponto", nota: "Faltas, atrasos e extras", largo: [1, 0], alto: [0, 1] },
        { id: "cartao", tipo: "inicio", texto: "Cartão de ponto", nota: "Assinatura digital", largo: [2, 0], alto: [0, 2] },
        { id: "nr1", tipo: "inicio", texto: "NR-1", nota: "Questionário por setor", largo: [0, 1], alto: [1, 0] },
        { id: "bi", texto: "BI", nota: "Cruza jornada e risco", largo: [2, 1], alto: [1, 1] },
        { id: "pdf", tipo: "inicio", texto: "Resumo em PDF", nota: "Todo mês por e-mail", largo: [3, 1], alto: [1, 2] },
        { id: "denuncia", tipo: "inicio", texto: "Denúncia anônima", largo: [0, 2], alto: [0, 3] },
        { id: "protocolo", texto: "Protocolo e senha", nota: "Para acompanhar", largo: [1, 2], alto: [1, 3] },
        { id: "conversa", tipo: "inicio", texto: "Conversa protegida", nota: "Com o responsável", largo: [2, 2], alto: [1, 4] },
      ],
      setas: [
        ["secullum", "ponto"],
        ["ponto", "cartao"],
        ["ponto", "bi"],
        ["nr1", "bi"],
        ["bi", "pdf"],
        ["denuncia", "protocolo"],
        ["protocolo", "conversa"],
      ],
      caminhos: [
        { nome: "Fechar o ponto", nos: ["secullum", "ponto", "cartao"] },
        { nome: "Cruzar jornada e risco", nos: ["nr1", "bi", "pdf"] },
        { nome: "Receber uma denúncia", nos: ["denuncia", "protocolo", "conversa"] },
      ],
    },
  },
  {
    id: "ingressoswap",
    nome: "IngressoSwap",
    tipo: "Compra e venda de ingressos entre pessoas",
    utilidade: "Quem não vai mais a um evento anuncia o ingresso. Quem quer ir encontra por evento, local e data, e compra.",
    fiz: "Desenvolvi em trio, como projeto final do curso técnico em Informática, em 2024.",
    tecnologias: ["Java", "PostgreSQL"],
    link: { href: "https://github.com/caiogomes0/IngressoSwap", texto: "Ver a documentação no GitHub" },
    fluxo: {
      largo: { colunas: 4, linhas: 2 },
      alto: { colunas: 2, linhas: 4 },
      nos: [
        { id: "vendedor", tipo: "inicio", texto: "Sobrou um ingresso", largo: [0, 0], alto: [0, 0] },
        { id: "anuncio", texto: "Anuncia", nota: "Evento e preço", largo: [1, 0], alto: [0, 1] },
        { id: "comprador", tipo: "inicio", texto: "Quer ir ao evento", largo: [0, 1], alto: [1, 0] },
        { id: "busca", texto: "Busca", nota: "Evento, local e data", largo: [1, 1], alto: [1, 1] },
        { id: "compra", texto: "Compra", largo: [2, 0.5], alto: [0.5, 2] },
        { id: "fim", tipo: "inicio", texto: "Ingresso com quem vai usar", largo: [3, 0.5], alto: [0.5, 3] },
      ],
      setas: [
        ["vendedor", "anuncio"],
        ["comprador", "busca"],
        ["anuncio", "compra"],
        ["busca", "compra"],
        ["compra", "fim"],
      ],
      caminhos: [
        { nome: "Quem vende", nos: ["vendedor", "anuncio", "compra", "fim"] },
        { nome: "Quem compra", nos: ["comprador", "busca", "compra", "fim"] },
      ],
    },
  },
  {
    id: "estoque",
    nome: "Controle de estoque",
    tipo: "Peças e materiais da Inumerável Soluções",
    utilidade: "Mostra quem pediu cada peça e para onde ela foi.",
    fiz: "Estruturei o controle, com solicitação e rastreabilidade de peças e materiais.",
    fluxo: {
      largo: { colunas: 3, linhas: 1 },
      alto: { colunas: 1, linhas: 3 },
      nos: [
        { id: "pedido", tipo: "inicio", texto: "Técnico pede a peça", largo: [0, 0], alto: [0, 0] },
        { id: "entrega", texto: "Estoque entrega", largo: [1, 0], alto: [0, 1] },
        { id: "registro", tipo: "inicio", texto: "Fica registrado", nota: "Quem pediu e para onde foi", largo: [2, 0], alto: [0, 2] },
      ],
      setas: [
        ["pedido", "entrega"],
        ["entrega", "registro"],
      ],
      caminhos: [{ nome: "Seguir um pedido", nos: ["pedido", "entrega", "registro"] }],
    },
  },
];

export const CAMPO: Projeto[] = [
  {
    id: "technipfmc",
    nome: "TechnipFMC",
    tipo: "Controle de acesso",
    utilidade: "Só entra quem o leitor facial reconhece. A porta trava sozinha e um alarme avisa se ela ficar aberta.",
    fiz: "Instalei leitores, eletroímãs, sensores e botoeiras de emergência, e testei cada ponto.",
    fotos: [
      { src: "/img/technip-caixa.jpg", alt: "Caixa hermética e fonte instaladas na parede, ao lado de uma porta gradeada" },
      { src: "/img/technip-leitor.jpg", alt: "Leitor facial e botoeira verde ligados por eletroduto metálico" },
      { src: "/img/technip-sensor.jpg", alt: "Sensor sonoro instalado em uma coluna, ao lado da placa de saída" },
    ],
    fluxo: {
      largo: { colunas: 4, linhas: 3 },
      alto: { colunas: 2, linhas: 6 },
      nos: [
        { id: "pessoa", tipo: "inicio", texto: "Pessoa chega à porta", largo: [0, 1], alto: [0.5, 0] },
        { id: "rosto", tipo: "decisao", texto: "Rosto reconhecido?", largo: [1, 1], alto: [0.5, 1] },
        { id: "travada", tipo: "inicio", texto: "Porta continua travada", largo: [1, 2], alto: [0, 2] },
        { id: "solta", texto: "Eletroímã solta", largo: [2, 1], alto: [1, 2] },
        { id: "abre", texto: "Porta abre", largo: [3, 1], alto: [1, 3] },
        { id: "botoeira", tipo: "inicio", texto: "Botoeira de emergência", largo: [3, 0], alto: [0, 3] },
        { id: "aberta", tipo: "decisao", texto: "Ficou aberta?", largo: [3, 2], alto: [1, 4] },
        { id: "alarme", tipo: "inicio", texto: "Alarme avisa", largo: [2, 2], alto: [1, 5] },
      ],
      setas: [
        ["pessoa", "rosto"],
        ["rosto", "solta", "Sim"],
        ["rosto", "travada", "Não"],
        ["solta", "abre"],
        ["botoeira", "abre"],
        ["abre", "aberta"],
        ["aberta", "alarme", "Sim"],
      ],
      caminhos: [
        { nome: "Rosto reconhecido", nos: ["pessoa", "rosto", "solta", "abre"] },
        { nome: "Rosto não reconhecido", nos: ["pessoa", "rosto", "travada"] },
        { nome: "Emergência", nos: ["botoeira", "abre"] },
        { nome: "Porta esquecida aberta", nos: ["abre", "aberta", "alarme"] },
      ],
    },
    blocos: [
      {
        titulo: "Em cada ponto de acesso",
        texto: "iDFace (externo), iDProx (interno), fechadura eletroímã Intelbras, sensor de porta aberta PA-110, botoeira de emergência e mola aérea.",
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
    utilidade: "As câmeras mostram o que acontece no local, para a empresa acompanhar e proteger pessoas e patrimônio.",
    fiz: "Liderei a instalação e coloquei câmeras dome Intelbras.",
    fotos: [
      { src: "/img/cftv-intelbras.jpg", alt: "Câmera dome Intelbras branca instalada no teto" },
      { src: "/img/cftv-luz.jpg", alt: "Câmera dome instalada no teto, ao lado de uma luminária redonda" },
      { src: "/img/cftv-teto.jpg", alt: "Câmera dome instalada no teto, vista de baixo" },
    ],
  },
  {
    id: "vibra",
    nome: "Vibra Energia",
    tipo: "Cancela GARD GT8 e automatizador de portão CAME",
    utilidade: "Controla a entrada e a saída de veículos sem ninguém abrir o portão com a mão.",
    fiz: "Instalei a cancela, o automatizador do portão, as fotocélulas de segurança e as botoeiras.",
    fotos: [
      { src: "/img/vibra-cancela.jpg", alt: "Cancela CAME com a haste erguida e o LED verde aceso" },
      { src: "/img/vibra-portao.jpg", alt: "Automatizador de portão CAME e quadro de comando instalados em uma grade verde" },
    ],
    fluxo: cancela("Botoeira aciona", "Algo na fotocélula?"),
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
    tipo: "Cancelas GARD GT4 da CAME",
    utilidade: "Libera a passagem por botoeira ou controle remoto e detecta o veículo que está na cancela.",
    fiz: "Instalei as cancelas, configurei o tempo de fechamento e testei tudo com o cliente.",
    fluxo: cancela("Botoeira ou controle remoto", "Veículo no laço?", "No tempo combinado"),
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
  { nome: "Front-end", itens: ["HTML", "CSS", "JavaScript", "TypeScript", "Vue.js", "UI e UX"], faco: "Crio as telas que as pessoas usam todo dia.", onde: ["inugg"] },
  { nome: "Back-end", itens: ["Java", "PHP"], faco: "Escrevo as regras de negócio e as integrações com APIs.", onde: ["inugg", "ingressoswap"] },
  { nome: "Banco de dados", itens: ["MySQL", "PostgreSQL"], faco: "Modelo as tabelas e escrevo as consultas.", onde: ["inugg", "ingressoswap"] },
  { nome: "Infraestrutura e versionamento", itens: ["Linux", "Administração de servidores", "Git"], faco: "Publico o sistema, cuido do servidor e controlo as versões do código.", onde: ["inugg"] },
  { nome: "Automação", itens: ["n8n", "Ferramentas de IA"], faco: "Passo para o computador as tarefas que se repetem.", onde: [] },
  { nome: "Controle de acesso e ponto", itens: ["Leitor facial", "Fechadura eletroímã", "Relógio de ponto"], faco: "Instalo o que decide quem entra e quem não entra.", onde: ["technipfmc"] },
  { nome: "Cancelas, CFTV e redes", itens: ["Cancelas", "Automatizador de portão", "Câmeras", "Cabeamento estruturado"], faco: "Automatizo entradas e instalo câmeras e a rede que liga tudo.", onde: ["vibra", "obramax", "cftv"] },
  { nome: "Liderança técnica", itens: ["Gestão de equipe", "Manutenção preventiva"], faco: "Organizo a equipe, as visitas e as manutenções.", onde: [] },
];

export const EMPRESAS = ["TechnipFMC", "Vibra Energia", "Obramax", "Tramontina", "Tupperware", "Norsk Hydro", "Terminal Rodoviário de Cargas (Duque de Caxias)", "Princesa Supermercados"] as const;

export const MARCAS = "Control iD, Telemática Sistemas Inteligentes, Topdata, ZKTeco e CAME";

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

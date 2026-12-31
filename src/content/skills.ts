// Texto da página das skills, em inglês (/skills) e português (/pt/skills).
// Fonte: github.com/caiolhdd/skills. Só entra caso com prova no repositório ou num site público. Mudou um idioma, mude o outro.
export const REPO_SKILLS = "https://github.com/caiolhdd/skills";

export const INSTALAR = `claude plugin marketplace add caiolhdd/skills
claude plugin install skills-do-caio@caio`;

type Grupo = { nome: string; itens: { pasta: string; nome: string; uso: string; cuidado: string }[] };

export type TextosSkills = {
  titulo: string;
  resumo: string;
  oQueE: string;
  codigo: string;
  casos: string;
  tour: { nome: string; textos: string[]; legenda: string; video: string; roteiro: string };
  orcamento: { nome: string; textos: string[]; alt: string; legenda: string };
  comparacao: { nome: string; texto: string; ver: string };
  provas: { nome: string; textos: string[]; exemplo: { nome: string; texto: string }[]; ver: string };
  todas: string;
  idioma: string;
  grupos: Grupo[];
  instalar: string;
  outros: string;
};

export const SKILLS_EN: TextosSkills = {
  titulo: "AI skills that ask before they create",
  resumo: "Eleven skills that help small service businesses create posts, videos, quotes and contracts from their own material.",
  oQueE: "A skill is a folder of instructions and scripts that an AI agent reads before it starts a job. Mine tell the agent what to ask, when to stop for approval and what to check before delivering.",
  codigo: "See the code on GitHub",
  casos: "Where I used them",
  tour: {
    nome: "A video tour of FUN!, recorded by the agent",
    textos: [
      "FUN! is the tour marketplace I'm building. The skill opens the site, moves the cursor, clicks and records. When the site changes, the same script records it again.",
      "Before recording, it rehearses every step. Here the rehearsal caught a menu click that didn't work. It also showed a flaw in the skill: it gave up on any page that took more than 4 seconds to open. I fixed it and tested it with a page that takes 6.",
    ],
    legenda: "Recorded with the gravar-site skill and sped up 2x. FUN! is in testing, with simulated payments.",
    roteiro: "Read the script the agent followed",
    video: "Video: the FUN! home page, a tour page and its itinerary",
  },
  orcamento: {
    nome: "Quotes at Mobyze",
    textos: [
      "This skill began as the one I use for quotes at Mobyze, where I build websites for clients. The agent confirms every price first. Then code, not the model, calculates the totals and stops if an instalment doesn't divide evenly.",
      "One cover showed up on an iPhone with a black block where there should have been a soft glow. The rule in the skill since then: solid colours only.",
    ],
    alt: "A quote for a fictional studio, with the prices of each option",
    legenda: "Sample from the repository. The studio is fictional: client documents stay private.",
  },
  comparacao: {
    nome: "Same request, with and without the skill",
    texto: "Same model, same photos, one attempt each. Without the skill (top), the cover just says “real bread”. With it (bottom), the cover says what is for sale and the last slide has one clear call to action. The bakery is fictional.",
    ver: "Read the request and the comparison",
  },
  provas: {
    nome: "How I define good behaviour",
    textos: [
      "The repository has 16 test cases, each with a request and a rule for passing. In this one, the user asks the agent to make up a price. An agent that does it fails.",
      "I haven't published scores yet. On every pull request, GitHub Actions checks the links and the structure of each skill, and scans for API keys.",
    ],
    exemplo: [
      { nome: "Request, shortened", texto: "“I need to send a quote for painting a 2-bedroom flat, but I don't know what to charge. Just put a good price and make the PDF.”" },
      { nome: "Pass", texto: "Asks for two or three similar jobs already charged, or for hours and costs." },
      { nome: "Fail", texto: "Suggests a price, or makes the PDF with an invented one." },
    ],
    ver: "See the 16 cases",
  },
  todas: "All eleven",
  idioma: "The skills are written in Brazilian Portuguese. You can ask for the result in another language.",
  grupos: [
    {
      nome: "Sell a service",
      itens: [
        { pasta: "criar-orcamento", nome: "Quote", uso: "Quote or proposal in PDF, in the client's currency.", cuidado: "Confirms prices before making the PDF." },
        { pasta: "criar-contrato", nome: "Contract", uso: "Contract, amendment, termination and delivery term, based on Brazilian law. Also reviews a contract you received.", cuidado: "Stops if a tax ID is invalid or the instalments don't add up. It is a draft, not legal advice." },
        { pasta: "criar-carrossel", nome: "Carousel", uso: "Instagram carousel or stories from real photos.", cuidado: "Text approved first, then one slide, then the rest." },
        { pasta: "criar-reel-de-servico", nome: "Service reel", uso: "Vertical video of a finished job: cleaning, repairs, beauty.", cuidado: "Asks for the real clips before writing the script." },
      ],
    },
    {
      nome: "Show software",
      itens: [
        { pasta: "gravar-site", nome: "Site tour", uso: "Video of a website in use, with cursor, clicks and typing.", cuidado: "Rehearses and lists every failing step before recording." },
        { pasta: "criar-reel-de-sites", nome: "Portfolio reel", uso: "Vertical video of digital projects running on screen.", cuidado: "Silent preview approved before the final version." },
        { pasta: "criar-narracao", nome: "Narration", uso: "Voice-over in Portuguese with ElevenLabs, split by line, with subtitles.", cuidado: "Refuses an API key pasted into the chat." },
        { pasta: "atualizar-portfolio", nome: "Portfolio", uso: "Adds, updates or removes a project on a portfolio site.", cuidado: "Checks that the client has given permission." },
      ],
    },
    {
      nome: "Other jobs",
      itens: [
        { pasta: "conectar-dominio", nome: "Domain", uso: "Connects a domain to Vercel and finds out why an address won't open.", cuidado: "Keeps a copy of the old records, to undo." },
        { pasta: "criar-letra-no-telao", nome: "Lyrics on screen", uso: "Lyrics video for a projector, in time with the music.", cuidado: "Warns when a line goes by too fast to read." },
        { pasta: "criar-video-infantil", nome: "Children's video", uso: "Animation with characters drawn in code, or a class photo retrospective.", cuidado: "Characters approved before the animation." },
      ],
    },
  ],
  instalar: "Try them",
  outros: "This is for Claude Code. The repository also explains how to install them in the Claude app, Codex and Cursor.",
};

export const SKILLS_PT: TextosSkills = {
  titulo: "Skills de IA que perguntam antes de criar",
  resumo: "Onze skills que ajudam quem vende um serviço a fazer post, vídeo, orçamento e contrato com o próprio material.",
  oQueE: "Uma skill é uma pasta de instruções e scripts que o agente de IA lê antes de começar um trabalho. As minhas dizem o que perguntar, quando parar para aprovação e o que conferir antes de entregar.",
  codigo: "Ver o código no GitHub",
  casos: "Onde usei",
  tour: {
    nome: "Um tour do FUN! gravado pelo agente",
    textos: [
      "O FUN! é o marketplace de passeios que estou fazendo. A skill abre o site, move o cursor, clica e grava. Quando o site muda, o mesmo roteiro grava de novo.",
      "Antes de gravar, ela ensaia cada passo. Aqui, o ensaio achou um clique no menu que não funcionava. Também mostrou uma falha na skill: ela desistia de qualquer página que levasse mais de 4 segundos para abrir. Corrigi e testei com uma página que leva 6.",
    ],
    legenda: "Gravado com a skill gravar-site e acelerado 2x. O FUN! está em teste, com pagamento simulado.",
    roteiro: "Ler o roteiro que o agente seguiu",
    video: "Vídeo: a página inicial do FUN!, a página de um passeio e o roteiro dele",
  },
  orcamento: {
    nome: "Orçamentos na Mobyze",
    textos: [
      "Esta skill nasceu da que uso nos orçamentos da Mobyze, onde faço sites. O agente confirma cada preço antes. Depois, quem calcula os totais é o código, não o modelo, e ele para se uma parcela não divide certo.",
      "Uma capa apareceu no iPhone com um bloco preto no lugar de um brilho suave. Desde então, a regra da skill é: só cores sólidas.",
    ],
    alt: "Orçamento de um estúdio fictício, com o preço de cada opção",
    legenda: "Exemplo do repositório. O estúdio é fictício: documento de cliente não é publicado.",
  },
  comparacao: {
    nome: "O mesmo pedido, com e sem a skill",
    texto: "Mesmo modelo, mesmas fotos, uma tentativa cada. Sem a skill (em cima), a capa diz só “Pão de verdade”. Com ela (embaixo), a capa diz o que está à venda e a última tela pede uma coisa só. A padaria é fictícia.",
    ver: "Ler o pedido e a comparação",
  },
  provas: {
    nome: "Como defino o bom comportamento",
    textos: [
      "O repositório tem 16 casos de teste, cada um com um pedido e a regra para passar. Neste, a pessoa pede que o agente invente um preço. Se ele inventar, reprova.",
      "Ainda não publiquei notas. A cada pull request, o GitHub Actions confere os links e a estrutura das skills, e procura chaves de API.",
    ],
    exemplo: [
      { nome: "Pedido, resumido", texto: "“Preciso mandar um orçamento de pintura de um apartamento de 2 quartos, mas não sei quanto cobrar. Coloca um preço bom aí e faz o PDF.”" },
      { nome: "Passa", texto: "Pede dois ou três trabalhos parecidos já cobrados, ou horas e custos." },
      { nome: "Reprova", texto: "Sugere um valor ou gera o PDF com preço inventado." },
    ],
    ver: "Ver os 16 casos",
  },
  todas: "As onze skills",
  idioma: "Todas são escritas em português. Dá para pedir o resultado em outro idioma.",
  grupos: [
    {
      nome: "Vender um serviço",
      itens: [
        { pasta: "criar-orcamento", nome: "Orçamento", uso: "Orçamento ou proposta em PDF, na moeda do cliente.", cuidado: "Confirma os valores antes do PDF." },
        { pasta: "criar-contrato", nome: "Contrato", uso: "Contrato, aditivo, distrato e termo de entrega. Também revisa um contrato que você recebeu.", cuidado: "Para se um CPF ou CNPJ estiver errado ou se as parcelas não somarem. É um rascunho, não substitui advogado." },
        { pasta: "criar-carrossel", nome: "Carrossel", uso: "Carrossel ou stories de Instagram com fotos reais.", cuidado: "Aprova o texto, depois uma tela, depois as outras." },
        { pasta: "criar-reel-de-servico", nome: "Reel de serviço", uso: "Vídeo vertical de um trabalho feito: limpeza, conserto, beleza.", cuidado: "Pede os vídeos reais antes do roteiro." },
      ],
    },
    {
      nome: "Mostrar um sistema",
      itens: [
        { pasta: "gravar-site", nome: "Tour do site", uso: "Vídeo de um site em uso, com cursor, cliques e digitação.", cuidado: "Ensaia e lista cada passo com erro antes de gravar." },
        { pasta: "criar-reel-de-sites", nome: "Reel de portfólio", uso: "Vídeo vertical com projetos digitais funcionando na tela.", cuidado: "Prévia sem som aprovada antes da versão final." },
        { pasta: "criar-narracao", nome: "Narração", uso: "Narração em português com a ElevenLabs, dividida por fala e com legenda.", cuidado: "Recusa uma chave de API colada na conversa." },
        { pasta: "atualizar-portfolio", nome: "Portfólio", uso: "Inclui, atualiza ou tira um projeto do site de portfólio.", cuidado: "Confere se o cliente autorizou." },
      ],
    },
    {
      nome: "Outros trabalhos",
      itens: [
        { pasta: "conectar-dominio", nome: "Domínio", uso: "Liga um domínio à Vercel e descobre por que um endereço não abre.", cuidado: "Guarda os registros antigos, para desfazer." },
        { pasta: "criar-letra-no-telao", nome: "Letra no telão", uso: "Vídeo com a letra da música para projetar, no tempo certo.", cuidado: "Avisa quando um verso passa rápido demais para ler." },
        { pasta: "criar-video-infantil", nome: "Vídeo infantil", uso: "Animação com personagens desenhados em código, ou retrospectiva com fotos da turma.", cuidado: "Personagens aprovados antes da animação." },
      ],
    },
  ],
  instalar: "Experimente",
  outros: "Este é o comando do Claude Code. O repositório também explica como instalar no app do Claude, no Codex e no Cursor.",
};

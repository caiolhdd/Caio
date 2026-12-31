// As histórias da página inicial. Fontes: site.ts, o README do FUN-, os sites no ar e o registro de sites entregues do SITE-MOBYZE.
// Cada uma abre pelo resultado; o texto conta como ele aconteceu.
import { type Par, p } from "@/content/idioma";

export type Cena = "retrato" | "solto" | "dias" | "ligacao" | "horas";

export const ABERTURA = {
  frase: p("I develop business software, connect it to existing tools, and train the teams who use it.", "Desenvolvo sistemas para empresas, integro as ferramentas já em uso e treino as equipes."),
  dados: p("Full stack developer\u00a0· TypeScript, React, PHP, PostgreSQL\u00a0· Rio de Janeiro (UTC-3) or remote\u00a0· Fluent English", "Desenvolvedor full stack\u00a0· TypeScript, React, PHP, PostgreSQL\u00a0· Rio de Janeiro (UTC-3) ou remoto\u00a0· Inglês fluente"),
  resumo: p("View summary", "Ver o resumo"),
  curriculo: p("Download CV", "CV em inglês"),
  pontos: p("Portrait of Caio Gomes, drawn with dots", "Retrato de Caio Gomes feito de pontos"),
} as const;

/** O essencial para quem tem um minuto. Cada resultado leva à parte da página que o comprova. */
export const RESUMO = {
  id: "resumo",
  titulo: p("One-minute summary", "Resumo em um minuto"),
  resultados: [
    { numero: p("3 hours", "3 horas"), texto: p("Approximate duration of the monthly financial close, which used to take 3 to 4 days.", "Duração aproximada do fechamento financeiro mensal, que exigia de 3 a 4 dias."), alvo: "financeiro" },
    { numero: p("30 minutes", "30 minutos"), texto: p("How often attendance records update automatically in INUGG, the people management system I develop.", "Intervalo em que os registros de ponto são atualizados automaticamente no INUGG, o sistema de gestão de pessoas que desenvolvo."), alvo: "inugg" },
    { numero: p("7 websites", "7 sites"), texto: p("Client projects published by Mobyze, my web studio.", "Projetos de clientes publicados pela Mobyze, meu estúdio de sites."), alvo: "clientes" },
    { numero: p("11 skills", "11 skills"), texto: p("Sets of instructions for artificial intelligence assistants, available on GitHub.", "Conjuntos de instruções para assistentes de inteligência artificial, disponíveis no GitHub."), alvo: "skills" },
  ],
  fatos: [
    { nome: p("Position sought", "Vaga procurada"), texto: p("Forward Deployed Engineer (rolling out systems alongside clients) or full stack developer", "Forward Deployed Engineer (implantação de sistemas junto a clientes) ou desenvolvimento full stack") },
    { nome: p("Current work", "Trabalho atual"), texto: p("Main developer of INUGG at Inumerável Soluções, where I have worked since March 2025", "Principal desenvolvedor do INUGG na Inumerável Soluções, onde trabalho desde março de 2025") },
    { nome: p("Location", "Local"), texto: p("Rio de Janeiro (UTC-3) or remote", "Rio de Janeiro (UTC-3) ou remoto") },
    { nome: p("Languages", "Idiomas"), texto: p("Native Portuguese and fluent English", "Português nativo e inglês fluente") },
    { nome: p("Education", "Formação"), texto: p("BSc in Computer Science, expected to graduate in 2029", "Bacharelado em Ciência da Computação, com conclusão prevista para 2029") },
  ],
  curriculo: { nome: p("CV", "Currículo"), texto: p("Download the PDF", "Baixar o PDF, em inglês") },
};

/** A primeira história: o fechamento financeiro da Inumerável Soluções. */
export const FINANCEIRO = {
  id: "financeiro",
  nome: p("Finance automation", "Automação do financeiro"),
  tecnologias: "PHP, TypeScript, React, PostgreSQL",
  cenas: [
    {
      cena: "dias",
      titulo: p("The monthly financial close took 3 to 4 days.", "O fechamento financeiro mensal exigia de 3 a 4 dias."),
      texto: p("At Inumerável Soluções, the company where I work, issuing bills, recording payments, and collecting were all done manually. Each dot represents one hour of that work, in 8-hour days.", "Na Inumerável Soluções, empresa em que trabalho, a emissão de boletos, o registro de pagamentos e as cobranças eram feitos manualmente. Cada ponto representa uma hora desse trabalho, em dias de 8 horas."),
    },
    {
      cena: "ligacao",
      titulo: p("I integrated the systems and automated those steps.", "Integrei os sistemas e automatizei essas etapas."),
      texto: p("The company's two management programs, Bling and GestãoClick, now exchange information with its own data. Issuing bills, recording payments, and collecting are automatic.", "Os dois programas de gestão da empresa, Bling e GestãoClick, passaram a trocar informações com os dados internos. A emissão de boletos, o registro de pagamentos e as cobranças são automáticos."),
    },
    {
      cena: "horas",
      titulo: p("Today, the same close takes about 3 hours.", "Hoje, o mesmo fechamento leva cerca de 3 horas."),
      texto: p("What used to take 3 to 4 working days is now completed in less than half a day.", "O que ocupava de 3 a 4 dias de trabalho agora é concluído em menos de meio dia."),
    },
  ] as { cena: Cena; titulo: Par; texto: Par }[],
  desenho: p("Drawing made of dots that follows the story: four days of work, the two connected systems, and the 3 hours of today", "Desenho feito de pontos que acompanha a história: quatro dias de trabalho, os dois sistemas conectados e as 3 horas de hoje"),
  /** O que vai escrito no desenho. */
  nomes: {
    dias: p("Day 1|Day 2|Day 3|Day 4", "1º dia|2º dia|3º dia|4º dia"),
    ligacao: p("Bling|GestãoClick|Company data", "Bling|GestãoClick|Dados da empresa"),
  },
};

export type Projeto = {
  id: string;
  nome: string;
  tipo: Par;
  resultado: Par;
  problema: Par;
  fiz: Par;
  hoje: Par;
  tecnologias: string[];
  href: string;
  cor: string;
  midia: { tipo: "video" | "imagem"; src: string; capa?: string; altura: number; largura: number; alt: Par };
};

export const PROJETOS = {
  titulo: p("Systems I developed and what they solve", "Sistemas que desenvolvi e o que eles resolvem"),
  abrir: p("Open the site", "Abrir o site"),
  tocar: p("Play the video", "Reproduzir o vídeo"),
  pausar: p("Pause the video", "Pausar o vídeo"),
  problema: p("Before", "Situação anterior"),
  fiz: p("Solution", "Solução"),
  hoje: p("Today", "Situação atual"),
  lista: [
    {
      id: "inugg",
      nome: "INUGG",
      tipo: p("A people management system. I am its main developer.", "Sistema de gestão de pessoas, do qual sou o principal desenvolvedor."),
      resultado: p("Attendance records updated automatically every 30 minutes", "Registros de ponto atualizados automaticamente a cada 30 minutos"),
      problema: p("Employee, schedule, and attendance data was kept in another program, by Secullum. Entering it again meant extra work.", "Os dados de funcionários, horários e ponto ficavam em outro programa, da Secullum. Cadastrá-los novamente exigia trabalho adicional."),
      fiz: p("I integrated the two systems, with a review step before any data is saved, and developed the calculation of absences, late arrivals, and overtime.", "Integrei os dois sistemas, com conferência antes da gravação dos dados, e desenvolvi o cálculo de faltas, atrasos e horas extras."),
      hoje: p("Timesheets are calculated and digitally signed, ready for payroll.", "A folha de ponto é calculada e assinada digitalmente, pronta para o pagamento dos salários."),
      tecnologias: ["PHP", "TypeScript", "React", "PostgreSQL"],
      href: "https://inugg.com.br",
      cor: "#d5dcff",
      midia: { tipo: "imagem", src: "/img/telas/inugg.webp", largura: 1440, altura: 900, alt: p("INUGG home page", "Página inicial do INUGG") },
    },
    {
      id: "fun",
      nome: "FUN! Turismo",
      tipo: p("A platform for tours and local guides, developed for a client of Mobyze, my web studio.", "Plataforma de passeios e guias locais, desenvolvida para um cliente da Mobyze, meu estúdio de sites."),
      resultado: p("Travelers, guides, agencies, and staff on one platform, each with separate access", "Viajantes, guias, agências e equipe em uma só plataforma, com acessos separados"),
      problema: p("Because four types of users share the same platform, a flaw could expose another person's booking.", "Como quatro tipos de usuário compartilham a mesma plataforma, uma falha poderia expor a reserva de outra pessoa."),
      fiz: p("I defined more than 130 rules that determine what each type of user can see and change. They apply on every screen.", "Defini mais de 130 regras que determinam o que cada tipo de usuário pode ver e alterar. Elas valem em todas as telas."),
      hoje: p("The site is available for testing, with simulated payments.", "O site está disponível para testes, com pagamentos simulados."),
      tecnologias: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
      href: "https://www.funp.com.br",
      cor: "#ffd9b8",
      midia: { tipo: "video", src: "/video/skills/gravar-site.mp4", capa: "/video/skills/gravar-site.jpg", largura: 1280, altura: 800, alt: p("Tour of FUN!, from the home page to a tour's itinerary", "Tour do FUN!, da página inicial ao roteiro de um passeio") },
    },
  ] satisfies Projeto[],
};

/** Clientes com contrato fechado e site no ar. As telas são as mesmas que o site da Mobyze já mostra. */
export const CLIENTES = {
  titulo: p("Seven client websites published", "Sete sites de clientes publicados"),
  texto: p("Designed, developed, and published by Mobyze, my web studio.", "Design, desenvolvimento e publicação pela Mobyze, meu estúdio de sites."),
  lista: [
    { id: "misawa", nome: "ACarlos Misawa", resultado: p("Seven books, each with a price and a buy button.", "Sete livros, cada um com preço e botão de compra."), href: "https://www.acarlosmisawa.com.br", alt: p("Website of the writer ACarlos Misawa, with his books fanned out", "Site do escritor ACarlos Misawa, com os livros em leque") },
    { id: "diana", nome: "Diana Araújo da Silva", resultado: p("Six purchase options, and book fair dates that can be saved to a calendar.", "Seis opções de compra e datas da Bienal que podem ser salvas no calendário."), href: "https://dianaraujodasilva.com.br", alt: p("Website of the writer Diana Araújo da Silva, with her book", "Site da escritora Diana Araújo da Silva, com o livro dela") },
    { id: "a-forja", nome: "Leandro Sulpino", resultado: p("The postal code fills in the address and shows shipping cost and time.", "O CEP preenche o endereço e informa o valor e o prazo do frete."), href: "https://www.rotadetransformacao.com.br", alt: p("Website of the book A Forja, with the book over sparks", "Site do livro A Forja, com o livro sobre faíscas") },
    { id: "caroline", nome: "Caroline Alaburda", resultado: p("Two books in one order, with a single shipping fee.", "Dois livros no mesmo pedido, com um único frete."), href: "https://www.carolinealaburda.com.br", alt: p("Offer with Caroline Alaburda's two books", "Combo com os dois livros de Caroline Alaburda") },
    { id: "vinicius", nome: "Vinícius Fernandes", resultado: p("Writing, book club, music, and speaking invitations in one place.", "Textos, clube do livro, música e convites para palestras em um só lugar."), href: "https://viniciusilva.com.br", alt: p("Shop on Vinícius Fernandes's website", "Lojinha do site de Vinícius Fernandes") },
    { id: "ela-sabe", nome: "Djorrane Diniz", resultado: p("A sample of the devotional's first day, available before purchase.", "Amostra do primeiro dia do devocional, disponível antes da compra."), href: "https://www.djorranediniz.com.br", alt: p("Website of the devotional Ela sabe quem é", "Site do devocional Ela sabe quem é") },
    { id: "no-passo", nome: "Helen Pires", resultado: p("Book presentation and payment by card or Pix, Brazil's instant transfer.", "Apresentação do livro e pagamento por Pix ou cartão."), href: "https://www.helenpires.com.br", alt: p("Purchase section of the book No Passo das Crianças", "Compra do livro No Passo das Crianças") },
  ] as { id: string; nome: string; resultado: Par; href: string; alt: Par }[],
};

/** O que um recrutador perguntaria, só com o que já está comprovado. */
export const RESPOSTAS = {
  titulo: p("Information for recruiters", "Informações para recrutadores"),
  lista: [
    { pergunta: p("What was your role in these projects?", "Qual foi a sua participação nos projetos?"), resposta: p("I am the main developer of INUGG, from the screens to the database and the server. At Mobyze, I am responsible for the design, development, and publication of the websites.", "Sou o principal desenvolvedor do INUGG, das telas ao banco de dados e ao servidor. Na Mobyze, sou responsável pelo design, pelo desenvolvimento e pela publicação dos sites.") },
    { pergunta: p("Do you have direct experience with clients?", "Você tem experiência direta com clientes?"), resposta: p("Yes. I have made technical visits to large industrial sites, rolled out systems, trained teams, and delivered sales presentations.", "Sim. Realizei visitas técnicas a grandes indústrias, implantei sistemas, treinei equipes e conduzi apresentações comerciais.") },
    { pergunta: p("What is in use, and what is still being tested?", "O que já está em uso e o que está em teste?"), resposta: p("The finance automation is in use, and the seven client websites are live. FUN! is being tested, with simulated payments.", "A automação do financeiro está em uso, e os sete sites de clientes estão publicados. A FUN! está em fase de testes, com pagamentos simulados.") },
    { pergunta: p("How do you use artificial intelligence at work?", "Como você utiliza inteligência artificial no trabalho?"), resposta: p("I program with the support of two AI assistants, Claude Code and Codex, and I make the final decisions. I rejected three versions of this site before this one. Two of my public projects are tested automatically after every change.", "Programo com o apoio de dois assistentes de IA, Claude Code e Codex, e tomo as decisões finais. Recusei três versões deste site antes desta. Dois dos meus projetos públicos são testados automaticamente a cada alteração.") },
    { pergunta: p("What have you developed with artificial intelligence?", "O que você já desenvolveu com inteligência artificial?"), resposta: p("Eleven sets of instructions, called skills, that guide AI assistants. The one for quotes, for example, asks for the price when it is missing, instead of inventing one. All of them are public on GitHub.", "Onze conjuntos de instruções, chamados skills, que orientam assistentes de IA. O de orçamentos, por exemplo, solicita o preço quando ele não foi informado, em vez de inventar um valor. Todos são públicos no GitHub.") },
    { pergunta: p("How much experience do you have?", "Qual é o seu tempo de experiência?"), resposta: p("I have worked at Inumerável Soluções since March 2025. I joined as an intern and am now the main developer of the company's system. I am studying Computer Science and expect to graduate in 2029.", "Trabalho na Inumerável Soluções desde março de 2025. Ingressei como estagiário e hoje sou o principal desenvolvedor do sistema da empresa. Curso Ciência da Computação, com conclusão prevista para 2029.") },
    { pergunta: p("What is your availability, and what role are you seeking?", "Qual é a sua disponibilidade e que vaga procura?"), resposta: p("I am based in Rio de Janeiro (UTC-3) and can also work remotely, in fluent English. I am seeking Forward Deployed Engineer, implementation, or full stack roles.", "Estou no Rio de Janeiro (UTC-3) e também posso trabalhar de forma remota, com inglês fluente. Procuro vagas de Forward Deployed Engineer, de implantação ou de desenvolvimento full stack.") },
  ] as { pergunta: Par; resposta: Par }[],
};

export const SKILLS_NA_CAPA = {
  titulo: p("AI that confirms the facts before creating", "IA que confirma as informações antes de criar"),
  texto: p("Example: a bakery requests an Instagram post. Compare the work of an AI assistant without and with one of the sets of instructions I developed, called skills.", "Exemplo: uma padaria solicita uma publicação para o Instagram. Compare o trabalho de um assistente de IA sem e com um dos conjuntos de instruções que desenvolvi, chamados skills."),
  depois: p("I developed eleven skills. They guide the assistant to request missing information before creating a post, a quote, or a contract. Some examples:", "Desenvolvi onze skills. Elas orientam o assistente a solicitar as informações que faltam antes de criar uma publicação, um orçamento ou um contrato. Alguns exemplos:"),
  todas: p("See all eleven skills", "Ver as onze skills"),
  destaque: ["criar-orcamento", "criar-narracao", "gravar-site"],
} as const;

export const CAMPO = {
  titulo: p("Equipment installed and tested on site", "Equipamentos instalados e testados em campo"),
  texto: p("In addition to developing software, I led the installation of security cameras, access control, and vehicle barriers, testing each point. I also made technical visits to large industrial sites and trained teams.", "Além de desenvolver sistemas, liderei instalações de câmeras de segurança, controle de acesso e cancelas, com teste de cada ponto. Também realizei visitas técnicas a grandes indústrias e treinei equipes."),
  anterior: p("Previous photo", "Foto anterior"),
  proxima: p("Next photo", "Próxima foto"),
  fotos: [
    { src: "/img/technip-leitor.jpg", onde: "TechnipFMC", texto: p("Face reader: the door opens only for registered people.", "Leitor facial: a porta é liberada somente para pessoas cadastradas."), alt: p("Face reader and exit button connected by metal conduit", "Leitor facial e botoeira de saída ligados por eletroduto metálico") },
    { src: "/img/vibra-cancela.jpg", luz: 1.25, onde: "Vibra Energia", texto: p("Vehicle barrier operated by a button.", "Cancela de veículos acionada por botão."), alt: p("CAME vehicle barrier with its arm raised and its lights on", "Cancela CAME com a haste erguida e as luzes acesas") },
    { src: "/img/technip-sensor.jpg", luz: 1.75, onde: "TechnipFMC", texto: p("Sensor that sounds an alert when the door is left open.", "Sensor que emite um aviso sonoro quando a porta permanece aberta."), alt: p("Sound sensor on a column, next to an exit sign", "Sensor sonoro instalado em uma coluna, ao lado da placa de saída") },
    { src: "/img/vibra-portao.jpg", onde: "Vibra Energia", texto: p("Automatic gate, with a sensor that protects people passing through.", "Portão automático, com sensor que protege quem está passando."), alt: p("CAME gate motor and control panel on a green fence", "Automatizador de portão CAME e quadro de comando em uma grade verde") },
    { src: "/img/cftv-intelbras.jpg", onde: p("CCTV", "Câmeras"), texto: p("Security camera installed on the ceiling.", "Câmera de segurança instalada no teto."), alt: p("White Intelbras dome camera on the ceiling", "Câmera dome Intelbras branca instalada no teto") },
    { src: "/img/technip-caixa.jpg", onde: "TechnipFMC", texto: p("Connections and power supply protected in a sealed box.", "Conexões e fonte de energia protegidas em uma caixa vedada."), alt: p("Sealed box and power supply on the wall, next to a barred door", "Caixa hermética e fonte na parede, ao lado de uma porta gradeada") },
  ] as { src: string; /** Clareia a foto escura, para as seis combinarem. */ luz?: number; onde: string | Par; texto: Par; alt: Par }[],
};

export const FIM = {
  titulo: p("Seeking a Forward Deployed Engineer position", "Busco uma vaga de Forward Deployed Engineer"),
  texto: p("This role combines software development with its rollout alongside the client. I am also interested in implementation and full stack positions, in Rio de Janeiro or remote.", "É o profissional que desenvolve o sistema e acompanha a implantação junto ao cliente. Também tenho interesse em vagas de implantação e de desenvolvimento full stack, no Rio de Janeiro ou de forma remota."),
  copiar: p("Copy e-mail", "Copiar e-mail"),
  copiado: p("E-mail copied", "E-mail copiado"),
} as const;

export const MENU = {
  buscar: p("Search", "Buscar"),
  buscarTudo: p("Search the site", "Buscar no site"),
  digite: p("A project, a skill, a section…", "Um projeto, uma skill, uma seção…"),
  nada: p("Nothing found. Try another word.", "Nada encontrado. Tente outra palavra."),
  menu: p("Menu", "Menu"),
  paginas: p("On this site", "Neste site"),
  contato: p("Contact", "Contato"),
  curriculo: p("CV", "Currículo"),
  pular: p("Skip to content", "Ir para o conteúdo"),
  fechar: p("Close", "Fechar"),
} as const;

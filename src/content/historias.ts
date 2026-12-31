// As histórias da página inicial. Fontes: site.ts, o README do FUN-, os sites no ar e o registro de sites entregues do SITE-MOBYZE.
// Cada uma abre pelo resultado; o texto conta como ele aconteceu.
import { type Par, p } from "@/content/idioma";

export type Cena = "retrato" | "dias" | "ligacao" | "horas";

export const ABERTURA = {
  frase: p("I build software, connect the systems around it, and train the people who use it.", "Programo sistemas, conecto as ferramentas e treino quem vai usar."),
  dados: p("Full stack developer · TypeScript, React, PHP, PostgreSQL · Rio de Janeiro (UTC-3) or remote · Fluent English", "Desenvolvedor full stack · TypeScript, React, PHP, PostgreSQL · Rio de Janeiro (UTC-3) ou remoto · Inglês fluente"),
  historia: p("Month-end close in 3 hours", "O mês fechado em 3 horas"),
  pontos: p("Portrait of Caio Gomes, drawn with dots that rearrange to illustrate the story", "Retrato de Caio Gomes feito de pontos, que se rearranjam para ilustrar a história"),
} as const;

/** A primeira história: o fechamento financeiro da Inumerável Soluções. */
export const FINANCEIRO = {
  id: "financeiro",
  nome: p("Finance automation", "Automação do financeiro"),
  tecnologias: "PHP, TypeScript, React, PostgreSQL",
  cenas: [
    {
      cena: "dias",
      titulo: p("Closing the month took 3 to 4 days.", "Fechar o mês levava de 3 a 4 dias."),
      texto: p("At Inumerável Soluções, where I work, payment slips, settlements, and collections were handled by hand. Each dot is one hour of that work, in 8-hour days.", "Na Inumerável Soluções, onde trabalho, boletos, baixas e cobranças eram feitos à mão. Cada bolinha é uma hora desse trabalho, em dias de 8 horas."),
    },
    {
      cena: "ligacao",
      titulo: p("I connected the systems and automated the work between them.", "Liguei os sistemas e automatizei o trabalho entre eles."),
      texto: p("Bling and GestãoClick, the company's two ERPs, now talk to its database. Issuing slips, recording payments, and collecting are automated.", "O Bling e o GestãoClick, os dois ERPs da empresa, agora conversam com o banco de dados dela. A emissão do boleto, a baixa e a cobrança são automáticas."),
    },
    {
      cena: "horas",
      titulo: p("Now the same close takes about 3 hours.", "Hoje, o mesmo fechamento leva cerca de 3 horas."),
      texto: p("The work that once filled 3 to 4 workdays now fits in less than half a day.", "O trabalho que ocupava de 3 a 4 dias agora cabe em menos de meio dia."),
    },
  ] as { cena: Cena; titulo: Par; texto: Par }[],
  /** O que vai escrito no desenho. */
  nomes: {
    dias: p("Day 1|Day 2|Day 3|Day 4", "1º dia|2º dia|3º dia|4º dia"),
    ligacao: p("Bling|GestãoClick|Company database", "Bling|GestãoClick|Banco da empresa"),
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
  titulo: p("What works now because I built it", "O que funciona hoje porque eu fiz"),
  abrir: p("Open the site", "Abrir o site"),
  problema: p("The problem", "O problema"),
  fiz: p("What I did", "O que fiz"),
  hoje: p("Today", "Hoje"),
  lista: [
    {
      id: "inugg",
      nome: "INUGG",
      tipo: p("People management system. I'm its main developer.", "Sistema de gestão de pessoas. Sou o principal desenvolvedor."),
      resultado: p("Clock-ins arrive on their own, every 30 minutes", "O ponto chega sozinho, a cada 30 minutos"),
      problema: p("Staff, schedules, and clock-ins were in another system, Secullum. Typing it all again was extra work.", "Funcionários, horários e batidas ficavam em outro sistema, o da Secullum. Cadastrar tudo de novo dava trabalho."),
      fiz: p("I connected the two, with a preview before anything is saved, and built the calculation of absences, delays, and overtime.", "Liguei os dois, com prévia antes de gravar, e fiz a apuração de faltas, atrasos e horas extras."),
      hoje: p("Timesheets come out calculated and digitally signed, ready for payroll.", "O cartão sai apurado e assinado digitalmente, pronto para a folha."),
      tecnologias: ["PHP", "TypeScript", "React", "PostgreSQL"],
      href: "https://inugg.com.br",
      cor: "#d5dcff",
      midia: { tipo: "imagem", src: "/img/telas/inugg.webp", largura: 1440, altura: 900, alt: p("INUGG home page", "Página inicial do INUGG") },
    },
    {
      id: "fun",
      nome: "FUN! Turismo",
      tipo: p("Marketplace for tours and local guides, built for a client of Mobyze, my web studio.", "Marketplace de passeios e guias locais, feito para um cliente da Mobyze, meu estúdio de sites."),
      resultado: p("One system for tourists, guides, agencies, and staff, each with their own access", "Um sistema só para viajante, guia, agência e equipe, cada um com o seu acesso"),
      problema: p("Four roles share one database, so an access mistake could expose someone else's booking.", "Quatro perfis usam o mesmo banco de dados. Um erro de acesso poderia mostrar a reserva de outra pessoa."),
      fiz: p("I put the access rules inside the database itself, so they hold on every screen: more than 130 of them, across 85 tables.", "Pus as regras de acesso dentro do próprio banco de dados, para valerem em qualquer tela: mais de 130, em 85 tabelas."),
      hoje: p("The site is online for testing, with simulated payments.", "O site está no ar para testes, com pagamentos simulados."),
      tecnologias: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
      href: "https://www.funp.com.br",
      cor: "#ffd9b8",
      midia: { tipo: "video", src: "/video/skills/gravar-site.mp4", capa: "/video/skills/gravar-site.jpg", largura: 1280, altura: 800, alt: p("Tour of FUN!, from the home page to a tour's itinerary", "Tour do FUN!, da página inicial ao roteiro de um passeio") },
    },
  ] satisfies Projeto[],
};

/** Clientes com contrato fechado e site no ar. As telas são as mesmas que o site da Mobyze já mostra. */
export const CLIENTES = {
  titulo: p("Seven client sites are live", "Sete sites de clientes estão no ar"),
  texto: p("I design, build, and publish each one at Mobyze, my web studio.", "Desenho, programo e publico cada um na Mobyze, meu estúdio de sites."),
  lista: [
    { id: "misawa", nome: "ACarlos Misawa", resultado: p("Seven books, each with a price and a buy button.", "Sete livros, cada um com preço e botão de compra."), href: "https://www.acarlosmisawa.com.br", alt: p("Website of the writer ACarlos Misawa, with his books fanned out", "Site do escritor ACarlos Misawa, com os livros em leque") },
    { id: "diana", nome: "Diana Araújo da Silva", resultado: p("Six ways to buy, and book fair dates that go to your calendar.", "Seis opções de compra, e as datas da Bienal vão para o seu calendário."), href: "https://dianaraujodasilva.com.br", alt: p("Website of the writer Diana Araújo da Silva, with her book", "Site da escritora Diana Araújo da Silva, com o livro dela") },
    { id: "a-forja", nome: "Leandro Sulpino", resultado: p("The postal code fills in the address and shows shipping cost and time.", "O CEP preenche o endereço e mostra o frete com o prazo."), href: "https://www.rotadetransformacao.com.br", alt: p("Website of the book A Forja, with the book over sparks", "Site do livro A Forja, com o livro sobre faíscas") },
    { id: "caroline", nome: "Caroline Alaburda", resultado: p("Two books in one cart, with one shipping fee.", "Dois livros no mesmo carrinho, com um frete só."), href: "https://www.carolinealaburda.com.br", alt: p("Offer with Caroline Alaburda's two books", "Combo com os dois livros de Caroline Alaburda") },
    { id: "vinicius", nome: "Vinícius Fernandes", resultado: p("Writing, a book club, music, and speaking invitations in one place.", "Textos, clube do livro, música e convites num lugar só."), href: "https://viniciusilva.com.br", alt: p("Shop on Vinícius Fernandes's website", "Lojinha do site de Vinícius Fernandes") },
    { id: "ela-sabe", nome: "Djorrane Diniz", resultado: p("A sample of the devotional's day 1, before buying.", "Uma amostra do dia 1 do devocional, antes de comprar."), href: "https://www.djorranediniz.com.br", alt: p("Website of the devotional Ela sabe quem é", "Site do devocional Ela sabe quem é") },
    { id: "no-passo", nome: "Helen Pires", resultado: p("From the book's story to a Pix or card checkout.", "Da história do livro ao pagamento por Pix ou cartão."), href: "https://www.helenpires.com.br", alt: p("Purchase section of the book No Passo das Crianças", "Compra do livro No Passo das Crianças") },
  ] as { id: string; nome: string; resultado: Par; href: string; alt: Par }[],
};

/** O que um recrutador perguntaria, só com o que já está comprovado. */
export const RESPOSTAS = {
  titulo: p("What I built, for whom, and what's live", "O que fiz, para quem e o que está no ar"),
  lista: [
    { pergunta: p("Which parts of the work were yours?", "Que partes do trabalho foram suas?"), resposta: p("I'm the main developer of INUGG: I work on its screens, rules, database, and server. At Mobyze, I design, build, and publish the clients' sites.", "Sou o principal desenvolvedor do INUGG: faço as telas, as regras e o banco de dados, e cuido do servidor. Na Mobyze, desenho, programo e publico os sites dos clientes.") },
    { pergunta: p("Have you worked directly with clients?", "Você já trabalhou direto com clientes?"), resposta: p("Yes. I've visited large industrial sites, rolled out systems, trained teams, and given sales presentations.", "Sim. Fiz visitas técnicas a grandes indústrias, implantei sistemas, treinei equipes e fiz apresentações comerciais.") },
    { pergunta: p("What is live, and what is still in testing?", "O que está no ar e o que ainda está em teste?"), resposta: p("The finance automation is in use, and the seven client sites are live. FUN! is in testing, with simulated payments.", "A automação do financeiro está em uso e os sete sites de clientes estão no ar. A FUN! está em teste, com pagamento simulado.") },
    { pergunta: p("How do you use AI when you code?", "Como você usa IA para programar?"), resposta: p("I write code with Claude Code and Codex, and I decide what stays: I rejected three versions of this site before this one. My public ESTOQUE and MOBYZE projects run automated tests on every push.", "Programo com Claude Code e Codex, e decido o que fica: recusei três versões deste site antes desta. Meus projetos públicos ESTOQUE e MOBYZE rodam testes automáticos a cada envio.") },
    { pergunta: p("What have you built with AI?", "O que você criou com IA?"), resposta: p("Eleven skills for AI agents, public on GitHub. The quoting one stops and asks when the price is missing, instead of making one up. Others cover contracts, carousels, narration, and video.", "Onze skills para agentes de IA, abertas no GitHub. A de orçamento para e pergunta quando falta o preço, em vez de inventar um. Há também de contrato, carrossel, narração e vídeo.") },
    { pergunta: p("How long have you worked in software?", "Há quanto tempo você trabalha com software?"), resposta: p("At Inumerável Soluções since March 2025. I started as an intern and am now the main developer of the company's system. I'm also studying Computer Science, to finish in 2029.", "Na Inumerável Soluções, desde março de 2025. Entrei como estagiário e hoje sou o principal desenvolvedor do sistema da empresa. Também curso Ciência da Computação, com previsão de concluir em 2029.") },
    { pergunta: p("Where can you work, and what role are you seeking?", "Onde você pode trabalhar e qual vaga procura?"), resposta: p("In Rio de Janeiro or remotely, on UTC-3, in fluent English or native Portuguese. I'm looking for Forward Deployed Engineer, implementation, or full stack roles.", "No Rio de Janeiro ou remoto, no fuso UTC-3, em inglês fluente ou português nativo. Procuro vagas de Forward Deployed Engineer, implantação ou full stack.") },
  ] as { pergunta: Par; resposta: Par }[],
};

export const SKILLS_NA_CAPA = {
  titulo: p("I made AI ask before it makes things up", "Fiz a IA perguntar antes de inventar"),
  texto: p("A bakery wants an Instagram carousel. An AI agent makes it once by itself and once with a skill I wrote. Switch between them.", "Uma padaria quer um carrossel para o Instagram. Um agente de IA faz uma vez sozinho e outra com uma skill que escrevi. Troque para comparar."),
  depois: p("I wrote eleven of these skills. They make an agent ask for what is missing before it creates a post, a quote, or a contract. Each one has a story:", "Escrevi onze dessas skills. Elas fazem o agente perguntar o que falta antes de criar um post, um orçamento ou um contrato. Cada uma tem uma história:"),
  todas: p("Read all 11 stories", "Leia as 11 histórias"),
  destaque: ["criar-orcamento", "criar-narracao", "gravar-site"],
} as const;

export const CAMPO = {
  titulo: p("Doors, gates, and cameras I left working", "Portas, cancelas e câmeras que deixei funcionando"),
  texto: p("I have rolled out systems, trained teams, and visited large industrial sites. I also led CCTV, access control, and vehicle barrier installations, and tested each point.", "Já implantei sistemas, treinei equipes e visitei grandes indústrias. Também liderei instalações de câmeras, controle de acesso e cancelas, e testei cada ponto."),
  anterior: p("Previous photo", "Foto anterior"),
  proxima: p("Next photo", "Próxima foto"),
  fotos: [
    { src: "/img/technip-leitor.jpg", onde: "TechnipFMC", texto: p("The door opens only for a face it recognises.", "A porta abre só para o rosto que reconhece."), alt: p("Face reader and green button connected by metal conduit", "Leitor facial e botoeira verde ligados por eletroduto metálico") },
    { src: "/img/vibra-cancela.jpg", onde: "Vibra Energia", texto: p("The barrier opens with a button.", "A cancela abre pela botoeira."), alt: p("CAME vehicle barrier with its arm raised and the green LED on", "Cancela CAME com a haste erguida e o LED verde aceso") },
    { src: "/img/technip-sensor.jpg", onde: "TechnipFMC", texto: p("If the door stays open, this sensor warns.", "Se a porta ficar aberta, este sensor avisa."), alt: p("Sound sensor on a column, next to an exit sign", "Sensor sonoro instalado em uma coluna, ao lado da placa de saída") },
    { src: "/img/vibra-portao.jpg", onde: "Vibra Energia", texto: p("The gate opens by itself, and a photocell protects whoever is passing.", "O portão abre sozinho, e a fotocélula protege quem está passando."), alt: p("CAME gate motor and control panel on a green fence", "Automatizador de portão CAME e quadro de comando em uma grade verde") },
    { src: "/img/cftv-intelbras.jpg", onde: p("CCTV", "Câmeras"), texto: p("Dome camera installed on the ceiling.", "Câmera dome instalada no teto."), alt: p("White Intelbras dome camera on the ceiling", "Câmera dome Intelbras branca instalada no teto") },
    { src: "/img/technip-caixa.jpg", onde: "TechnipFMC", texto: p("Connections and power supply, protected in a sealed box.", "Conexões e fonte, protegidas numa caixa hermética."), alt: p("Sealed box and power supply on the wall, next to a barred door", "Caixa hermética e fonte na parede, ao lado de uma porta gradeada") },
  ] as { src: string; onde: string | Par; texto: Par; alt: Par }[],
};

export const FIM = {
  titulo: p("Looking for Forward Deployed Engineer roles", "Busco vagas de Forward Deployed Engineer"),
  texto: p("Also implementation and full stack work close to the client: understanding the problem, building the system, and staying until it runs. Rio de Janeiro (UTC-3) or remote, in fluent English.", "Também implantação e full stack perto do cliente: entender o problema, fazer o sistema e ficar até ele funcionar. Rio de Janeiro (UTC-3) ou remoto, com inglês fluente."),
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

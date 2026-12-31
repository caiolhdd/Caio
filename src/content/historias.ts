// As histórias da página inicial. Fontes: site.ts, o README do FUN-, os sites no ar e o registro de sites entregues do SITE-MOBYZE.
// Cada uma abre pelo resultado; o texto conta como ele aconteceu.
import { type Par, p } from "@/content/idioma";

export type Cena = "retrato" | "dias" | "ligacao" | "horas";

export const ABERTURA = {
  frase: p("I turn manual work into software: I build it, roll it out and train the people who use it.", "Transformo trabalho manual em sistema: programo, implanto e treino quem vai usar."),
  dados: p("Full stack developer in Rio de Janeiro (UTC-3) or remote. Fluent English.", "Desenvolvedor full stack no Rio de Janeiro ou remoto. Inglês fluente."),
  historia: p("How days became 3 hours", "Como dias viraram 3 horas"),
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
      texto: p("At Inumerável Soluções, where I work, payment slips, settlements and collections were done by hand. Each dot is an hour of that work, in 8-hour days.", "Na Inumerável Soluções, onde trabalho, boletos, baixas e cobranças eram feitos à mão. Cada bolinha é uma hora desse trabalho, em dias de 8 horas."),
    },
    {
      cena: "ligacao",
      titulo: p("I connected the systems and automated the work between them.", "Liguei os sistemas e automatizei o trabalho entre eles."),
      texto: p("Bling and GestãoClick now talk to the company database. Issuing slips, recording payments and collecting are automated.", "O Bling e o GestãoClick agora conversam com o banco de dados da empresa. A emissão do boleto, a baixa e a cobrança são automáticas."),
    },
    {
      cena: "horas",
      titulo: p("Now it takes about 3 hours.", "Hoje leva cerca de 3 horas."),
      texto: p("The same month-end close, in less than half a working day.", "O mesmo fechamento, em menos de meio dia de trabalho."),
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
      tipo: p("People management system. I'm the main developer.", "Sistema de gestão de pessoas. Sou o principal desenvolvedor."),
      resultado: p("Clock-ins arrive by themselves, every 30 minutes", "O ponto chega sozinho, a cada 30 minutos"),
      problema: p("Employees, schedules and clock-ins were in another system, Secullum. Typing it all again was extra work.", "Funcionários, horários e batidas ficavam em outro sistema, o da Secullum. Cadastrar tudo de novo dava trabalho."),
      fiz: p("I connected the two, with a preview before anything is saved, and built the calculation of absences, delays and overtime.", "Liguei os dois, com prévia antes de gravar, e fiz a apuração de faltas, atrasos e horas extras."),
      hoje: p("The timesheet comes out calculated and signed, ready for payroll.", "O cartão sai apurado e assinado, pronto para a folha."),
      tecnologias: ["PHP", "TypeScript", "React", "PostgreSQL"],
      href: "https://inugg.com.br",
      cor: "#d5dcff",
      midia: { tipo: "imagem", src: "/img/telas/inugg.webp", largura: 1440, altura: 900, alt: p("INUGG home page", "Página inicial do INUGG") },
    },
    {
      id: "fun",
      nome: "FUN! Turismo",
      tipo: p("Marketplace for tours and local guides, a client of Mobyze, my web studio.", "Marketplace de passeios e guias locais, cliente da Mobyze, meu estúdio de sites."),
      resultado: p("Traveller, guide, agency and staff in one system, each seeing only their own data", "Viajante, guia, agência e equipe num sistema só, cada um vendo apenas o que é seu"),
      problema: p("With everyone in the same database, a mistake on one screen could show someone else's booking.", "Com todos no mesmo banco de dados, um erro numa tela poderia mostrar a reserva de outra pessoa."),
      fiz: p("I put the access rules inside the database itself: more than 180 of them, across 85 tables.", "Pus as regras de acesso dentro do próprio banco: mais de 180, em 85 tabelas."),
      hoje: p("The site is online for testing, with simulated payments.", "O site está no ar em teste, com pagamento simulado."),
      tecnologias: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
      href: "https://www.funp.com.br",
      cor: "#ffd9b8",
      midia: { tipo: "video", src: "/video/skills/gravar-site.mp4", capa: "/video/skills/gravar-site.jpg", largura: 1280, altura: 800, alt: p("Tour of FUN!, from the home page to a tour's itinerary", "Tour do FUN!, da página inicial ao roteiro de um passeio") },
    },
  ] satisfies Projeto[],
};

/** Clientes com contrato fechado e site no ar. As telas são as mesmas que o site da Mobyze já mostra. */
export const CLIENTES = {
  titulo: p("Seven more clients, seven sites live", "Mais sete clientes, sete sites no ar"),
  texto: p("At Mobyze, my studio, I design, build and publish each one.", "Na Mobyze, meu estúdio, desenho, programo e publico cada um."),
  lista: [
    { id: "misawa", nome: "ACarlos Misawa", resultado: p("Seven books, each with its price and a buy button", "Sete livros, cada um com preço e botão de compra"), href: "https://www.acarlosmisawa.com.br", alt: p("Website of the writer ACarlos Misawa, with his books fanned out", "Site do escritor ACarlos Misawa, com os livros em leque") },
    { id: "diana", nome: "Diana Araújo da Silva", resultado: p("Six ways to buy the book, and book fair dates that go to your calendar", "Seis opções de compra e as datas da Bienal direto no calendário"), href: "https://dianaraujodasilva.com.br", alt: p("Website of the writer Diana Araújo da Silva, with her book", "Site da escritora Diana Araújo da Silva, com o livro dela") },
    { id: "a-forja", nome: "Leandro Sulpino", resultado: p("The postcode fills in the address and shows shipping cost and time", "O CEP preenche o endereço e mostra o frete com o prazo"), href: "https://www.rotadetransformacao.com.br", alt: p("Website of the book A Forja, with the book over sparks", "Site do livro A Forja, com o livro sobre faíscas") },
    { id: "caroline", nome: "Caroline Alaburda", resultado: p("Two books in one cart, with a single shipping fee", "Dois livros no mesmo carrinho, com um frete só"), href: "https://www.carolinealaburda.com.br", alt: p("Offer with Caroline Alaburda's two books", "Combo com os dois livros de Caroline Alaburda") },
    { id: "vinicius", nome: "Vinícius Fernandes", resultado: p("Writing, book club, music and invitations at one address", "Textos, clube do livro, música e convites num endereço só"), href: "https://viniciusilva.com.br", alt: p("Shop on Vinícius Fernandes's website", "Lojinha do site de Vinícius Fernandes") },
    { id: "ela-sabe", nome: "Djorrane Diniz", resultado: p("Readers try day one of the devotional before they buy", "A leitora lê o primeiro dia do devocional antes de comprar"), href: "https://www.djorranediniz.com.br", alt: p("Website of the devotional Ela sabe quem é", "Site do devocional Ela sabe quem é") },
    { id: "no-passo", nome: "Helen Pires", resultado: p("From meeting the book to paying for it, on one page", "De conhecer o livro a pagar, numa página só"), href: "https://www.helenpires.com.br", alt: p("Purchase section of the book No Passo das Crianças", "Compra do livro No Passo das Crianças") },
  ] as { id: string; nome: string; resultado: Par; href: string; alt: Par }[],
};

/** O que um recrutador perguntaria, só com o que já está comprovado. */
export const RESPOSTAS = {
  titulo: p("What a recruiter would ask me", "O que um recrutador me perguntaria"),
  lista: [
    { pergunta: p("Which part of the work was yours?", "Qual parte do trabalho foi sua?"), resposta: p("At INUGG I'm the main developer: interface, business rules, database and server. At Mobyze I design, build and publish the clients' sites.", "No INUGG, sou o principal desenvolvedor: telas, regras, banco de dados e servidor. Na Mobyze, desenho, programo e publico os sites dos clientes.") },
    { pergunta: p("Have you worked face to face with clients?", "Você já trabalhou dentro do cliente?"), resposta: p("Yes. I visited large industrial sites, rolled out systems, trained the teams and gave sales presentations.", "Sim. Fiz visitas técnicas em grandes indústrias, implantei sistemas, treinei as equipes e fiz apresentações comerciais.") },
    { pergunta: p("What is in use, and what is still a test?", "O que está em uso e o que ainda é teste?"), resposta: p("The finance automation is in use and the seven client sites are live. FUN! is still in testing, with simulated payments.", "A automação do financeiro está em uso e os sete sites de clientes estão no ar. A FUN! ainda está em teste, com pagamento simulado.") },
    { pergunta: p("What have you done with AI?", "O que você já fez com IA?"), resposta: p("Eleven skills for AI agents, open on GitHub, with 16 test cases. The quoting one stops when the price is missing instead of making one up.", "Onze skills para agentes de IA, abertas no GitHub, com 16 casos de teste. A de orçamento para quando falta o preço, em vez de inventar um.") },
    { pergunta: p("How long have you been doing this?", "Há quanto tempo você trabalha com isso?"), resposta: p("At Inumerável Soluções since March 2025. I joined as an intern and today I'm the main developer of the company's system. I finish my Computer Science degree in 2029.", "Na Inumerável Soluções, desde março de 2025. Entrei como estagiário e hoje sou o principal desenvolvedor do sistema da empresa. Termino Ciência da Computação em 2029.") },
    { pergunta: p("Where can you work, and in which language?", "Onde você pode trabalhar e em que idioma?"), resposta: p("In Rio de Janeiro or remotely, on UTC-3. I speak fluent English.", "No Rio de Janeiro ou remoto, no fuso UTC-3. Falo inglês fluente.") },
  ] as { pergunta: Par; resposta: Par }[],
};

export const SKILLS_NA_CAPA = {
  titulo: p("I made AI ask before it makes things up", "Fiz a IA perguntar antes de inventar"),
  texto: p("A bakery wants an Instagram carousel. An AI agent makes it once by itself and once with a skill I wrote. Switch between them.", "Uma padaria quer um carrossel para o Instagram. Um agente de IA faz uma vez sozinho e outra com uma skill que escrevi. Troque para comparar."),
  depois: p("I wrote eleven of these skills. They make an agent ask for what is missing before it creates a post, a quote or a contract. Each one has a story:", "Escrevi onze dessas skills. Elas fazem o agente perguntar o que falta antes de criar um post, um orçamento ou um contrato. Cada uma tem uma história:"),
  todas: p("Read the eleven stories", "Ler as onze histórias"),
  destaque: ["criar-orcamento", "criar-narracao", "gravar-site"],
} as const;

export const CAMPO = {
  titulo: p("Doors, gates and cameras I left working", "Portas, cancelas e câmeras que deixei funcionando"),
  texto: p("I have rolled out systems, trained teams and visited large industrial sites. I also led CCTV, access control and vehicle barrier installations, and tested each point.", "Já implantei sistemas, treinei equipes e visitei grandes indústrias. Também liderei instalações de câmeras, controle de acesso e cancelas, e testei cada ponto."),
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
  titulo: p("Got a problem like these?", "Tem um problema parecido?"),
  texto: p("I'm looking for work close to the client: understanding the problem, building the system and staying until it runs.", "Procuro trabalho perto do cliente: entender o problema, fazer o sistema e ficar até ele funcionar."),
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

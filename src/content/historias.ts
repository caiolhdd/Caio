// As histórias da página inicial. Fontes: site.ts, o README do FUN- e os sites no ar.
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
      texto: p("Bling and GestãoClick now talk to the company database. Slips are issued, payments are recorded and collections go out without anyone doing them one by one.", "O Bling e o GestãoClick agora conversam com o banco de dados da empresa. O boleto sai, o pagamento é baixado e a cobrança é feita sem ninguém repetir um por um."),
    },
    {
      cena: "horas",
      titulo: p("Now it takes about 3 hours.", "Hoje leva cerca de 3 horas."),
      texto: p("Same company, same month-end close. The days that went into it are free for other work.", "A mesma empresa, o mesmo fechamento. Os dias que ele tomava ficaram livres para outro trabalho."),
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
      id: "mobyze",
      nome: "Diana Araújo da Silva",
      tipo: p("Client of Mobyze, my web studio.", "Cliente da Mobyze, meu estúdio de sites."),
      resultado: p("One address to meet the author and buy her book", "Um endereço só para conhecer a autora e comprar o livro"),
      problema: p("Diana is a writer and a psychoanalyst, and her book is sold in several stores. Readers needed one place for all of it.", "Diana é escritora e psicanalista, e o livro está à venda em várias lojas. Faltava um lugar que juntasse tudo."),
      fiz: p("I designed, built and published the website, for phones and computers.", "Desenhei, programei e publiquei o site, para celular e computador."),
      hoje: p("It is live on her own domain, with six ways to buy the book on the first screen.", "Está no ar, no domínio dela, com seis opções de compra do livro logo na primeira tela."),
      tecnologias: ["React", "TanStack Start"],
      href: "https://dianaraujodasilva.com.br",
      cor: "#ffd0de",
      midia: { tipo: "imagem", src: "/img/telas/diana.webp", largura: 1440, altura: 853, alt: p("Home page of Diana Araújo da Silva's website", "Página inicial do site de Diana Araújo da Silva") },
    },
    {
      id: "fun",
      nome: "FUN! Turismo",
      tipo: p("Marketplace for tours and local guides.", "Marketplace de passeios e guias locais."),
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

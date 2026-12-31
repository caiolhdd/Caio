// As histórias da página inicial. Fontes: site.ts, o README do ESTOQUE e o do FUN-.
// Roteiro de cada uma: cena, pista, teste e resposta.
import { type Par, p } from "@/content/idioma";

export type Cena = "retrato" | "vinte" | "cinco" | "trava" | "zero";

export const ABERTURA = {
  frase: p("I build the system, roll it out at the client and train the people who will use it.", "Programo o sistema, implanto no cliente e treino quem vai usar."),
  dados: p("Full stack developer in Rio de Janeiro (UTC-3) or remote. Fluent English.", "Desenvolvedor full stack no Rio de Janeiro ou remoto. Inglês fluente."),
  historia: p("Start with a real bug", "Comece por um erro real"),
  pontos: p("Portrait of Caio Gomes, drawn with dots that rearrange to illustrate the story", "Retrato de Caio Gomes feito de pontos, que se rearranjam para ilustrar a história"),
} as const;

export const ARMAZEM: { cena: Cena; titulo: Par; texto: Par }[] = [
  {
    cena: "vinte",
    titulo: p("Twenty withdrawal requests arrive at once. There are five units in stock.", "Vinte retiradas chegam no mesmo instante. Há cinco unidades no estoque."),
    texto: p("It is a test I wrote for Armazém, my open source inventory system in Java.", "É um teste que escrevi para o Armazém, meu sistema de estoque em Java, com código aberto."),
  },
  {
    cena: "cinco",
    titulo: p("The system said yes to all twenty.", "O sistema disse sim para as vinte."),
    texto: p("The clue was in the reading: they all saw the same balance, 5, and none of them knew about the others.", "A pista estava na leitura: todas viram o mesmo saldo, 5, e nenhuma sabia das outras."),
  },
  {
    cena: "trava",
    titulo: p("So I made them wait their turn.", "Então fiz cada uma esperar a sua vez."),
    texto: p("A withdrawal now locks the product's row in the database. The next one reads the balance only after the previous one finishes.", "Agora a retirada trava a linha do produto no banco. A seguinte só lê o saldo depois que a anterior termina."),
  },
  {
    cena: "zero",
    titulo: p("Five succeeded. The balance ended at zero.", "Cinco passaram. O saldo terminou em zero."),
    texto: p("The test runs against a real PostgreSQL database and stays in the project, so the bug can't come back unnoticed.", "O teste roda num PostgreSQL de verdade e continua no projeto, para o erro não voltar sem ninguém ver."),
  },
];

export const TRAVA = {
  nome: p("Lock the row", "Travar a linha"),
  com: p("5 accepted, 15 refused", "5 aceitas, 15 recusadas"),
  sem: p("20 accepted, for only 5 units", "20 aceitas, para só 5 unidades"),
  codigo: p("Read the test on GitHub", "Ler o teste no GitHub"),
  teste: "https://github.com/caiolhdd/ESTOQUE/blob/main/src/test/java/br/com/estoque/adapter/EstoquePostgresIntegrationTest.java#L100",
  tecnologias: "Java 17, Spring Boot, PostgreSQL, Testcontainers",
} as const;

export type Projeto = {
  id: string;
  nome: string | Par;
  tipo: Par;
  problema: Par;
  fiz: Par;
  resultado: Par;
  tecnologias: string[];
  href?: string;
  cor: string;
  midia: { tipo: "video"; src: string; capa: string; alt: Par } | { tipo: "imagem"; src: string; alt: Par } | { tipo: "tempo"; antes: Par; depois: Par; nota: Par };
};

export const PROJETOS = {
  titulo: p("Four problems I took on", "Quatro problemas que assumi"),
  abrir: p("Open the site", "Abrir o site"),
  lista: [
    {
      id: "financeiro",
      nome: p("Finance automation", "Automação do financeiro"),
      tipo: p("Inumerável Soluções, the company I work for", "Inumerável Soluções, a empresa em que trabalho"),
      problema: p("Every month, closing the books took 3 to 4 days.", "Todo mês, fechar o financeiro levava de 3 a 4 dias."),
      fiz: p("Issuing payment slips, recording what was paid and collecting what wasn't: all by hand, across two ERPs, Bling and GestãoClick. I connected both to the company database and automated the three steps.", "Emitir boleto, dar baixa no que foi pago e cobrar o que não foi: tudo à mão, em dois ERPs, o Bling e o GestãoClick. Liguei os dois ao banco de dados da empresa e automatizei as três etapas."),
      resultado: p("The company now closes the same month in about 3 hours.", "Hoje a empresa fecha o mesmo mês em cerca de 3 horas."),
      tecnologias: ["PHP", "TypeScript", "React", "PostgreSQL"],
      cor: "#cdebd8",
      midia: {
        tipo: "tempo",
        antes: p("Before: 3 to 4 days", "Antes: de 3 a 4 dias"),
        depois: p("Now: 3 hours", "Agora: 3 horas"),
        nota: p("Each dot is one hour of work, counting 8 hours a day. The lighter dots are the fourth day.", "Cada ponto é uma hora de trabalho, contando 8 horas por dia. Os mais claros são o quarto dia."),
      },
    },
    {
      id: "fun",
      nome: "FUN! Turismo",
      tipo: p("Marketplace for tours and local guides, in testing with simulated payments", "Marketplace de passeios e guias locais, em teste e com pagamento simulado"),
      problema: p("Four kinds of people in one system, and none may see what belongs to another.", "Quatro tipos de pessoa num sistema só, e ninguém pode ver o que é do outro."),
      fiz: p("Travellers, guides, agencies and staff share the same database. I put the access rules inside PostgreSQL: 85 tables and more than 180 policies.", "Viajantes, guias, agências e equipe usam o mesmo banco. Pus as regras de acesso dentro do PostgreSQL: 85 tabelas e mais de 180 políticas."),
      resultado: p("A mistake on a screen doesn't open someone else's data. And two requests can't change the same booking at once, because the row is locked.", "Um erro numa tela não abre os dados de outra pessoa. E dois pedidos não mudam a mesma reserva ao mesmo tempo, porque a linha fica travada."),
      tecnologias: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
      href: "https://www.funp.com.br",
      cor: "#ffd9b8",
      midia: { tipo: "video", src: "/video/skills/gravar-site.mp4", capa: "/video/skills/gravar-site.jpg", alt: p("Tour of FUN!, from the home page to a tour's itinerary", "Tour do FUN!, da página inicial ao roteiro de um passeio") },
    },
    {
      id: "inugg",
      nome: "INUGG",
      tipo: p("People management system, where I'm the main developer", "Sistema de gestão de pessoas, em que sou o principal desenvolvedor"),
      problema: p("The clock-ins were in another system, and nobody wanted to type everything again.", "As batidas de ponto estavam em outro sistema, e recadastrar tudo dava trabalho."),
      fiz: p("I connected INUGG to the Secullum API, with a preview before anything is saved. I also built the working-time engine, the employee and manager portals and the anonymous reporting channel.", "Integrei o INUGG à API da Secullum, com prévia antes de gravar. Também fiz a apuração da jornada, os portais do funcionário e do gestor e o canal de denúncias."),
      resultado: p("Employees, schedules and clock-ins update by themselves every 30 minutes. The timesheet comes out calculated and signed, ready for payroll.", "Funcionários, horários e batidas se atualizam sozinhos a cada 30 minutos. O cartão sai apurado e assinado, pronto para a folha."),
      tecnologias: ["PHP", "TypeScript", "React", "PostgreSQL"],
      href: "https://inugg.com.br",
      cor: "#d5dcff",
      midia: { tipo: "imagem", src: "/img/telas/inugg.webp", alt: p("INUGG home page", "Página inicial do INUGG") },
    },
    {
      id: "mobyze",
      nome: "Mobyze",
      tipo: p("My web studio, for authors and small businesses", "Meu estúdio de sites, para autores e pequenas empresas"),
      problema: p("She is a writer and a psychoanalyst. The website had to introduce both.", "Ela é escritora e psicanalista. O site tinha que apresentar as duas."),
      fiz: p("I built Diana Araújo da Silva's website at Mobyze, the studio where I design, build and publish sites for clients.", "Fiz o site de Diana Araújo da Silva pela Mobyze, o estúdio em que desenho, programo e publico sites para clientes."),
      resultado: p("The site is live, on her own domain.", "O site está no ar, no domínio dela."),
      tecnologias: ["React", "TanStack Start"],
      href: "https://dianaraujodasilva.com.br",
      cor: "#ffd0de",
      midia: { tipo: "imagem", src: "/img/telas/diana.webp", alt: p("Home page of Diana Araújo da Silva's website", "Página inicial do site de Diana Araújo da Silva") },
    },
  ] satisfies Projeto[],
};

export const SKILLS_NA_CAPA = {
  titulo: p("The same request, twice", "O mesmo pedido, duas vezes"),
  texto: p("A bakery wants an Instagram carousel. An AI agent makes it once by itself and once with a skill I wrote. Switch between them.", "Uma padaria quer um carrossel para o Instagram. Um agente de IA faz uma vez sozinho e outra com uma skill que escrevi. Troque para comparar."),
  depois: p("I wrote eleven of these skills. They make an agent ask for what is missing before it creates a post, a quote or a contract. Each one has a story:", "Escrevi onze dessas skills. Elas fazem o agente perguntar o que falta antes de criar um post, um orçamento ou um contrato. Cada uma tem uma história:"),
  todas: p("Read the eleven stories", "Ler as onze histórias"),
  destaque: ["criar-orcamento", "criar-narracao", "gravar-site"],
} as const;

export const CAMPO = {
  titulo: p("Not everything I deliver runs in a browser", "Nem tudo o que entrego roda no navegador"),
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

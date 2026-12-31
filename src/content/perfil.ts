// Texto da página inicial, para quem recruta, em inglês (/) e português (/pt).
// Fontes: site.ts, o currículo em inglês e o README de cada repositório. Mudou um idioma, mude o outro.
import { createContext } from "react";
import { CERTIFICADOS, CONTATO, EXPERIENCIAS, FORMACAO } from "@/content/site";

export const CURRICULO = "/curriculo/Caio-Gomes-CV-English.pdf";

const LINKS = {
  fun: "https://www.funp.com.br",
  inugg: "https://inugg.com.br",
  armazem: "https://github.com/caiolhdd/ESTOQUE",
  mobyze: "https://mobyze.com.br",
  diana: "https://dianaraujodasilva.com.br",
};

type Projeto = { nome: string; tipo: string; href?: string; texto: string; tecnologias: string };
type Experiencia = { funcao: string; cargo: string; periodo: string; itens: readonly string[] };

export type Perfil = {
  inicio: string;
  skills: string;
  outro: { nome: string; href: string; lang: string };
  abreEmOutraAba: string;
  cartao: { cargo: string; resumo: string; tecnologias: string; base: string; retrato: string; menu: string; curriculo: string };
  secoes: { projetos: string; skills: string; experiencia: string; sobre: string; contato: string };
  fun: { nome: string; tipo: string; href: string; altComputador: string; altCelular: string; textos: { titulo: string; texto: string }[]; tecnologias: string };
  skillsIa: { nome: string; tipo: string; textos: string[]; tecnologias: string; ver: string; alt: string; legenda: string };
  inugg: Projeto & { alt: string };
  financeiro: Projeto & { antes: string; depois: string };
  sites: { nome: string; tipo: string; href: string; imagem: string; alt: string; tecnologias: string; cor: string }[];
  armazem: Projeto & { rotulo: string };
  experiencias: readonly Experiencia[];
  sobre: { titulo: string; texto: string; servicos: string; alt: string; tecnologias: string; formacao: string; certificados: string };
  tecnologias: { nome: string; itens: string }[];
  formacao: readonly { curso: string; onde: string; periodo: string }[];
  certificados: readonly { sigla: string; nome: string }[];
  contato: string;
  telefone: string;
};

/** Trecho de EstoquePostgresIntegrationTest.java, no repositório. */
export const CODIGO_ARMAZEM = `int tentativas = 20;
// ...
assertThat(aceitas)
    .isEqualTo(5);
assertThat(saldo(produto.id()))
    .isEqualByComparingTo("0");`;

export const EN: Perfil = {
  inicio: "/",
  skills: "/skills",
  outro: { nome: "Português", href: "/pt", lang: "pt-BR" },
  abreEmOutraAba: "opens in a new tab",
  cartao: {
    cargo: "Full stack developer",
    resumo: "I build the system, roll it out at the client and train the people who will use it. I'm the main developer of INUGG, a people management system.",
    tecnologias: "React, TypeScript, PHP, Java and PostgreSQL",
    base: "Rio de Janeiro (UTC-3) or remote. Fluent English.",
    retrato: "Portrait of Caio Gomes",
    menu: "Main",
    curriculo: "Download CV",
  },
  secoes: { projetos: "Projects", skills: "AI skills", experiencia: "Experience", sobre: "About", contato: "Contact" },
  fun: {
    nome: "FUN! Turismo",
    tipo: "Marketplace for tours and local guides, in testing with simulated payments",
    href: LINKS.fun,
    altComputador: "FUN! home page on a computer, with a sunset over Rio de Janeiro",
    altCelular: "The same page on a phone, with the tour search",
    textos: [
      { titulo: "The problem", texto: "Travellers, guides, agencies and staff share one system, and each of them may only see their own data." },
      { titulo: "How I solved it", texto: "Access is enforced in PostgreSQL: 85 tables and more than 180 policies. Bookings lock the row, so two requests can't change the same booking at once." },
    ],
    tecnologias: "Next.js, React, TypeScript, Supabase and PostgreSQL",
  },
  skillsIa: {
    nome: "AI skills",
    tipo: "Eleven open source skills for Claude and other agents",
    textos: [
      "They turn a small business's own photos, videos and prices into posts, quotes and contracts. If something is missing, the agent asks before it creates anything.",
      "I use them in my own work. When a real job goes wrong, the fix goes into the skill.",
    ],
    tecnologias: "JavaScript, Python, Playwright, GitHub Actions and evals",
    ver: "See what they do and where I used them",
    alt: "Two carousels for a bakery: the top one made without the skill, the bottom one with it",
    legenda: "Same request, without the skill (top) and with it (bottom). The bakery is fictional.",
  },
  inugg: {
    nome: "INUGG",
    tipo: "People management system",
    href: LINKS.inugg,
    texto: "I built the working-time engine, the employee and manager portals, the psychosocial risk assessment required in Brazil and the anonymous reporting channel. Clock-ins sync from Secullum every 30 minutes, and I run the server.",
    tecnologias: "PHP, TypeScript, React and PostgreSQL",
    alt: "INUGG home page",
  },
  financeiro: {
    nome: "Finance automation",
    tipo: "Integration between two ERPs and the company database",
    antes: "Month-end close, from 3 or 4 days to about",
    depois: "3 hours",
    texto: "Payment slips, settlements and collections were done by hand. I connected Bling and GestãoClick to the database and automated all three steps.",
    tecnologias: "PHP, TypeScript, React and PostgreSQL",
  },
  sites: [
    { nome: "Mobyze", tipo: "Websites for authors and small businesses", href: LINKS.mobyze, imagem: "/img/telas/mobyze.webp", alt: "Mobyze home page", tecnologias: "React and TanStack Start", cor: "bg-[#ffc9a8]" },
    { nome: "Diana Araújo da Silva", tipo: "Website for a writer and psychoanalyst", href: LINKS.diana, imagem: "/img/telas/diana.webp", alt: "Home page of Diana Araújo da Silva's website", tecnologias: "Built by Mobyze", cor: "bg-[#d3e4db]" },
  ],
  armazem: {
    nome: "Armazém",
    tipo: "Open source inventory management in Java",
    href: LINKS.armazem,
    texto: "The test sends 20 withdrawals at the same time, with only 5 units in stock. The system used to accept all of them. I locked the product row during the withdrawal: now only 5 go through, and the balance ends at zero.",
    tecnologias: "Java 17, Spring Boot, PostgreSQL and Testcontainers",
    rotulo: "Excerpt from the concurrent withdrawals test",
  },
  experiencias: [
    {
      funcao: "Main developer of INUGG",
      cargo: "Technical Assistant, Inumerável Soluções",
      periodo: "Mar 2026 to present",
      itens: [
        "Build and maintain INUGG, from the database to the interface",
        "Led CCTV and vehicle barrier installations",
        "Coordinated the technical team, both staff and contractors",
        "Set up inventory control, with every part traced to its destination",
      ],
    },
    {
      funcao: "Software lead and field technician",
      cargo: "Junior Technical Assistant, Inumerável Soluções",
      periodo: "Aug 2025 to Feb 2026",
      itens: [
        "Main person responsible for software development",
        "Served large industrial clients, with technical visits and maintenance",
        "Ran system rollouts, training sessions and sales presentations",
        "Trained interns",
      ],
    },
    {
      funcao: "Web development and support",
      cargo: "IT Intern, Inumerável Soluções",
      periodo: "Mar to Jul 2025",
      itens: [
        "Built features with HTML, CSS, JavaScript and Vue.js on the front end and PHP on the back end",
        "Closed payroll timesheets for clients",
        "Gave remote technical support",
        "Used AI to automate tasks",
      ],
    },
    {
      funcao: "Technical support",
      cargo: "Intern, ETESC / FAETEC",
      periodo: "Apr to Oct 2024",
      itens: [
        "Built a web page and server that gave staff access to digitised school records",
        "Maintained computers and reinstalled systems",
        "Produced institutional videos and presentations",
        "Updated the equipment inventory",
      ],
    },
  ],
  sobre: {
    titulo: "I work next to the client",
    texto: "I have visited large industrial sites, rolled out systems, trained teams and given sales presentations. I have also installed access control, cameras and vehicle barriers at companies such as TechnipFMC, Vibra Energia and Obramax.",
    servicos: "Services for companies in Brazil (in Portuguese)",
    alt: "CAME vehicle barrier with its arm raised and the green LED on",
    tecnologias: "Technologies",
    formacao: "Education",
    certificados: "Certificates",
  },
  tecnologias: [
    { nome: "Front end", itens: "TypeScript, JavaScript, React, Next.js, Vue.js, Astro, Tailwind CSS" },
    { nome: "Back end and integrations", itens: "PHP, Java, Spring Boot, Python, REST APIs, n8n" },
    { nome: "AI", itens: "Agent skills, evals, Claude Code, Codex" },
    { nome: "Data", itens: "PostgreSQL, MySQL, Supabase, Flyway" },
    { nome: "Testing and delivery", itens: "Playwright, Vitest, JUnit 5, Testcontainers, GitHub Actions, Linux, Git" },
  ],
  formacao: [
    { curso: "BSc in Computer Science, in progress", onde: "Anhanguera", periodo: "2025 to 2029" },
    { curso: "Technical Diploma in IT", onde: "FAETEC Santa Cruz", periodo: "2022 to 2024" },
  ],
  certificados: [
    { sigla: "NR-10", nome: "electrical safety, basic course" },
    { sigla: "CAME", nome: "vehicle barrier installation and maintenance" },
    { sigla: "NR-35", nome: "working at height" },
  ],
  contato: "Let's talk",
  telefone: "+55 21 99107-5667",
};

export const PT: Perfil = {
  inicio: "/pt",
  skills: "/pt/skills",
  outro: { nome: "English", href: "/", lang: "en" },
  abreEmOutraAba: "abre em outra aba",
  cartao: {
    cargo: "Desenvolvedor full stack",
    resumo: "Programo o sistema, implanto no cliente e treino quem vai usar. Hoje sou o principal desenvolvedor do INUGG, um sistema de gestão de pessoas.",
    tecnologias: "React, TypeScript, PHP, Java e PostgreSQL",
    base: "Rio de Janeiro ou remoto. Inglês fluente.",
    retrato: "Retrato de Caio Gomes",
    menu: "Principal",
    curriculo: "Baixar currículo em inglês",
  },
  secoes: { projetos: "Projetos", skills: "Skills de IA", experiencia: "Experiência", sobre: "Sobre", contato: "Contato" },
  fun: {
    nome: "FUN! Turismo",
    tipo: "Marketplace de passeios e guias locais, em teste e com pagamento simulado",
    href: LINKS.fun,
    altComputador: "Página inicial do FUN! no computador, com a frase Viva o Brasil com quem mora lá",
    altCelular: "A mesma página no celular, com a busca de passeios",
    textos: [
      { titulo: "O desafio", texto: "Viajantes, guias, agências e equipe usam o mesmo sistema, e cada um só pode ver o que é seu." },
      { titulo: "Como resolvi", texto: "O acesso é controlado no PostgreSQL: 85 tabelas e mais de 180 políticas. As reservas travam a linha no banco, e dois pedidos não mudam a mesma reserva ao mesmo tempo." },
    ],
    tecnologias: "Next.js, React, TypeScript, Supabase e PostgreSQL",
  },
  skillsIa: {
    nome: "Skills de IA",
    tipo: "Onze skills para o Claude e outros agentes, com código aberto",
    textos: [
      "Transformam as fotos, os vídeos e os preços de um pequeno negócio em post, orçamento e contrato. Se falta uma informação, o agente pergunta antes de criar.",
      "Uso no meu próprio trabalho. Quando algo dá errado num caso real, a correção entra na skill.",
    ],
    tecnologias: "JavaScript, Python, Playwright, GitHub Actions e evals",
    ver: "Ver para que servem e onde usei",
    alt: "Dois carrosséis de uma padaria: o de cima feito sem a skill, o de baixo com ela",
    legenda: "O mesmo pedido, sem a skill (em cima) e com ela (embaixo). A padaria é fictícia.",
  },
  inugg: {
    nome: "INUGG",
    tipo: "Sistema de gestão de pessoas",
    href: LINKS.inugg,
    texto: "Fiz a apuração da jornada, os portais do funcionário e do gestor, a avaliação da NR-1 e o canal de denúncias. As batidas chegam da Secullum a cada 30 minutos, e cuido do servidor.",
    tecnologias: "PHP, TypeScript, React e PostgreSQL",
    alt: "Página inicial do INUGG",
  },
  financeiro: {
    nome: "Automação do financeiro",
    tipo: "Integração entre dois ERPs e o banco da empresa",
    antes: "Fechamento do mês, de 3 a 4 dias para cerca de",
    depois: "3 horas",
    texto: "Boletos, baixas e cobranças eram feitos à mão. Liguei o Bling e o GestãoClick ao banco e automatizei as três etapas.",
    tecnologias: "PHP, TypeScript, React e PostgreSQL",
  },
  sites: [
    { nome: "Mobyze", tipo: "Sites para autores e pequenas empresas", href: LINKS.mobyze, imagem: "/img/telas/mobyze.webp", alt: "Página inicial do site da Mobyze", tecnologias: "React e TanStack Start", cor: "bg-[#ffc9a8]" },
    { nome: "Diana Araújo da Silva", tipo: "Site da escritora e psicanalista", href: LINKS.diana, imagem: "/img/telas/diana.webp", alt: "Página inicial do site de Diana Araújo da Silva", tecnologias: "Feito pela Mobyze", cor: "bg-[#d3e4db]" },
  ],
  armazem: {
    nome: "Armazém",
    tipo: "Gestão de estoque em Java, com código aberto",
    href: LINKS.armazem,
    texto: "O teste faz 20 saídas ao mesmo tempo, com só 5 unidades no estoque. Antes, o sistema aceitava todas. Bloqueei a linha do produto durante a saída: agora só 5 passam, e o saldo termina em zero.",
    tecnologias: "Java 17, Spring Boot, PostgreSQL e Testcontainers",
    rotulo: "Trecho do teste de saídas simultâneas",
  },
  experiencias: EXPERIENCIAS,
  sobre: {
    titulo: "Trabalho junto do cliente",
    texto: "Já visitei grandes indústrias, implantei sistemas, treinei equipes e fiz apresentações comerciais. Também instalei controle de acesso, câmeras e cancelas em empresas como TechnipFMC, Vibra Energia e Obramax.",
    servicos: "Ver serviços para empresas",
    alt: "Cancela CAME com a haste erguida e o LED verde aceso",
    tecnologias: "Tecnologias",
    formacao: "Formação",
    certificados: "Certificados",
  },
  tecnologias: [
    { nome: "Telas", itens: "TypeScript, JavaScript, React, Next.js, Vue.js, Astro, Tailwind CSS" },
    { nome: "Regras e integrações", itens: "PHP, Java, Spring Boot, Python, APIs REST, n8n" },
    { nome: "IA", itens: "Skills para agentes, evals, Claude Code, Codex" },
    { nome: "Dados", itens: "PostgreSQL, MySQL, Supabase, Flyway" },
    { nome: "Testes e entrega", itens: "Playwright, Vitest, JUnit 5, Testcontainers, GitHub Actions, Linux, Git" },
  ],
  formacao: FORMACAO,
  certificados: CERTIFICADOS.map((c) => ({ sigla: c.sigla, nome: c.nome.toLowerCase() })),
  contato: "Vamos conversar",
  telefone: CONTATO.telefone,
};

/** O idioma da página. Leia com `use(Idioma)`. */
export const Idioma = createContext<Perfil>(EN);

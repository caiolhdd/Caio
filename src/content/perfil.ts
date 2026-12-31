// Texto da página inicial, para quem recruta, em inglês (/) e português (/pt).
// Fontes: site.ts, o currículo em inglês e o README de cada repositório. Mudou um idioma, mude o outro.
import { createContext } from "react";
import { CERTIFICADOS, EXPERIENCIAS, FORMACAO } from "@/content/site";

export const CURRICULO = "/curriculo/Caio-Gomes-CV-English.pdf";

type Experiencia = { funcao: string; cargo: string; periodo: string; itens: readonly string[] };

export type Perfil = {
  inicio: string;
  skills: string;
  outro: { nome: string; href: string; lang: string };
  abreEmOutraAba: string;
  cartao: { menu: string; curriculo: string };
  secoes: { resumo: string; projetos: string; clientes: string; skills: string; experiencia: string; sobre: string; contato: string };
  experiencias: readonly Experiencia[];
  sobre: { servicos: string; tecnologias: string; formacao: string; certificados: string };
  tecnologias: { nome: string; itens: string }[];
  formacao: readonly { curso: string; onde: string; periodo: string }[];
  certificados: readonly { sigla: string; nome: string }[];
};

export const EN: Perfil = {
  inicio: "/",
  skills: "/skills",
  outro: { nome: "Português", href: "/pt", lang: "pt-BR" },
  abreEmOutraAba: "opens in a new tab",
  cartao: {
    menu: "Main",
    curriculo: "Download CV",
  },
  secoes: { resumo: "Summary", projetos: "Projects", clientes: "Clients", skills: "AI skills", experiencia: "Experience", sobre: "About", contato: "Contact" },
  experiencias: [
    {
      funcao: "Main developer of INUGG",
      cargo: "Technical Assistant, Inumerável Soluções",
      periodo: "Mar 2026 to present",
      itens: [
        "Develop and maintain INUGG, from the database to the screens",
        "Led the installation of security cameras and vehicle barriers",
        "Coordinated the technical team, including contractors",
        "Organized inventory control, with parts and materials traced to their destination",
      ],
    },
    {
      funcao: "Software lead and field technician",
      cargo: "Junior Technical Assistant, Inumerável Soluções",
      periodo: "Aug 2025 to Feb 2026",
      itens: [
        "Held main responsibility for software development",
        "Served large industrial clients, with technical visits and maintenance",
        "Conducted system rollouts, training sessions, and sales presentations",
        "Trained interns",
      ],
    },
    {
      funcao: "Web development and support",
      cargo: "IT Intern, Inumerável Soluções",
      periodo: "Mar to Jul 2025",
      itens: [
        "Developed screens and features for web systems with HTML, CSS, JavaScript, Vue.js, and PHP",
        "Prepared the monthly timesheet close for clients",
        "Provided remote technical support",
        "Used artificial intelligence to automate tasks",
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
    servicos: "Services for companies in Brazil (in Portuguese)",
    tecnologias: "Technologies",
    formacao: "Education",
    certificados: "Certificates",
  },
  tecnologias: [
    { nome: "Front end", itens: "TypeScript, JavaScript, React, Next.js, Vue.js, Astro, Tailwind CSS" },
    { nome: "Back end and integrations", itens: "PHP, Java, Spring Boot, Python, REST APIs, n8n" },
    { nome: "Artificial intelligence", itens: "Agent skills, evals, Claude Code, Codex" },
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
};

export const PT: Perfil = {
  inicio: "/pt",
  skills: "/pt/skills",
  outro: { nome: "English", href: "/", lang: "en" },
  abreEmOutraAba: "abre em outra aba",
  cartao: {
    menu: "Principal",
    curriculo: "Currículo em inglês",
  },
  secoes: { resumo: "Resumo", projetos: "Projetos", clientes: "Clientes", skills: "Skills de IA", experiencia: "Experiência", sobre: "Sobre", contato: "Contato" },
  experiencias: EXPERIENCIAS,
  sobre: {
    servicos: "Ver serviços para empresas",
    tecnologias: "Tecnologias",
    formacao: "Formação",
    certificados: "Certificados",
  },
  tecnologias: [
    { nome: "Telas (front-end)", itens: "TypeScript, JavaScript, React, Next.js, Vue.js, Astro, Tailwind CSS" },
    { nome: "Servidor e integrações (back-end)", itens: "PHP, Java, Spring Boot, Python, APIs REST, n8n" },
    { nome: "Inteligência artificial", itens: "Skills para agentes, avaliações (evals), Claude Code, Codex" },
    { nome: "Dados", itens: "PostgreSQL, MySQL, Supabase, Flyway" },
    { nome: "Testes e entrega", itens: "Playwright, Vitest, JUnit 5, Testcontainers, GitHub Actions, Linux, Git" },
  ],
  formacao: FORMACAO,
  certificados: CERTIFICADOS.map((c) => ({ sigla: c.sigla, nome: c.nome.toLowerCase() })),
};

/** O idioma da página. Leia com `use(Idioma)`. */
export const Idioma = createContext<Perfil>(EN);

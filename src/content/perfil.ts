// Texto da página inicial, para quem recruta. Fontes: site.ts, o currículo e o README de cada repositório.
export const PERFIL = {
  cargo: "Desenvolvedor full stack",
  resumo:
    "Faço o sistema inteiro: telas, regras, banco de dados e servidor. Sou o principal desenvolvedor do INUGG, um sistema de gestão de pessoas, e reduzi um fechamento financeiro de 3 a 4 dias para cerca de 3 horas.",
  base: "TypeScript, React, PHP, Java e PostgreSQL. Rio de Janeiro ou remoto, com inglês fluente.",
  curriculo: "/curriculo/Caio-Gomes-CV-English.pdf",
} as const;

export type Caso = {
  id: string;
  nome: string;
  tipo: string;
  textos: [titulo: string, texto: string][];
  tecnologias: string[];
  link?: { href: string; texto: string };
};

export const INUGG: Caso = {
  id: "inugg",
  nome: "INUGG",
  tipo: "Sistema de gestão de pessoas da Inumerável Soluções",
  textos: [
    ["O problema", "Faltas, atrasos e horas extras precisam estar certos antes de fechar a folha."],
    ["Minha parte", "Sou o principal desenvolvedor. Fiz a apuração da jornada, os portais do funcionário e do gestor, a avaliação da NR-1 e o canal de denúncias, e cuido do servidor."],
    ["Decisão técnica", "A integração com a API da Secullum mostra uma prévia antes de gravar qualquer dado."],
    ["Resultado", "O cartão sai apurado, com assinatura digital, pronto para a folha."],
  ],
  tecnologias: ["PHP", "TypeScript", "React", "PostgreSQL"],
  link: { href: "https://inugg.com.br", texto: "Conhecer o INUGG" },
};

export const FINANCEIRO: Caso = {
  id: "financeiro",
  nome: "Automação do financeiro",
  tipo: "Integração entre Bling, GestãoClick e o banco da Inumerável Soluções",
  textos: [
    ["O problema", "Boletos, baixas e cobranças eram feitos à mão."],
    ["Minha parte", "Integrei os dois ERPs ao banco e automatizei a emissão, a baixa e a cobrança."],
  ],
  tecnologias: ["PHP", "TypeScript", "React", "PostgreSQL"],
};

export const FUN: Caso = {
  id: "fun",
  nome: "FUN! Turismo",
  tipo: "Marketplace de passeios e guias locais. Em teste, com pagamento simulado",
  textos: [
    ["O problema", "Viajantes, guias, agências e equipe usam o mesmo sistema, e cada um só pode ver o que é seu."],
    ["Decisão técnica", "O acesso é controlado no próprio PostgreSQL, com mais de 180 políticas. As reservas travam a linha no banco, e dois pedidos não mudam a mesma reserva ao mesmo tempo."],
  ],
  tecnologias: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
};

export const ARMAZEM: Caso = {
  id: "armazem",
  nome: "Armazém",
  tipo: "Gestão de estoque, com código aberto no GitHub",
  textos: [
    ["O problema", "Saídas simultâneas liam o mesmo saldo, e o sistema entregava mais do que havia no estoque."],
    ["Decisão técnica", "A saída bloqueia a linha do produto até terminar. A arquitetura é hexagonal: as regras não dependem do Spring nem do banco."],
  ],
  tecnologias: ["Java 17", "Spring Boot", "PostgreSQL", "Testcontainers"],
  link: { href: "https://github.com/caiolhdd/ESTOQUE", texto: "Ver o código" },
};

export const OUTROS = [
  { nome: "Mobyze", texto: "Sites para autores e pequenas empresas, em React, TanStack Start e Astro.", href: "https://mobyze.com.br" },
  { nome: "IngressoSwap", texto: "Compra e venda de ingressos entre pessoas, em Java. Projeto final do curso técnico, feito em trio.", href: "https://github.com/caiogomes0/IngressoSwap" },
] as const;

export const TECNOLOGIAS = [
  { nome: "Telas", itens: "TypeScript, JavaScript, React, Next.js, Vue.js, Astro, Tailwind CSS" },
  { nome: "Regras e integrações", itens: "PHP, Java, Spring Boot, APIs REST, n8n" },
  { nome: "Dados", itens: "PostgreSQL, MySQL, Supabase, Flyway" },
  { nome: "Testes e entrega", itens: "Playwright, Vitest, JUnit 5, Testcontainers, GitHub Actions, Linux, Git" },
] as const;

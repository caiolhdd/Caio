// Texto da página inicial, para quem recruta. Fontes: site.ts, o currículo e o README de cada repositório.
export const PERFIL = {
  cargo: "Desenvolvedor full stack",
  resumo: "Programo o sistema, implanto no cliente e treino quem vai usar. Hoje sou o principal desenvolvedor do INUGG.",
  base: "Rio de Janeiro ou remoto. Inglês fluente.",
  tecnologias: "React, TypeScript, PHP, Java e PostgreSQL",
  curriculo: "/curriculo/Caio-Gomes-CV-English.pdf",
} as const;

export const FUN = {
  nome: "FUN! Turismo",
  tipo: "Marketplace de passeios e guias locais, em teste e com pagamento simulado",
  href: "https://www.funp.com.br",
  textos: [
    ["O desafio", "Viajantes, guias, agências e equipe usam o mesmo sistema, e cada um só pode ver o que é seu."],
    ["Como resolvi", "O acesso é controlado no PostgreSQL: 85 tabelas e mais de 180 políticas. As reservas travam a linha no banco, e dois pedidos não mudam a mesma reserva ao mesmo tempo."],
  ],
  tecnologias: "Next.js, React, TypeScript, Supabase e PostgreSQL",
} as const;

export const SKILLS_IA = {
  nome: "Skills de IA",
  tipo: "Onze skills para o Claude e outros agentes, com código aberto",
  href: "https://github.com/caiolhdd/skills",
  textos: [
    "Criam carrossel, vídeo, orçamento e contrato com o material real de quem vende um serviço. Se falta uma informação, a skill pergunta antes de criar.",
    "Dezesseis testes descrevem o comportamento esperado. Um deles pede um orçamento sem dizer o preço: se o agente inventar um valor, o teste reprova.",
  ],
  tecnologias: "JavaScript, Python, Playwright, GitHub Actions e evals",
} as const;

export const INUGG = {
  nome: "INUGG",
  tipo: "Sistema de gestão de pessoas",
  href: "https://inugg.com.br",
  texto: "Fiz a apuração da jornada, os portais do funcionário e do gestor, a avaliação da NR-1 e o canal de denúncias. As batidas chegam da Secullum a cada 30 minutos, e cuido do servidor.",
  tecnologias: "PHP, TypeScript, React e PostgreSQL",
} as const;

export const FINANCEIRO = {
  nome: "Automação do financeiro",
  tipo: "Integração entre dois ERPs e o banco da empresa",
  texto: "Fechar o mês exigia boletos, baixas e cobranças à mão. Liguei o Bling e o GestãoClick ao banco e automatizei as três etapas.",
  tecnologias: "PHP, TypeScript, React e PostgreSQL",
} as const;

export const SITES = [
  { nome: "Mobyze", tipo: "Sites para autores e pequenas empresas", href: "https://mobyze.com.br", imagem: "/img/telas/mobyze.webp", tecnologias: "React e TanStack Start", cor: "bg-[#ffc9a8]" },
  { nome: "Diana Araújo da Silva", tipo: "Site da escritora e psicanalista", href: "https://dianaraujodasilva.com.br", imagem: "/img/telas/diana.webp", tecnologias: "Feito pela Mobyze", cor: "bg-[#d3e4db]" },
] as const;

export const ARMAZEM = {
  nome: "Armazém",
  tipo: "Gestão de estoque em Java, com código aberto",
  href: "https://github.com/caiolhdd/ESTOQUE",
  texto: "O teste faz 20 saídas ao mesmo tempo, com só 5 unidades no estoque. Antes, o sistema aceitava todas. Bloqueei a linha do produto durante a saída: agora só 5 passam, e o saldo termina em zero.",
  tecnologias: "Java 17, Spring Boot, PostgreSQL e Testcontainers",
  /** Trecho de EstoquePostgresIntegrationTest.java, no repositório. */
  codigo: `int tentativas = 20;
// ...
assertThat(aceitas)
    .isEqualTo(5);
assertThat(saldo(produto.id()))
    .isEqualByComparingTo("0");`,
} as const;

export const TECNOLOGIAS = [
  { nome: "Telas", itens: "TypeScript, JavaScript, React, Next.js, Vue.js, Astro, Tailwind CSS" },
  { nome: "Regras e integrações", itens: "PHP, Java, Spring Boot, Python, APIs REST, n8n" },
  { nome: "IA", itens: "Skills para agentes, evals, Claude Code, Codex" },
  { nome: "Dados", itens: "PostgreSQL, MySQL, Supabase, Flyway" },
  { nome: "Testes e entrega", itens: "Playwright, Vitest, JUnit 5, Testcontainers, GitHub Actions, Linux, Git" },
] as const;

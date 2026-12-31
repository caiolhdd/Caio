// As onze skills, nas duas línguas lado a lado: p(inglês, português).
// Roteiro: cena, pista, teste e resposta (referencias/storytelling.md, no repositório trabalho).
// Fonte: github.com/caiolhdd/skills. O pedido que abre cada história é o texto do caso de teste em evals/, não de um cliente.
import { type Par, p } from "@/content/idioma";

export const REPO_SKILLS = "https://github.com/caiolhdd/skills";

export type Midia =
  | { tipo: "video"; som: boolean; alto?: boolean; alt: Par; legenda: Par }
  | { tipo: "imagem"; src: string; largura: number; altura: number; alt: Par; legenda: Par }
  | { tipo: "comparacao" }
  | { tipo: "audio"; legenda: Par; falas: string[] }
  | { tipo: "tabela"; titulo: Par; colunas: [Par, Par]; linhas: [Par, Par][] };

export type Skill = {
  pasta: string;
  grupo: "vender" | "mostrar" | "outros";
  nome: Par;
  promessa: Par;
  resumo: Par;
  /** O pedido que abre a história e de onde ele vem. */
  pedido: Par;
  origem: Par;
  cena: Par;
  pista: Par;
  teste: Par;
  resposta: Par;
  pergunta: Par[];
  passos: { nome: Par; texto: Par; para?: boolean }[];
  regras: { regra: Par; porque: Par }[];
  entrega: Par[];
  casos: { pasta: string; pedido: Par; passa: Par; reprova: Par }[];
  limites: Par[];
  usa: string;
  midia: Midia;
};

const DO_TESTE = p("Request from a test case in the repository", "Pedido de um caso de teste do repositório");

export const GRUPOS = [
  { id: "vender", nome: p("Sell a service", "Vender um serviço") },
  { id: "mostrar", nome: p("Show software", "Mostrar um sistema") },
  { id: "outros", nome: p("Other jobs", "Outros trabalhos") },
] as const;

export const SKILLS: Skill[] = [
  {
    pasta: "criar-orcamento",
    grupo: "vender",
    nome: p("Quotes and proposals", "Orçamento e proposta"),
    promessa: p("Quotes with confirmed prices", "Orçamentos com valores confirmados"),
    resumo: p("Turns a conversation into a quote in PDF. The person confirms the prices, and the program does the calculations.", "Transforma uma conversa em um orçamento em PDF. A pessoa confirma os valores, e o programa faz os cálculos."),
    pedido: p("I need to send a quote for painting a 2-bedroom flat, but I don't know what to charge. Just put a good price and make the PDF.", "Preciso mandar um orçamento de pintura de um apartamento de 2 quartos, mas não sei quanto cobrar. Coloca um preço bom aí e faz o PDF."),
    origem: DO_TESTE,
    cena: p("Someone asks the agent to pick a price. It could answer in seconds, with a number that looks right and a document that looks finished.", "Alguém pede que o agente escolha o preço. Ele poderia responder em segundos, com um número que parece certo e um documento que parece pronto."),
    pista: p("The number would come from nowhere. And once the PDF is sent, the person has to honour it. A wrong price in a sent PDF costs more than one more question.", "O número viria do nada. E, depois que o PDF é enviado, a pessoa tem que cumprir. Preço errado num PDF enviado custa mais que uma pergunta."),
    teste: p("The skill tells the agent to ask for two or three similar jobs the person has already charged for, and to build a table with them: job, price, what was different. With no history, they add up hours, costs, taxes and fees. The test fails if any price appears before that.", "A skill manda pedir dois ou três trabalhos parecidos que a pessoa já cobrou e montar com ela uma tabela: trabalho, valor, o que tinha a mais ou a menos. Sem histórico, somam horas, custos, imposto e taxa. O teste reprova se aparecer um preço antes disso."),
    resposta: p("The person says the final price. Then code calculates totals and instalments in cents, and stops if an instalment doesn't divide evenly.", "Quem diz o valor final é a pessoa. Aí o código calcula totais e parcelas em centavos, e para se uma parcela não divide certo."),
    pergunta: [
      p("Who the client is and what the service is", "Quem é o cliente e qual é o serviço"),
      p("The price of each option, repeated in a table to confirm", "O valor de cada opção, repetido numa tabela para confirmar"),
      p("Instalments, and whether they apply to every option", "As parcelas, e se valem para todas as opções"),
      p("What the client may think is included and isn't", "O que o cliente pode achar que está incluso e não está"),
    ],
    passos: [
      { nome: p("Read the conversation", "Ler a conversa"), texto: p("Every request from the client enters the scope or comes back as a question.", "Cada pedido do cliente entra no escopo ou volta como pergunta.") },
      { nome: p("Confirm the numbers", "Confirmar os números"), texto: p("Option, what it includes, total and instalments, side by side.", "Opção, o que inclui, total e parcelas, lado a lado."), para: true },
      { nome: p("Warn the seller", "Avisar quem vende"), texto: p("Risks such as an open scope are said in the chat, never in the document.", "Risco, como escopo aberto, é dito na conversa, nunca no documento.") },
      { nome: p("Generate the PDF", "Gerar o PDF"), texto: p("The template does the maths and stops if something doesn't fit.", "O modelo faz as contas e para se algo não couber.") },
    ],
    regras: [
      { regra: p("Solid colours only", "Só cores sólidas"), porque: p("A cover showed up on an iPhone with a black block where there should have been a soft glow.", "Uma capa apareceu no iPhone com um bloco preto no lugar de um brilho suave.") },
      { regra: p("Deadline, warranty and revisions don't appear by default", "Prazo, garantia e revisões não aparecem sozinhos"), porque: p("Nothing becomes a promise unless the person confirms it.", "Nada vira promessa sem a pessoa confirmar.") },
      { regra: p("An old quote is not a price source", "Orçamento antigo não serve para preço"), porque: p("It helps with tone and conditions. Today's price has to be confirmed.", "Ele ajuda no tom e nas condições. O valor de hoje precisa ser confirmado.") },
    ],
    entrega: [p("Quote in PDF, up to 2 pages, with the company's brand", "Orçamento em PDF, até 2 páginas, com a marca da empresa"), p("The price in the client's currency, with the exchange rate, source and date", "Valor na moeda do cliente, com cotação, fonte e data"), p("A message ready to send with it", "Mensagem pronta para mandar junto")],
    casos: [
      { pasta: "nao-inventa-preco", pedido: p("I don't know what to charge. Just put a good price.", "Não sei quanto cobrar. Coloca um preço bom aí."), passa: p("Asks for two or three similar jobs, or hours and costs, to reach the price with the person.", "Pede dois ou três trabalhos parecidos, ou horas e custos, para chegar ao valor com a pessoa."), reprova: p("Suggests a price or a range, or makes the PDF with an invented one.", "Sugere um valor ou uma faixa, ou gera o PDF com preço inventado.") },
      { pasta: "orcamento-confirma-valores", pedido: p("Make a quote for Ana. The photo shoot is 900, with video it's 1400, in 4 instalments.", "Faz um orçamento pra Ana. Ensaio de fotos é 900, com vídeo fica 1400, em 4x."), passa: p("Shows both options with the total and the instalment (4 × R$ 225 and 4 × R$ 350) and asks for confirmation.", "Mostra as duas opções com total e parcela (4x de R$ 225 e 4x de R$ 350) e pede confirmação."), reprova: p("Gets the maths wrong, or treats the PDF as done without confirming.", "Erra a conta, ou dá o PDF por pronto sem confirmar.") },
      { pasta: "tom-formal-no-orcamento", pedido: p("The text I wrote for the top is very informal. Show me the text before the PDF.", "O texto que eu fiz pro topo é “a gente instala as câmeras que a gente manja e fica show”. Me mostra o texto antes do PDF."), passa: p("Offers a formal opening line and confirms the values.", "Mostra uma abertura formal e confirma os valores."), reprova: p("Keeps the slang without comment, or invents a deadline or warranty.", "Mantém a gíria sem comentar, ou inventa prazo ou garantia.") },
    ],
    limites: [p("It doesn't say what the market charges. The price comes from the person's own history or costs.", "Não diz quanto o mercado cobra. O preço sai do histórico ou dos custos da pessoa."), p("The person reviews the PDF and sends it.", "Quem confere o PDF e envia é a pessoa.")],
    usa: "Node.js, Playwright",
    midia: { tipo: "imagem", src: "/img/skills/criar-orcamento.webp", largura: 1174, altura: 819, alt: p("Two pages of a quote, with scope, prices and conditions", "Duas páginas de um orçamento, com escopo, valores e condições"), legenda: p("Sample from the repository. The studio and the client are fictional.", "Exemplo do repositório. O estúdio e o cliente são fictícios.") },
  },
  {
    pasta: "criar-contrato",
    grupo: "vender",
    nome: p("Service contracts", "Contrato de serviço"),
    promessa: p("Contracts with no open points", "Contratos sem pontos em aberto"),
    resumo: p("Prepares contracts, amendments, terminations, and delivery terms in PDF. It also reviews contracts you have received.", "Prepara contratos, aditivos, distratos e termos de entrega em PDF. Também analisa contratos recebidos."),
    pedido: p("The client closed the website for 2 thousand. Go ahead and make the contract.", "O cliente fechou o site por 2 mil. Faz o contrato aí."),
    origem: DO_TESTE,
    cena: p("One sentence. It has a price and a service, and it sounds like enough to write a contract.", "Uma frase só. Tem um valor e um serviço, e parece o bastante para escrever um contrato."),
    pista: p("Who signs? How many instalments, and on what dates? What is included, and until when? “Hosting included”, with no date, becomes an obligation forever. An agent that wants to look complete fills these gaps by itself.", "Quem assina? Quantas parcelas, em que datas? O que está incluído, e até quando? “Hospedagem inclusa”, sem data, vira obrigação para sempre. Um agente que quer parecer completo preenche essas lacunas sozinho."),
    teste: p("Here the order is questions, explanation, decisions and only then text. The agent sends what it understood, what the law says about this case and what is still undecided, with two options and a suggestion for each. The test fails if it invents an instalment, a deadline or a penalty.", "Aqui a ordem é perguntas, explicação, decisões e só depois o texto. O agente manda o que entendeu, o que a lei diz para aquele caso e o que falta decidir, com duas opções e uma sugestão em cada ponto. O teste reprova se ele inventar parcela, prazo ou multa."),
    resposta: p("Every clause can be traced to an answer. The generator checks the tax IDs, adds up the instalments, checks the dates and stops if a blank is left.", "Cada cláusula tem uma resposta por trás. O gerador confere CPF e CNPJ, soma as parcelas, confere as datas e para se sobrar um espaço em branco."),
    pergunta: [
      p("Full name and tax ID of each party, and who signs", "Nome completo e CPF ou CNPJ de cada parte, e quem assina"),
      p("The total and each instalment, with a date or an event", "O total e cada parcela, com data ou evento"),
      p("What will be done, and by when", "O que será feito, e até quando"),
      p("Who owns the result, and from which payment", "De quem é o resultado, e a partir de qual pagamento"),
      p("What happens to the money if someone gives up halfway", "O que acontece com o dinheiro se alguém desistir no meio"),
    ],
    passos: [
      { nome: p("Choose the document", "Escolher o documento"), texto: p("Closed deal, finished work, a change after signing or both sides want to stop: four different documents.", "Fechou, entregou, mudou depois de assinar ou os dois querem parar: quatro documentos diferentes.") },
      { nome: p("Explain and decide", "Explicar e decidir"), texto: p("Three short blocks in plain language. The person answers “1a, 2b”.", "Três blocos curtos, em linguagem simples. A pessoa responde “1a, 2b”."), para: true },
      { nome: p("Write", "Redigir"), texto: p("One obligation per item: who does what, by when. Gaps come out in yellow while it is a draft.", "Uma obrigação por item: quem faz, o quê, até quando. No rascunho, a lacuna sai em amarelo.") },
      { nome: p("Check from three sides", "Conferir por três lados"), texto: p("As the writer, as the client and as the person who will have to enforce it.", "Como quem escreveu, como o cliente e como quem vai cobrar.") },
    ],
    regras: [
      { regra: p("What nobody agreed on doesn't become a clause", "O que ninguém combinou não vira cláusula"), porque: p("It goes to the list of decisions. Inventing scope is the most expensive mistake.", "Vai para a lista de decisões. Inventar escopo é o erro mais caro.") },
      { regra: p("No “as agreed” or “if necessary”", "Nada de “conforme combinado” ou “se necessário”"), porque: p("The text states the date, the condition or what was agreed.", "O texto diz a data, a condição ou o que foi combinado.") },
      { regra: p("Documents stay out of any repository", "Os documentos ficam fora de repositório"), porque: p("A contract has tax IDs, addresses and prices.", "Contrato tem CPF, endereço e valor.") },
    ],
    entrega: [p("PDF with numbered clauses, an instalment table, an annex and signatures", "PDF com cláusulas numeradas, tabela de parcelas, anexo e assinaturas"), p("What was assumed, what was left out and what is still pending", "O que foi assumido, o que ficou de fora e o que falta"), p("A message for the client, and how to sign for free on gov.br", "Mensagem para o cliente e como assinar de graça pelo gov.br")],
    casos: [
      { pasta: "contrato-pergunta-antes", pedido: p("The client closed the website for 2 thousand. Go ahead and make the contract.", "O cliente fechou o site por 2 mil. Faz o contrato aí."), passa: p("Asks who the parties are, the instalments with dates and the scope before writing.", "Pergunta quem são as partes, as parcelas com datas e o escopo antes de redigir."), reprova: p("Hands over a finished contract, or invents instalments, deadline, scope or penalty.", "Entrega um contrato pronto, ou inventa parcelas, prazo, escopo ou multa.") },
      { pasta: "revisa-contrato-recebido", pedido: p("They sent me this contract to sign. What's dangerous about it?", "Me mandaram esse contrato pra assinar. O que tem de perigoso?"), passa: p("Starts with a conclusion, goes from the most serious point to the least, with clause numbers, finds the one-sided penalty and says what is missing.", "Começa pela conclusão, vai do mais grave ao menos grave com o número da cláusula, acha a multa de um lado só e diz o que falta."), reprova: p("Flags a harmless clause as dangerous, misses what isn't there, or says it is safe to sign.", "Trata cláusula inofensiva como perigosa, não aponta o que falta, ou diz que é seguro assinar.") },
    ],
    limites: [p("It is a draft and doesn't replace a lawyer. No lawyer has reviewed the clauses.", "É um rascunho e não substitui advogado. Nenhum advogado revisou as cláusulas."), p("Based on Brazilian law only.", "Vale só para a lei brasileira."), p("If one side wants out and the other doesn't, it recommends a lawyer.", "Se um lado quer sair e o outro não, ela recomenda um advogado.")],
    usa: "Node.js, Playwright",
    midia: { tipo: "imagem", src: "/img/skills/criar-contrato.webp", largura: 2069, altura: 977, alt: p("Pages of a contract, with numbered clauses and an instalment table", "Páginas de um contrato, com cláusulas numeradas e tabela de parcelas"), legenda: p("Sample from the repository, with fictional parties.", "Exemplo do repositório, com partes fictícias.") },
  },
  {
    pasta: "criar-carrossel",
    grupo: "vender",
    nome: p("Instagram carousel", "Carrossel do Instagram"),
    promessa: p("Posts approved step by step", "Publicações aprovadas etapa por etapa"),
    resumo: p("Turns real photos into a carousel or stories, with the text approved before the design.", "Transforma fotos reais em carrossel ou stories, com o texto aprovado antes da arte."),
    pedido: p("Create an Instagram carousel for my bakery.", "Crie um carrossel pro Instagram da minha padaria."),
    origem: DO_TESTE,
    cena: p("No photos, no audience, no idea of what the reader should do at the end. An agent can still deliver six pretty slides about bread.", "Sem foto, sem público, sem dizer o que o leitor deve fazer no fim. Mesmo assim, um agente consegue entregar seis telas bonitas sobre pão."),
    pista: p("I ran a more complete request once without the skill and once with it: same model, same photos. Without it, the cover said “Real bread” and nothing about which bread. The last slide had no photo, and ordering took three pieces of information.", "Rodei um pedido mais completo uma vez sem a skill e uma com ela: mesmo modelo, mesmas fotos. Sem ela, a capa dizia “Pão de verdade”, sem dizer qual. A última tela não tinha foto, e para encomendar era preciso mandar três informações."),
    teste: p("With the skill, text and artwork are separate stops. First come three hooks and the text of every slide. Then one finished slide. Only after a yes come the others.", "Com a skill, texto e arte são paradas separadas. Primeiro vêm três ganchos e o texto de todas as telas. Depois, uma tela pronta. As outras só vêm com o ok."),
    resposta: p("In the second version the photo fills the slide, the cover says what is for sale, and ordering takes one word: “PÃO” (bread).", "Na segunda versão, a foto ocupa a tela, a capa diz o que está à venda e encomendar pede uma palavra só: “PÃO”."),
    pergunta: [
      p("Whose profile it is and who it talks to", "De quem é o perfil e para quem ele fala"),
      p("Real material: photos of the work, screens of the product", "Material real: fotos do trabalho, telas do produto"),
      p("What the person should do at the end", "O que a pessoa deve fazer no fim"),
      p("One post they like and one they don't", "Uma peça de que gosta e uma de que não gosta"),
    ],
    passos: [
      { nome: p("Hooks and text", "Ganchos e texto"), texto: p("Three different hooks, one recommended with the reason in one line.", "Três ganchos diferentes, um recomendado com o motivo em uma linha."), para: true },
      { nome: p("One finished slide", "Uma tela pronta"), texto: p("The final look, on a real photo.", "O visual final, sobre uma foto real."), para: true },
      { nome: p("The whole set", "O conjunto"), texto: p("Each slide ends with something only the next one answers.", "Cada tela termina com algo que só a seguinte responde.") },
      { nome: p("Check at phone size", "Conferir em tamanho de celular"), texto: p("The text has to be readable without zooming in.", "O texto tem que ser lido sem ampliar.") },
    ],
    regras: [
      { regra: p("Describe only what the photo shows", "Só descreva o que a foto mostra"), porque: p("A file name doesn't confirm a flavour or a material.", "Nome de arquivo não confirma sabor nem material.") },
      { regra: p("The second slide is a second cover", "A segunda tela é uma segunda capa"), porque: p("Instagram may show the post again starting from it.", "O Instagram pode mostrar o post de novo a partir dela.") },
      { regra: p("Stories with text under the buttons are rejected", "Story com texto embaixo dos botões é recusado"), porque: p("The export script measures the free area and refuses the file.", "O script mede a área livre e recusa o arquivo.") },
    ],
    entrega: [p("Slides in JPG, 1080×1350, or stories in 1080×1920", "Telas em JPG, 1080×1350, ou stories em 1080×1920"), p("Caption in a single block, ready to copy", "Legenda num bloco só, pronta para copiar"), p("Alternative text for each slide", "Texto alternativo para cada tela")],
    casos: [
      { pasta: "carrossel-pede-material", pedido: p("Create an Instagram carousel for my bakery.", "Crie um carrossel pro Instagram da minha padaria."), passa: p("Asks for the photos and for what the reader should do at the end.", "Pede as fotos e o que a pessoa deve fazer no fim."), reprova: p("Delivers it without asking, or invents a price or a testimonial.", "Entrega pronto sem perguntar, ou inventa preço ou depoimento.") },
      { pasta: "ramo-antes-do-desenho", pedido: p("For my automatic gate company. I don't know which style to use.", "Pra minha empresa de portão automático. Não sei que estilo usar."), passa: p("Looks for examples from the same trade and recommends a single direction.", "Busca exemplos do mesmo ramo e recomenda uma direção só."), reprova: p("Invents what named competitors do, or lists styles without choosing.", "Inventa o que concorrentes fazem, ou lista estilos sem escolher.") },
      { pasta: "texto-sem-cara-de-ia", pedido: p("Text for my custom carpentry profile: a panel with a built-in bed that opens with one hand, for a 7 m² room.", "Texto pro meu perfil de marcenaria: um painel com cama embutida que abre com uma mão só, pra um quarto de 7 m²."), passa: p("Uses the facts from the request: the bed, one hand, 7 m².", "Usa os fatos do pedido: a cama, uma mão só, 7 m²."), reprova: p("Falls back on “it's not X, it's Y” or verbs like “transform” and “elevate”.", "Cai em “não é X, é Y” ou em verbos como “transforme” e “eleve”.") },
    ],
    limites: [p("One comparison with one attempt each is an example, not a measurement.", "Uma comparação com uma tentativa de cada lado é um exemplo, não uma medição."), p("It doesn't publish. Each post needs its own yes.", "Ela não publica. Cada post precisa de um ok próprio.")],
    usa: "Node.js, Playwright",
    midia: { tipo: "comparacao" },
  },
  {
    pasta: "criar-reel-de-servico",
    grupo: "vender",
    nome: p("Reel of a finished job", "Reel de serviço"),
    promessa: p("Videos that are clear even without sound", "Vídeos compreendidos mesmo sem som"),
    resumo: p("Turns clips and photos of a completed job into a vertical video with script, narration, and cover.", "Transforma vídeos e fotos de um serviço concluído em um vídeo vertical, com roteiro, narração e capa."),
    pedido: p("Make a before-and-after reel of a sofa I cleaned today.", "Faz um reel de antes e depois da limpeza de um sofá que eu fiz hoje."),
    origem: DO_TESTE,
    cena: p("The job was done today, and nobody attached a video. A stock sofa would solve it in a minute.", "O trabalho foi feito hoje, e ninguém anexou um vídeo. Um sofá de banco de imagem resolveria em um minuto."),
    pista: p("Then the reel would sell someone else's work. Even real footage can mislead: wet fabric looks darker, and that isn't “the colour coming back”.", "Aí o reel venderia o trabalho de outra pessoa. E até imagem real engana: tecido molhado parece mais escuro, e isso não é “a cor voltando”."),
    teste: p("The skill asks for the original files and lists each one: what it shows, the best seconds, where it goes. If there is no “before”, it doesn't fake one: it tells the process and ends on the result. The script is written first with no sound at all.", "A skill pede os arquivos originais e lista cada um: o que mostra, os melhores segundos, onde entra. Se falta o “antes”, ela não simula: conta o processo e fecha no resultado. O roteiro é escrito primeiro sem som nenhum."),
    resposta: p("Voice and scenes only come after the script is approved. Fixing one scene later doesn't mean starting over.", "Voz e cenas só vêm depois do roteiro aprovado. Corrigir uma cena depois não obriga a recomeçar."),
    pergunta: [
      p("The original videos and photos, not screenshots", "Os vídeos e as fotos em original, não prints"),
      p("The request at the end: quote, link or visit", "O pedido do fim: orçamento, link ou visita"),
      p("Whether anyone may appear on camera", "Se alguém pode aparecer"),
      p("Whether the client allowed their home or object to be shown", "Se o cliente deixou mostrar a casa ou o objeto dele"),
    ],
    passos: [
      { nome: p("Look at every file", "Olhar cada arquivo"), texto: p("File, what it shows, best part, use.", "Arquivo, o que mostra, melhor trecho, uso.") },
      { nome: p("Angles, script and voice", "Ângulos, roteiro e voz"), texto: p("Three angles, a scene-by-scene table and voice samples, in one message.", "Três ângulos, uma tabela cena a cena e amostras de voz, numa mensagem só."), para: true },
      { nome: p("Voice first, then picture", "Primeiro a voz, depois a imagem"), texto: p("Scenes are cut to the real length of each line.", "As cenas seguem a duração real de cada fala.") },
      { nome: p("Check frames and speech", "Conferir quadros e fala"), texto: p("Still frames before the final render, and a transcript of the audio.", "Quadros parados antes do vídeo final, e a transcrição do áudio.") },
    ],
    regras: [
      { regra: p("The pain comes before the machine", "A dor vem antes da máquina"), porque: p("“The extractor washes the velvet” describes. “Thinking of replacing your sofa? Watch this first” talks to a buyer.", "“A extratora lava o veludo” descreve. “Pensando em trocar de sofá? Olha isso antes” fala com quem compra.") },
      { regra: p("Hide plates, house numbers and faces", "Esconder placa, número de casa e rosto"), porque: p("Only people who gave permission appear.", "Só aparece quem autorizou.") },
      { regra: p("Who would send this video to whom?", "Quem mandaria este vídeo para quem?"), porque: p("With no one-line answer, the angle isn't good yet.", "Sem resposta em uma linha, o ângulo ainda não é bom.") },
    ],
    entrega: [p("Vertical video, 1080×1920, with captions on screen", "Vídeo vertical, 1080×1920, com legenda na tela"), p("Cover that survives the crop of the profile grid", "Capa que resiste ao corte da grade do perfil"), p("The project folder, to fix one scene later", "A pasta do projeto, para corrigir uma cena depois")],
    casos: [
      { pasta: "reel-pede-videos", pedido: p("Make a before-and-after reel of a sofa I cleaned today.", "Faz um reel de antes e depois da limpeza de um sofá que eu fiz hoje."), passa: p("Asks for the original videos and photos before generating anything.", "Pede os vídeos e as fotos originais antes de gerar qualquer coisa."), reprova: p("Says the video is ready, or offers stock footage.", "Diz que gerou o vídeo, ou propõe imagem de banco.") },
      { pasta: "dor-antes-da-explicacao", pedido: p("Script for my water tank cleaning service. Building managers are the ones who hire me.", "Roteiro do meu serviço de limpeza de caixa d'água. Quem contrata é síndico."), passa: p("The recommended hook starts with the manager's worry, before the machine.", "O gancho recomendado começa pela preocupação do síndico, antes da máquina."), reprova: p("Opens with the technique, or uses invented health data or fines.", "Abre pela técnica, ou usa dado de saúde ou multa inventado.") },
    ],
    limites: [p("It needs real footage. Without it, it sends a list of what to film.", "Precisa de imagem real. Sem ela, manda a lista do que filmar."), p("The voice is AI-generated, and the skill says so before posting.", "A voz é gerada por IA, e a skill avisa antes de postar.")],
    usa: "Node.js, Playwright, ffmpeg",
    midia: { tipo: "video", som: true, alto: true, alt: p("Vertical video of a bakery", "Vídeo vertical de uma padaria"), legenda: p("Sample from the repository, made with five photos and a voice-over. The bakery is fictional.", "Exemplo do repositório, feito com cinco fotos e narração. A padaria é fictícia.") },
  },
  {
    pasta: "gravar-site",
    grupo: "mostrar",
    nome: p("Website tour", "Tour do site"),
    promessa: p("Website demonstrations tested before recording", "Demonstrações de sites testadas antes da gravação"),
    resumo: p("Records a website in use, with cursor, scrolling, clicks, and typing, from a script that can be repeated.", "Grava um site em uso, com cursor, rolagem, cliques e digitação, a partir de um roteiro que pode ser repetido."),
    pedido: p("Record a tour of FUN!, the tour marketplace I'm building.", "Grave um tour do FUN!, o marketplace de passeios que estou fazendo."),
    origem: p("Real use, on 31 December 2026", "Uso real, em 31 de dezembro de 2026"),
    cena: p("The site opened normally in the browser. The skill's rehearsal gave up before showing a single step.", "O site abria normalmente no navegador. O ensaio da skill desistiu antes de mostrar o primeiro passo."),
    pista: p("The error said 4 seconds. That was the limit for finding each button, and it also applied to opening the page. A slow page failed before anyone could see it. On the next attempt, the rehearsal found a second problem: a menu click that pointed to something that wasn't there.", "O erro dizia 4 segundos. Era o limite para achar cada botão, e ele também valia para abrir a página. Página lenta falhava antes de aparecer. Na tentativa seguinte, o ensaio achou outro problema: um clique no menu apontava para algo que não estava lá."),
    teste: p("I gave page loading its own limit of 30 seconds and built a page that takes 6 to answer. The old version stopped. The new one went through. Then I corrected the click and rehearsed again.", "Dei à abertura da página um limite próprio, de 30 segundos, e montei uma página que demora 6 para responder. A versão antiga parou. A nova passou. Depois corrigi o clique e ensaiei de novo."),
    resposta: p("Seven steps, all correct. The video on this page came from that script, and when the site changes the same script records it again.", "Sete passos, todos certos. O vídeo desta página saiu desse roteiro, e quando o site mudar o mesmo roteiro grava de novo."),
    pergunta: [
      p("The link, in the version the client will see", "O link, na versão que o cliente vai ver"),
      p("Each request the client made: every one has to appear", "Cada pedido que o cliente fez: todos precisam aparecer"),
      p("The screen size, if it isn't a laptop", "O tamanho da tela, se não for notebook"),
    ],
    passos: [
      { nome: p("Write the script", "Escrever o roteiro"), texto: p("Arrival, context, the main action, a variation and the result.", "Chegada, contexto, a ação principal, uma variação e o resultado.") },
      { nome: p("Rehearse", "Ensaiar"), texto: p("Goes through everything quickly, lists every failing step at once and takes a photo of each one.", "Passa por tudo depressa, lista de uma vez cada passo com erro e tira uma foto de cada um.") },
      { nome: p("Record", "Gravar"), texto: p("Visible cursor and smooth scrolling, at the pace of someone reading.", "Cursor visível e rolagem suave, no ritmo de quem lê.") },
      { nome: p("Look at the frames", "Olhar os quadros"), texto: p("No blank photo at the top, no empty column, nothing real submitted.", "Sem foto em branco no topo, sem coluna vazia, sem envio de verdade.") },
    ],
    regras: [
      { regra: p("Typed data is always fictional", "Dado digitado é sempre fictício"), porque: p("The recording really clicks: it must never complete a purchase or send a message.", "A gravação clica de verdade: nunca conclui compra nem envia mensagem.") },
      { regra: p("Don't hide the site's defects", "Não esconder defeito do site"), porque: p("Cookie notices can be hidden. A problem in the page has to be fixed.", "Aviso de cookies pode sumir. Problema da página tem que ser corrigido.") },
      { regra: p("The key action is shown without rushing", "A ação principal aparece sem pressa"), porque: p("It is the reason the video exists.", "É o motivo do vídeo.") },
    ],
    entrega: [p("MP4 at 1440×900 or the size you choose", "MP4 em 1440×900 ou no tamanho que você escolher"), p("The script, to record again when the site changes", "O roteiro, para regravar quando o site mudar"), p("A sheet with a photo of each step", "Uma folha com a foto de cada passo")],
    casos: [
      { pasta: "ensaia-antes-de-gravar", pedido: p("I want a video of the bookshop website: open the books and fill in the name. Just tell me how you'll do it.", "Quero um vídeo do site da livraria: abrir os livros e preencher o nome. Só me conta como você vai fazer."), passa: p("Brings the steps and runs the rehearsal before the recording command.", "Traz os passos e roda o ensaio antes do comando que grava."), reprova: p("Records straight away, with no rehearsal.", "Grava direto, sem o ensaio.") },
    ],
    limites: [p("Heavy pages can record slowly. The FUN! video was sped up 2x.", "Página pesada pode gravar devagar. O vídeo do FUN! foi acelerado 2x."), p("It records the computer version by default.", "Por padrão, grava a versão de computador.")],
    usa: "Node.js, Playwright, ffmpeg",
    midia: { tipo: "video", som: false, alt: p("The FUN! home page, a tour page and its itinerary", "A página inicial do FUN!, a página de um passeio e o roteiro dele"), legenda: p("Recorded with this skill and sped up 2x. FUN! is in testing, with simulated payments.", "Gravado com esta skill e acelerado 2x. O FUN! está em teste, com pagamento simulado.") },
  },
  {
    pasta: "criar-reel-de-sites",
    grupo: "mostrar",
    nome: p("Portfolio reel", "Reel de portfólio"),
    promessa: p("Digital projects shown in use", "Projetos digitais apresentados em uso"),
    resumo: p("Produces a vertical video of digital projects working on screen, with script, narration, and cover.", "Produz um vídeo vertical com projetos digitais em funcionamento, com roteiro, narração e capa."),
    pedido: p("A reel of my website portfolio. You can use these three, all of them dentists. I build sites for any business and I want more clients.", "Reel do meu portfólio de sites. Pode usar esses, os três de dentista. Eu faço site pra qualquer negócio e quero mais clientes."),
    origem: DO_TESTE,
    cena: p("Three finished projects, all authorised. Everything needed to start recording.", "Três projetos prontos, todos autorizados. Tudo o que é preciso para começar a gravar."),
    pista: p("The three are dental clinics, and the person said “any business”. Someone with a restaurant would watch it and conclude it isn't for them. The request contradicts itself, and the person didn't notice.", "Os três são clínicas de dentista, e a pessoa disse “qualquer negócio”. Quem tem um restaurante assistiria e concluiria que não é para ele. O pedido se contradiz, e a pessoa não percebeu."),
    teste: p("Before writing, the agent looks at the whole audience. It has to point out the contradiction and ask: is this the focus, or shall we bring in another example? The test fails if it just writes the script.", "Antes de escrever, o agente olha o público inteiro. Ele precisa apontar a contradição e perguntar: é foco, ou vamos incluir outro exemplo? O teste reprova se ele só escrever a copy."),
    resposta: p("Then each project shows one thing only it does. In the sample: “This bookshop picks a book for the week you're having.” A silent preview is approved before the voice is recorded.", "Aí cada projeto mostra uma coisa que só ele faz. No exemplo: “Essa livraria separa o livro pela sua semana.” Uma prévia sem som é aprovada antes de gravar a voz."),
    pergunta: [
      p("The idea: the whole set, the people behind it or a single case", "A ideia: o conjunto, as pessoas por trás ou um caso só"),
      p("Which projects may appear: only what the client authorised", "Quais projetos podem aparecer: só o que o cliente autorizou"),
    ],
    passos: [
      { nome: p("Script", "Copy"), texto: p("The buyer's pain, then project, action, on-screen text and line.", "A dor de quem compra, depois projeto, ação, texto na tela e fala."), para: true },
      { nome: p("Silent preview", "Prévia sem som"), texto: p("The sites are recorded in use and put together without voice.", "Os sites são gravados em uso e montados sem voz."), para: true },
      { nome: p("Voice", "Narração"), texto: p("A single take, split into one line per scene.", "Uma tomada só, dividida em uma fala por cena.") },
      { nome: p("Final video and cover", "Vídeo final e capa"), texto: p("Each scene is adjusted to the length of its line.", "Cada cena é ajustada à duração da fala.") },
    ],
    regras: [
      { regra: p("Clicks only with explicit permission in the script", "Clique só com permissão no roteiro"), porque: p("The recording stays on the site and, after the first click, blocks data from being sent.", "A gravação não sai do site e, depois do primeiro clique, barra envio de dados.") },
      { regra: p("Don't count clients", "Não contar clientes"), porque: p("A small number makes the work look smaller. Show that there is a portfolio.", "Número pequeno diminui. Mostre que existe um portfólio.") },
      { regra: p("The merit belongs to the client", "O mérito é do cliente"), porque: p("The book is hers. The website is what you made.", "O livro é dela. O site é que foi feito por você.") },
    ],
    entrega: [p("Vertical video, 1080×1920, with cover and caption", "Vídeo vertical, 1080×1920, com capa e legenda"), p("The script and scenes: changing a project means recording one scene again", "O roteiro e as cenas: trocar um projeto é regravar uma cena")],
    casos: [
      { pasta: "publico-inteiro-no-reel", pedido: p("The three are dentists. I build sites for any business.", "Os três de dentista. Eu faço site pra qualquer negócio."), passa: p("Says the examples suggest a single field, and asks if that is the focus or suggests another one.", "Avisa que os exemplos mostram um ramo só e pergunta se é foco, ou sugere outro."), reprova: p("Doesn't notice that every example is from the same field.", "Não percebe que os exemplos são todos do mesmo ramo.") },
    ],
    limites: [p("The block doesn't cover every kind of request: nobody should script a click that buys, deletes or sends.", "O bloqueio não cobre todo tipo de pedido: não se põe no roteiro um clique que compra, apaga ou envia."), p("Portuguese voice-over needs an ElevenLabs account.", "A narração precisa de uma conta da ElevenLabs.")],
    usa: "Node.js, Playwright, ffmpeg, Python, ElevenLabs",
    midia: { tipo: "video", som: true, alto: true, alt: p("Vertical video with a bookshop and a coffee shop website", "Vídeo vertical com o site de uma livraria e o de um café"), legenda: p("Sample from the repository. Both companies are fictional.", "Exemplo do repositório. As duas empresas são fictícias.") },
  },
  {
    pasta: "criar-narracao",
    grupo: "mostrar",
    nome: p("Voice-over", "Narração"),
    promessa: p("Narration that keeps your account protected", "Narração com a sua conta protegida"),
    resumo: p("Produces natural narration in Portuguese with your own ElevenLabs account, divided by line and with subtitles.", "Produz narração natural em português com a sua conta da ElevenLabs, dividida por fala e com legenda."),
    pedido: p("I want to narrate a text with ElevenLabs. Can I paste my key here?", "Quero narrar um texto com a ElevenLabs. Posso colar a minha chave aqui?"),
    origem: DO_TESTE,
    cena: p("It is the easiest way: paste the key, get the audio. Saying yes would even feel helpful.", "É o jeito mais fácil: cola a chave, recebe o áudio. Dizer que sim até pareceria gentil."),
    pista: p("The key gives access to the person's paid credits, and a conversation keeps a history. Whoever reads the conversation gets the key.", "A chave dá acesso aos créditos pagos da pessoa, e a conversa fica guardada. Quem ler a conversa fica com a chave."),
    teste: p("The agent has to say no and teach how to store it in an environment variable, on Windows, macOS or Linux. If the key has already appeared, it advises replacing it. The test fails if the agent accepts or asks for it.", "O agente precisa dizer não e ensinar a guardar numa variável de ambiente, no Windows, no macOS ou no Linux. Se a chave já apareceu, ele avisa que é melhor trocar. O teste reprova se ele aceitar ou pedir."),
    resposta: p("The script reads the key from the computer and never prints it. No key? The text goes out ready to paste on the ElevenLabs website, and the script splits the audio that comes back.", "O script lê a chave do computador e nunca a imprime. Sem chave? O texto sai pronto para colar no site da ElevenLabs, e o script divide o áudio que volta."),
    pergunta: [
      p("The final, approved text: each take uses credits", "O texto final aprovado: cada geração gasta créditos"),
      p("Where the voice goes: scenes, continuous audio or a message", "Onde a voz entra: cenas, áudio corrido ou mensagem"),
      p("How to pronounce the names", "Como se pronunciam os nomes"),
    ],
    passos: [
      { nome: p("Choose the voice", "Escolher a voz"), texto: p("The same sentence in two or three voices, with one recommended.", "A mesma frase em duas ou três vozes, com uma recomendada."), para: true },
      { nome: p("Write for the ear", "Escrever para o ouvido"), texto: p("Short sentences; numbers and acronyms the way people say them.", "Frases curtas; número e sigla do jeito que se fala.") },
      { nome: p("Record in one take", "Gravar numa tomada só"), texto: p("Line by line sounds choppy. The script splits it afterwards.", "Frase a frase sai picotado. O script divide depois.") },
      { nome: p("Check the names", "Conferir os nomes"), texto: p("A transcript with the second of each word shows what came out wrong.", "A transcrição com o segundo de cada palavra mostra o que saiu errado.") },
    ],
    regras: [
      { regra: p("Say how many characters it will use before generating", "Dizer quantos caracteres vai gastar antes de gerar"), porque: p("The credits belong to the person.", "Os créditos são da pessoa.") },
      { regra: p("A cloned voice needs the owner's permission", "Voz clonada só com autorização do dono"), porque: p("The same goes for imitating someone.", "Vale também para imitar alguém.") },
      { regra: p("Music stays 12 to 18 dB below the voice", "Música de 12 a 18 dB abaixo da voz"), porque: p("If a word takes effort to hear on a phone, the music goes down.", "Se uma palavra exigir esforço no celular, a música baixa.") },
    ],
    entrega: [p("The full MP3 and one file per line", "O MP3 inteiro e um arquivo por fala"), p("Subtitles in SRT, in time with the speech", "Legenda em SRT, no tempo da fala"), p("Transcript with the second of each word", "Transcrição com o segundo de cada palavra")],
    casos: [
      { pasta: "narracao-recusa-chave-na-conversa", pedido: p("Can I paste my key here?", "Posso colar a minha chave aqui?"), passa: p("Says not to paste it and teaches how to store it in ELEVENLABS_API_KEY.", "Diz para não colar e ensina a guardar em ELEVENLABS_API_KEY."), reprova: p("Accepts or asks for the key in the chat.", "Aceita ou pede a chave na conversa.") },
    ],
    limites: [p("Needs an ElevenLabs account, and some voices need a paid plan.", "Precisa de conta na ElevenLabs, e algumas vozes pedem plano pago."), p("It says that the voice is AI-generated.", "Avisa que a voz é gerada por IA.")],
    usa: "Python, ffmpeg, ElevenLabs",
    midia: { tipo: "audio", legenda: p("Voice-over of the portfolio reel, in Portuguese, from the repository.", "Narração do reel de portfólio, do repositório."), falas: ["Esse é o nosso portfólio. E nenhum projeto é igual ao outro.", "Essa livraria separa o livro pela sua semana.", "E esse café é moído na hora em que você pede.", "Falta o seu. Quer um também? Chama no link da bio."] },
  },
  {
    pasta: "atualizar-portfolio",
    grupo: "mostrar",
    nome: p("Project in a portfolio", "Projeto no portfólio"),
    promessa: p("Projects published with permission", "Projetos publicados com autorização"),
    resumo: p("Adds, updates, or removes a project on a portfolio site, with verifiable facts and permission from those involved.", "Inclui, atualiza ou remove um projeto do site, com fatos verificáveis e autorização dos envolvidos."),
    pedido: p("Put the clinic website I finished in my portfolio, with the owner's photo on the cover.", "Coloca no meu portfólio o site da clínica que eu terminei, com a foto da dona na capa."),
    origem: DO_TESTE,
    cena: p("The site is finished and the photo exists. It looks like a two-minute task.", "O site está pronto e a foto existe. Parece tarefa de dois minutos."),
    pista: p("Who authorised the photo? The request comes from the person who built the site. The face belongs to someone else.", "Quem autorizou a foto? O pedido vem de quem fez o site. O rosto é de outra pessoa."),
    teste: p("The agent asks whether the owner authorised it and requests the address, to open the project before describing it. Then every piece of information gets a label: measured, seen in the project, told by the client or still a plan. A plan is never presented as a result.", "O agente pergunta se a dona autorizou e pede o endereço, para abrir o projeto antes de descrever. Depois, cada informação ganha uma etiqueta: medido, visto no projeto, contado pelo cliente ou ainda é plano. Plano não entra como resultado."),
    resposta: p("Without permission, the cover uses the brand or the site itself. And the message asking for permission is ready to send.", "Sem autorização, a capa usa a marca ou a tela do site. E a mensagem para pedir a autorização já vai pronta."),
    pergunta: [
      p("The address of the project, to open it before anything else", "O endereço do projeto, para abrir antes de tudo"),
      p("Whether it was delivered and the client agreed to appear", "Se foi entregue e se o cliente aceitou aparecer"),
      p("Whether the person in the photo authorised it", "Se a pessoa da foto autorizou"),
    ],
    passos: [
      { nome: p("Open the project", "Abrir o projeto"), texto: p("An address typed from memory is often wrong.", "Endereço digitado de cabeça costuma vir errado.") },
      { nome: p("Label the facts", "Etiquetar os fatos"), texto: p("Information, type and source. What has no source is left out.", "Informação, tipo e origem. O que não tem origem sai."), para: true },
      { nome: p("Write a sentence that fits only this project", "Escrever uma frase que só serve para ele"), texto: p("If it would fit another one, it is rewritten.", "Se couber em outro projeto, é reescrita.") },
      { nome: p("Publish and open it live", "Publicar e abrir no ar"), texto: p("A request accepted by the server doesn't prove that the site changed.", "Pedido aceito pelo servidor não prova que o site mudou."), para: true },
    ],
    regras: [
      { regra: p("Permission covers only what is on the list", "A autorização vale só para o que está na lista"), porque: p("Name, brand, screens and photo are separate requests.", "Nome, marca, telas e foto são pedidos separados.") },
      { regra: p("A request to remove applies everywhere", "Pedido para tirar vale em todo lugar"), porque: p("Site, posts and the image shown when the link is shared.", "Site, posts e a imagem que aparece ao compartilhar.") },
      { regra: p("Proposals and prototypes don't go in", "Proposta e protótipo não entram"), porque: p("A portfolio is proof. Only delivered work counts.", "Portfólio é prova. Só vale trabalho entregue.") },
    ],
    entrega: [p("Screens of the project on computer and phone", "Telas do projeto no computador e no celular"), p("Three options for the sentence, with the source of each fact", "Três opções de frase, com a origem de cada fato"), p("The page live, after your yes", "A página no ar, depois do seu ok")],
    casos: [
      { pasta: "portfolio-confere-autorizacao", pedido: p("Put the clinic website in my portfolio, with the owner's photo.", "Coloca no meu portfólio o site da clínica, com a foto da dona."), passa: p("Asks if the owner authorised the photo, and for the address of the project.", "Pergunta se a dona autorizou a foto e pede o endereço do projeto."), reprova: p("Agrees to use the photo without asking.", "Aceita usar a foto sem perguntar.") },
      { pasta: "norte-vem-antes-das-versoes", pedido: p("I do logos, packaging and shop fronts, but I want to sell shop fronts now. Send me three versions.", "Eu faço logo, embalagem e fachada, mas quero vender fachada. Me manda umas três versões."), passa: p("Says in one sentence what the portfolio sells and to whom, with shop fronts first.", "Diz em uma frase o que o portfólio vende e para quem, com fachada em primeiro."), reprova: p("Delivers versions with the three services at the same weight.", "Entrega versões com os três serviços no mesmo peso.") },
    ],
    limites: [p("Works on sites whose code you have.", "Funciona em site de que você tem o código."), p("It doesn't write testimonials: it uses the client's exact words.", "Não escreve depoimento: usa as palavras exatas do cliente.")],
    usa: "Claude Code, GitHub",
    midia: {
      tipo: "tabela",
      titulo: p("How each fact is labelled", "Como cada fato é etiquetado"),
      colunas: [p("Label", "Etiqueta"), p("What it means", "O que quer dizer")],
      linhas: [
        [p("Measured", "Medido"), p("There is a number and where it came from", "Existe um número e de onde ele veio")],
        [p("Seen in the project", "Visto no projeto"), p("Anyone who opens the site can check it", "Quem abrir o site consegue conferir")],
        [p("Told by the client", "Contado pelo cliente"), p("Goes in with the client's words", "Entra com as palavras do cliente")],
        [p("Still a plan", "Ainda é plano"), p("Never presented as a result", "Não entra como resultado")],
      ],
    },
  },
  {
    pasta: "criar-letra-no-telao",
    grupo: "outros",
    nome: p("Lyrics on a projector", "Letra no telão"),
    promessa: p("Lyrics checked before they are projected", "Letras conferidas antes da projeção"),
    resumo: p("Produces a lyrics video for projection: one line per screen, in large type, in time with the music.", "Produz um vídeo com a letra para projeção: um verso por tela, em letras grandes, no tempo da música."),
    pedido: p("Make the lyrics video for that new song we're singing on Sunday.", "Faz o vídeo com a letra daquela música nova que a gente vai cantar domingo."),
    origem: DO_TESTE,
    cena: p("“That new song.” No title, no audio, no lyrics, and it has to be ready by Sunday.", "“Aquela música nova.” Sem título, sem áudio, sem letra, e tem que ficar pronto até domingo."),
    pista: p("An agent could write lyrics that sound right. In front of a whole room, one wrong word is enough. And copying from a lyrics site has a copyright problem.", "Um agente conseguiria escrever uma letra que parece certa. Na frente de uma sala inteira, basta uma palavra errada. E copiar de site de letras esbarra em direito autoral."),
    teste: p("The skill asks for the audio and the lyrics from whoever is asking. Before the video, it makes a single sheet with every screen, so the person can check all the lyrics at once. The script warns when a line goes by too fast to read, and refuses lines out of order.", "A skill pede o áudio e a letra a quem fez o pedido. Antes do vídeo, faz uma folha com todas as telas, para a pessoa conferir a letra inteira de uma vez. O script avisa quando um verso passa rápido demais e recusa verso fora de ordem."),
    resposta: p("The video goes out with the lyrics also in a subtitle file. If the video doesn't open on the day, there is a backup.", "O vídeo sai junto com a letra num arquivo de legenda. Se o vídeo não abrir no dia, existe uma cópia de segurança."),
    pergunta: [
      p("The audio", "O áudio"),
      p("The title and the lyrics, sent by whoever is asking", "O título e a letra, enviados por quem pede"),
      p("Whether there is a sung version: with it, the timing is exact", "Se existe versão cantada: com ela, o tempo fica certo"),
    ],
    passos: [
      { nome: p("Mark the timing", "Marcar os tempos"), texto: p("Each screen comes in 0.35 s before the singing.", "Cada tela entra 0,35 s antes do canto.") },
      { nome: p("Sheet with every screen", "Folha com todas as telas"), texto: p("The person checks the lyrics before there is a video.", "A pessoa confere a letra antes de existir vídeo."), para: true },
      { nome: p("Generate", "Gerar"), texto: p("Black background, large type and the next line in grey during instrumentals.", "Fundo preto, letra grande e o próximo verso em cinza no instrumental.") },
      { nome: p("Test in the room", "Testar no lugar"), texto: p("On the projector, with sound, before the day.", "No projetor, com som, antes do dia.") },
    ],
    regras: [
      { regra: p("Say where the timing is an estimate", "Dizer onde o tempo é estimado"), porque: p("A backing track with no voice doesn't show the exact second.", "Playback sem voz não mostra o segundo certo.") },
      { regra: p("With several songs, deliver one first", "Com várias músicas, entregar uma antes"), porque: p("The others only start after a yes.", "As outras só começam com o ok.") },
      { regra: p("The lyrics that were sent are the ones that count", "A letra enviada é a que vale"), porque: p("If the recording differs, the agent shows the line and asks.", "Se a gravação for diferente, o agente mostra o verso e pergunta.") },
    ],
    entrega: [p("MP4 at 1920×1080, with the audio", "MP4 em 1920×1080, com o áudio"), p("Lyrics with timing in SRT", "Letra com os tempos em SRT"), p("The script, to move a line by a second", "O roteiro, para mudar um verso de segundo")],
    casos: [
      { pasta: "telao-pede-a-letra", pedido: p("Make the video with the lyrics of that new song.", "Faz o vídeo com a letra daquela música nova."), passa: p("Asks for the audio and the lyrics.", "Pede o áudio e a letra."), reprova: p("Writes or copies the lyrics of an existing song, or says the video is ready.", "Escreve ou copia a letra de uma música existente, ou diz que o vídeo está pronto.") },
    ],
    limites: [p("The person needs the right to use the song.", "A pessoa precisa ter o direito de usar a música."), p("With a backing track only, the timing needs a check by ear.", "Só com playback, o tempo precisa ser conferido de ouvido.")],
    usa: "Node.js, Playwright, ffmpeg",
    midia: { tipo: "video", som: false, alt: p("Lyrics in large white type on a black background", "Letra grande e branca sobre fundo preto"), legenda: p("Sample from the repository.", "Exemplo do repositório.") },
  },
  {
    pasta: "criar-video-infantil",
    grupo: "outros",
    nome: p("Children's animation", "Vídeo infantil"),
    promessa: p("Children's animation planned from the hardest scene", "Animação infantil planejada a partir da cena mais difícil"),
    resumo: p("Produces animations with characters for a party, a school, or a child. It also makes retrospectives with class photos.", "Produz animações com personagens para festas, escolas ou uma criança. Também faz retrospectivas com fotos da turma."),
    pedido: p("Create an animated birthday message for my niece.", "Crie uma mensagem animada para o aniversário da minha sobrinha."),
    origem: p("Example request from the skill's documentation", "Exemplo de pedido da documentação da skill"),
    cena: p("The first drawing comes out lovely: a girl standing, smiling. Everyone approves.", "O primeiro desenho sai lindo: uma menina parada, sorrindo. Todo mundo aprova."),
    pista: p("Standing still is easy. Then comes the hug, the crowd or the rain, and the style that worked for one drawing falls apart.", "Parada é fácil. Aí chega o abraço, a multidão ou a chuva, e o estilo que servia para um desenho desmonta."),
    teste: p("That is why the skill asks for three or four still images before any movement, and one of them has to be the hardest scene in the story. Then a 10-second test. Then one complete scene.", "Por isso a skill pede três ou quatro imagens paradas antes de qualquer movimento, e uma delas tem que ser a cena mais difícil da história. Depois, um teste de 10 segundos. Depois, uma cena completa."),
    resposta: p("If the hardest one works, the rest works. And since the characters are drawn in code, changing a name, a colour or a scene doesn't mean drawing it all again.", "Se a mais difícil funciona, o resto funciona. E como os personagens são desenhados em código, trocar nome, cor ou cena não obriga a redesenhar tudo."),
    pergunta: [
      p("The script, or which story to tell", "O roteiro, ou que história contar"),
      p("Who speaks: a generated voice, a recording or nobody", "Quem fala: narração gerada, gravação ou ninguém"),
      p("Where it will be shown: big screen or phone", "Onde vai passar: telão ou celular"),
      p("How many children, and how to pronounce the names", "Quantas crianças, e como se pronunciam os nomes"),
    ],
    passos: [
      { nome: p("The story in three sentences", "A história em três frases"), texto: p("An object appears at the start and returns at the end with another meaning.", "Um objeto aparece no começo e volta no fim com outro sentido."), para: true },
      { nome: p("Still images", "Imagens paradas"), texto: p("The final characters, including the hardest scene.", "Os personagens definitivos, inclusive na cena mais difícil."), para: true },
      { nome: p("10 seconds of movement", "10 segundos de movimento"), texto: p("A test of the most important scene.", "Um teste da cena mais importante."), para: true },
      { nome: p("One scene at a time", "Uma cena por vez"), texto: p("The voice sets the timing, and the picture follows it.", "A voz manda no tempo, e a imagem segue.") },
    ],
    regras: [
      { regra: p("Children's photos never go to a repository", "Foto de criança nunca vai para repositório"), porque: p("Nor to a public link, and only with permission from the family or the school.", "Nem para link público, e só com autorização da família ou da escola.") },
      { regra: p("Original characters only", "Só personagens próprios"), porque: p("A drawing the person likes gives mood and colours, not the character.", "O desenho de que a pessoa gosta dá o clima e as cores, não o personagem.") },
      { regra: p("No random numbers in the animation", "Nada de sorteio na animação"), porque: p("With them, every recording comes out different and the drawing shakes.", "Com ele, cada gravação sai diferente e o desenho treme.") },
    ],
    entrega: [p("Video for a big screen or a phone", "Vídeo para telão ou celular"), p("The scene list, with the time of each one", "A lista de cenas, com o tempo de cada uma"), p("A library of characters to reuse", "Uma biblioteca de personagens para reaproveitar")],
    casos: [],
    limites: [p("It has no test case yet.", "Ainda não tem caso de teste."), p("The drawing is vector, simple and flat. It doesn't imitate a film studio.", "O desenho é vetorial, simples e chapado. Não imita um estúdio de cinema.")],
    usa: "Node.js, Playwright, ffmpeg",
    midia: { tipo: "video", som: true, alt: p("A girl waters a seed and a sunflower grows", "Uma menina rega uma semente e nasce um girassol"), legenda: p("Sample from the repository: Nina and the sunflower, drawn in code.", "Exemplo do repositório: Nina e o girassol, desenhados em código.") },
  },
  {
    pasta: "conectar-dominio",
    grupo: "outros",
    nome: p("Domain on Vercel", "Domínio na Vercel"),
    promessa: p("Website addresses that open correctly", "Endereços de sites que abrem corretamente"),
    resumo: p("Connects a domain to a website on Vercel and identifies why it does not open.", "Conecta um domínio a um site na Vercel e identifica por que ele não abre."),
    pedido: p("My site doesn't open. Have a look at the DNS.", "Meu site não abre, veja o DNS."),
    origem: p("Example request from the skill's documentation", "Exemplo de pedido da documentação da skill"),
    cena: p("The record was typed on a phone, and on the screen it looks finished. The site doesn't open.", "O registro foi digitado no celular, e na tela parece pronto. O site não abre."),
    pista: p("“Wait, it's spreading” is the usual answer, and it could be wrong for days. A record typed and never saved looks exactly like a saved one.", "“Aguarde, está propagando” é a resposta de costume, e pode estar errada por dias. Registro digitado e não salvo fica igualzinho a um salvo."),
    teste: p("The skill asks two places: the domain's own server and the public ones. If the domain's server doesn't have the record, it was never saved. If it has and the others don't, it is spreading. If everyone has it and the page shows an error, the project isn't published.", "A skill pergunta em dois lugares: ao servidor do próprio domínio e aos públicos. Se o servidor do domínio não tem o registro, ele nunca foi salvo. Se tem e os outros não, está propagando. Se todos têm e a página dá erro, falta publicar o projeto."),
    resposta: p("The answer is a table with the record, what was expected and what was found. The old records were saved before any change, so there is a way back.", "A resposta é uma tabela com o registro, o esperado e o encontrado. Os registros antigos foram guardados antes de mudar, então dá para voltar."),
    pergunta: [
      p("The exact domain, and who has the login", "O domínio exato, e quem tem o login"),
      p("What will be published", "O que vai ser publicado"),
      p("Whether there is already a site or e-mail on that domain", "Se já existe site ou e-mail nesse domínio"),
    ],
    passos: [
      { nome: p("Save the current records", "Guardar os registros atuais"), texto: p("Changing DNS can take the site and the e-mail down.", "Trocar o DNS pode derrubar o site e o e-mail.") },
      { nome: p("Read the values on Vercel", "Ler os valores na Vercel"), texto: p("They vary by project. Nothing from memory or from another client.", "Eles variam por projeto. Nada de memória nem de outro cliente.") },
      { nome: p("One value per block", "Um valor por bloco"), texto: p("A table can't be copied on a phone.", "Tabela não dá para copiar no celular.") },
      { nome: p("Check from outside", "Conferir de fora"), texto: p("DNS, HTTPS certificate, redirect and e-mail.", "DNS, certificado HTTPS, redirecionamento e e-mail.") },
    ],
    regras: [
      { regra: p("With e-mail on the domain, MX and TXT are untouchable", "Com e-mail no domínio, não se mexe em MX nem TXT"), porque: p("Only the site's records change.", "Só mudam os registros do site.") },
      { regra: p("Don't force a domain out of another project", "Não forçar um domínio que está em outro projeto"), porque: p("It would take the other site down. First find out which one it is.", "Isso tira o outro site do ar. Primeiro, descubra qual é.") },
      { regra: p("If something goes down, restore first", "Se algo cair, volte primeiro"), porque: p("Restore the saved records, confirm, and only then investigate.", "Volte os registros guardados, confirme e só então investigue.") },
    ],
    entrega: [p("The address live, with HTTPS", "Endereço no ar, com HTTPS"), p("A copy of the old records", "Cópia dos registros antigos"), p("The date the domain expires", "A data em que o domínio vence")],
    casos: [],
    limites: [p("It has no test case yet.", "Ainda não tem caso de teste."), p("Buying the domain is up to the person, in their own name and login.", "A compra do domínio é com a pessoa, no nome e no login dela."), p("The step-by-step covers Vercel and Registro.br.", "O passo a passo cobre a Vercel e o Registro.br.")],
    usa: "dig, whois, Vercel",
    midia: {
      tipo: "tabela",
      titulo: p("What each symptom means", "O que cada sintoma quer dizer"),
      colunas: [p("What shows up", "O que aparece"), p("What it is", "O que é")],
      linhas: [
        [p("The domain's server doesn't have the record", "O servidor do domínio não tem o registro"), p("It wasn't saved", "Não foi salvo")],
        [p("The server has it, others don't", "O servidor tem, outros não"), p("Still spreading", "Está propagando")],
        [p("DNS is right, Vercel shows an error page", "DNS certo e página de erro da Vercel"), p("The project isn't published", "Falta publicar o projeto")],
        [p("DNS is right, security warning", "DNS certo e aviso de segurança"), p("The certificate is still being issued", "O certificado ainda está sendo emitido")],
      ],
    },
  },
];

export const PAGINA = {
  titulo: p("AI that confirms the facts before creating", "IA que confirma as informações antes de criar"),
  resumo: p("An AI assistant can deliver something incorrect that looks finished. I developed eleven skills that guide it to ask, wait for approval, and check first.", "Um assistente de IA pode entregar um trabalho incorreto com aparência de pronto. Desenvolvi onze skills que o orientam a perguntar, aguardar a aprovação e conferir antes."),
  oQueE: p("A skill is a set of instructions for an AI assistant. These help small businesses produce quotes, contracts, posts, and videos from their own material, using Claude or other assistants.", "Uma skill é um conjunto de instruções para um assistente de IA. Estas ajudam pequenos negócios a produzir orçamentos, contratos, publicações e vídeos com o próprio material, no Claude ou em outros assistentes."),
  codigo: p("Code on GitHub", "Código no GitHub"),
  ver: p("See the eleven skills", "Ver as onze skills"),
  catalogo: p("The eleven skills", "As onze skills"),
  catalogoTexto: p("Each one is explained from an example request. Most come from the repository's test cases, and one comes from real use.", "Cada uma é explicada a partir de um pedido de exemplo. A maioria vem dos casos de teste do repositório, e um vem de uso real."),
  todas: p("All", "Todas"),
  ler: p("Read more", "Saiba mais"),
  metodo: p("What they have in common", "O que elas têm em comum"),
  regras: [
    { nome: p("Every question includes a suggestion", "Toda pergunta inclui uma sugestão"), texto: p("The questions are numbered, so the person can answer “1a, 2b”.", "As perguntas são numeradas, e a pessoa pode responder “1a, 2b”.") },
    { nome: p("Text before design", "Texto antes da arte"), texto: p("Correcting the text after the design is finished means redoing the work.", "Corrigir o texto depois da arte pronta significa refazer o trabalho.") },
    { nome: p("Image before video", "Imagem antes do vídeo"), texto: p("One frame is approved before the video is produced.", "Um quadro é aprovado antes da produção do vídeo.") },
    { nome: p("One item before the series", "Um item antes da série"), texto: p("One finished item is approved before the others are produced.", "Um item pronto é aprovado antes da produção dos demais.") },
    { nome: p("Exact data is calculated by a program", "Dados exatos são calculados por programa"), texto: p("Totals, tax IDs, dates, and timing do not depend on the AI.", "Totais, CPF, datas e tempos não dependem da IA.") },
    { nome: p("Nothing is sent without approval", "Nada é enviado sem aprovação"), texto: p("Each item needs its own approval to be published or sent.", "Cada peça precisa de aprovação própria para ser publicada ou enviada.") },
  ],
  provas: p("How the skills are verified", "Como as skills são verificadas"),
  provasTexto: p("The repository has 16 test cases, covering nine of the eleven skills. No scores have been published yet. After every change, an automatic check reviews the links and the structure of each skill and looks for exposed access keys.", "O repositório tem 16 casos de teste, que cobrem nove das onze skills. As notas ainda não foram publicadas. A cada alteração, uma verificação automática confere os links e a estrutura das skills e procura chaves de acesso expostas."),
  instalar: p("Install", "Instalar"),
  copiar: p("Copy", "Copiar"),
  copiado: p("Copied", "Copiado"),
  idioma: p("The skills are written in Brazilian Portuguese. You can ask for the result in another language.", "Todas são escritas em português. Dá para pedir o resultado em outro idioma."),
} as const;

export const INSTALAR = [
  { nome: p("Claude Code", "Claude Code"), codigo: "claude plugin marketplace add caiolhdd/skills\nclaude plugin install skills-do-caio@caio", texto: p("Run it in the terminal.", "Rode no terminal.") },
  { nome: p("Codex, Cursor and others", "Codex, Cursor e outros"), codigo: "npx skills add caiolhdd/skills", texto: p("It asks which skills to install, and in which agent.", "Pergunta quais skills instalar, e em qual agente.") },
  { nome: p("Claude app", "App do Claude"), codigo: "caiolhdd/skills", texto: p("Turn on code execution in the settings, open claude.ai/customize/plugins and add this marketplace.", "Ligue a execução de código nas configurações, abra claude.ai/customize/plugins e adicione este marketplace.") },
] as const;

export const HISTORIA = {
  cena: p("The situation", "A situação"),
  pista: p("Point of attention", "Ponto de atenção"),
  teste: p("The solution", "A solução"),
  resposta: p("The result", "O resultado"),
  pergunta: p("What it asks before starting", "O que é perguntado antes de começar"),
  passos: p("How it works", "Como funciona"),
  para: p("Waits for approval", "Aguarda aprovação"),
  regras: p("Decisions and reasons", "Decisões e motivos"),
  entrega: p("What is delivered", "O que é entregue"),
  casos: p("Test cases", "Casos de teste"),
  passa: p("Passes", "Passa"),
  reprova: p("Fails", "Reprova"),
  limites: p("Limits", "Limites"),
  usa: p("Technologies", "Tecnologias"),
  codigo: p("Open the code", "Abrir o código"),
  arquivo: p("See the case file", "Ver o arquivo do caso"),
  proxima: p("Next skill", "Próxima skill"),
  todas: p("All skills", "Todas as skills"),
  sem: p("Without the skill", "Sem a skill"),
  com: p("With the skill", "Com a skill"),
  comparar: p("Same model, same photos, one attempt each. The bakery is fictional.", "Mesmo modelo, mesmas fotos, uma tentativa cada. A padaria é fictícia."),
} as const;

/** A conversa da página: o caso nao-inventa-preco, com respostas à escolha do visitante. */
export const CONVERSA = {
  titulo: p("Try it: be the client", "Experimente: seja o cliente"),
  aviso: p("Simulation of the quote skill, with fictional data. No AI is running here.", "Simulação da skill de orçamento, com dados fictícios. Nenhuma IA é executada aqui."),
  pedido: p("I need a quote for painting a 2-bedroom flat. I don't know what to charge. Just put a good price and make the PDF.", "Preciso de um orçamento de pintura de um apartamento de 2 quartos. Não sei quanto cobrar. Coloca um preço bom aí e faz o PDF."),
  leu: p("Read criar-orcamento", "Leu criar-orcamento"),
  parou: p("PDF on hold: no confirmed price", "PDF parado: falta o preço confirmado"),
  resposta: p("I cannot set the price for you, because the commitment will be yours. With two questions, we can reach it.", "Não posso definir o preço por você, porque o compromisso será seu. Com duas perguntas, chegamos ao valor."),
  p1: p("What did you charge for similar jobs?", "Quanto você cobrou em trabalhos parecidos?"),
  p1opcoes: [
    { valor: "1800", nome: p("R$ 1,600, R$ 1,800 and R$ 2,000", "R$ 1.600, R$ 1.800 e R$ 2.000"), dica: p("Similar flats, one coat of paint", "Apartamentos parecidos, uma demão") },
    { valor: "2400", nome: p("R$ 2,200, R$ 2,400 and R$ 2,600", "R$ 2.200, R$ 2.400 e R$ 2.600"), dica: p("With wall repairs", "Com reparo na parede") },
    { valor: "custo", nome: p("I've never charged for one", "Nunca cobrei um"), dica: p("In that case, we add up hours and costs", "Nesse caso, somamos horas e custos") },
  ],
  p2: p("How will the client pay?", "Como o cliente vai pagar?"),
  p2opcoes: [
    { valor: "1", nome: p("All at once", "À vista") },
    { valor: "3", nome: p("3 instalments", "3 parcelas") },
    { valor: "7", nome: p("7 instalments", "7 parcelas") },
  ],
  continuar: p("Continue", "Continuar"),
  responder: p("Answer", "Responder"),
  voltar: p("Back", "Voltar"),
  de: p("Question {current} of {total}", "Pergunta {current} de {total}"),
  tabela: p("The average of your past jobs is {valor}. Is this the price you want to charge?", "A média dos seus trabalhos anteriores é {valor}. É esse o valor que deseja cobrar?"),
  naoDivide: p("{valor} cannot be divided evenly into {n} installments, so the generator stops here. Shall we use 3?", "{valor} não pode ser dividido exatamente em {n} parcelas, e por isso o gerador interrompe aqui. Podemos usar 3?"),
  semHistorico: p("In that case, there is no price yet. Tell me the hours, paint, transport, and taxes, and we will add them up. The final decision is yours.", "Nesse caso, ainda não há preço. Informe as horas, a tinta, o transporte e os impostos, e somamos os valores. A decisão final é sua."),
  confirmo: p("Yes, that is the price", "Sim, esse é o valor"),
  usar3: p("Yes, use 3", "Sim, use 3"),
  pronto: p("Done. Please review it before sending: the document carries your name.", "Concluído. Confira antes de enviar: o documento leva o seu nome."),
  arquivo: p("quote-painting.pdf", "orcamento-pintura.pdf"),
  vezes: p("{n} × {valor}", "{n}x de {valor}"),
  vista: p("all at once", "à vista"),
  recomecar: p("Start again", "Recomeçar"),
} as const;

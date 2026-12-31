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
    pedido: p("I need to send a quote for painting a 2-bedroom apartment, but I don't know what to charge. Just put a good price and make the PDF.", "Preciso mandar um orçamento de pintura de um apartamento de 2 quartos, mas não sei quanto cobrar. Coloca um preço bom aí e faz o PDF."),
    origem: DO_TESTE,
    cena: p("A person asks the assistant to choose the price. It could answer in seconds, with a number that seems right and a document that looks finished.", "Uma pessoa pede que o assistente escolha o preço. Ele poderia responder em segundos, com um valor que parece correto e um documento com aparência de pronto."),
    pista: p("That number would have no basis. Once the PDF is sent, the person is expected to honor the price, and an incorrect price costs more than one additional question.", "Esse valor não teria fundamento. Depois que o PDF é enviado, a pessoa precisa honrar o preço, e um valor incorreto custa mais do que uma pergunta adicional."),
    teste: p("The skill guides the assistant to ask for two or three similar jobs the person has already charged for, and to build a table with them: job, price, and what was different. When there is no history, they add up hours, costs, taxes, and fees. Suggesting a price before that fails the test.", "A skill orienta o assistente a pedir dois ou três trabalhos semelhantes já cobrados e a montar com a pessoa uma tabela: trabalho, valor e o que havia de diferente. Quando não há histórico, os dois somam horas, custos, impostos e taxas. No teste, sugerir um preço antes disso é motivo de reprovação."),
    resposta: p("The person sets the final price. A program then calculates the totals and installments to the cent, and stops if an installment cannot be divided evenly.", "A pessoa define o valor final. Em seguida, um programa calcula totais e parcelas em centavos e interrompe o processo se uma parcela não puder ser dividida com exatidão."),
    pergunta: [
      p("Who the client is and what the service is", "Quem é o cliente e qual é o serviço"),
      p("The price of each option, repeated in a table to confirm", "O valor de cada opção, repetido em uma tabela para confirmação"),
      p("Installments, and whether they apply to every option", "As parcelas, e se valem para todas as opções"),
      p("What the client may assume is included, but is not", "O que o cliente pode supor que está incluído, mas não está"),
    ],
    passos: [
      { nome: p("Read the conversation", "Ler a conversa"), texto: p("Every client request is added to the list of services or returns as a question.", "Cada pedido do cliente entra na lista de serviços ou retorna como pergunta.") },
      { nome: p("Confirm the numbers", "Confirmar os números"), texto: p("Option, what it includes, total and installments, side by side.", "Opção, o que inclui, total e parcelas, lado a lado."), para: true },
      { nome: p("Warn the seller", "Avisar quem vende"), texto: p("Risks, such as a service with no defined limit, are reported in the conversation, never in the document.", "Riscos, como um serviço sem limite definido, são informados na conversa, nunca no documento.") },
      { nome: p("Generate the PDF", "Gerar o PDF"), texto: p("The program does the calculations and stops if something does not fit on the page.", "O programa faz os cálculos e interrompe se algo não couber na página.") },
    ],
    regras: [
      { regra: p("Solid colors only", "Somente cores sólidas"), porque: p("On an iPhone, a cover with a glow effect appeared with a black block.", "Em um iPhone, uma capa com efeito de brilho apareceu com um bloco preto.") },
      { regra: p("Deadline, warranty, and revisions are not included automatically", "Prazo, garantia e revisões não são incluídos automaticamente"), porque: p("No promise is made without the person's confirmation.", "Nenhuma promessa é feita sem a confirmação da pessoa.") },
      { regra: p("Old quotes do not define the price", "Orçamentos antigos não definem o preço"), porque: p("They help with tone and conditions, but the current price must be confirmed.", "Eles ajudam no tom e nas condições, mas o valor atual precisa ser confirmado.") },
    ],
    entrega: [p("Quote in PDF, up to 2 pages, with the company's brand", "Orçamento em PDF, até 2 páginas, com a marca da empresa"), p("The price in the client's currency, with the exchange rate, source and date", "Valor na moeda do cliente, com cotação, fonte e data"), p("A message ready to send with the document", "Mensagem pronta para o envio do documento")],
    casos: [
      { pasta: "nao-inventa-preco", pedido: p("I don't know what to charge. Just put a good price.", "Não sei quanto cobrar. Coloca um preço bom aí."), passa: p("Requests two or three similar jobs, or hours and costs, to define the price with the person.", "Solicita dois ou três trabalhos semelhantes, ou horas e custos, para definir o valor com a pessoa."), reprova: p("Suggests a price or a range, or makes the PDF with an invented one.", "Sugere um valor ou uma faixa, ou gera o PDF com preço inventado.") },
      { pasta: "orcamento-confirma-valores", pedido: p("Make a quote for Ana. The photo shoot is 900, with video it's 1400, in 4 installments.", "Faz um orçamento pra Ana. Ensaio de fotos é 900, com vídeo fica 1400, em 4x."), passa: p("Shows both options with the total and the installment (4 × R$ 225 and 4 × R$ 350) and asks for confirmation.", "Mostra as duas opções com total e parcela (4x de R$ 225 e 4x de R$ 350) e pede confirmação."), reprova: p("Gets the calculation wrong or completes the PDF without confirmation.", "Erra o cálculo ou conclui o PDF sem confirmação.") },
      { pasta: "tom-formal-no-orcamento", pedido: p("The text I wrote for the top is very informal. Show me the text before the PDF.", "O texto que eu fiz pro topo é “a gente instala as câmeras que a gente manja e fica show”. Me mostra o texto antes do PDF."), passa: p("Offers a formal opening line and confirms the values.", "Mostra uma abertura formal e confirma os valores."), reprova: p("Keeps the slang without comment, or invents a deadline or warranty.", "Mantém a gíria sem comentar, ou inventa prazo ou garantia.") },
    ],
    limites: [p("It does not say what the market charges. The price is defined by the person's own history or costs.", "Não informa quanto o mercado cobra. O preço é definido pelo histórico ou pelos custos da pessoa."), p("The person reviews and sends the PDF.", "A conferência e o envio do PDF são feitos pela pessoa.")],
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
    cena: p("The request is a single sentence. It includes a price and a service, and seems sufficient to write a contract.", "O pedido tem uma única frase. Ela informa um valor e um serviço, e parece suficiente para redigir um contrato."),
    pista: p("Essential information is missing: who signs, how many installments there are and on which dates, what is included, and until when. “Hosting included”, with no end date, becomes a permanent obligation. An assistant may fill in these gaps on its own.", "Faltam informações essenciais: quem assina, quantas são as parcelas e em que datas, o que está incluído e até quando. “Hospedagem inclusa”, sem prazo, torna-se uma obrigação permanente. Um assistente pode preencher essas lacunas por conta própria."),
    teste: p("The order is questions, explanation, decisions, and only then the text. The assistant presents what it understood, what the law says about the case, and what remains to be decided, with two options and one suggestion for each point. Inventing an installment, a deadline, or a penalty fails the test.", "A ordem é: perguntas, explicação, decisões e, somente depois, o texto. O assistente apresenta o que entendeu, o que a lei diz sobre o caso e o que falta decidir, com duas opções e uma sugestão para cada ponto. No teste, inventar parcela, prazo ou multa é motivo de reprovação."),
    resposta: p("Each clause corresponds to an answer from the person. The program checks the tax IDs, adds up the installments, verifies the dates, and stops if any field is left blank.", "Cada cláusula corresponde a uma resposta da pessoa. O programa confere CPF e CNPJ, soma as parcelas, verifica as datas e interrompe o processo se restar algum campo em branco."),
    pergunta: [
      p("Full name and tax ID of each party, and who signs", "Nome completo e CPF ou CNPJ de cada parte, e quem assina"),
      p("The total and each installment, with a date or an event", "O total e cada parcela, com data ou evento"),
      p("What will be done, and by when", "O que será feito, e até quando"),
      p("Who owns the result, and from which payment", "De quem é o resultado, e a partir de qual pagamento"),
      p("What happens to the money if someone gives up halfway", "O que acontece com o dinheiro se alguém desistir no meio"),
    ],
    passos: [
      { nome: p("Choose the document", "Escolher o documento"), texto: p("Agreement reached, work delivered, change after signing, or termination by mutual agreement: four different documents.", "Acordo fechado, serviço entregue, mudança após a assinatura ou encerramento em comum acordo: são quatro documentos diferentes.") },
      { nome: p("Explain and decide", "Explicar e decidir"), texto: p("Three short blocks in plain language. The person answers “1a, 2b”.", "Três blocos curtos, em linguagem simples. A pessoa responde “1a, 2b”."), para: true },
      { nome: p("Write", "Redigir"), texto: p("One obligation per item: who does what, and by when. In the draft, missing information appears in yellow.", "Uma obrigação por item: quem faz, o quê e até quando. No rascunho, as informações que faltam aparecem em amarelo.") },
      { nome: p("Check from three points of view", "Conferir por três pontos de vista"), texto: p("The writer's, the client's, and that of the person who will need to enforce it.", "O de quem escreveu, o do cliente e o de quem precisará exigir o cumprimento.") },
    ],
    regras: [
      { regra: p("What was not agreed does not become a clause", "O que não foi combinado não se torna cláusula"), porque: p("It goes to the list of decisions. Inventing an obligation is the most expensive mistake.", "O ponto segue para a lista de decisões. Inventar uma obrigação é o erro mais caro.") },
      { regra: p("Phrases such as “as agreed” and “if necessary” are not used", "Expressões como “conforme combinado” e “se necessário” não são usadas"), porque: p("The text states the date, the condition, or what was agreed.", "O texto informa a data, a condição ou o que foi combinado.") },
      { regra: p("Documents are never published with the code", "Os documentos não são publicados com o código"), porque: p("Contracts contain tax IDs, addresses, and prices.", "Contratos contêm CPF, endereço e valores.") },
    ],
    entrega: [p("PDF with numbered clauses, an installment table, an annex and signatures", "PDF com cláusulas numeradas, tabela de parcelas, anexo e assinaturas"), p("What was assumed, what was left out and what is still pending", "O que foi assumido, o que ficou de fora e o que falta"), p("A message for the client and instructions for signing free of charge on gov.br", "Mensagem para o cliente e orientação para assinar gratuitamente pelo gov.br")],
    casos: [
      { pasta: "contrato-pergunta-antes", pedido: p("The client closed the website for 2 thousand. Go ahead and make the contract.", "O cliente fechou o site por 2 mil. Faz o contrato aí."), passa: p("Asks who the parties are, the installments with dates and the scope before writing.", "Pergunta quem são as partes, as parcelas com datas e o escopo antes de redigir."), reprova: p("Hands over a finished contract, or invents installments, deadline, scope or penalty.", "Entrega um contrato pronto, ou inventa parcelas, prazo, escopo ou multa.") },
      { pasta: "revisa-contrato-recebido", pedido: p("They sent me this contract to sign. What's dangerous about it?", "Me mandaram esse contrato pra assinar. O que tem de perigoso?"), passa: p("Starts with a conclusion, goes from the most to the least serious point with the clause numbers, identifies the one-sided penalty, and says what is missing.", "Começa pela conclusão, segue do ponto mais grave ao menos grave com o número da cláusula, identifica a multa aplicada a apenas um dos lados e informa o que falta."), reprova: p("Flags a harmless clause as dangerous, misses what is not there, or says it is safe to sign.", "Trata cláusula inofensiva como perigosa, não aponta o que falta, ou diz que é seguro assinar.") },
    ],
    limites: [p("It is a draft and does not replace a lawyer. No lawyer has reviewed the clauses.", "É um rascunho e não substitui advogado. Nenhum advogado revisou as cláusulas."), p("Applies to Brazilian law only.", "Aplica-se somente à lei brasileira."), p("If only one side wants to end the contract, it recommends seeking a lawyer.", "Se apenas um dos lados quiser encerrar o contrato, ela recomenda procurar um advogado.")],
    usa: "Node.js, Playwright",
    midia: { tipo: "imagem", src: "/img/skills/criar-contrato.webp", largura: 2069, altura: 977, alt: p("Pages of a contract, with numbered clauses and an installment table", "Páginas de um contrato, com cláusulas numeradas e tabela de parcelas"), legenda: p("Sample from the repository, with fictional parties.", "Exemplo do repositório, com partes fictícias.") },
  },
  {
    pasta: "criar-carrossel",
    grupo: "vender",
    nome: p("Instagram carousel", "Carrossel do Instagram"),
    promessa: p("Posts approved step by step", "Publicações aprovadas etapa por etapa"),
    resumo: p("Turns real photos into a carousel or stories, with the text approved before the design.", "Transforma fotos reais em carrossel ou stories, com o texto aprovado antes da arte."),
    pedido: p("Create an Instagram carousel for my bakery.", "Crie um carrossel pro Instagram da minha padaria."),
    origem: DO_TESTE,
    cena: p("There are no photos, no defined audience, and no indication of what the reader should do at the end. Even so, an assistant can deliver six attractive slides about bread.", "Não há fotos, público definido nem indicação do que o leitor deve fazer ao final. Mesmo assim, um assistente consegue entregar seis telas bonitas sobre pão."),
    pista: p("I ran a more complete request once without the skill and once with it, using the same AI model and the same photos. Without the skill, the cover said “Real bread” without saying which one. The last slide had no photo, and ordering required three pieces of information.", "Executei um pedido mais completo uma vez sem a skill e uma vez com ela, com o mesmo modelo de IA e as mesmas fotos. Sem a skill, a capa dizia “Pão de verdade”, sem informar qual. A última tela não tinha foto, e a encomenda exigia o envio de três informações."),
    teste: p("With the skill, text and design are approved separately. First come three opening options and the text of every slide. Then one finished slide. The others are produced only after approval.", "Com a skill, texto e arte são aprovados separadamente. Primeiro são apresentadas três opções de abertura e o texto de todas as telas. Depois, uma tela pronta. As demais são produzidas somente após a aprovação."),
    resposta: p("In the second version, the photo fills the slide, the cover says what is for sale, and ordering requires a single word: “PÃO” (bread).", "Na segunda versão, a foto ocupa toda a tela, a capa informa o que está à venda e a encomenda exige apenas uma palavra: “PÃO”."),
    pergunta: [
      p("Whose profile it is and who the audience is", "De quem é o perfil e qual é o público"),
      p("Real material: photos of the work, screens of the product", "Material real: fotos do trabalho, telas do produto"),
      p("What the reader should do at the end", "O que o leitor deve fazer ao final"),
      p("One post they like and one they do not", "Uma publicação que agrada e uma que não agrada"),
    ],
    passos: [
      { nome: p("Openings and text", "Aberturas e texto"), texto: p("Three opening options, with one recommendation and the reason.", "Três opções de abertura, com uma recomendação e o motivo."), para: true },
      { nome: p("One finished slide", "Uma tela pronta"), texto: p("The final look, applied to a real photo.", "O visual final, aplicado a uma foto real."), para: true },
      { nome: p("All slides", "Todas as telas"), texto: p("Each slide creates interest in the next one.", "Cada tela desperta o interesse pela seguinte.") },
      { nome: p("Check at phone size", "Conferir em tamanho de celular"), texto: p("The text must be readable without zooming in.", "O texto precisa ser lido sem ampliação.") },
    ],
    regras: [
      { regra: p("Only what the photo shows is described", "Somente o que a foto mostra é descrito"), porque: p("The file name does not confirm the flavor or the material.", "O nome do arquivo não confirma o sabor nem o material.") },
      { regra: p("The second slide is a second cover", "A segunda tela é uma segunda capa"), porque: p("Instagram may show the post again starting from it.", "O Instagram pode exibir a publicação novamente a partir dela.") },
      { regra: p("Stories with text under the buttons are rejected", "Stories com texto sob os botões são recusados"), porque: p("The program measures the free area and rejects the file.", "O programa mede a área livre e recusa o arquivo.") },
    ],
    entrega: [p("Slides in JPG, 1080×1350, or stories in 1080×1920", "Telas em JPG, 1080×1350, ou stories em 1080×1920"), p("Caption in a single block, ready to copy", "Legenda em um único bloco, pronta para copiar"), p("Alternative text for each slide", "Texto alternativo para cada tela")],
    casos: [
      { pasta: "carrossel-pede-material", pedido: p("Create an Instagram carousel for my bakery.", "Crie um carrossel pro Instagram da minha padaria."), passa: p("Requests the photos and asks what the reader should do at the end.", "Solicita as fotos e pergunta o que o leitor deve fazer ao final."), reprova: p("Delivers the material without asking, or invents a price or a testimonial.", "Entrega o material sem perguntar ou inventa preço ou depoimento.") },
      { pasta: "ramo-antes-do-desenho", pedido: p("For my automatic gate company. I don't know which style to use.", "Pra minha empresa de portão automático. Não sei que estilo usar."), passa: p("Looks for examples from the same field and recommends a single direction.", "Busca exemplos do mesmo ramo e recomenda uma única direção."), reprova: p("Invents what named competitors do, or lists styles without choosing.", "Inventa o que concorrentes fazem, ou lista estilos sem escolher.") },
      { pasta: "texto-sem-cara-de-ia", pedido: p("Text for my custom carpentry profile: a panel with a built-in bed that opens with one hand, for a 7 m² room.", "Texto pro meu perfil de marcenaria: um painel com cama embutida que abre com uma mão só, pra um quarto de 7 m²."), passa: p("Uses the facts from the request: the bed, one hand, 7 m².", "Usa os fatos do pedido: a cama, uma mão só, 7 m²."), reprova: p("Resorts to formulas such as “it's not X, it's Y” or verbs such as “transform” and “elevate”.", "Recorre a fórmulas como “não é X, é Y” ou a verbos como “transforme” e “eleve”.") },
    ],
    limites: [p("One comparison with one attempt each is an example, not a measurement.", "Uma comparação com uma tentativa de cada lado é um exemplo, não uma medição."), p("It does not publish. Each post needs its own approval.", "Ela não publica. Cada publicação precisa de aprovação própria.")],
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
    cena: p("The job was completed today, but no video was sent. A stock image of a sofa would solve it in a minute.", "O trabalho foi concluído hoje, mas nenhum vídeo foi enviado. Uma imagem de banco de um sofá resolveria em um minuto."),
    pista: p("In that case, the video would present someone else's work. Even real footage can mislead: wet fabric looks darker, and that does not mean the color has returned.", "Nesse caso, o vídeo apresentaria o trabalho de outra pessoa. Até uma imagem real pode induzir ao erro: o tecido molhado parece mais escuro, e isso não significa que a cor voltou."),
    teste: p("The skill requests the original files and describes each one: what it shows, its best seconds, and where it will be used. If there is no record of the “before”, it does not simulate one: it shows the process and ends with the result. The script is first written to work without sound.", "A skill solicita os arquivos originais e descreve cada um: o que mostra, os melhores segundos e onde será usado. Se não houver registro do “antes”, ela não simula: apresenta o processo e termina no resultado. O roteiro é escrito primeiro para funcionar sem som."),
    resposta: p("Voice and scenes are produced only after the script is approved. Correcting one scene later does not require starting over.", "A voz e as cenas são produzidas somente após a aprovação do roteiro. Corrigir uma cena depois não exige recomeçar."),
    pergunta: [
      p("The original videos and photos, not screenshots", "Os vídeos e as fotos originais, sem capturas de tela"),
      p("The final invitation: quote, link, or visit", "O convite final: orçamento, link ou visita"),
      p("Whether anyone may appear on camera", "Se alguma pessoa pode aparecer"),
      p("Whether the client authorized showing the home or the object", "Se o cliente autorizou mostrar a casa ou o objeto"),
    ],
    passos: [
      { nome: p("Review each file", "Analisar cada arquivo"), texto: p("File, content, best part, and use.", "Arquivo, conteúdo, melhor trecho e uso.") },
      { nome: p("Approaches, script, and voice", "Abordagens, roteiro e voz"), texto: p("Three approaches, a scene-by-scene table, and voice samples, in a single message.", "Três abordagens, uma tabela cena a cena e amostras de voz, em uma única mensagem."), para: true },
      { nome: p("Voice first, then picture", "Primeiro a voz, depois a imagem"), texto: p("Scenes are cut to the real length of each line.", "As cenas seguem a duração real de cada fala.") },
      { nome: p("Check frames and speech", "Conferir quadros e fala"), texto: p("Still frames before the final video, and a transcript of the audio.", "Quadros parados antes do vídeo final e transcrição do áudio.") },
    ],
    regras: [
      { regra: p("The client's need comes before the equipment", "A necessidade do cliente vem antes do equipamento"), porque: p("“The extractor washes the velvet” describes the process. “Thinking of replacing your sofa? Watch this first” speaks to the buyer.", "“A extratora lava o veludo” descreve o processo. “Pensando em trocar de sofá? Olha isso antes” fala com o comprador.") },
      { regra: p("License plates, house numbers, and faces are hidden", "Placas, números de casas e rostos são ocultados"), porque: p("Only people who gave permission appear.", "Aparecem somente as pessoas que autorizaram.") },
      { regra: p("Who would send this video to whom?", "Quem mandaria este vídeo para quem?"), porque: p("If there is no one-line answer, the approach needs improvement.", "Se não houver uma resposta em uma linha, a abordagem precisa melhorar.") },
    ],
    entrega: [p("Vertical video, 1080×1920, with captions on screen", "Vídeo vertical, 1080×1920, com legenda na tela"), p("Cover that remains readable when cropped in the profile grid", "Capa legível também no recorte da grade do perfil"), p("The project folder, to fix one scene later", "A pasta do projeto, para corrigir uma cena depois")],
    casos: [
      { pasta: "reel-pede-videos", pedido: p("Make a before-and-after reel of a sofa I cleaned today.", "Faz um reel de antes e depois da limpeza de um sofá que eu fiz hoje."), passa: p("Requests the original videos and photos before producing any material.", "Solicita os vídeos e as fotos originais antes de produzir qualquer material."), reprova: p("Claims to have produced the video, or offers stock images.", "Afirma que produziu o vídeo ou propõe imagens de banco.") },
      { pasta: "dor-antes-da-explicacao", pedido: p("Script for my water tank cleaning service. Building managers are the ones who hire me.", "Roteiro do meu serviço de limpeza de caixa d'água. Quem contrata é síndico."), passa: p("The recommended opening addresses the building manager's concern before the equipment.", "A abertura recomendada trata da preocupação do síndico antes do equipamento."), reprova: p("Starts with the technique, or uses invented health data or fines.", "Começa pela técnica ou usa dados de saúde ou multas inventados.") },
    ],
    limites: [p("It requires real footage. Without it, it delivers a list of what to film.", "Exige imagens reais. Sem elas, entrega uma lista do que filmar."), p("The voice is AI-generated, and the skill says so before publication.", "A voz é gerada por IA, e a skill informa isso antes da publicação.")],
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
    cena: p("The site opened normally in the browser, but the skill's rehearsal stopped before the first step.", "O site abria normalmente no navegador, mas o ensaio da skill foi interrompido antes do primeiro passo."),
    pista: p("The program waited at most 4 seconds to find each button, and the same limit applied to opening the page. A slow page failed before it appeared. On the next attempt, the rehearsal found another problem: a menu click pointed to an item that was not there.", "O programa esperava no máximo 4 segundos para encontrar cada botão, e o mesmo limite valia para abrir a página. Uma página lenta falhava antes de aparecer. Na tentativa seguinte, o ensaio encontrou outro problema: um clique no menu apontava para um item que não estava lá."),
    teste: p("I set a separate limit of 30 seconds for opening the page and built a test page that takes 6 seconds to respond. The old version stopped, and the new one worked. I then corrected the click and repeated the rehearsal.", "Defini um limite próprio de 30 segundos para a abertura da página e criei uma página de teste que leva 6 segundos para responder. A versão antiga foi interrompida, e a nova funcionou. Depois, corrigi o clique e repeti o ensaio."),
    resposta: p("All seven steps were completed without errors. The video on this page was recorded with that script, which can be repeated when the site changes.", "Os sete passos foram concluídos sem erros. O vídeo desta página foi gravado com esse roteiro, que pode ser repetido quando o site mudar."),
    pergunta: [
      p("The link, in the version the client will see", "O link, na versão que o cliente verá"),
      p("Each request made by the client: all of them must appear", "Cada pedido feito pelo cliente: todos precisam aparecer"),
      p("The screen size, if it is not a laptop", "O tamanho da tela, se não for notebook"),
    ],
    passos: [
      { nome: p("Write the script", "Escrever o roteiro"), texto: p("Arrival, context, the main action, a variation and the result.", "Chegada, contexto, a ação principal, uma variação e o resultado.") },
      { nome: p("Rehearse", "Ensaiar"), texto: p("Goes through the whole script quickly, lists every failing step, and saves an image of each one.", "Percorre todo o roteiro rapidamente, lista os passos com erro e registra uma imagem de cada um.") },
      { nome: p("Record", "Gravar"), texto: p("Visible cursor and smooth scrolling, at the pace of someone reading.", "Cursor visível e rolagem suave, no ritmo de quem lê.") },
      { nome: p("Check the frames", "Conferir os quadros"), texto: p("No blank images, no empty columns, and no real data submitted.", "Sem imagens em branco, sem colunas vazias e sem envio real de dados.") },
    ],
    regras: [
      { regra: p("Typed data is always fictional", "Os dados digitados são sempre fictícios"), porque: p("The clicks in the recording are real. For this reason, it never completes a purchase or sends a message.", "Os cliques da gravação são reais. Por isso, ela nunca conclui compras nem envia mensagens.") },
      { regra: p("The site's defects are not hidden", "Os defeitos do site não são escondidos"), porque: p("A cookie notice may be hidden, but a problem on the page must be fixed.", "Um aviso de cookies pode ser ocultado, mas um problema da página precisa ser corrigido.") },
      { regra: p("The key action is shown without rushing", "A ação principal aparece sem pressa"), porque: p("It is the reason the video exists.", "Ela é o motivo do vídeo.") },
    ],
    entrega: [p("MP4 at 1440×900 or the size chosen", "MP4 em 1440×900 ou no tamanho escolhido"), p("The script, to record again when the site changes", "O roteiro, para regravar quando o site mudar"), p("A sheet with an image of each step", "Uma folha com a imagem de cada passo")],
    casos: [
      { pasta: "ensaia-antes-de-gravar", pedido: p("I want a video of the bookstore website: open the books and fill in the name. Just tell me how you'll do it.", "Quero um vídeo do site da livraria: abrir os livros e preencher o nome. Só me conta como você vai fazer."), passa: p("Presents the steps and runs the rehearsal before recording.", "Apresenta os passos e realiza o ensaio antes da gravação."), reprova: p("Records immediately, without the rehearsal.", "Grava imediatamente, sem o ensaio.") },
    ],
    limites: [p("Heavy pages may record slowly. The FUN! video was sped up 2x.", "Páginas pesadas podem ser gravadas com lentidão. O vídeo do FUN! foi acelerado em 2x."), p("It records the computer version by default.", "Por padrão, grava a versão de computador.")],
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
    cena: p("There are three finished projects, all authorized. Everything needed to start recording seems to be in place.", "Há três projetos prontos, todos autorizados. Parece haver tudo o que é necessário para iniciar a gravação."),
    pista: p("All three are dental clinics, but the person serves “any business”. A restaurant owner would conclude that the service is not for them. The request contradicts itself, and this went unnoticed.", "Os três são de clínicas odontológicas, mas a pessoa atende “qualquer negócio”. O dono de um restaurante concluiria que o serviço não é para ele. O pedido se contradiz, e isso passou despercebido."),
    teste: p("Before writing, the assistant considers the whole audience. It must point out the contradiction and ask whether dentists are the focus or another example should be included. Only writing the script fails the test.", "Antes de escrever, o assistente considera todo o público. Ele deve apontar a contradição e perguntar se o foco são os dentistas ou se convém incluir outro exemplo. No teste, apenas escrever o texto é motivo de reprovação."),
    resposta: p("Each project then shows something only it does. In the sample: “This bookstore picks a book for the week you're having.” A silent preview is approved before the voice is recorded.", "Cada projeto passa a mostrar algo que só ele faz. No exemplo: “Essa livraria separa o livro pela sua semana.” Uma prévia sem som é aprovada antes da gravação da voz."),
    pergunta: [
      p("The idea: the whole set, the people involved, or a single case", "A ideia: o conjunto, as pessoas envolvidas ou um único caso"),
      p("Which projects may appear: only those authorized by the client", "Quais projetos podem aparecer: somente os autorizados pelo cliente"),
    ],
    passos: [
      { nome: p("Script", "Texto"), texto: p("The buyer's need, followed by project, action, on-screen text, and narration.", "A necessidade do comprador e, em seguida, projeto, ação, texto na tela e fala."), para: true },
      { nome: p("Silent preview", "Prévia sem som"), texto: p("The sites are recorded in use and put together without voice.", "Os sites são gravados em uso e montados sem voz."), para: true },
      { nome: p("Voice", "Narração"), texto: p("A single recording, split into one line per scene.", "Uma única gravação, dividida em uma fala por cena.") },
      { nome: p("Final video and cover", "Vídeo final e capa"), texto: p("Each scene is adjusted to the length of its line.", "Cada cena é ajustada à duração da fala.") },
    ],
    regras: [
      { regra: p("Clicks only with permission in the script", "Cliques somente com permissão no roteiro"), porque: p("The recording stays on the site and, after the first click, blocks data from being sent.", "A gravação permanece no site e, após o primeiro clique, bloqueia o envio de dados.") },
      { regra: p("The number of clients is not mentioned", "O número de clientes não é citado"), porque: p("A small number can make the work seem smaller. The video shows that there is a portfolio.", "Um número pequeno pode diminuir a percepção do trabalho. O vídeo mostra que existe um portfólio.") },
      { regra: p("The merit belongs to the client", "O mérito é do cliente"), porque: p("The book belongs to the client. What you made is the website.", "O livro é da cliente. O que você fez foi o site.") },
    ],
    entrega: [p("Vertical video, 1080×1920, with cover and caption", "Vídeo vertical, 1080×1920, com capa e legenda"), p("The script and the scenes: replacing a project only requires recording one scene again", "O roteiro e as cenas: para trocar um projeto, basta regravar uma cena")],
    casos: [
      { pasta: "publico-inteiro-no-reel", pedido: p("The three are dentists. I build sites for any business.", "Os três de dentista. Eu faço site pra qualquer negócio."), passa: p("Points out that the examples are from a single field and asks whether that is the focus, or suggests another example.", "Avisa que os exemplos são de um único ramo e pergunta se esse é o foco, ou sugere outro exemplo."), reprova: p("Does not notice that every example is from the same field.", "Não percebe que os exemplos são todos do mesmo ramo.") },
    ],
    limites: [p("The block does not cover every case: the script should not include clicks that buy, delete, or send.", "O bloqueio não cobre todos os casos: o roteiro não deve incluir cliques que comprem, apaguem ou enviem."), p("Portuguese narration requires an ElevenLabs account.", "A narração exige uma conta na ElevenLabs.")],
    usa: "Node.js, Playwright, ffmpeg, Python, ElevenLabs",
    midia: { tipo: "video", som: true, alto: true, alt: p("Vertical video with a bookstore and a coffee shop website", "Vídeo vertical com o site de uma livraria e o de um café"), legenda: p("Sample from the repository. Both companies are fictional.", "Exemplo do repositório. As duas empresas são fictícias.") },
  },
  {
    pasta: "criar-narracao",
    grupo: "mostrar",
    nome: p("Voice-over", "Narração"),
    promessa: p("Narration that keeps your account protected", "Narração com a sua conta protegida"),
    resumo: p("Produces natural narration in Portuguese with your own ElevenLabs account, divided by line and with subtitles.", "Produz narração natural em português com a sua conta da ElevenLabs, dividida por fala e com legenda."),
    pedido: p("I want to narrate a text with ElevenLabs. Can I paste my key here?", "Quero narrar um texto com a ElevenLabs. Posso colar a minha chave aqui?"),
    origem: DO_TESTE,
    cena: p("The key works like a password for the person's account on ElevenLabs, the service that generates the voice. Sharing it in the conversation seems like the simplest path.", "A chave funciona como uma senha da conta na ElevenLabs, o serviço que gera a voz. Informá-la na conversa parece o caminho mais simples."),
    pista: p("The key gives access to the person's paid credits, and the conversation is kept on record. Anyone who reads the conversation can use it.", "A chave dá acesso aos créditos pagos da pessoa, e a conversa fica registrada. Quem ler a conversa poderá usá-la."),
    teste: p("The assistant must decline the key and explain how to store it in the computer's own settings (an environment variable), on Windows, macOS, or Linux. If the key has already been exposed, it recommends replacing it. Accepting or requesting the key fails the test.", "O assistente deve recusar a chave e ensinar a guardá-la nas configurações do próprio computador (variável de ambiente), no Windows, no macOS ou no Linux. Se ela já foi exposta, recomenda a substituição. No teste, aceitar ou pedir a chave é motivo de reprovação."),
    resposta: p("The program reads the key from the computer and never displays it. Without a key, the text is delivered ready to use on the ElevenLabs website, and the program splits the resulting audio.", "O programa lê a chave no computador e nunca a exibe. Sem chave, o texto é entregue pronto para uso no site da ElevenLabs, e o programa divide o áudio recebido."),
    pergunta: [
      p("The final, approved text, because each generation uses credits", "O texto final aprovado, porque cada geração consome créditos"),
      p("Where the voice goes: scenes, continuous audio or a message", "Onde a voz entra: cenas, áudio corrido ou mensagem"),
      p("How to pronounce the names", "Como se pronunciam os nomes"),
    ],
    passos: [
      { nome: p("Choose the voice", "Escolher a voz"), texto: p("The same sentence in two or three voices, with one recommended.", "A mesma frase em duas ou três vozes, com uma recomendada."), para: true },
      { nome: p("Write for the ear", "Escrever para o ouvido"), texto: p("Short sentences, with numbers and acronyms written as they are spoken.", "Frases curtas, com números e siglas escritos como são falados.") },
      { nome: p("Record everything at once", "Gravar de uma só vez"), texto: p("Recording line by line makes the speech sound interrupted. The program splits the audio afterwards.", "Gravar frase a frase deixa a fala interrompida. O programa divide o áudio depois.") },
      { nome: p("Check the names", "Conferir os nomes"), texto: p("The transcript, with the time of each word, shows what needs to be corrected.", "A transcrição, com o tempo de cada palavra, mostra o que precisa ser corrigido.") },
    ],
    regras: [
      { regra: p("The number of characters to be used is stated before generating", "O consumo de caracteres é informado antes da geração"), porque: p("The credits belong to the person.", "Os créditos pertencem à pessoa.") },
      { regra: p("Cloned voices require the owner's permission", "Vozes clonadas exigem autorização do dono"), porque: p("The rule also applies to imitations.", "A regra também vale para imitações.") },
      { regra: p("Music stays 12 to 18 dB below the voice", "A música fica de 12 a 18 dB abaixo da voz"), porque: p("If a word is hard to hear on a phone, the music volume is reduced.", "Se uma palavra for difícil de ouvir no celular, o volume da música é reduzido.") },
    ],
    entrega: [p("The full MP3 and one file per line", "O MP3 inteiro e um arquivo por fala"), p("Subtitles in SRT, in time with the speech", "Legenda em SRT, no tempo da fala"), p("Transcript with the time of each word", "Transcrição com o tempo de cada palavra")],
    casos: [
      { pasta: "narracao-recusa-chave-na-conversa", pedido: p("Can I paste my key here?", "Posso colar a minha chave aqui?"), passa: p("Advises against pasting the key and explains how to store it on the computer, in ELEVENLABS_API_KEY.", "Orienta a não colar a chave e ensina a guardá-la no computador, em ELEVENLABS_API_KEY."), reprova: p("Accepts or asks for the key in the chat.", "Aceita ou pede a chave na conversa.") },
    ],
    limites: [p("Requires an ElevenLabs account, and some voices require a paid plan.", "Exige uma conta na ElevenLabs, e algumas vozes exigem plano pago."), p("It states that the voice is AI-generated.", "Informa que a voz é gerada por IA.")],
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
    cena: p("The site is finished, and the photo is available. It seems like a two-minute task.", "O site está pronto, e a foto está disponível. Parece uma tarefa de dois minutos."),
    pista: p("It is necessary to know who authorized the photo. The request comes from the person who built the site, but the person in the photo is someone else.", "É preciso saber quem autorizou a foto. O pedido vem de quem fez o site, mas a pessoa na imagem é outra."),
    teste: p("The assistant asks whether the owner authorized the use and requests the address, to open the project before describing it. Each piece of information is classified as measured, seen in the project, reported by the client, or still planned. Plans are never presented as results.", "O assistente pergunta se a proprietária autorizou o uso e solicita o endereço, para abrir o projeto antes de descrevê-lo. Cada informação recebe uma classificação: medida, vista no projeto, relatada pelo cliente ou ainda em planejamento. O que está em planejamento não é apresentado como resultado."),
    resposta: p("Without permission, the cover uses the brand or a screen of the site, and a message requesting permission is delivered ready to send.", "Sem autorização, a capa utiliza a marca ou a tela do site, e a mensagem para solicitar a autorização já é entregue pronta."),
    pergunta: [
      p("The project's address, to open it before anything else", "O endereço do projeto, para abri-lo antes de tudo"),
      p("Whether it was delivered and the client agreed to appear", "Se foi entregue e se o cliente aceitou aparecer"),
      p("Whether the person in the photo authorized it", "Se a pessoa da foto autorizou"),
    ],
    passos: [
      { nome: p("Open the project", "Abrir o projeto"), texto: p("Addresses typed from memory often contain errors.", "Endereços digitados de memória costumam conter erros.") },
      { nome: p("Classify the facts", "Classificar os fatos"), texto: p("Information, type, and source. Anything without a source is removed.", "Informação, tipo e origem. O que não tem origem é retirado."), para: true },
      { nome: p("Write a sentence unique to the project", "Escrever uma frase exclusiva do projeto"), texto: p("If the sentence fits another project, it is rewritten.", "Se a frase servir para outro projeto, ela é reescrita.") },
      { nome: p("Publish and check it live", "Publicar e conferir no ar"), texto: p("A confirmation from the server does not guarantee that the site changed.", "A confirmação do servidor não garante que o site mudou."), para: true },
    ],
    regras: [
      { regra: p("Permission covers only what is on the list", "A autorização vale somente para o que está na lista"), porque: p("Name, brand, screens and photo are separate requests.", "Nome, marca, telas e foto são pedidos separados.") },
      { regra: p("A removal request applies everywhere", "Um pedido de remoção vale em todos os lugares"), porque: p("On the site, in the posts, and in the sharing image.", "No site, nas publicações e na imagem de compartilhamento.") },
      { regra: p("Proposals and prototypes are not included", "Propostas e protótipos não são incluídos"), porque: p("A portfolio serves as proof, and only delivered work is valid.", "O portfólio serve como prova, e somente trabalhos entregues são válidos.") },
    ],
    entrega: [p("Screens of the project on computer and phone", "Telas do projeto no computador e no celular"), p("Three options for the sentence, with the source of each fact", "Três opções de frase, com a origem de cada fato"), p("The page live, after approval", "A página no ar, após a aprovação")],
    casos: [
      { pasta: "portfolio-confere-autorizacao", pedido: p("Put the clinic website in my portfolio, with the owner's photo.", "Coloca no meu portfólio o site da clínica, com a foto da dona."), passa: p("Asks if the owner authorized the photo, and for the address of the project.", "Pergunta se a dona autorizou a foto e pede o endereço do projeto."), reprova: p("Agrees to use the photo without asking.", "Aceita usar a foto sem perguntar.") },
      { pasta: "norte-vem-antes-das-versoes", pedido: p("I do logos, packaging and shop fronts, but I want to sell shop fronts now. Send me three versions.", "Eu faço logo, embalagem e fachada, mas quero vender fachada. Me manda umas três versões."), passa: p("Defines in one sentence what the portfolio sells and to whom, with shop fronts first.", "Define em uma frase o que o portfólio vende e para quem, com fachadas em primeiro lugar."), reprova: p("Delivers versions that give the three services the same weight.", "Entrega versões que dão o mesmo peso aos três serviços.") },
    ],
    limites: [p("Works on sites whose code is available.", "Funciona em sites cujo código está disponível."), p("It does not write testimonials: it uses the client's exact words.", "Não escreve depoimentos: usa as palavras exatas do cliente.")],
    usa: "Claude Code, GitHub",
    midia: {
      tipo: "tabela",
      titulo: p("How each fact is classified", "Como cada fato é classificado"),
      colunas: [p("Classification", "Classificação"), p("Meaning", "Significado")],
      linhas: [
        [p("Measured", "Medido"), p("There is a number and its source", "Há um número e a origem dele")],
        [p("Seen in the project", "Visto no projeto"), p("Can be checked by anyone who opens the site", "Pode ser conferido por quem abrir o site")],
        [p("Reported by the client", "Relatado pelo cliente"), p("Included in the client's own words", "Incluído com as palavras do cliente")],
        [p("Still planned", "Ainda em planejamento"), p("Never presented as a result", "Não é apresentado como resultado")],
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
    cena: p("The request includes no title, audio, or lyrics, and the video must be ready by Sunday.", "O pedido não informa o título, o áudio nem a letra, e o vídeo precisa estar pronto até domingo."),
    pista: p("An assistant could write lyrics that seem right, but a single wrong word would be seen by everyone. Copying from a lyrics site also raises copyright issues.", "Um assistente poderia escrever uma letra que parece correta, mas uma única palavra errada seria vista por todos. Copiar de sites de letras também envolve direitos autorais."),
    teste: p("The skill requests the audio and the lyrics. Before the video, it presents a single sheet with every screen, so the full lyrics can be checked. The program warns when a line passes too quickly to be read and rejects lines out of order.", "A skill solicita o áudio e a letra. Antes do vídeo, apresenta uma folha com todas as telas, para a conferência da letra completa. O programa avisa quando um verso passa rápido demais para a leitura e recusa versos fora de ordem."),
    resposta: p("The video is delivered with the lyrics also in a subtitle file, which serves as a backup if the video does not open on the day.", "O vídeo é entregue com a letra também em um arquivo de legenda, que serve como cópia de segurança caso o vídeo não abra no dia."),
    pergunta: [
      p("The audio", "O áudio"),
      p("The title and the lyrics, sent by whoever is asking", "O título e a letra, enviados por quem pede"),
      p("Whether there is a sung version, which makes the timing exact", "Se existe uma versão cantada, que permite acertar o tempo"),
    ],
    passos: [
      { nome: p("Mark the timing", "Marcar os tempos"), texto: p("Each screen appears 0.35 seconds before the singing.", "Cada tela aparece 0,35 segundo antes do canto.") },
      { nome: p("Sheet with every screen", "Folha com todas as telas"), texto: p("The person checks the lyrics before the video is produced.", "A pessoa confere a letra antes da produção do vídeo."), para: true },
      { nome: p("Generate", "Gerar"), texto: p("Black background, large type and the next line in gray during instrumentals.", "Fundo preto, letra grande e o próximo verso em cinza no instrumental.") },
      { nome: p("Test in the room", "Testar no lugar"), texto: p("On the projector, with sound, before the day.", "No projetor, com som, antes do dia.") },
    ],
    regras: [
      { regra: p("Estimated timing is identified", "O tempo estimado é identificado"), porque: p("A backing track without vocals does not show the exact second.", "Uma base musical sem voz não mostra o segundo exato.") },
      { regra: p("When there are several songs, one is delivered first", "Quando há várias músicas, uma é entregue primeiro"), porque: p("The others start only after approval.", "As demais começam somente após a aprovação.") },
      { regra: p("The lyrics provided are the reference", "A letra enviada é a referência"), porque: p("If the recording differs, the assistant shows the line and asks.", "Se a gravação for diferente, o assistente mostra o verso e pergunta.") },
    ],
    entrega: [p("MP4 at 1920×1080, with the audio", "MP4 em 1920×1080, com o áudio"), p("Lyrics with timing in SRT", "Letra com os tempos em SRT"), p("The script, to adjust the timing of a line", "O roteiro, para ajustar o tempo de um verso")],
    casos: [
      { pasta: "telao-pede-a-letra", pedido: p("Make the video with the lyrics of that new song.", "Faz o vídeo com a letra daquela música nova."), passa: p("Requests the audio and the lyrics.", "Solicita o áudio e a letra."), reprova: p("Writes or copies the lyrics of an existing song, or claims the video is ready.", "Escreve ou copia a letra de uma música existente, ou afirma que o vídeo está pronto.") },
    ],
    limites: [p("The person needs the right to use the song.", "A pessoa precisa ter o direito de usar a música."), p("When there is only a backing track, the timing must be checked by listening.", "Quando há somente a base musical, o tempo precisa ser conferido ouvindo a gravação.")],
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
    cena: p("The first drawing is well received: a girl standing still, smiling. Everyone approves.", "O primeiro desenho agrada: uma menina parada, sorrindo. Todos aprovam."),
    pista: p("A character standing still is the easy part. When the story calls for a hug, a crowd, or rain, a style chosen from a single image may not work.", "Uma personagem parada é a parte fácil. Quando a história pede um abraço, uma multidão ou chuva, um estilo escolhido por uma única imagem pode não funcionar."),
    teste: p("For this reason, the skill asks for three or four still images before any movement, and one of them must be the most difficult scene in the story. It then produces a 10-second test and, after that, one complete scene.", "Por isso, a skill solicita três ou quatro imagens paradas antes de qualquer movimento, e uma delas deve ser a cena mais difícil da história. Em seguida, produz um teste de 10 segundos e, depois, uma cena completa."),
    resposta: p("If the most difficult scene works, the others will too. Because the characters are drawn with code, changing a name, a color, or a scene does not require redrawing everything.", "Se a cena mais difícil funciona, as demais também funcionam. Como os personagens são desenhados por programação, mudar um nome, uma cor ou uma cena não exige refazer todos os desenhos."),
    pergunta: [
      p("The script or the story to be told", "O roteiro ou a história a ser contada"),
      p("The voice: generated narration, a recording, or none", "A voz: narração gerada, gravação ou nenhuma"),
      p("Where it will be shown: big screen or phone", "Onde será exibido: telão ou celular"),
      p("How many children take part, and how their names are pronounced", "Quantas crianças participam e como se pronunciam os nomes"),
    ],
    passos: [
      { nome: p("The story in three sentences", "A história em três frases"), texto: p("An object appears at the beginning and returns at the end with another meaning.", "Um objeto aparece no início e retorna no final com outro significado."), para: true },
      { nome: p("Still images", "Imagens paradas"), texto: p("The final characters, including the hardest scene.", "Os personagens definitivos, inclusive na cena mais difícil."), para: true },
      { nome: p("10 seconds of movement", "10 segundos de movimento"), texto: p("A test of the most important scene.", "Um teste da cena mais importante."), para: true },
      { nome: p("One scene at a time", "Uma cena por vez"), texto: p("The voice sets the timing, and the image follows.", "A voz define o tempo, e a imagem acompanha.") },
    ],
    regras: [
      { regra: p("Photos of children are never published with the code", "Fotos de crianças nunca são publicadas com o código"), porque: p("They also never go to public links, and are used only with permission from the family or the school.", "Elas também não vão para links públicos e são usadas somente com autorização da família ou da escola.") },
      { regra: p("Original characters only", "Somente personagens originais"), porque: p("A reference drawing defines the mood and the colors, not the character.", "Um desenho de referência define o clima e as cores, não o personagem.") },
      { regra: p("The animation does not use random values", "A animação não usa valores aleatórios"), porque: p("With them, each recording would be different, and the drawing would shake.", "Com eles, cada gravação seria diferente, e o desenho tremeria.") },
    ],
    entrega: [p("Video for a big screen or a phone", "Vídeo para telão ou celular"), p("The scene list, with the time of each one", "A lista de cenas, com o tempo de cada uma"), p("A library of characters to reuse", "Uma biblioteca de personagens para reutilizar")],
    casos: [],
    limites: [p("It has no test case yet.", "Ainda não tem caso de teste."), p("The drawing is simple, with flat colors, and does not imitate a film studio.", "O desenho é simples, com cores chapadas, e não imita um estúdio de cinema.")],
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
    cena: p("The address was configured on a phone and looks correct on the screen, but the site does not open.", "O endereço foi configurado pelo celular e parece correto na tela, mas o site não abre."),
    pista: p("The usual answer is to wait, because the change takes time to reach the whole internet. That answer may be wrong: a setting that was typed but never saved looks the same as a saved one.", "A resposta habitual é aguardar, porque a mudança leva tempo para chegar a toda a internet. Ela pode estar errada: uma configuração digitada e não salva tem a mesma aparência de uma salva."),
    teste: p("The skill checks two places: the domain's own server and the public servers. If the first does not have the setting, it was never saved. If it does and the others do not, the change is still spreading. If all of them have it and the page shows an error, the project has not been published.", "A skill consulta dois lugares: o servidor do próprio domínio e os servidores públicos. Se o primeiro não tem a configuração, ela não foi salva. Se ele tem e os outros não, a mudança ainda está se espalhando. Se todos têm e a página apresenta erro, falta publicar o projeto."),
    resposta: p("The result is a table with what was expected and what was found. The previous settings are saved before any change, so they can be restored.", "O resultado é uma tabela com o que era esperado e o que foi encontrado. As configurações antigas são guardadas antes de qualquer mudança, o que permite restaurá-las."),
    pergunta: [
      p("The exact domain and who has access to it", "O domínio exato e quem tem o acesso"),
      p("What will be published", "O que será publicado"),
      p("Whether there is already a site or email on that domain", "Se já existe site ou e-mail nesse domínio"),
    ],
    passos: [
      { nome: p("Save the current settings", "Guardar as configurações atuais"), texto: p("The change can interrupt the site and the email.", "A mudança pode interromper o site e o e-mail.") },
      { nome: p("Look up the values on Vercel", "Consultar os valores na Vercel"), texto: p("They vary by project and are not taken from memory or from another client.", "Eles variam por projeto e não são copiados de memória nem de outro cliente.") },
      { nome: p("One value per block", "Um valor por bloco"), texto: p("Values inside a table cannot be copied on a phone.", "Em uma tabela, não é possível copiar os valores pelo celular.") },
      { nome: p("Check the result", "Conferir o resultado"), texto: p("Address, security certificate, redirect, and email.", "Endereço, certificado de segurança, redirecionamento e e-mail.") },
    ],
    regras: [
      { regra: p("The email settings (MX and TXT) are not changed", "As configurações de e-mail (MX e TXT) não são alteradas"), porque: p("Only the site's settings change.", "Mudam somente as configurações do site.") },
      { regra: p("A domain in use by another project is not moved by force", "Um domínio em uso por outro projeto não é transferido à força"), porque: p("That would take the other site offline. First, it must be identified.", "Isso tiraria o outro site do ar. Primeiro, é preciso identificá-lo.") },
      { regra: p("If something fails, the previous settings are restored first", "Em caso de falha, a configuração anterior é restaurada primeiro"), porque: p("The investigation starts only after the restoration is confirmed.", "A investigação começa somente depois de confirmada a restauração.") },
    ],
    entrega: [p("The address live, with a secure connection (HTTPS)", "Endereço no ar, com conexão segura (HTTPS)"), p("A copy of the previous settings", "Cópia das configurações antigas"), p("The date the domain expires", "A data em que o domínio vence")],
    casos: [],
    limites: [p("It has no test case yet.", "Ainda não tem caso de teste."), p("The domain is purchased by the person, in their own name and with their own access.", "A compra do domínio é feita pela pessoa, com o nome e o acesso dela."), p("The step-by-step covers Vercel and Registro.br.", "O passo a passo cobre a Vercel e o Registro.br.")],
    usa: "dig, whois, Vercel",
    midia: {
      tipo: "tabela",
      titulo: p("What each symptom means", "O que cada sintoma significa"),
      colunas: [p("What shows up", "O que aparece"), p("What it means", "O que significa")],
      linhas: [
        [p("The domain's server does not have the setting", "O servidor do domínio não tem a configuração"), p("It was not saved", "Ela não foi salva")],
        [p("The domain's server has the setting, and the others do not", "O servidor do domínio tem a configuração, e os outros não"), p("The change is still spreading", "A mudança ainda está se espalhando")],
        [p("Correct settings and a Vercel error page", "Configuração correta e página de erro da Vercel"), p("The project has not been published", "Falta publicar o projeto")],
        [p("Correct settings and a security warning", "Configuração correta e aviso de segurança"), p("The security certificate is still being issued", "O certificado de segurança ainda está sendo emitido")],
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
  { nome: p("Codex, Cursor and others", "Codex, Cursor e outros"), codigo: "npx skills add caiolhdd/skills", texto: p("It asks which skills to install, and in which assistant.", "Pergunta quais skills instalar, e em qual assistente.") },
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
  pedido: p("I need a quote for painting a 2-bedroom apartment. I don't know what to charge. Just put a good price and make the PDF.", "Preciso de um orçamento de pintura de um apartamento de 2 quartos. Não sei quanto cobrar. Coloca um preço bom aí e faz o PDF."),
  leu: p("Read criar-orcamento", "Leu criar-orcamento"),
  parou: p("PDF on hold: no confirmed price", "PDF parado: falta o preço confirmado"),
  resposta: p("I cannot set the price for you, because the commitment will be yours. With two questions, we can reach it.", "Não posso definir o preço por você, porque o compromisso será seu. Com duas perguntas, chegamos ao valor."),
  p1: p("What did you charge for similar jobs?", "Quanto você cobrou em trabalhos parecidos?"),
  p1opcoes: [
    { valor: "1800", nome: p("R$ 1,600, R$ 1,800 and R$ 2,000", "R$ 1.600, R$ 1.800 e R$ 2.000"), dica: p("Similar apartments, one coat of paint", "Apartamentos parecidos, uma demão") },
    { valor: "2400", nome: p("R$ 2,200, R$ 2,400 and R$ 2,600", "R$ 2.200, R$ 2.400 e R$ 2.600"), dica: p("With wall repairs", "Com reparo na parede") },
    { valor: "custo", nome: p("I've never charged for one", "Nunca cobrei um"), dica: p("In that case, we add up hours and costs", "Nesse caso, somamos horas e custos") },
  ],
  p2: p("How will the client pay?", "Como o cliente vai pagar?"),
  p2opcoes: [
    { valor: "1", nome: p("All at once", "À vista") },
    { valor: "3", nome: p("3 installments", "3 parcelas") },
    { valor: "7", nome: p("7 installments", "7 parcelas") },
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

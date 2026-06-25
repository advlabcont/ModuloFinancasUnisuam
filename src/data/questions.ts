import { Question } from "../types";

export const COMPETENCES = [
  {
    id: 1,
    title: "Competência 1 - Semana 01 a 04",
    weeks: "Semana 01 a 04",
    description: "Introdução à Economia, Escassez, Eficiência, Micro e Macroeconomia, Fluxo Circular da Renda e Precursores.",
    themeColor: "from-orange-500 to-amber-500",
  },
  {
    id: 2,
    title: "Competência 2 - Semana 05 a 08",
    weeks: "Semana 05 a 08",
    description: "Fatores Determinantes da Demanda e da Oferta, Equilíbrio de Mercado e Deslocamentos de Curvas.",
    themeColor: "from-blue-500 to-cyan-500",
  },
  {
    id: 3,
    title: "Competência 3 - Semana 09 a 12",
    weeks: "Semana 09 a 12",
    description: "Matemática Financeira: Juros Simples, Juros Compostos e Sistemas de Amortização (Price, SAC, SAA).",
    themeColor: "from-emerald-500 to-teal-500",
  },
  {
    id: 4,
    title: "Competência 4 - Semana 13 a 16",
    weeks: "Semana 13 a 16",
    description: "Gestão do Capital de Giro, Ciclos Financeiros, Desconto Comercial e Racional, Valuation (VPL, TIR, TIRM) e CAPM.",
    themeColor: "from-purple-500 to-pink-500",
  }
];

export const BIBLIOGRAPHIC_REFERENCES = [
  {
    id: "ref1",
    citation: "SAMUELSON, Paul A.; NORDHAUS, William D. Economia. 19. ed. Porto Alegre: AMGH, 2012.",
    details: "Aborda os conceitos fundamentais de escassez, eficiência, microeconomia, macroeconomia e a fronteira de possibilidades de produção."
  },
  {
    id: "ref2",
    citation: "ASSAF NETO, Alexandre. Matemática financeira e suas aplicações. 15. ed. São Paulo: Atlas, 2022.",
    details: "Fornece a base teórica completa para juros simples, juros compostos, taxas equivalentes e taxas de desconto."
  },
  {
    id: "ref3",
    citation: "SILVA, Daniele Fernandes da; AZEVEDO, Iraneide S. S. Economia. Porto Alegre: SAGAH, 2017.",
    details: "Explica com detalhes as leis de mercado, os determinantes da oferta e da demanda, e os conceitos de equilíbrio de mercado."
  },
  {
    id: "ref4",
    citation: "VIEIRA, Flávia Monaco. Sistemas de amortização. Porto Alegre: SAGAH, 2015.",
    details: "Detalha a comparação e estruturação prática de planos financeiros nos sistemas PRICE (SPC), SAC e SAA (Americano)."
  },
  {
    id: "ref5",
    citation: "FERREIRA, Adriana Greco. Gestão do Capital de Giro. Porto Alegre: Soluções Educacionais Integradas, 2018.",
    保健: "Cálculo detalhado do ciclo operacional, econômico e financeiro de empresas, bem como o controle de estoques e caixa."
  },
  {
    id: "ref6",
    citation: "HIGGINS, Robert C. Análise para administração financeira. 10. ed. Porto Alegre: AMGH, 2014.",
    details: "Aborda técnicas modernas de Fluxo de Caixa Descontado, canibalização de projetos, custos históricos e custos de oportunidade."
  },
  {
    id: "ref7",
    citation: "SOUZA, Wellington Rodrigues Silva. Avaliação de Investimentos. Porto Alegre: SAGAH, 2019.",
    details: "Explica a modelagem do Custo Médio Ponderado de Capital (WACC), estimativa de custo de capital próprio e de terceiros."
  },
  {
    id: "ref8",
    citation: "BRASIL. Lei nº 5.143, de 20 de outubro de 1966. Institui o Imposto sobre Operações Financeiras (IOF). Diário Oficial da União, Brasília, 1966.",
    details: "Referência fundamental para o estudo da tributação sobre operações de crédito e desconto de títulos."
  }
];

export const questionsData: {
  id: number;
  competencia: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  curiosity: string;
  studyTip: string;
}[] = [
  // --- COMPETÊNCIA 1 (Semana 01 a 04): Conceitos Centrais e Princípios ---
  {
    id: 1,
    competencia: 1,
    question: "Segundo Samuelson e Nordhaus, qual é a definição clássica e central da ciência da Economia?",
    options: [
      "O estudo de como acumular o máximo de ouro e prata na nação.",
      "O estudo de como as sociedades utilizam recursos escassos para produzir bens de valor e distribuí-los.",
      "A ciência exata que estuda apenas as variações dos índices das bolsas de valores.",
      "O estudo focado em como o governo deve centralizar e tabelar todos os preços de mercado."
    ],
    correctAnswer: 1,
    explanation: "A Economia estuda como as sociedades administram recursos escassos para produzir bens com valor e distribuí-los entre os indivíduos.",
    curiosity: "A palavra 'Economia' vem do grego 'Oikos' (casa) e 'Nomos' (norma ou lei), significando originalmente a administração da casa ou do patrimônio familiar.",
    studyTip: "Estude: Conceitos Centrais da Economia e o dilema eterno entre Escassez de Recursos e Necessidades Ilimitadas."
  },
  {
    id: 2,
    competencia: 1,
    question: "O confronto inevitável entre necessidades humanas ilimitadas e a finitude de recursos produtivos dá origem a qual conceito?",
    options: [
      "Escassez Econômica",
      "Eficiência Alocativa pura",
      "Lei de Laissez-Faire",
      "Superávit Comercial"
    ],
    correctAnswer: 0,
    explanation: "A Escassez Econômica ocorre porque as disponibilidades de recursos (terra, trabalho, capital) são limitadas, enquanto os desejos humanos tendem ao infinito.",
    curiosity: "Se vivêssemos num paraíso de abundância onde todos os bens fossem infinitos, os preços seriam zero, os mercados seriam desnecessários e a ciência econômica deixaria de ser útil!",
    studyTip: "Estude o principal problema econômico: a escassez dos recursos de produção."
  },
  {
    id: 3,
    competencia: 1,
    question: "Quem é considerado o fundador da microeconomia e autor da obra revolucionária 'A Riqueza das Nações' de 1776?",
    options: [
      "David Ricardo",
      "John Maynard Keynes",
      "Adam Smith",
      "Karl Marx"
    ],
    correctAnswer: 2,
    explanation: "Adam Smith é considerado o pai da economia moderna e o fundador da microeconomia com a publicação de sua obra-prima em 1776.",
    curiosity: "Adam Smith introduziu o conceito da 'mão invisível', sugerindo que a busca individual pelo interesse próprio em mercados competitivos gera, de forma não intencional, o bem-estar coletivo.",
    studyTip: "Estude: Precursores da Teoria Econômica e a evolução da Escola Clássica."
  },
  {
    id: 4,
    competencia: 1,
    question: "A macroeconomia como disciplina moderna surgiu principalmente para responder a qual grande evento histórico?",
    options: [
      "A Revolução Industrial Inglesa",
      "A Grande Depressão de 1930",
      "A Primeira Guerra Mundial",
      "A expansão marítima do século XVI"
    ],
    correctAnswer: 1,
    explanation: "A macroeconomia moderna foi formulada por John Maynard Keynes em 1936 com a 'Teoria Geral' em resposta ao desemprego massivo gerado pela Grande Depressão de 1930.",
    curiosity: "Antes de Keynes, os economistas acreditavam que os mercados se autorregulavam e que o desemprego em massa de longo prazo era impossível.",
    studyTip: "Estude: A Revolução Keynesiana e os conceitos de demanda agregada."
  },
  {
    id: 5,
    competencia: 1,
    question: "Qual das seguintes falácias descreve a suposição errônea de que se um evento ocorre antes de outro, ele é necessariamente sua causa?",
    options: [
      "Falha em manter tudo o mais constante (Ceteris Paribus)",
      "Falácia da Composição",
      "Falácia do Post Hoc",
      "Falácia da Escassez Artificial"
    ],
    correctAnswer: 2,
    explanation: "A falácia do 'post hoc, ergo propter hoc' é a inferência precipitada de causalidade baseada apenas na ordem temporal de dois acontecimentos.",
    curiosity: "Um exemplo clássico: acreditar que, porque o aumento de preços no passado precedeu o crescimento, a solução para uma crise é inflacionar a economia artificialmente.",
    studyTip: "Estude: A Lógica da Economia e as armadilhas comuns no raciocínio econômico."
  },
  {
    id: 6,
    competencia: 1,
    question: "O que diz a Falácia da Composição no raciocínio econômico?",
    options: [
      "Que o governo sempre gera ineficiências quando intervém.",
      "A suposição de que o que é verdade para uma parte do sistema também é verdade para o conjunto.",
      "A crença de que os recursos na verdade são ilimitados.",
      "A conclusão de que a inflação é causada exclusivamente pela impressão de papel-moeda."
    ],
    correctAnswer: 1,
    explanation: "A Falácia da Composição ocorre quando admitimos que o comportamento do agregado (o todo) funciona exatamente como a soma das decisões individuais.",
    curiosity: "Exemplo: Se um agricultor tem uma colheita recorde, ele ganha mais dinheiro. Se todos os agricultores têm colheitas recordes, a oferta explode, os preços despencam e a renda total cai!",
    studyTip: "Estude: Falácias do raciocínio econômico e a diferença entre ações individuais e agregados."
  },
  {
    id: 7,
    competencia: 1,
    question: "Qual é a principal diferença conceitual entre Economia Positiva e Economia Normativa?",
    options: [
      "A positiva trata de lucros, e a normativa de prejuízos e multas.",
      "A positiva descreve os fatos objetivos da realidade, enquanto a normativa envolve juízos de valor e preceitos éticos.",
      "A positiva é voltada para grandes corporações, e a normativa foca apenas em microempresas.",
      "Não há diferença, ambas são termos sinônimos criados por Adam Smith."
    ],
    correctAnswer: 1,
    explanation: "A economia positiva descreve 'o que é' (fatos objetivos), e a economia normativa propõe 'o que deveria ser' (valores e escolhas políticas).",
    curiosity: "Questões como 'A taxa de desemprego é de 8%?' pertencem à Economia Positiva. Questões como 'Deveríamos taxar grandes fortunas para combater a desigualdade?' pertencem à Economia Normativa.",
    studyTip: "Estude: A separação científica entre Economia Positiva e Economia Normativa."
  },
  {
    id: 8,
    competencia: 1,
    question: "Quais são as três questões fundamentais que qualquer organização econômica deve responder obrigatoriamente?",
    options: [
      "Como gastar, onde poupar e quando investir.",
      "O que produzir, como produzir e para quem produzir.",
      "Onde registrar a marca, como obter crédito e quem contratar.",
      "Como evitar impostos, como maximizar vendas e como cobrar juros."
    ],
    correctAnswer: 1,
    explanation: "Devido à escassez de recursos, toda sociedade precisa decidir: 1) O que e quanto produzir; 2) Como produzir (tecnologia e insumos); 3) Para quem produzir (distribuição da renda).",
    curiosity: "Diferentes sistemas respondem a isso de formas distintas: economias de mercado usam preços, economias dirigidas usam planejamento estatal centralizado.",
    studyTip: "Estude: Os três problemas da organização econômica clássica."
  },
  {
    id: 9,
    competencia: 1,
    question: "Quais são as três grandes categorias clássicas em que se classificam os fatores de produção?",
    options: [
      "Ativo, Passivo e Patrimônio Líquido.",
      "Moeda, Crédito e Títulos Públicos.",
      "Terra, Trabalho e Capital.",
      "Sindicatos, Indústrias e Bancos."
    ],
    correctAnswer: 2,
    explanation: "Terra (recursos naturais), Trabalho (esforço humano e tempo) e Capital (bens duráveis como máquinas e computadores usados para produzir novos bens) são os pilares de fatores de produção.",
    curiosity: "Na economia moderna, os economistas frequentemente adicionam um quarto fator de produção: a capacidade empreendedora ou inovação tecnológica.",
    studyTip: "Estude: Os fatores de produção clássicos e suas respectivas remunerações."
  },
  {
    id: 10,
    competencia: 1,
    question: "O que representa a Fronteira de Possibilidades de Produção (FPP) em um gráfico econômico?",
    options: [
      "O limite máximo de lucros que uma empresa monopolista pode registrar em 1 ano.",
      "As quantidades máximas de produtos que uma economia pode produzir com eficiência, dado seu estoque de insumos e tecnologia.",
      "A barreira tributária imposta por tarifas alfandegárias de importação.",
      "A escala de preferência de consumo de famílias de baixa renda."
    ],
    correctAnswer: 1,
    explanation: "A FPP mostra o limite de produção de dois bens que a sociedade pode obter de forma eficiente, representando graficamente os conceitos de trade-offs e custos de oportunidade.",
    curiosity: "Estar abaixo da curva da FPP indica ineficiência (como desemprego ou recursos ociosos). Estar além da curva é impossível a curto prazo sem crescimento econômico.",
    studyTip: "Estude: A Fronteira de Possibilidades de Produção e a eficiência alocativa."
  },
  {
    id: 11,
    competencia: 1,
    question: "Qual é o significado profundo de 'Custo de Oportunidade' na tomada de decisão econômica?",
    options: [
      "O custo monetário direto pago ao cartório ao assinar um contrato financeiro.",
      "O valor do bem ou serviço de que se abre mão (a melhor alternativa perdida) para fazer uma escolha.",
      "A soma das taxas administrativas cobradas por intermediários bancários.",
      "A vantagem obtida ao comprar um ativo abaixo de seu valor contábil."
    ],
    correctAnswer: 1,
    explanation: "Como os recursos são escassos, escolher algo significa necessariamente abrir mão de outra coisa. O custo de oportunidade é o valor da alternativa que foi preterida.",
    curiosity: "Ao decidir estudar economia por 2 horas, seu custo de oportunidade pode ser o descanso ou o tempo de lazer que você sacrificou.",
    studyTip: "Estude: Custo de Oportunidade e Trade-offs cotidianos."
  },
  {
    id: 12,
    competencia: 1,
    question: "Quais são as três funções econômicas e básicas que o Estado desempenha na economia de uma nação?",
    options: [
      "Tributária, de Fiscalização e Emissão de Moeda.",
      "Alocativa, Distributiva e Estabilizadora.",
      "Monopolista, Oligopolista e de Concorrência Perfeita.",
      "Administrativa, Jurídica e Legislativa."
    ],
    correctAnswer: 1,
    explanation: "As funções básicas do governo são: Alocativa (prover bens públicos), Distributiva (redistribuir renda) e Estabilizadora (controlar inflação e desemprego por meio de políticas macroeconômicas).",
    curiosity: "Um poste de iluminação pública é um bem público alocado pelo Estado, pois o mercado privado não tem incentivo natural para oferecê-lo sem exclusão.",
    studyTip: "Estude: As funções clássicas do Estado na atividade econômica moderna."
  },
  {
    id: 13,
    competencia: 1,
    question: "O que caracteriza uma escola de pensamento econômico mercantilista (séculos XV a XVIII)?",
    options: [
      "A defesa intransigente do Laissez-Faire e do Estado Mínimo absoluto.",
      "A crença de que a terra é a única fonte geradora de riqueza verdadeira.",
      "A busca pelo fortalecimento do Estado por meio do acúmulo de metais preciosos e balança comercial favorável.",
      "A teoria de que o desemprego é gerado exclusivamente por rigidez salarial imposta por sindicatos."
    ],
    correctAnswer: 2,
    explanation: "O Mercantilismo pregava o intervencionismo estatal, o metalismo (acúmulo de ouro e prata) e o protecionismo para manter o saldo comercial positivo.",
    curiosity: "Para os mercantilistas, a quantidade de riqueza no mundo era fixa, logo o comércio era um jogo de soma zero: para um país ganhar, outro deveria perder.",
    studyTip: "Estude: Os precursores da Teoria Econômica: Mercantilismo vs Fisiocracia."
  },
  {
    id: 14,
    competencia: 1,
    question: "Qual era a tese central defendida pelos Fisiocratas no século XVIII na França?",
    options: [
      "O acúmulo de metais preciosos é a única fonte verdadeira de riqueza de uma nação.",
      "A agricultura e a exploração da terra são as únicas fontes genuínas de riqueza, sob a ordem natural de mercado.",
      "O Estado deve tabelar os preços dos alimentos para evitar distorções cambiais.",
      "A taxa interna de retorno deve orientar o fluxo de investimentos industriais."
    ],
    correctAnswer: 1,
    explanation: "A Fisiocracia (governo da natureza) defendia que a riqueza vinha exclusivamente da produtividade da terra e que a indústria era apenas uma classe 'estéril' que transformava matéria-prima.",
    curiosity: "Os fisiocratas cunharam o famoso lema do liberalismo clássico: 'Laissez-faire, laissez-passer, le monde va de lui-même' (Deixe fazer, deixe passar, o mundo caminha por si mesmo).",
    studyTip: "Estude: A Escola Fisiocrata e a transição para a Escola Clássica."
  },
  {
    id: 15,
    competencia: 1,
    question: "Como se comporta o Fluxo Circular da Renda simplificado (economia fechada e sem governo)?",
    options: [
      "Os bancos comerciais controlam todos os empréstimos diretos e evitam falências.",
      "O dinheiro circula exclusivamente entre os bancos públicos e o exterior.",
      "As famílias vendem fatores de produção para as empresas e, em troca, compram os bens e serviços produzidos por elas.",
      "O governo tributa as exportações e distribui subsídios iguais para todas as indústrias."
    ],
    correctAnswer: 2,
    explanation: "No fluxo circular real e monetário básico, as famílias oferecem fatores de produção (trabalho, terra) e recebem remuneração (salário, aluguel) para comprar bens de consumo das empresas.",
    curiosity: "Esse fluxo mostra que a produção de bens gera simultaneamente a renda necessária para comprá-los, estabelecendo a base da contabilidade nacional.",
    studyTip: "Estude: O Fluxo Circular da Renda: mercado de bens e mercado de fatores."
  },
  {
    id: 16,
    competencia: 1,
    question: "Quem foi Xenofonte e qual foi sua contribuição para os precursores da Economia?",
    options: [
      "Um economista clássico inglês que descobriu a lei das vantagens comparativas.",
      "Um filósofo grego antigo que escreveu a obra Oeconomicus, focada na gestão doméstica e divisão de responsabilidades.",
      "O criador da teoria geral da taxa de juros e do desemprego friccional.",
      "O idealizador da intervenção estatal por meio da função estabilizadora de preços."
    ],
    correctAnswer: 1,
    explanation: "Xenofonte foi um dos precursores da antiguidade clássica. Em sua obra 'Oeconomicus', ele discute a administração da propriedade privada, ordem doméstica e divisão do trabalho.",
    curiosity: "Xenofonte destacou a importância da cooperação familiar entre marido e mulher na gestão da casa, dividindo os papéis internos e externos de forma eficiente.",
    studyTip: "Estude: Precursores antigos da Teoria Econômica na Grécia Antiga."
  },
  {
    id: 17,
    competencia: 1,
    question: "Segundo David Ricardo, um dos principais expoentes da Escola Clássica, por que as nações comercializam entre si?",
    options: [
      "Para tentar dominar o território do outro país militarmente.",
      "Devido à teoria das Vantagens Comparativas, onde cada nação se especializa no que produz com menor custo de oportunidade relativo.",
      "Apenas por imposição de regulamentos alfandegários do Banco Central.",
      "Para garantir que a moeda fiduciária internacional não perca seu lastro em ouro."
    ],
    correctAnswer: 1,
    explanation: "A Lei das Vantagens Comparativas de David Ricardo prova matematicamente que o comércio internacional beneficia ambos os países se eles se especializarem em produzir o que fazem de forma relativamente mais eficiente.",
    curiosity: "Mesmo que um país produza absolutamente tudo com mais eficiência que o outro (vantagem absoluta), o comércio ainda será vantajoso devido a diferenças no custo de oportunidade relativo.",
    studyTip: "Estude: David Ricardo e a Lei das Vantagens Comparativas no comércio internacional."
  },
  {
    id: 18,
    competencia: 1,
    question: "O que é a Teoria da Utilidade Marginal introduzida na Era Neoclássica por Jevons, Walras e Marshall?",
    options: [
      "A teoria que define que o valor de um produto depende exclusivamente da quantidade de horas de trabalho necessárias para fabricá-lo.",
      "A ideia de que a satisfação ou valor atribuído a cada unidade adicional consumida de um bem diminui à medida que consumimos mais desse bem.",
      "O cálculo matemático usado para avaliar o endividamento financeiro das indústrias.",
      "O estudo focado em como o governo reduz impostos de produtos supérfluos."
    ],
    correctAnswer: 1,
    explanation: "A utilidade marginal decrescente explica que a utilidade de consumir a primeira fatia de pizza é altíssima, mas a utilidade marginal da quinta fatia é quase nula, afetando a disposição de pagar do consumidor.",
    curiosity: "Esse conceito resolveu o famoso 'paradoxo da água e do diamante': a água é vital, mas abundante (utilidade marginal baixa); o diamante é supérfluo, mas raríssimo (utilidade marginal altíssima).",
    studyTip: "Estude: A revolução marginalista e as premissas da Era Neoclássica."
  },
  {
    id: 19,
    competencia: 1,
    question: "Na contabilidade nacional, de quais formas distintas se pode mensurar o Produto Interno Bruto (PIB) de um país?",
    options: [
      "Pela ótica da captação de recursos, amortização e liquidez geral.",
      "Pelas óticas da Produção (valor adicionado), da Renda (remunerações) e da Despesa (gasto final).",
      "Pela ótica dos juros simples, juros compostos e inflação de demanda.",
      "Pelas taxas de câmbio nominais, reais e risco-país ajustado."
    ],
    correctAnswer: 1,
    explanation: "O PIB pode ser medido por três óticas equivalentes: Produção (soma dos valores agregados de setores), Renda (soma de salários, lucros, juros, aluguéis) e Despesa (C + I + G + exportações líquidas).",
    curiosity: "Independentemente da ótica escolhida para o cálculo, o resultado contábil final deve ser teoricamente o mesmo: Produção = Renda = Despesa.",
    studyTip: "Estude: Noções de macroeconomia, contabilidade nacional e as três óticas do PIB."
  },
  {
    id: 20,
    competencia: 1,
    question: "Por que as transações de bens usados não são incluídas no cálculo do PIB anual de um país?",
    options: [
      "Porque bens usados não têm valor de mercado estabelecido em cartório.",
      "Para evitar a dupla contagem, já que o valor do bem já foi integralmente computado no PIB do ano de sua fabricação original.",
      "Porque o Banco Central do Brasil proíbe a cobrança de IOF sobre bens usados.",
      "Devido à exclusão imposta pela teoria quantitativa da moeda de Keynes."
    ],
    correctAnswer: 1,
    explanation: "O PIB mede apenas a produção de bens e serviços novos finais produzidos no período. Incluir a venda de um carro usado fabricado há 5 anos inflaria o indicador de forma fraudulenta.",
    curiosity: "Porém, a comissão de intermediação cobrada por uma agência que vendeu um carro usado entra no PIB do ano corrente, pois representa um serviço novo prestado.",
    studyTip: "Estude: Regras de mensuração do PIB e o problema da dupla contagem."
  },

  // --- COMPETÊNCIA 2 (Semana 05 a 08): Determinantes e Equilíbrio ---
  {
    id: 21,
    competencia: 2,
    question: "O que estabelece a Lei Geral da Demanda sobre a relação entre preço de um bem e quantidade procurada?",
    options: [
      "Há uma relação direta: quando o preço sobe, os consumidores procuram mais o bem.",
      "Há uma relação inversa: quando o preço sobe, a quantidade demandada do bem diminui (coeteris paribus).",
      "Os preços não influenciam a quantidade demandada, apenas o gosto pessoal das famílias.",
      "A demanda só varia se a tecnologia de produção das fábricas sofrer melhorias."
    ],
    correctAnswer: 1,
    explanation: "A Lei da Demanda afirma que, mantendo as demais variáveis constantes (coeteris paribus), um aumento no preço reduz a quantidade demandada, desenhando uma curva descendente.",
    curiosity: "Essa relação inversa é explicada por dois efeitos concomitantes: o Efeito Renda (perda do poder de compra) e o Efeito Substituição (troca por bens concorrentes mais baratos).",
    studyTip: "Estude: Lei da Demanda e as curvas de demanda individuais e de mercado."
  },
  {
    id: 22,
    competencia: 2,
    question: "O que ocorre no Efeito Substituição quando o preço do 'Bem X' sofre um aumento de mercado?",
    options: [
      "O consumidor continua comprando o Bem X e deixa de consumir todos os outros bens normais.",
      "A demanda pelo Bem X cai porque ele é substituído por outro bem similar Y com preço mais atraente.",
      "A empresa fabricante do Bem X reduz a oferta para forçar o equilíbrio de mercado.",
      "O salário real do consumidor aumenta de forma implícita."
    ],
    correctAnswer: 1,
    explanation: "O Efeito Substituição refere-se à propensão natural de trocar um bem que ficou mais caro por outro similar concorrente de menor preço relativo.",
    curiosity: "Exemplo clássico de substitutos: lâmpadas fluorescentes e lâmpadas incandescentes. Se o preço de uma sobe, a demanda da outra aumenta.",
    studyTip: "Estude: Efeito Substituição e bens concorrentes/substitutos."
  },
  {
    id: 23,
    competencia: 2,
    question: "O que descreve o Efeito Renda na análise da demanda de mercado?",
    options: [
      "O aumento do salário nominal garantido por acordos sindicais.",
      "A redução do poder de compra real do consumidor devido à alta no preço de um bem, reduzindo seu consumo geral.",
      "A desoneração fiscal sobre o imposto de renda progressivo.",
      "A margem de lucro adicional que o empresário retém após descontar os custos de insumos."
    ],
    correctAnswer: 1,
    explanation: "Quando o preço de um bem que consumimos comumente aumenta, nosso salário real cai (nosso dinheiro rende menos), forçando uma redução na quantidade demandada desse bem.",
    curiosity: "Mesmo que sua renda nominal em Reais continue a mesma, uma alta nos preços reduz seu bem-estar econômico real por causa do Efeito Renda.",
    studyTip: "Estude: Efeito Renda e elasticidade-renda da demanda."
  },
  {
    id: 24,
    competencia: 2,
    question: "O que caracteriza os chamados 'Bens Inferiores' na análise da relação entre Demanda e Renda?",
    options: [
      "Produtos que apresentam defeitos de fabricação de fábrica.",
      "Bens cuja demanda diminui à medida que a renda do consumidor aumenta.",
      "Bens consumidos exclusivamente por empresas do setor de oligopólio.",
      "Insumos industriais importados de baixo custo relativo."
    ],
    correctAnswer: 1,
    explanation: "Bens Inferiores são aqueles de menor prestígio ou qualidade relativa que o consumidor substitui por melhores quando sua renda sobe (ex: carne de segunda por carne de primeira, ou transporte público por carro próprio).",
    curiosity: "Ao contrário dos Bens Normais (cuja demanda cresce com a renda), os Bens Inferiores têm uma correlação negativa com a variação da renda.",
    studyTip: "Estude: Classificação dos bens segundo a renda: normais, inferiores e de luxo."
  },
  {
    id: 25,
    competencia: 2,
    question: "O que são 'Bens Complementares' na teoria econômica?",
    options: [
      "Produtos similares que concorrem diretamente no mercado, como marcas rivais de refrigerante.",
      "Bens que são consumidos conjuntamente, onde a alta no preço de um reduz a demanda do outro (ex: carro e gasolina).",
      "Produtos doados pelo governo para atuar na função distributiva de renda.",
      "Títulos públicos federais atrelados à variação da taxa Selic."
    ],
    correctAnswer: 1,
    explanation: "Bens complementares funcionam juntos. Se o preço da carne de churrasco sobe muito, a demanda por carvão diminui, pois as pessoas farão menos churrasco.",
    curiosity: "Fórmula matemática: para bens complementares, a elasticidade-preço cruzada da demanda é negativa.",
    studyTip: "Estude: Bens complementares, bens substitutos e elasticidade cruzada."
  },
  {
    id: 26,
    competencia: 2,
    question: "Como se definem os chamados 'Bens de Consumo Saciado' ou de primeira necessidade?",
    options: [
      "Bens de luxo que só são adquiridos em momentos de expansão econômica.",
      "Bens cujo consumo permanece estável, sem variação relevante, mesmo com o aumento da renda do consumidor (ex: sal, arroz).",
      "Ativos financeiros que servem de reserva de valor permanente.",
      "Produtos que caem em desuso rapidamente devido a avanços tecnológicos."
    ],
    correctAnswer: 1,
    explanation: "Mesmo que sua renda dobre ou triplique, a quantidade de sal ou arroz que você consome diariamente não mudará, pois suas necessidades físicas básicas para esses itens já estão saciadas.",
    curiosity: "Isso mostra que nem toda variação positiva de renda gera aumento proporcional de consumo em todas as categorias de produtos.",
    studyTip: "Estude: Bens de consumo saciado e elasticidade-renda nula."
  },
  {
    id: 27,
    competencia: 2,
    question: "O que estabelece a Lei Geral da Oferta na relação entre preço e quantidade ofertada?",
    options: [
      "Há uma relação inversa: preços maiores desencorajam o empresário a ofertar bens.",
      "Há uma relação direta: quanto maior for o preço de mercado, maior será a disposição do produtor em ofertar o bem.",
      "A quantidade ofertada depende exclusivamente das condições climáticas sazonais.",
      "A oferta deve ser sempre igual à demanda em qualquer nível de preços nominal."
    ],
    correctAnswer: 1,
    explanation: "A Lei da Oferta dita uma relação positiva (direta). Preços de mercado mais altos sinalizam maiores receitas e margens de lucro, estimulando as firmas a produzir e vender mais.",
    curiosity: "Graficamente, a curva de oferta é positivamente inclinada, subindo da esquerda para a direita.",
    studyTip: "Estude: Lei Geral da Oferta e determinantes da curva de oferta."
  },
  {
    id: 28,
    competencia: 2,
    question: "Como um aumento no preço dos insumos (matéria-prima, salários) afeta a curva de oferta de um produto?",
    options: [
      "Desloca a curva de oferta para a direita, aumentando a produção.",
      "Desloca a curva de oferta para a esquerda (redução da oferta) devido ao aumento nos custos de produção.",
      "Não altera a curva de oferta, apenas a curva de demanda dos consumidores.",
      "Provoca um deslocamento ao longo da própria curva, sem alterar sua posição original."
    ],
    correctAnswer: 1,
    explanation: "Se os insumos ficam mais caros, a margem de lucro cai. Sob os mesmos preços de mercado, as empresas se sentem desestimuladas a produzir e reduzem a oferta global (deslocamento para a esquerda).",
    curiosity: "Inovações tecnológicas têm o efeito oposto: barateiam a produção, deslocando a oferta para a direita (expansão).",
    studyTip: "Estude: Mudanças nos custos de produção e deslocamentos de curvas de oferta."
  },
  {
    id: 29,
    competencia: 2,
    question: "O que caracteriza a condição teórica de 'Equilíbrio de Mercado'?",
    options: [
      "Quando o governo tabelou os preços para que ninguém sofra prejuízos.",
      "O ponto em que a quantidade demandada pelos consumidores é exatamente igual à quantidade ofertada pelos produtores.",
      "Quando a taxa Selic nominal se iguala à inflação real acumulada.",
      "A divisão exata de mercado entre monopólios nacionais e corporações estrangeiras."
    ],
    correctAnswer: 1,
    explanation: "No ponto de equilíbrio, as intenções de compradores e vendedores coincidem, definindo um preço estável e limpando o mercado (sem escassez ou estoques encalhados).",
    curiosity: "No gráfico, o equilíbrio ocorre exatamente na intersecção entre a curva de demanda descendente e a curva de oferta ascendente.",
    studyTip: "Estude: O mecanismo de preços e a determinação do ponto de equilíbrio."
  },
  {
    id: 30,
    competencia: 2,
    question: "O que ocorre no mercado quando o preço praticado de um produto está ACIMA do preço de equilíbrio de mercado?",
    options: [
      "Excesso de Demanda (escassez do produto).",
      "Excesso de Oferta (encalhe e acúmulo de estoques não vendidos).",
      "O mercado entra em equilíbrio de concorrência perfeita instantâneo.",
      "Os consumidores aumentam as compras devido ao efeito substituição de luxo."
    ],
    correctAnswer: 1,
    explanation: "A um preço artificialmente alto, os produtores querem vender muito (oferta alta), mas os consumidores não querem comprar (demanda baixa). Isso gera um excedente de oferta.",
    curiosity: "Para escoar os estoques encalhados, os empresários são forçados naturalmente a reduzir o preço, trazendo o mercado de volta ao equilíbrio sem intervenção.",
    studyTip: "Estude: Excesso de oferta, encalhe de estoque e forças corretivas de mercado."
  },
  {
    id: 31,
    competencia: 2,
    question: "Se houver uma melhora tecnológica no setor de fabricação de um produto, o que ocorrerá no equilíbrio do mercado?",
    options: [
      "A oferta se reduz, o preço de equilíbrio aumenta e a quantidade diminui.",
      "A oferta se expande (desloca para a direita), reduzindo o preço de equilíbrio e aumentando a quantidade transacionada.",
      "A demanda dos consumidores cai de forma imediata por suspeitas na qualidade.",
      "A curva de demanda se desloca para a esquerda devido ao efeito renda."
    ],
    correctAnswer: 1,
    explanation: "Melhorias tecnológicas aumentam a produtividade e reduzem custos, expandindo a oferta. No novo equilíbrio, o produto fica mais barato e abundante para os consumidores.",
    curiosity: "Este é o motor do barateamento histórico de eletrônicos, como televisores e computadores, nas últimas décadas.",
    studyTip: "Estude: Impacto dos choques de tecnologia e produtividade sobre o equilíbrio."
  },
  {
    id: 32,
    competencia: 2,
    question: "O que é 'Excesso de Demanda' e quando ele costuma ocorrer no mercado?",
    options: [
      "Ocorre quando o preço está acima do equilíbrio e há produtos parados.",
      "Ocorre quando o preço de mercado está ABAIXO do preço de equilíbrio, fazendo com que a quantidade procurada supere a quantidade ofertada.",
      "A situação em que a oferta de insumos é ilimitada em relação ao trabalho.",
      "A consequência natural do aumento de concorrência perfeita."
    ],
    correctAnswer: 1,
    explanation: "A preços baixos, muitos querem comprar (demanda alta), mas poucos querem produzir (oferta baixa). Isso gera escassez e filas de espera.",
    curiosity: "O excesso de demanda pressiona os preços para cima, pois os consumidores disputam o produto escasso, restaurando o equilíbrio.",
    studyTip: "Estude: Escassez de mercado, filas de espera e pressões altistas de preço."
  },
  {
    id: 33,
    competencia: 2,
    question: "Se a renda média da população crescer de forma expressiva, o que se espera que ocorra no mercado de um 'Bem Normal'?",
    options: [
      "A curva de demanda se desloca para a esquerda (queda na procura).",
      "A curva de demanda se desloca para a direita (expansão), elevando o preço de equilíbrio e a quantidade vendida.",
      "A oferta se reduz de forma imediata devido ao aumento nos custos de juros.",
      "Não há alterações no equilíbrio, pois a renda não afeta a lei de mercado."
    ],
    correctAnswer: 1,
    explanation: "Para bens normais, mais renda significa maior poder de compra, deslocando a curva de demanda para a direita. Isso força um aumento no preço e quantidade de equilíbrio.",
    curiosity: "Este comportamento ajuda a prever as vendas de automóveis, viagens e eletrônicos em períodos de crescimento econômico do país.",
    studyTip: "Estude: Relação entre renda da população e deslocamento da curva de demanda."
  },
  {
    id: 34,
    competencia: 2,
    question: "Qual das seguintes estruturas de mercado é caracterizada por um ÚNICO produtor que controla totalmente os preços?",
    options: [
      "Concorrência Perfeita",
      "Oligopólio",
      "Monopólio",
      "Concorrência Monopolista"
    ],
    correctAnswer: 2,
    explanation: "No Monopólio, existe um único vendedor de um bem sem substitutos próximos, dando-lhe enorme poder de barganha de mercado para estabelecer preços altos.",
    curiosity: "Patentes de medicamentos de última geração criam monopólios temporários garantidos por lei para compensar os custos de pesquisa científica e desenvolvimento.",
    studyTip: "Estude: Estruturas de mercado: Monopólio vs Concorrência Perfeita."
  },
  {
    id: 35,
    competencia: 2,
    question: "O que caracteriza a estrutura de 'Concorrência Perfeita'?",
    options: [
      "Apenas uma grande empresa controla as vendas com forte publicidade.",
      "Muitas empresas pequenas vendem produtos idênticos a muitos compradores, e ninguém tem poder para influenciar isoladamente os preços de mercado.",
      "Poucas e gigantescas corporações que combinam e acordam preços entre si.",
      "Intervenção estatal direta que fixa lucros e proíbe juros sobre capital."
    ],
    correctAnswer: 1,
    explanation: "Na concorrência perfeita, os produtos são homogêneos, há livre entrada e saída de firmas e transparência de informações. As empresas são 'tomadoras de preço' (price-takers).",
    curiosity: "Mercados de commodities agrícolas (como soja ou trigo) e feiras livres de bairro são os exemplos que mais se aproximam da Concorrência Perfeita.",
    studyTip: "Estude: Premissas e características da Concorrência Perfeita."
  },
  {
    id: 36,
    competencia: 2,
    question: "O que é um 'Oligopólio' na classificação de mercados?",
    options: [
      "Um mercado livre de barreiras e com produtos 100% idênticos.",
      "Uma estrutura dominada por um pequeno número de grandes empresas que detêm grande poder de mercado e concorrem entre si ou coludem.",
      "O monopólio do Estado sobre a emissão de moedas e controle de juros.",
      "A ausência total de concorrentes e de poder de barganha de preços."
    ],
    correctAnswer: 1,
    explanation: "Oligopólios têm barreiras à entrada e poucas empresas (ex: montadoras de carros, companhias aéreas, operadoras de telefonia móvel). Suas decisões são altamente interdependentes.",
    curiosity: "Cartéis são formados quando empresas em um oligopólio conspiram para fixar preços e restringir a produção, o que é ilegal na maioria dos países.",
    studyTip: "Estude: O comportamento estratégico das firmas em Oligopólios."
  },
  {
    id: 37,
    competencia: 2,
    question: "Como a expectativa do consumidor sobre a queda futura nos preços de um bem afeta sua demanda no PRESENTE?",
    options: [
      "Aumenta a demanda presente devido ao temor de desabastecimento.",
      "Reduz a demanda no presente (deslocamento para a esquerda), pois o consumidor adia a compra aguardando o preço menor.",
      "Não altera o comportamento presente, apenas as margens de lucro futuro das empresas.",
      "Provoca um excesso de oferta de curto prazo imediato e irreversível."
    ],
    correctAnswer: 1,
    explanation: "Se acreditamos que um produto (ex: um videogame ou imóvel) estará muito mais barato no mês que vem, adiamos o consumo, reduzindo as vendas e a demanda atual.",
    curiosity: "Este comportamento, em escala agregada, pode gerar deflação crônica e recessão, pois as pessoas adiam perpetuamente suas compras.",
    studyTip: "Estude: O papel das expectativas do consumidor e a tomada de decisão temporal."
  },
  {
    id: 38,
    competencia: 2,
    question: "Qual é a diferença fundamental entre 'Demanda' e 'Quantidade Demandada'?",
    options: [
      "Demanda é um termo macroeconômico, e Quantidade Demandada é um conceito contábil.",
      "Demanda é a relação de longo prazo de todos os preços e quantidades, enquanto Quantidade Demandada é a escolha específica a um determinado preço em um momento.",
      "Não há diferença teórica, são sinônimos perfeitos na literatura da microeconomia.",
      "A demanda é regulada pelo governo, e a quantidade demandada é controlada livremente por cartéis."
    ],
    correctAnswer: 1,
    explanation: "A demanda é a curva inteira em si (gerada por renda, gostos, expectativas). Uma alteração no PREÇO do próprio bem altera apenas a 'quantidade demandada' (movimento ao longo da mesma curva).",
    curiosity: "Dizer que 'a demanda por café aumentou' significa que a curva inteira se deslocou. Dizer que 'a quantidade demandada aumentou porque o preço do café caiu' é um movimento na curva.",
    studyTip: "Estude: Distinção crucial entre deslocamento da curva e movimento ao longo da curva."
  },
  {
    id: 39,
    competencia: 2,
    question: "Como a entrada de novos concorrentes afeta a curva de oferta global de um produto?",
    options: [
      "Desloca a oferta para a esquerda, encarecendo os custos.",
      "Desloca a oferta para a direita (expansão), pois há mais empresas produzindo o mesmo bem.",
      "Não afeta a oferta, apenas os juros e os prazos médios de recebimento.",
      "Provoca um excesso de demanda crônico pela perda de credibilidade."
    ],
    correctAnswer: 1,
    explanation: "Com mais firmas no mercado, a capacidade de produção total aumenta. Há mais produtos disponíveis em todos os níveis de preço, expandindo a oferta global.",
    curiosity: "A concorrência estimulada pela entrada de rivais força as empresas antigas a inovarem e reduzirem seus preços para manterem seus clientes.",
    studyTip: "Estude: Determinantes da oferta agregada e as barreiras à entrada de concorrentes."
  },
  {
    id: 40,
    competencia: 2,
    question: "O que caracteriza a estrutura de 'Concorrência Monopolista'?",
    options: [
      "Apenas um produtor controla o preço com produtos 100% padronizados.",
      "Muitas empresas vendem produtos diferenciados (por marca, qualidade, design) com algum controle individual sobre seus preços (ex: restaurantes, confecções).",
      "O controle absoluto de mercado exercido por um comitê de juros de bancos comerciais.",
      "A fixação de cotas de produção pelo governo para evitar inflação."
    ],
    correctAnswer: 1,
    explanation: "Nessa estrutura, as empresas tentam diferenciar seus produtos por publicidade e serviços. Elas têm certo monopólio de sua 'marca', mas competem no mercado de substitutos próximos.",
    curiosity: "O mercado de vestuário e as pizzarias de uma cidade funcionam sob concorrência monopolista: cada pizza é ligeiramente diferente e tem fãs fiéis.",
    studyTip: "Estude: Concorrência Monopolista, diferenciação de produtos e barreiras de marca."
  },

  // --- COMPETÊNCIA 3 (Semana 09 a 12): Matemática Financeira ---
  {
    id: 41,
    competencia: 3,
    question: "Qual é a característica matemática fundamental dos Juros Simples?",
    options: [
      "Os juros de cada período acumulam-se ao saldo devedor do período anterior (juros sobre juros).",
      "Os juros de cada período são calculados exclusivamente sobre o capital inicial, mantendo-se constantes ao longo do tempo.",
      "A taxa de juros varia de forma exponencial a cada período.",
      "A fórmula de cálculo exige o uso de logaritmos naturais."
    ],
    correctAnswer: 1,
    explanation: "No regime de juros simples, o rendimento é linear. Os juros gerados são proporcionais e constantes, pois incidem estritamente sobre o valor inicial investido (Capital principal).",
    curiosity: "Fórmula clássica dos juros simples: J = C * i * t. O crescimento do montante desenha uma linha reta perfeita no gráfico temporal.",
    studyTip: "Estude: Fórmula dos juros simples, linearidade e regra de proporcionalidade."
  },
  {
    id: 42,
    competencia: 3,
    question: "Se uma pessoa aplica R$ 1.200,00 a juros simples de 5% ao mês (a.m.) por 6 meses, qual será o valor total de juros gerados?",
    options: [
      "R$ 60,00",
      "R$ 360,00",
      "R$ 1.560,00",
      "R$ 1.800,00"
    ],
    correctAnswer: 1,
    explanation: "Aplicando J = C * i * t: J = 1200 * 0,05 * 6. J = 60 * 6 = R$ 360,00 de juros gerados.",
    curiosity: "O montante final (M = C + J) após os 6 meses será de R$ 1.560,00.",
    studyTip: "Estude: Cálculos práticos de juros simples e determinação de montante."
  },
  {
    id: 43,
    competencia: 3,
    question: "Qual é a 'regra de ouro' da proporcionalidade direta nos Juros Simples?",
    options: [
      "Os juros crescem de forma bimensal independentemente da taxa.",
      "O valor dos juros é diretamente proporcional ao capital, à taxa e ao tempo (se dois fatores forem fixos, o terceiro determina o crescimento linear).",
      "A taxa nominal deve ser sempre superior à taxa interna de retorno.",
      "Os juros compostos são sempre menores que os juros simples para prazos curtos."
    ],
    correctAnswer: 1,
    explanation: "Se você dobrar o capital inicial, mantendo a taxa e o tempo, os juros simples dobram. Se você triplicar o tempo, os juros também triplicam. Essa é a essência da proporcionalidade.",
    curiosity: "Isso permite resolver muitos problemas financeiros de cabeça, sem precisar de calculadora ou papel rascunho.",
    studyTip: "Estude: A proporcionalidade direta e o crescimento linear em juros simples."
  },
  {
    id: 44,
    competencia: 3,
    question: "O que caracteriza os Juros Compostos em comparação aos juros simples?",
    options: [
      "O juro é constante e calculado apenas sobre o capital inicial original.",
      "Os juros de cada período são somados ao capital para compor a base de cálculo dos juros do próximo período (juros sobre juros).",
      "As taxas de juros diminuem linearmente ao longo do tempo da aplicação.",
      "A taxa deve ser sempre proporcional e dividida por 12."
    ],
    correctAnswer: 1,
    explanation: "Nos juros compostos, a base de cálculo é dinâmica e acumulativa, gerando um crescimento exponencial e rápido do dinheiro no tempo (o famoso efeito 'bola de neve').",
    curiosity: "Fórmula clássica dos juros compostos: S = P * (1 + i)^n. Albert Einstein famosamente chamou os juros compostos de 'a oitava maravilha do mundo'.",
    studyTip: "Estude: Fórmula dos juros compostos e o comportamento exponencial."
  },
  {
    id: 45,
    competencia: 3,
    question: "Se aplicarmos R$ 10.000,00 a juros compostos de 30% ao ano, qual será o saldo final (Montante) acumulado ao final de 4 anos?",
    options: [
      "R$ 22.000,00",
      "R$ 28.561,00",
      "R$ 18.561,00",
      "R$ 32.000,00"
    ],
    correctAnswer: 1,
    explanation: "Aplicando S = P * (1 + i)^n: S = 10000 * (1 + 0,30)^4 = 10000 * (1,3)^4 = 10000 * 2,8561 = R$ 28.561,00 de saldo final.",
    curiosity: "Os juros acumulados nessa operação são de R$ 18.561,00. Se fosse juros simples, o montante seria de apenas R$ 22.000,00 (diferença expressiva de R$ 6.561,00!).",
    studyTip: "Estude: Cálculos práticos de montante acumulado sob juros compostos."
  },
  {
    id: 46,
    competencia: 3,
    question: "O que são 'Taxas Proporcionais' no contexto financeiro?",
    options: [
      "Taxas que crescem de forma geométrica e exponencial no tempo.",
      "Duas taxas que apresentam a mesma relação linear que os tempos representados por elas (exclusivo do regime de juros simples).",
      "A relação de proporcionalidade entre o WACC e o capital próprio.",
      "Taxas definidas pelo Banco Central para regular o spread bancário."
    ],
    correctAnswer: 1,
    explanation: "Taxas proporcionais são obtidas pela divisão ou multiplicação linear simples. Exemplo: 12% ao ano (a.a.) e 1% ao mês (a.m.) são proporcionais, pois 12% / 12 = 1%.",
    curiosity: "Em juros simples, taxas proporcionais também são equivalentes. Mas em juros compostos, taxas proporcionais geram montantes diferentes e NÃO são equivalentes.",
    studyTip: "Estude: Taxas proporcionais vs Taxas equivalentes."
  },
  {
    id: 47,
    competencia: 3,
    question: "O que define 'Taxas Equivalentes' no regime de juros?",
    options: [
      "Duas taxas que têm o mesmo valor nominal absoluto.",
      "Duas taxas que, aplicadas sobre um mesmo capital pelo mesmo período de tempo, produzem os mesmos juros e montantes finais.",
      "Taxas de imposto de renda incidentes sobre dividendos de ações.",
      "O spread cobrado pelos bancos comerciais sobre o microcrédito."
    ],
    correctAnswer: 1,
    explanation: "Para obter taxas equivalentes no regime composto, é preciso usar a fórmula de equivalência exponencial. Uma taxa de 1% ao mês não é equivalente a 12% ao ano no regime composto devido à capitalização.",
    curiosity: "A taxa mensal equivalente a 12% ao ano em juros compostos é aproximadamente 0,95% ao mês, e não 1%.",
    studyTip: "Estude: Taxas equivalentes em juros compostos e juros simples."
  },
  {
    id: 48,
    competencia: 3,
    question: "O que é 'Taxa Nominal' de juros e como ela se caracteriza?",
    options: [
      "A taxa líquida de tributação do imposto sobre operações financeiras.",
      "Uma taxa expressa em uma unidade de tempo que apresenta um período de capitalização diferente (ex: 12% ao ano, capitalizados mensalmente).",
      "A taxa livre de risco que desconta os efeitos inflacionários da economia.",
      "O retorno líquido garantido de uma debênture em mercado aberto."
    ],
    correctAnswer: 1,
    explanation: "A taxa nominal é uma forma incompleta de cotar juros. Ela não representa o custo efetivo real. É preciso calcular a 'taxa efetiva' correspondente dividindo a taxa nominal pelo número de períodos de capitalização.",
    curiosity: "No Brasil, em contratos de financiamento, é obrigatório por lei que a instituição declare tanto a taxa nominal quanto a taxa efetiva anual correspondente.",
    studyTip: "Estude: Taxa Nominal vs Taxa Efetiva de juros."
  },
  {
    id: 49,
    competencia: 3,
    question: "O que representa um 'Sistema de Amortização' de empréstimo?",
    options: [
      "O processo contábil de depreciar o valor dos ativos imobilizados físicos.",
      "O plano ou metodologia financeira acordada para liquidar gradativamente o saldo devedor principal de uma dívida.",
      "A captação de recursos de investidores por meio de ações ordinárias.",
      "O spread bancário cobrado pelos bancos sobre o redesconto."
    ],
    correctAnswer: 1,
    explanation: "Sistemas de amortização (como Price, SAC, SAA) são planos estruturados que definem como cada prestação paga será dividida entre amortização do principal e pagamento de juros.",
    curiosity: "Independente do sistema adotado (Price ou SAC), o total de capital amortizado será idêntico (o valor emprestado). A diferença é o tempo e o total de juros pagos.",
    studyTip: "Estude: Sistemas de Amortização: conceitos de saldo devedor, juros, amortização e prestação."
  },
  {
    id: 50,
    competencia: 3,
    question: "Como se comporta o Sistema de Prestação Constante (SPC), mais conhecido como Tabela PRICE?",
    options: [
      "As amortizações são constantes e as prestações são decrescentes linearmente.",
      "As prestações são iguais e constantes ao longo de todo o período, com amortizações crescentes and juros decrescentes.",
      "Toda a dívida é quitada em uma única parcela gigantesca de juros ao final.",
      "As taxas de juros mudam mensalmente de forma flutuante e imprevista."
    ],
    correctAnswer: 1,
    explanation: "Na tabela Price, o valor de cada parcela periódica é idêntico. No início, a maior parte da prestação é juro e pouca amortização. Com o tempo, o saldo devedor cai, os juros diminuem e a amortização dentro da parcela aumenta.",
    curiosity: "O sistema Price foi criado pelo matemático inglês Richard Price no século XVIII e é o modelo mais usado no varejo e financiamento de veículos no Brasil.",
    studyTip: "Estude: Sistemas de Amortização: conceitos de saldo devedor, juros, amortização e prestação."
  },
  {
    id: 51,
    competencia: 3,
    question: "Quais são as principais características do Sistema de Amortização Constante (SAC)?",
    options: [
      "As prestações são constantes e os juros são crescentes.",
      "A amortização do principal é constante em todos os períodos; os juros e as prestações são decrescentes.",
      "O saldo devedor não diminui e todos os juros são acumulados no final.",
      "Os pagamentos ocorrem apenas no final do contrato em uma prestação única."
    ],
    correctAnswer: 1,
    explanation: "No SAC (Sistema de Amortização Constante), o valor amortizado do principal é fixo (Valor total / número de parcelas). Como o saldo devedor cai de forma constante, os juros e o valor total das prestações diminuem linearmente ao longo do tempo.",
    curiosity: "O SAC é o sistema mais utilizado no Brasil para financiamentos imobiliários de longo prazo (como a compra da casa própria), pois o valor decrescente das prestações dá maior segurança ao tomador do crédito.",
    studyTip: "Sistema de Amortização Constante (SAC)"
  },
  {
    id: 52,
    competencia: 3,
    question: "Como se caracteriza o Sistema de Amortização Americano (SAA)?",
    options: [
      "Pagamentos de prestações iguais e constantes com capitalização mensal.",
      "Pagamento de todo o capital principal na última parcela, com pagamentos periódicos de juros ao longo do tempo.",
      "Amortizações crescentes de juros compostos sem carência.",
      "O amortecimento total da dívida através de doações fiscais espontâneas."
    ],
    correctAnswer: 1,
    explanation: "No SAA, o saldo devedor permanece inalterado pois não há amortizações intermediárias, apenas pagamentos periódicos dos juros gerados. A dívida principal (o principal) é liquidada integralmente no vencimento.",
    curiosity: "Este sistema é muito comum em emissões de títulos de dívida corporativa (bonds ou debêntures) no mercado de capitais norte-americano.",
    studyTip: "Estude: Sistema de Amortização Americano (SAA) e fluxo de juros periódicos."
  },
  {
    id: 53,
    competencia: 3,
    question: "O que é a 'Carência' em um contrato de financiamento ou empréstimo?",
    options: [
      "O período em que o devedor está isento de juros de mora e multas por atraso crônico.",
      "O deferimento ou adiamento do pagamento da primeira prestação (ou das primeiras amortizações).",
      "A taxa administrativa cobrada pelo Banco Central sobre contratos em moeda estrangeira.",
      "A impossibilidade técnica de quitar a dívida antes do prazo estipulado."
    ],
    correctAnswer: 1,
    explanation: "A carência permite um prazo antes de começar a pagar as prestações. Durante a carência, os juros do período podem ser pagos periodicamente ou acumulados (capitalizados) ao saldo devedor.",
    curiosity: "Financiamentos estudantis ou de grandes obras industriais costumam ter anos de carência, permitindo que o estudante se forme ou que a fábrica comece a faturar antes de iniciar o pagamento.",
    studyTip: "Estude: Carência em sistemas de amortização e capitalização de juros no período."
  },
  {
    id: 54,
    competencia: 3,
    question: "No contexto de desconto de títulos em Matemática Financeira, qual é o conceito de 'Valor Nominal' ou Valor de Face?",
    options: [
      "O valor líquido creditado na conta da empresa após descontar os juros antecipadamente.",
      "O valor que consta expressamente no documento para pagamento na data de seu vencimento.",
      "A soma de todos os impostos devidos na transação comercial.",
      "O custo histórico de fabricação do produto físico negociado."
    ],
    correctAnswer: 1,
    explanation: "O valor nominal (ou valor de face) é o montante escrito no título (como uma duplicata ou nota promissória) que será pago no vencimento futuro.",
    curiosity: "Quando uma empresa desconta uma duplicata no banco, ela recebe um valor 'atual' ou 'líquido' que é menor que o valor nominal escrito no documento.",
    studyTip: "Estude: Conceitos de Valor Nominal, Valor Atual e Desconto de títulos."
  },
  {
    id: 55,
    competencia: 3,
    question: "Qual das seguintes convenções é utilizada no 'Juro Comercial' para a contagem de dias em operações financeiras?",
    options: [
      "Considera o calendário civil real, com ano de 365 dias e meses de 28 a 31 dias.",
      "Considera o ano comercial com 360 dias e todos os meses fixados com 30 dias.",
      "Considera apenas os dias úteis bancários, excluindo fins de semana e feriados.",
      "Baseia-se no calendário bissexto gregoriano de forma perpétua."
    ],
    correctAnswer: 1,
    explanation: "O Juro Comercial (ou regra de 360) simplifica os cálculos ao assumir todos os meses com 30 dias e ano de 360 dias. É a convenção mais praticada no mercado financeiro brasileiro.",
    curiosity: "O 'Juro Exato' utiliza o calendário real de 365 ou 366 dias, o que gera pequenos desvios de centavos em relação ao juro comercial.",
    studyTip: "Estude: Juro Comercial vs Juro Exato e contagem de dias."
  },
  {
    id: 56,
    competencia: 3,
    question: "Como se calcula a taxa trimestral equivalente a uma taxa de 12% ao ano (a.a.) no regime de juros simples?",
    options: [
      "Utilizando a raiz quarta exponencial.",
      "Dividindo a taxa anual linearmente pela quantidade de trimestres no ano (12% / 4 = 3% ao trimestre).",
      "Multiplicando a taxa anual por 3 e descontando a inflação inercial.",
      "A taxa trimestral equivalente será sempre igual a 1% ao trimestre."
    ],
    correctAnswer: 1,
    explanation: "No regime de juros simples, as taxas equivalentes são estritamente proporcionais. Como um ano tem 4 trimestres, dividimos 12% por 4 para obter a taxa trimestral de 3%.",
    curiosity: "Em juros compostos, a taxa equivalente trimestral seria de aproximadamente 2,87% ao trimestre.",
    studyTip: "Estude: Proporcionalidade de taxas em juros simples."
  },
  {
    id: 57,
    competencia: 3,
    question: "O que representa a 'Taxa Aparente' em um ambiente macroeconômico com inflação?",
    options: [
      "A taxa de juros real após expurgar totalmente os efeitos inflacionários.",
      "A taxa nominal que vigora nas operações correntes, contendo embutida a inflação e a taxa real de juros.",
      "A alíquota de juros cobrada exclusivamente por agiotas informais.",
      "O prêmio de risco cobrado sobre debêntures sem lastro."
    ],
    correctAnswer: 1,
    explanation: "A taxa aparente é a taxa bruta que vemos em cartazes de investimentos ou empréstimos. Ela é composta pela taxa real de ganhos somada à inflação do período.",
    curiosity: "Se um banco te paga 10% ao ano, mas a inflação foi de 6%, os 10% são a taxa aparente, e seu ganho real de compra é muito menor.",
    studyTip: "Estude: Fórmula de Fisher, taxas aparentes, inflação e taxas reais."
  },
  {
    id: 58,
    competencia: 3,
    question: "Como a Fórmula de Fisher relaciona taxa aparente, taxa real e inflação?",
    options: [
      "A taxa aparente é a soma simples linear da inflação com a taxa real.",
      "Através da relação multiplicativa de fatores de capitalização: (1 + i_aparente) = (1 + i_cm) * (1 + i_real).",
      "Dividindo a taxa Selic pelo IPCA acumulado de forma contínua.",
      "Subtraindo os custos de oportunidade de canibalização de projetos."
    ],
    correctAnswer: 1,
    explanation: "A fórmula de Fisher: (1 + i_aparente) = (1 + i_cm) * (1 + i_real). Isso garante a preservação do fator multiplicativo de poder de compra do dinheiro.",
    curiosity: "Irving Fisher foi um famoso economista americano do início do século XX que formalizou esta relação de equilíbrio de mercado de juros.",
    studyTip: "Estude: A Fórmula de Fisher e a taxa real de juros."
  },
  {
    id: 59,
    competencia: 3,
    question: "Se a inflação foi de 10% em um mês e sua aplicação rendeu uma taxa aparente de 10,55%, qual foi sua taxa REAL de juros aproximada?",
    options: [
      "0,55% no mês",
      "0,50% no mês",
      "1,55% no mês",
      "A taxa real foi negativa em 1%."
    ],
    correctAnswer: 1,
    explanation: "Usando a fórmula de Fisher: (1 + 0,1055) / (1 + 0,10) - 1 = 1,1055 / 1,10 - 1 = 1,005 - 1 = 0,50% ao mês.",
    curiosity: "Este cálculo mostra que o ganho real de poder de compra do investidor foi de apenas 0,5%, embora a taxa anunciada parecesse alta (10,55%).",
    studyTip: "Estude: Aplicação prática da Fórmula de Fisher em cenários de inflação."
  },
  {
    id: 60,
    competencia: 3,
    question: "O que caracteriza os chamados contratos de empréstimo com 'Correção Monetária Pré-fixada'?",
    options: [
      "O devedor só sabe quanto pagará de juros após o anúncio mensal do IPCA pelo IBGE.",
      "A correção monetária da inflação é estimada a priori e já está embutida na taxa de juros fixa do contrato.",
      "O saldo devedor é atualizado retroativamente com base no preço do ouro.",
      "Não há cobrança de juros, apenas multas moratórias."
    ],
    correctAnswer: 1,
    explanation: "Em contratos pré-fixados, as partes estimam a inflação futura antes da assinatura. A taxa é fixa (ex: 12% ao ano), dando previsibilidade total ao fluxo de pagamentos.",
    curiosity: "Se a inflação real for menor do que a estimada, o credor ganha mais taxa real. Se a inflação explodir, o devedor é beneficiado por pagar parcelas depreciadas.",
    studyTip: "Estude: Correção Monetária pré-fixada e pós-fixada e os riscos de inflação."
  },

  // --- COMPETÊNCIA 4 (Semana 13 a 16): Gestão do Capital de Giro, Valuation e CAPM ---
  {
    id: 61,
    competencia: 4,
    question: "Como se calcula o 'Ciclo Operacional' de uma empresa?",
    options: [
      "Ciclo Operacional = Ciclo Econômico - Prazo Médio de Pagamento",
      "Ciclo Operacional = Prazo Médio de Estocagem (PME) + Prazo Médio de Recebimento (PMR).",
      "Ciclo Operacional = Ativo Total / Passivo Circulante",
      "Ciclo Operacional = Faturamento bruto / Giro de estoques"
    ],
    correctAnswer: 1,
    explanation: "O Ciclo Operacional compreende o tempo desde a compra da matéria-prima até o efetivo recebimento do caixa da venda realizada. É a soma do tempo em estoque com o tempo de cobrança dos clientes.",
    curiosity: "Quanto menor o Ciclo Operacional, mais ágil e eficiente é a empresa, pois ela gira seus ativos com maior velocidade de mercado.",
    studyTip: "Estude: Ciclo Operacional, Prazo Médio de Estocagem (PME) e Prazo Médio de Recebimento (PMR)."
  },
  {
    id: 62,
    competencia: 4,
    question: "O que representa o 'Ciclo Financeiro' (ou Ciclo de Caixa) de uma organização?",
    options: [
      "O tempo total de vigência do contrato de empréstimo bancário.",
      "O período de tempo em que a empresa precisa financiar suas operações com recursos próprios ou de terceiros (Ciclo Operacional - Prazo Médio de Pagamento).",
      "A soma de todas as duplicatas descontadas no ato.",
      "O giro total do ativo fixo no balanço contábil."
    ],
    correctAnswer: 1,
    explanation: "O Ciclo Financeiro é o tempo entre o pagamento efetivo aos fornecedores e o recebimento das vendas dos clientes. Representa a lacuna de tempo onde o caixa fica 'descoberto'.",
    curiosity: "Se uma empresa paga seus fornecedores em 30 dias e recebe de seus clientes em 90 dias, o Ciclo Financeiro é de 60 dias (ela precisará de capital de giro para cobrir esses 60 dias!).",
    studyTip: "Estude: Ciclo Financeiro, necessidade de capital de giro e relacionamento com fornecedores."
  },
  {
    id: 63,
    competencia: 4,
    question: "Qual é o 'Ciclo Econômico' de uma mercadoria?",
    options: [
      "O tempo total que a empresa leva para saldar suas dívidas fiscais.",
      "O período em que a mercadoria permanece estocada na empresa, desde a compra até o momento de sua venda (Prazo Médio de Estocagem).",
      "A soma do Ciclo Operacional com o spread cobrado pelos bancos comerciais.",
      "O tempo de renovação de todas as patentes industriais."
    ],
    correctAnswer: 1,
    explanation: "O Ciclo Econômico está restrito à existência física do estoque. Ele encerra-se no exato momento em que ocorre a venda do produto, independentemente de quando ele será pago.",
    curiosity: "Para comércios e supermercados, reduzir o ciclo econômico (fazer o estoque girar rápido) é a chave para evitar perdas por obsolescência ou vencimento.",
    studyTip: "Estude: Ciclo Econômico, controle de inventário e rotação de estoques."
  },
  {
    id: 64,
    competencia: 4,
    question: "Se as mercadorias ficam 40 dias em estoque, os clientes pagam em 50 dias e os fornecedores são pagos em 30 dias, qual é o Ciclo Financeiro?",
    options: [
      "90 dias",
      "60 dias",
      "120 dias",
      "10 dias"
    ],
    correctAnswer: 1,
    explanation: "Ciclo Operacional = 40 + 50 = 90 dias. Ciclo Financeiro = Ciclo Operacional - Prazo de Pagamento = 90 - 30 = 60 dias.",
    curiosity: "Isso significa que a empresa financia suas operações por 60 dias antes de ver a cor do dinheiro das vendas, exigindo investimentos em capital de giro.",
    studyTip: "Estude: Cálculos integrados de Ciclo Operacional e Financeiro."
  },
  {
    id: 65,
    competencia: 4,
    question: "No desconto de títulos, qual é a diferença básica entre Desconto Comercial (por fora) e Desconto Racional (por dentro)?",
    options: [
      "O comercial é aplicado sobre o valor atual, e o racional sobre o saldo devedor contábil.",
      "O desconto comercial incide sobre o valor nominal (futuro) do título, enquanto o desconto racional incide sobre o valor atual (líquido).",
      "O desconto comercial é proibido pelo Banco Central, sendo usado apenas o racional.",
      "O desconto racional cobra juros simples lineares diários maiores do que o comercial."
    ],
    correctAnswer: 1,
    explanation: "O desconto comercial (por fora) incide sobre o valor nominal do vencimento, gerando encargos efetivos muito maiores. O desconto racional (por dentro) é o juro real cobrado sobre o capital líquido efetivamente liberado.",
    curiosity: "Bancos e instituições financeiras preferem e usam quase exclusivamente o Desconto Comercial (por fora) justamente por render taxas e encargos efetivos muito superiores.",
    studyTip: "Estude: Desconto Comercial (por fora) vs Desconto Racional (por dentro)."
  },
  {
    id: 66,
    competencia: 4,
    question: "O que estabelece a técnica de 'Valor Presente Líquido' (VPL) na avaliação de projetos?",
    options: [
      "A soma simples nominal de todas as despesas e receitas futuras sem juros.",
      "Trazer todos os fluxos de caixa futuros projetados de um projeto para a data zero, descontados pela Taxa Mínima de Atratividade (TMA), subtraindo o investimento inicial.",
      "A estimativa de juros nominais que serão sonegados legitimamente.",
      "O valor contábil líquido do ativo imobilizado na liquidação da firma."
    ],
    correctAnswer: 1,
    explanation: "O VPL desconta o valor do dinheiro no tempo. Se o VPL é positivo (VPL > 0), o projeto cria valor e deve ser aceito. Se VPL < 0, destrói riqueza e deve ser rejeitado.",
    curiosity: "O VPL é considerado o método mais robusto e preferível na teoria de finanças para o orçamento de capital e tomada de decisão de investimentos.",
    studyTip: "Estude: Valor Presente Líquido (VPL) e Taxa Mínima de Atratividade (TMA)."
  },
  {
    id: 67,
    competencia: 4,
    question: "O que é a 'Taxa Interna de Retorno' (TIR) de um projeto de investimento?",
    options: [
      "A taxa cobrada por bancos comerciais para antecipar o recebimento de duplicatas.",
      "A taxa de desconto que iguala o Valor Presente Líquido (VPL) do projeto a ZERO.",
      "A taxa média de inflação inercial registrada no período de carência.",
      "A alíquota de IOF incidente sobre investimentos de capital próprio."
    ],
    correctAnswer: 1,
    explanation: "A TIR representa a rentabilidade intrínseca do projeto. Se a TIR for superior à Taxa Mínima de Atratividade (TIR > TMA), o projeto é viável.",
    curiosity: "Um problema técnico da TIR é que ela assume que todos os fluxos de caixa intermediários gerados serão reinvestidos à própria taxa da TIR, o que nem sempre é realista.",
    studyTip: "Estude: Taxa Interna de Retorno (TIR) e sua comparação com a TMA."
  },
  {
    id: 68,
    competencia: 4,
    question: "Por que se utiliza a 'Taxa Interna de Retorno Modificada' (TIRM) em finanças corporativas?",
    options: [
      "Porque o Banco Central do Brasil obriga a declaração de juros sobre capital próprio.",
      "Para resolver as deficiências da TIR tradicional, assumindo o reinvestimento de fluxos de caixa positivos à taxa de atratividade (custo de capital), que é mais realista.",
      "Para calcular a canibalização tributária sobre produtos importados.",
      "Para obter taxas lineares de juros simples proporcionais."
    ],
    correctAnswer: 1,
    explanation: "A TIRM elimina a premissa irrealista de reinvestimento à taxa da própria TIR, trazendo fluxos negativos a valor presente (com custo de captação) e levando fluxos positivos a valor futuro (com taxa de reinvestimento).",
    curiosity: "A TIRM também resolve o problema de 'múltiplas TIRs' que ocorre quando há fluxos de caixa não convencionais (com sinais alternados de positivo e negativo).",
    studyTip: "Estude: Taxa Interna de Retorno Modificada (TIRM) e suas vantagens técnicas."
  },
  {
    id: 69,
    competencia: 4,
    question: "O que estabelece o modelo CAPM (Capital Asset Price Model) para a estimativa de retorno exigido de um ativo?",
    options: [
      "O retorno deve ser igual à taxa de juros simples nominal do spread bancário.",
      "O retorno exigido é igual à taxa livre de risco somada ao prêmio de risco de mercado ajustado pelo coeficiente Beta (sensibilidade ao risco sistêmico).",
      "Que a diversificação de carteira elimina 100% de todo o risco de mercado de um país.",
      "O custo bruto de capital próprio descontado do prazo médio de cobrança."
    ],
    correctAnswer: 1,
    explanation: "Fórmula do CAPM: R_i = R_f + Beta * (R_m - R_f). Mostra que o investidor exige uma compensação pelo tempo (taxa livre de risco) e pelo risco sistêmico assumido.",
    curiosity: "O CAPM foi desenvolvido na década de 1960 e rendeu o Prêmio Nobel de Economia a William Sharpe em 1990.",
    studyTip: "Estude: O Modelo CAPM, estimativa de Ke (Custo de Capital Próprio) e Prêmio de Risco de Mercado."
  },
  {
    id: 70,
    competencia: 4,
    question: "O que representa o 'Coeficiente Beta' (β) no modelo CAPM?",
    options: [
      "A margem de lucro operacional retida pelas empresas após pagar impostos.",
      "A sensibilidade do retorno do ativo em relação às oscilações e variações do mercado global (risco sistêmico).",
      "A taxa de desconto que iguala o VPL das duplicatas a zero.",
      "O prazo médio que a empresa leva para renovar seus estoques acabados."
    ],
    correctAnswer: 1,
    explanation: "Um Beta igual a 1 indica que o ativo oscila junto com o mercado. Um Beta maior que 1 (β > 1) representa um ativo agressivo/volátil. Um Beta menor que 1 (β < 1) representa um ativo defensivo.",
    curiosity: "Empresas de utilidade pública (como energia elétrica ou saneamento) costumam ter Betas baixos. Startups de tecnologia costumam ter Betas altos.",
    studyTip: "Estude: Coeficiente Beta e a classificação de risco sistêmico."
  },
  {
    id: 71,
    competencia: 4,
    question: "Qual é a diferença conceitual entre 'Risco Sistêmico' e 'Risco Não Sistêmico'?",
    options: [
      "O sistêmico afeta apenas indústrias estatais, e o não sistêmico empresas privadas de comércio.",
      "O risco sistêmico afeta todo o mercado e a economia (não diversificável), enquanto o não sistêmico é específico de uma empresa ou setor (pode ser eliminado por diversificação).",
      "O risco sistêmico pode ser totalmente zerado comprando ações ordinárias.",
      "Não há diferença, são termos sinônimos criados por Karl Marx."
    ],
    correctAnswer: 1,
    explanation: "Fatores como inflação, taxas de juros e crises cambiais são riscos sistêmicos. Greves na empresa, incêndios ou processos judiciais específicos são riscos não sistêmicos.",
    curiosity: "A diversificação de carteira (comprar ações de ramos diferentes) ajuda a zerar o risco não sistêmico, mas o risco de mercado (sistêmico) sempre permanecerá.",
    studyTip: "Estude: Diversificação de Carteira de investimentos e a subdivisão do risco total."
  },
  {
    id: 72,
    competencia: 4,
    question: "O que é 'Canibalização' na análise financeira de novos projetos de investimento?",
    options: [
      "A imposição de tributos pesados por parte do governo sobre lucros de empresas familiares.",
      "O fenômeno onde as vendas do novo produto reduzem ou roubam as vendas de produtos já existentes da própria empresa.",
      "A compra ostensiva de concorrentes pequenos para estabelecer um monopólio.",
      "A desvalorização acelerada das máquinas e instalações imobilizadas."
    ],
    correctAnswer: 1,
    explanation: "Ao estimar os fluxos de caixa de um novo produto (ex: um novo modelo de smartphone), é preciso descontar a perda de vendas que ele causará nos modelos antigos que a empresa já vende.",
    curiosity: "No entanto, em mercados competitivos, muitas vezes a regra é: 'melhor comermos nosso próprio almoço do que deixar que o concorrente coma', justificando a inovação.",
    studyTip: "Estude: Fluxos de Caixa Relevantes, canibalização de vendas e o princípio do 'com ou sem'."
  },
  {
    id: 73,
    competencia: 4,
    question: "O que são 'Sunk Costs' (custos já incorridos) e qual seu papel na decisão de investimentos?",
    options: [
      "Custos de juros que flutuam diariamente e devem ser amortizados de imediato.",
      "Despesas que já ocorreram no passado e são irrelevantes para a decisão do momento presente, devendo ser ignoradas na análise.",
      "O valor residual líquido obtido na liquidação de estoques obsoletos.",
      "A soma de todos os impostos incidentes sobre o WACC corporativo."
    ],
    correctAnswer: 1,
    explanation: "Os 'Sunk Costs' (ex: pesquisas preliminares feitas há um ano) já foram pagos e não mudarão independentemente de aceitarmos ou não o projeto hoje. Por isso, são ignorados no fluxo de caixa livre.",
    curiosity: "Humanamente, ignorar sunk costs é difícil devido ao viés psicológico de 'não querer admitir que desperdiçou dinheiro no passado', levando a insistir em projetos ruins.",
    studyTip: "Estude: Custos já incorridos (Sunk Costs) e o princípio do 'com ou sem'."
  },
  {
    id: 74,
    competencia: 4,
    question: "O que representa o Custo Médio Ponderado de Capital (WACC / CMPC) de uma empresa?",
    options: [
      "A taxa simples linear cobrada pelos bancos comerciais de varejo.",
      "A taxa de retorno ponderada que a empresa paga para remunerar suas fontes de financiamento (capital próprio e capital de terceiros).",
      "A taxa de inflação nominal acumulada ajustada pelo prêmio de risco do país.",
      "A soma de todas as duplicatas descontadas multiplicada por 360."
    ],
    correctAnswer: 1,
    explanation: "O WACC mescla o custo do capital de terceiros (juros de empréstimos) com o custo do capital próprio (retorno exigido pelos acionistas), ponderando pelo peso de cada um na estrutura de capital.",
    curiosity: "O WACC costuma ser utilizado pelas firmas como a Taxa Mínima de Atratividade (TMA) para descontar os fluxos de caixa de novos projetos no cálculo do VPL.",
    studyTip: "Estude: Custo Médio Ponderado de Capital (CMPC/WACC) e estrutura de capital."
  },
  {
    id: 75,
    competencia: 4,
    question: "O que é 'Valuation' e qual é sua principal técnica recomendada em finanças?",
    options: [
      "O processo contábil de apurar o lucro bruto de empresas em concordata.",
      "O processo de estimar o valor intrínseco de uma empresa por meio da técnica do Fluxo de Caixa Descontado.",
      "A tributação incidente sobre operações de câmbio em zonas francas.",
      "O cálculo de juros diários cobrados sobre o capital de giro encalhado."
    ],
    correctAnswer: 1,
    explanation: "O Valuation estima o valor justo de uma firma. A técnica do Fluxo de Caixa Descontado traz a valor presente todas as projeções de caixa livre futuras da empresa usando o WACC como taxa de desconto.",
    curiosity: "Esta técnica é usada por bancos de investimento em processos de fusões, aquisições de empresas (M&A) e precificação de ações para abertura de capital (IPO).",
    studyTip: "Estude: Valuation, Fluxo de Caixa Descontado e estimativa de valor terminal."
  },
  {
    id: 76,
    competencia: 4,
    question: "Como o imposto de renda e a CSLL afetam o custo real do capital de terceiros no lucro real?",
    options: [
      "Aumentam o custo da dívida devido ao pagamento de multas moratórias obrigatórias.",
      "Reduzem o custo efetivo da dívida porque as despesas com juros são dedutíveis da base tributável do imposto (benefício fiscal).",
      "Não afetam o custo, juros bancários são isentos de tributação em solo brasileiro.",
      "Forçam o Banco Central a elevar a taxa Selic para compensar o spread."
    ],
    correctAnswer: 1,
    explanation: "A fórmula Ki = Kd * (1 - t) mostra o benefício fiscal (tax shield). Como os juros reduzem o lucro tributável, o governo subsidia indiretamente parte dos juros pagos pela empresa no regime do Lucro Real.",
    curiosity: "Este benefício fiscal explica por que muitas empresas preferem ter um nível moderado de endividamento ao invés de usar apenas capital próprio de acionistas.",
    studyTip: "Estude: Benefício fiscal da dívida (tax shield) e custo líquido de capital de terceiros."
  },
  {
    id: 77,
    competencia: 4,
    question: "Como se define 'Giro de Estoque' (GE) em uma análise de atividade industrial?",
    options: [
      "O tempo médio que a empresa leva para pagar seus fornecedores.",
      "O número de vezes em que o estoque médio de produtos é renovado (vendido e reposto) ao longo de um determinado período.",
      "A taxa média de depreciação física de maquinários de fábrica.",
      "O capital de giro retido em depósitos judiciais de longo prazo."
    ],
    correctAnswer: 1,
    explanation: "Fórmula do Giro de Estoque: GE = Custo dos Produtos Vendidos / Estoque Médio. Um giro alto indica rapidez nas vendas e eficiência de capital de giro.",
    curiosity: "Um giro lento de estoques aperta o caixa, aumenta custos de armazenamento e aumenta os riscos de obsolescência das mercadorias.",
    studyTip: "Estude: Indicadores de atividade, Giro de Estoque e Cobertura de Estoques."
  },
  {
    id: 78,
    competencia: 4,
    question: "Se uma empresa registra vendas anuais de R$ 650.000,00 a preço de custo e mantém um estoque médio de R$ 40.000,00, qual é seu Giro de Estoque anual?",
    options: [
      "10 giros ao ano",
      "16,25 giros ao ano",
      "5 giros ao ano",
      "22 giros ao ano"
    ],
    correctAnswer: 1,
    explanation: "Giro de Estoque = Custo de Vendas / Estoque Médio = 650.000 / 40.000 = 16,25 vezes ao ano.",
    curiosity: "Isso significa que, em média, a empresa renova completamente suas prateleiras de estoque 16,25 vezes por ano (aproximadamente a cada 22 dias!).",
    studyTip: "Estude: Cálculo prático de giro de estoques e prazo médio de estocagem (PME)."
  },
  {
    id: 79,
    competencia: 4,
    question: "O que é 'Análise de Sensibilidade' na gestão de risco de projetos?",
    options: [
      "A mensuração subjetiva da simpatia dos clientes em relação à marca corporativa.",
      "Uma técnica de modelagem que varia uma variável isolada (ex: queda de 10% nas vendas) para mensurar o impacto direto no VPL do projeto.",
      "A soma de todos os juros simples acumulados no período de carência.",
      "O tabelamento obrigatório de preços imposto pelo Conselho Monetário Nacional."
    ],
    correctAnswer: 1,
    explanation: "A análise de sensibilidade responde à pergunta 'o que acontece com o VPL se...'. Permite identificar quais variáveis (receitas, custos de insumos, taxa de desconto) são as mais críticas para o sucesso do projeto.",
    curiosity: "No mercado, se o VPL de um projeto for altamente sensível a uma pequena queda nas vendas, ele é considerado de alto risco operacional.",
    studyTip: "Estude: Análise de Sensibilidade e riscos do fluxo de caixa de um projeto."
  },
  {
    id: 80,
    competencia: 4,
    question: "O que diferencia a 'Análise de Cenários' da Análise de Sensibilidade tradicional?",
    options: [
      "A análise de cenários é de curto prazo e a de sensibilidade é de longo prazo contábil.",
      "A análise de cenários altera várias variáveis correlacionadas simultaneamente (recessão, base, expansão) e atribui probabilidades de ocorrência para obter um VPL esperado.",
      "A de cenários dispensa o uso de matemática composta exponencial.",
      "Não há diferenças, ambas são sinônimos perfeitos em contabilidade de custos."
    ],
    correctAnswer: 1,
    explanation: "Na análise de cenários, modelamos situações macroeconômicas coerentes (ex: no cenário de recessão, as receitas caem, os custos de matéria-prima sobem e os juros se elevam simultaneamente).",
    curiosity: "Isso gera uma visão de probabilidade estatística muito mais rica e realista para o processo de tomada de decisão estratégica de gestores.",
    studyTip: "Estude: Elaboração de cenários econômicos e cálculo de VPL Esperado probabilístico."
  }
];

export const extraQuestionsData: Question[] = [
  {
    id: "extra1",
    competenceId: 5,
    semanaRange: "Extra de Recuperação",
    title: "Segundo o CPC 20, qual é o tratamento contábil recomendado para os 'Custos de Empréstimos' diretamente atribuíveis à aquisição de um ativo qualificável?",
    options: [
      "Devem ser lançados imediatamente como despesa financeira na DRE.",
      "Devem ser capitalizados como parte do custo do próprio ativo qualificável.",
      "Devem ser ignorados no balanço patrimonial e anotados apenas em notas explicativas.",
      "São deduzidos linearmente das reservas de capital do patrimônio líquido."
    ],
    correctAnswerIndex: 1,
    explanation: "O pronunciamento contábil CPC 20 estabelece que os custos de empréstimos (juros, taxas) diretamente associados à construção de um ativo qualificável (ex: uma fábrica que leva 2 anos para construir) devem ser somados ao valor do ativo, e não lançados como despesa imediata.",
    studyTopic: "CPC 20 - Custos de Empréstimos e Ativos Qualificáveis",
    curiosity: "Ativo qualificável é aquele que necessariamente exige um período substancial de tempo para ficar pronto para uso ou venda."
  },
  {
    id: "extra2",
    competenceId: 5,
    semanaRange: "Extra de Recuperação",
    title: "No que consiste a prática de 'Antecipação de Recebíveis' (ou desconto de duplicatas) com direito de regresso?",
    options: [
      "O banco assume 100% do risco de inadimplência e isenta o cedente.",
      "O banco tem o direito de cobrar o cedente (empresa que vendeu) caso o sacado (cliente) não pague a duplicata no vencimento.",
      "O governo assume as perdas e concede isenção fiscal de IOF.",
      "É a troca de capital próprio por ações ordinárias de bancos comerciais."
    ],
    correctAnswerIndex: 1,
    explanation: "O 'direito de regresso' garante que, se o comprador final (sacado) não quitar o boleto no banco, a empresa que antecipou o título (cedente) deve assumir a dívida, repondo o valor ao banco com multas e juros.",
    studyTopic: "Prática de antecipação de recebíveis e direito de regresso",
    curiosity: "Se um banco faz o desconto 'sem regresso', ele assume todo o risco, cobrando um spread/taxa de desconto muito maior do cliente."
  },
  {
    id: "extra3",
    competenceId: 5,
    semanaRange: "Extra de Recuperação",
    title: "Qual é a definição contábil de 'Ativo Circulante' de uma organização?",
    options: [
      "Bens duráveis de uso da empresa que não se destinam à venda, como prédios e veículos.",
      "Bens e direitos realizáveis em dinheiro no curto prazo (geralmente até 12 meses, como caixa, bancos, estoques e contas a receber).",
      "Obrigações e dívidas com fornecedores vencíveis a longo prazo.",
      "O capital social investido originalmente pelos sócios fundadores."
    ],
    correctAnswerIndex: 1,
    explanation: "O Ativo Circulante reúne as contas mais líquidas do balanço patrimonial, que estão em constante giro no dia a dia operacional da empresa.",
    studyTopic: "Balanço Patrimonial, Ativo Circulante e liquidez de curto prazo",
    curiosity: "Na contabilidade, as contas do ativo circulante são listadas em ordem decrescente de liquidez (começando por Caixa e Equivalentes de Caixa, que já são dinheiro imediato)."
  }
];

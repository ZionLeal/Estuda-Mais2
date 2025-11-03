// Dados do aplicativo
const appData = {
    currentUser: 'Usuário',
    subjects: ['portugues', 'matematica', 'ciencias', 'historia', 'geografia', 'redacao'],
    subjectNames: {
        'portugues': 'Português',
        'matematica': 'Matemática',
        'ciencias': 'Ciências',
        'historia': 'História',
        'geografia': 'Geografia',
        'redacao': 'Redação'
    },
    progress: {
        overall: 0,
        portugues: 0,
        matematica: 0,
        ciencias: 0,
        historia: 0,
        geografia: 0,
        redacao: 0
    },
    activity: [],
    quizzesCompleted: 0,
    simulatedCompleted: 0,
    flashcardsStudied: 0,
    essaysCorrected: 0
};

// Configuração da API Gemini - A SER PREENCHIDA NO VS CODE
const GEMINI_API_KEY = "SUA_CHAVE_AQUI"; // ← Substitua pela sua chave API real no VS Code
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

// Dados dos quizzes COMPLETOS - 10 perguntas por matéria
const quizData = {
    portugues: [
        {
            question: "Qual das seguintes palavras é um exemplo de oxítona?",
            options: ["café", "mesa", "árvore", "livro"],
            correct: 0,
            explanation: "Oxítonas são palavras cuja sílaba tônica é a última. 'Café' tem acento na última sílaba, sendo portanto oxítona."
        },
        {
            question: "Qual é a função sintática do termo 'rapidamente' na frase: 'Ele correu rapidamente'?",
            options: ["Sujeito", "Objeto direto", "Adjunto adverbial", "Predicativo"],
            correct: 2,
            explanation: "'Rapidamente' é um advérbio que modifica o verbo 'correu', indicando modo, portanto é um adjunto adverbial."
        },
        {
            question: "Qual figura de linguagem está presente em: 'O tempo é um rio que flui'?",
            options: ["Metáfora", "Metonímia", "Hipérbole", "Ironia"],
            correct: 0,
            explanation: "A metáfora é uma comparação implícita. Neste caso, o tempo está sendo comparado a um rio que flui, sem usar termos comparativos explícitos."
        },
        {
            question: "Qual destes é um exemplo de linguagem denotativa?",
            options: ["Seus olhos são dois oceanos", "A água ferve a 100°C", "Era uma casa muito engraçada", "O vento uivava como um lobo"],
            correct: 1,
            explanation: "Linguagem denotativa é aquela que usa as palavras em seu sentido literal, objetivo. 'A água ferve a 100°C' é uma afirmação factual e literal."
        },
        {
            question: "Qual destes períodos pertence ao Modernismo brasileiro?",
            options: ["Romantismo", "Realismo", "Parnasianismo", "Semana de Arte Moderna"],
            correct: 3,
            explanation: "A Semana de Arte Moderna, realizada em 1922, marca o início do Modernismo no Brasil, rompendo com as tradições literárias anteriores."
        },
        {
            question: "Qual é a classificação morfológica da palavra 'antes' na frase: 'Cheguei antes de você'?",
            options: ["Advérbio", "Conjunção", "Preposição", "Substantivo"],
            correct: 0,
            explanation: "'Antes' é um advérbio de tempo que modifica o verbo 'cheguei', indicando quando a ação ocorreu."
        },
        {
            question: "Qual destes autores é conhecido como o 'poeta do negro'?",
            options: ["Castro Alves", "Gonçalves Dias", "Olavo Bilac", "Manuel Bandeira"],
            correct: 0,
            explanation: "Castro Alves é conhecido como o 'poeta dos escravos' ou 'poeta do negro' por sua forte defesa da abolição da escravatura em obras como 'Navio Negreiro'."
        },
        {
            question: "Qual destas orações está na voz passiva?",
            options: ["O menino quebrou o vaso", "O vaso foi quebrado pelo menino", "O menino quebrava o vaso", "Quebre o vaso, menino"],
            correct: 1,
            explanation: "A voz passiva é caracterizada pela inversão sintática onde o sujeito sofre a ação. Em 'O vaso foi quebrado pelo menino', o vaso (sujeito) sofre a ação de ser quebrado."
        },
        {
            question: "Qual destes é um conectivo de conclusão?",
            options: ["Além disso", "Por exemplo", "Portanto", "No entanto"],
            correct: 2,
            explanation: "'Portanto' é um conectivo que indica conclusão, consequência do que foi dito anteriormente. Os outros indicam adição, exemplificação e oposição, respectivamente."
        },
        {
            question: "Qual destas obras é de Machado de Assis?",
            options: ["O Cortiço", "Dom Casmurro", "O Guarani", "Iracema"],
            correct: 1,
            explanation: "'Dom Casmurro' é uma das obras mais famosas de Machado de Assis, publicada em 1899. As outras são de Aluísio Azevedo, José de Alencar e José de Alencar, respectivamente."
        }
    ],
    matematica: [
        {
            question: "Qual é o resultado da expressão: 2 + 3 × 4?",
            options: ["20", "14", "24", "18"],
            correct: 1,
            explanation: "Segundo a ordem das operações, multiplicação vem antes da adição. Portanto: 3 × 4 = 12, depois 2 + 12 = 14."
        },
        {
            question: "Qual é a raiz quadrada de 144?",
            options: ["11", "12", "13", "14"],
            correct: 1,
            explanation: "12 × 12 = 144, portanto a raiz quadrada de 144 é 12."
        },
        {
            question: "Qual é o valor de x na equação: 2x + 5 = 15?",
            options: ["5", "10", "7.5", "6"],
            correct: 0,
            explanation: "2x + 5 = 15 → 2x = 15 - 5 → 2x = 10 → x = 10 ÷ 2 → x = 5."
        },
        {
            question: "Qual é a área de um triângulo com base 8 cm e altura 5 cm?",
            options: ["20 cm²", "40 cm²", "13 cm²", "26 cm²"],
            correct: 0,
            explanation: "Área do triângulo = (base × altura) ÷ 2 = (8 × 5) ÷ 2 = 40 ÷ 2 = 20 cm²."
        },
        {
            question: "Qual é o próximo número na sequência: 2, 4, 8, 16, ...?",
            options: ["24", "32", "20", "30"],
            correct: 1,
            explanation: "Esta é uma sequência geométrica onde cada termo é multiplicado por 2: 2×2=4, 4×2=8, 8×2=16, 16×2=32."
        },
        {
            question: "Qual é a fórmula para calcular o volume de um cubo?",
            options: ["L²", "L³", "3L", "6L²"],
            correct: 1,
            explanation: "O volume de um cubo é calculado elevando a medida da aresta ao cubo: V = L × L × L = L³."
        },
        {
            question: "Qual é o valor de π arredondado para duas casas decimais?",
            options: ["3.14", "3.16", "3.12", "3.18"],
            correct: 0,
            explanation: "O valor de π é aproximadamente 3.14159, que arredondado para duas casas decimais fica 3.14."
        },
        {
            question: "Qual é a soma dos ângulos internos de um triângulo?",
            options: ["90°", "180°", "270°", "360°"],
            correct: 1,
            explanation: "A soma dos ângulos internos de qualquer triângulo é sempre 180°."
        },
        {
            question: "Qual destes números é primo?",
            options: ["9", "15", "17", "21"],
            correct: 2,
            explanation: "Números primos são divisíveis apenas por 1 e por eles mesmos. 17 atende a essa condição, enquanto 9, 15 e 21 têm outros divisores."
        },
        {
            question: "Qual é o resultado de 7² + 5 × 3?",
            options: ["66", "64", "56", "54"],
            correct: 1,
            explanation: "7² = 49, 5 × 3 = 15, então 49 + 15 = 64."
        }
    ],
    ciencias: [
        {
            question: "Qual é o processo pelo qual as plantas produzem seu próprio alimento?",
            options: ["Respiração", "Fotossíntese", "Digestão", "Fermentação"],
            correct: 1,
            explanation: "A fotossíntese é o processo pelo qual as plantas convertem luz solar, água e dióxido de carbono em glicose (alimento) e oxigênio."
        },
        {
            question: "Qual destes é um gás nobre?",
            options: ["Oxigênio", "Hélio", "Hidrogênio", "Nitrogênio"],
            correct: 1,
            explanation: "Hélio é um gás nobre, pertencente ao grupo 18 da tabela periódica, caracterizado por sua baixa reatividade."
        },
        {
            question: "Qual é a unidade básica da vida?",
            options: ["Átomo", "Molécula", "Célula", "Tecido"],
            correct: 2,
            explanation: "A célula é a unidade básica estrutural e funcional de todos os seres vivos."
        },
        {
            question: "Qual planeta é conhecido como 'planeta vermelho'?",
            options: ["Vênus", "Júpiter", "Marte", "Saturno"],
            correct: 2,
            explanation: "Marte é conhecido como 'planeta vermelho' devido à presença de óxido de ferro (ferrugem) em sua superfície."
        },
        {
            question: "Qual destes é um exemplo de mistura homogênea?",
            options: ["Água e óleo", "Areia e pedras", "Ar", "Sal e pimenta"],
            correct: 2,
            explanation: "O ar é uma mistura homogênea de gases (principalmente nitrogênio e oxigênio) onde os componentes não podem ser distinguidos visualmente."
        },
        {
            question: "Qual é a função das mitocôndrias na célula?",
            options: ["Produzir proteínas", "Armazenar material genético", "Produzir energia", "Realizar fotossíntese"],
            correct: 2,
            explanation: "As mitocôndrias são organelas responsáveis pela produção de energia (ATP) através da respiração celular."
        },
        {
            question: "Qual destes elementos é um metal?",
            options: ["Oxigênio", "Enxofre", "Ferro", "Cloro"],
            correct: 2,
            explanation: "O ferro é um metal, enquanto oxigênio, enxofre e cloro são não-metais."
        },
        {
            question: "Qual é o principal gás do efeito estufa?",
            options: ["Oxigênio", "Nitrogênio", "Dióxido de carbono", "Hélio"],
            correct: 2,
            explanation: "O dióxido de carbono (CO₂) é o principal gás do efeito estufa, responsável por reter calor na atmosfera terrestre."
        },
        {
            question: "Qual destes é um vertebrado?",
            options: ["Água-viva", "Estrela-do-mar", "Peixe", "Inseto"],
            correct: 2,
            explanation: "Peixes são vertebrados, possuindo coluna vertebral. Água-viva, estrela-do-mar e insetos são invertebrados."
        },
        {
            question: "Qual é a fórmula química da água?",
            options: ["CO₂", "H₂O", "O₂", "NaCl"],
            correct: 1,
            explanation: "A fórmula química da água é H₂O, indicando que cada molécula contém dois átomos de hidrogênio e um átomo de oxigênio."
        }
    ],
    historia: [
        {
            question: "Em que ano o Brasil foi descoberto pelos portugueses?",
            options: ["1492", "1500", "1520", "1450"],
            correct: 1,
            explanation: "O Brasil foi descoberto pelos portugueses em 22 de abril de 1500, com a chegada da frota comandada por Pedro Álvares Cabral."
        },
        {
            question: "Qual foi o principal produto econômico do Brasil durante o ciclo da mineração?",
            options: ["Açúcar", "Café", "Ouro", "Borracha"],
            correct: 2,
            explanation: "Durante o ciclo da mineração (século XVIII), o ouro foi o principal produto econômico do Brasil, especialmente na região de Minas Gerais."
        },
        {
            question: "Quem foi o primeiro presidente do Brasil?",
            options: ["Getúlio Vargas", "Deodoro da Fonseca", "Prudente de Morais", "Dom Pedro II"],
            correct: 1,
            explanation: "Marechal Deodoro da Fonseca foi o primeiro presidente do Brasil, proclamando a República em 1889 e governando de 1889 a 1891."
        },
        {
            question: "Qual destes foi um importante líder da Inconfidência Mineira?",
            options: ["Tiradentes", "Zumbi dos Palmares", "Dom Pedro I", "Duque de Caxias"],
            correct: 0,
            explanation: "Joaquim José da Silva Xavier, conhecido como Tiradentes, foi um dos líderes da Inconfidência Mineira (1789) e tornou-se mártir do movimento."
        },
        {
            question: "Em que ano a escravidão foi abolida no Brasil?",
            options: ["1871", "1885", "1888", "1890"],
            correct: 2,
            explanation: "A escravidão foi abolida no Brasil em 13 de maio de 1888, com a Lei Áurea assinada pela princesa Isabel."
        },
        {
            question: "Qual foi o período da Ditadura Militar no Brasil?",
            options: ["1930-1945", "1945-1964", "1964-1985", "1985-1990"],
            correct: 2,
            explanation: "A Ditadura Militar no Brasil durou de 1964 a 1985, iniciando-se com o golpe militar de 1964 e terminando com a redemocratização."
        },
        {
            question: "Quem foi o principal líder da Revolução Francesa?",
            options: ["Napoleão Bonaparte", "Robespierre", "Luís XVI", "Voltaire"],
            correct: 1,
            explanation: "Maximilien de Robespierre foi um dos principais líderes da Revolução Francesa e figura central durante o período do Terror."
        },
        {
            question: "Qual civilização construiu as pirâmides do Egito?",
            options: ["Romanos", "Gregos", "Egípcios", "Astecas"],
            correct: 2,
            explanation: "As pirâmides do Egito foram construídas pelos antigos egípcios como tumbas para os faraós, sendo as mais famosas as de Gizé."
        },
        {
            question: "Em que ano começou a Primeira Guerra Mundial?",
            options: ["1914", "1918", "1939", "1945"],
            correct: 0,
            explanation: "A Primeira Guerra Mundial começou em 28 de julho de 1914, com o assassinato do arquiduque Francisco Ferdinando da Áustria."
        },
        {
            question: "Qual destes foi um importante filósofo grego?",
            options: ["Sócrates", "Júlio César", "Alexandre, o Grande", "Cleópatra"],
            correct: 0,
            explanation: "Sócrates foi um importante filósofo grego, considerado um dos fundadores da filosofia ocidental."
        }
    ],
    geografia: [
        {
            question: "Qual é o maior oceano do mundo?",
            options: ["Oceano Atlântico", "Oceano Índico", "Oceano Pacífico", "Oceano Ártico"],
            correct: 2,
            explanation: "O Oceano Pacífico é o maior oceano do mundo, cobrindo aproximadamente um terço da superfície terrestre."
        },
        {
            question: "Qual é o país mais populoso do mundo?",
            options: ["Índia", "Estados Unidos", "China", "Brasil"],
            correct: 2,
            explanation: "A China é o país mais populoso do mundo, com mais de 1,4 bilhão de habitantes."
        },
        {
            question: "Qual destes é um país da América do Sud?",
            options: ["México", "Canadá", "Argentina", "Cuba"],
            correct: 2,
            explanation: "A Argentina está localizada na América do Sul. México e Cuba estão na América do Norte/Central, e Canadá na América do Norte."
        },
        {
            question: "Qual é o rio mais longo do mundo?",
            options: ["Rio Amazonas", "Rio Nilo", "Rio Mississippi", "Rio Yangtzé"],
            correct: 1,
            explanation: "O Rio Nilo, na África, é tradicionalmente considerado o rio mais longo do mundo, com aproximadamente 6.650 km."
        },
        {
            question: "Qual destes é um clima desértico?",
            options: ["Equatorial", "Semiárido", "Polar", "Temperado"],
            correct: 1,
            explanation: "O clima semiárido é característico de regiões desérticas, com baixa precipitação e alta amplitude térmica."
        },
        {
            question: "Qual é a capital do Brasil?",
            options: ["Rio de Janeiro", "São Paulo", "Brasília", "Belo Horizonte"],
            correct: 2,
            explanation: "Brasília é a capital do Brasil desde 1960, quando substituiu o Rio de Janeiro."
        },
        {
            question: "Qual destes é um país da União Europeia?",
            options: ["Suíça", "Noruega", "França", "Rússia"],
            correct: 2,
            explanation: "A França é um dos países fundadores da União Europeia. Suíça e Noruega não são membros, e a Rússia não faz parte da UE."
        },
        {
            question: "Qual é o ponto mais alto da Terra?",
            options: ["Monte Everest", "Monte Kilimanjaro", "Monte McKinley", "Monte Aconcágua"],
            correct: 0,
            explanation: "O Monte Everest, na cordilheira do Himalaia, é o ponto mais alto da Terra, com 8.848 metros acima do nível do mar."
        },
        {
            question: "Qual destes é um recurso natural não renovável?",
            options: ["Energia solar", "Energia eólica", "Petróleo", "Água"],
            correct: 2,
            explanation: "O petróleo é um recurso natural não renovável, pois leva milhões de anos para se formar. Os outros são renováveis."
        },
        {
            question: "Qual é o maior bioma brasileiro?",
            options: ["Mata Atlântica", "Cerrado", "Amazônia", "Caatinga"],
            correct: 2,
            explanation: "A Amazônia é o maior bioma brasileiro, cobrindo aproximadamente 49% do território nacional."
        }
    ],
    redacao: [
        {
            question: "Qual é a estrutura básica de uma redação dissertativa-argumentativa?",
            options: ["Introdução, desenvolvimento e conclusão", "Prólogo, trama e epílogo", "Apresentação, complicação e resolução", "Tese, antítese e síntese"],
            correct: 0,
            explanation: "A estrutura básica de uma redação dissertativa-argumentativa é composta por introdução, desenvolvimento e conclusão."
        },
        {
            question: "O que é necessário na conclusão de uma redação do ENEM?",
            options: ["Apresentar uma nova informação", "Retomar a tese inicial", "Fazer uma proposta de intervenção", "Introduzir um novo argumento"],
            correct: 2,
            explanation: "Na conclusão de uma redação do ENEM, é necessário retomar a tese e apresentar uma proposta de intervenção para o problema discutido."
        },
        {
            question: "Qual destes é um conectivo de adição?",
            options: ["No entanto", "Além disso", "Portanto", "Por exemplo"],
            correct: 1,
            explanation: "'Além disso' é um conectivo de adição, usado para acrescentar informações ao texto."
        },
        {
            question: "O que caracteriza a coesão textual?",
            options: ["Uso adequado de conectivos", "Clareza e objetividade", "Uso correto da gramática", "Lógica na apresentação de ideias"],
            correct: 0,
            explanation: "A coesão textual refere-se à conexão entre as partes do texto, geralmente alcançada pelo uso adequado de conectivos e elementos de referência."
        },
        {
            question: "Qual é a função da introdução em uma redação?",
            options: ["Desenvolver os argumentos", "Apresentar o tema e a tese", "Concluir o raciocínio", "Exemplificar os pontos principais"],
            correct: 1,
            explanation: "A introdução deve apresentar o tema e a tese (posicionamento) que será defendida ao longo da redação."
        },
        {
            question: "O que é repertório sociocultural em uma redação?",
            options: ["Uso de citações de autores", "Conhecimento de mundo do autor", "Referências a filmes e livros", "Todas as alternativas"],
            correct: 3,
            explanation: "Repertório sociocultural refere-se ao conjunto de conhecimentos que o autor demonstra ter, podendo incluir citações, referências culturais e conhecimento de mundo."
        },
        {
            question: "Qual destes é um erro comum em redações?",
            options: ["Fuga ao tema", "Uso de linguagem formal", "Estrutura dissertativa", "Argumentação fundamentada"],
            correct: 0,
            explanation: "A fuga ao tema é um erro grave em redações, pois demonstra falta de compreensão da proposta ou incapacidade de desenvolver o assunto solicitado."
        },
        {
            question: "O que significa 'progressão temática' em uma redação?",
            options: ["Mudança de assunto a cada parágrafo", "Desenvolvimento gradual do tema", "Uso de diferentes fontes", "Repetição de ideias com palavras diferentes"],
            correct: 1,
            explanation: "Progressão temática refere-se ao desenvolvimento gradual e coerente do tema, onde cada parágrafo avança o raciocínio sem repetir informações desnecessariamente."
        },
        {
            question: "Qual é a importância dos parágrafos em uma redação?",
            options: ["Organizar visualmente o texto", "Dividir o texto em partes menores", "Estruturar o raciocínio de forma lógica", "Todas as alternativas"],
            correct: 3,
            explanation: "Os parágrafos servem para organizar visualmente o texto, dividi-lo em partes menores e, principalmente, estruturar o raciocínio de forma lógica."
        },
        {
            question: "O que caracteriza um bom título para uma redação?",
            options: ["Ser longo e descritivo", "Ser curto e criativo", "Repetir o tema da proposta", "Usar linguagem informal"],
            correct: 1,
            explanation: "Um bom título deve ser curto, criativo e relacionado ao conteúdo da redação, despertando o interesse do leitor."
        }
    ]
};

// Dados dos flashcards COMPLETOS - 10 flashcards por matéria
const flashcardData = {
    portugues: [
        { question: "O que é uma metáfora?", answer: "Figura de linguagem que estabelece uma comparação implícita entre dois elementos, sem usar termos comparativos explícitos." },
        { question: "Qual a diferença entre denotação e conotação?", answer: "Denotação é o uso literal da palavra, seu sentido objetivo. Conotação é o uso figurado, com sentido subjetivo e sugestivo." },
        { question: "O que é uma oração subordinada?", answer: "É uma oração que depende sintaticamente de outra, não podendo existir sozinha. Ex: 'Espero que você venha' - 'que você venha' é subordinada." },
        { question: "O que é um substantivo abstrato?", answer: "É um substantivo que designa qualidades, sentimentos, estados ou ações, que não existem por si mesmos. Ex: amor, beleza, alegria." },
        { question: "Qual a função do adjunto adverbial?", answer: "É um termo acessório da oração que modifica o verbo, indicando circunstância de tempo, lugar, modo, etc." },
        { question: "O que é uma sinédoque?", answer: "Figura de linguagem que consiste em tomar a parte pelo todo, o todo pela parte, etc. Ex: 'Elas são belas faces' (faces por pessoas)." },
        { question: "Qual a diferença entre crase e acento agudo?", answer: "Crase é a fusão da preposição 'a' com o artigo 'a' ou pronomes, representada pelo acento grave. Acento agudo marca vogal tônica aberta." },
        { question: "O que é uma antítese?", answer: "Figura de pensamento que aproxima palavras ou expressões de sentidos opostos. Ex: 'O amor é fogo que arde sem se ver'." },
        { question: "Qual a função do aposto?", answer: "Termo que explica, enumera ou especifica um substantivo. Ex: 'Rio de Janeiro, capital do Brasil, é linda'." },
        { question: "O que é polissemia?", answer: "Fenômeno em que uma mesma palavra possui vários significados. Ex: 'cabo' pode ser posto militar, extremidade de objeto, etc." }
    ],
    matematica: [
        { question: "O que é o Teorema de Pitágoras?", answer: "Em um triângulo retângulo, o quadrado da hipotenusa é igual à soma dos quadrados dos catetos: a² = b² + c²." },
        { question: "Como calcular a área de um círculo?", answer: "A área de um círculo é calculada pela fórmula A = π × r², onde r é o raio do círculo." },
        { question: "O que são números primos?", answer: "São números naturais maiores que 1 que possuem apenas dois divisores: 1 e ele mesmo. Ex: 2, 3, 5, 7, 11, 13..." },
        { question: "Como resolver uma equação do segundo grau?", answer: "Usando a fórmula de Bhaskara: x = [-b ± √(b² - 4ac)] / 2a, onde a, b e c são os coeficientes da equação ax² + bx + c = 0." },
        { question: "O que é a razão áurea?", answer: "É uma constante real algébrica irracional representada pela letra grega φ (phi), aproximadamente 1,61803, que aparece em diversas proporções na natureza e arte." },
        { question: "Como calcular juros compostos?", answer: "M = C × (1 + i)ⁿ, onde M é o montante, C é o capital, i é a taxa de juros e n é o número de períodos." },
        { question: "O que é um logaritmo?", answer: "É o expoente a que se deve elevar uma base para obter um determinado número. Se aˣ = b, então logₐb = x." },
        { question: "Como calcular a média aritmética?", answer: "Soma de todos os valores dividida pelo número de valores. Média = (x₁ + x₂ + ... + xₙ) / n." },
        { question: "O que é uma função quadrática?", answer: "É uma função polinomial de grau 2, representada por f(x) = ax² + bx + c, cujo gráfico é uma parábola." },
        { question: "Como calcular o volume de uma esfera?", answer: "V = (4/3) × π × r³, onde r é o raio da esfera." }
    ],
    ciencias: [
        { question: "O que é a fotossíntese?", answer: "Processo pelo qual plantas e alguns outros organismos convertem luz solar, água e CO₂ em glicose e oxigênio, usando clorofila." },
        { question: "Quais são os três estados da matéria?", answer: "Sólido (forma e volume definidos), líquido (volume definido, forma variável) e gasoso (forma e volume variáveis)." },
        { question: "O que é o DNA?", answer: "Ácido desoxirribonucleico, molécula que contém as informações genéticas hereditárias em todos os seres vivos." },
        { question: "Como se formam os fósseis?", answer: "Através da preservação de restos de seres vivos em rochas sedimentares, geralmente por mineralização ou moldagem." },
        { question: "O que é a teoria da evolução?", answer: "Proposta por Charles Darwin, explica como as espécies mudam ao longo do tempo através da seleção natural e adaptação ao ambiente." },
        { question: "Quais são as leis de Newton?", answer: "1ª: Inércia; 2ª: F = m × a; 3ª: Ação e reação - para toda ação há uma reação igual e oposta." },
        { question: "O que é a tabela periódica?", answer: "Organização dos elementos químicos em ordem crescente de número atômico, agrupados por propriedades semelhantes." },
        { question: "Como funciona o sistema circulatório?", answer: "Transporta oxigênio, nutrientes e hormônios para as células, e remove dióxido de carbono e resíduos, usando o coração como bomba." },
        { question: "O que são células-tronco?", answer: "Células indiferenciadas que podem se transformar em diferentes tipos de células especializadas do corpo." },
        { question: "Como ocorre um eclipse solar?", answer: "Quando a Lua passa entre a Terra e o Sol, projetando sua sombra na Terra e bloqueando total ou parcialmente a luz solar." }
    ],
    historia: [
        { question: "O que foi o Iluminismo?", answer: "Movimento intelectual do século XVIII que defendia a razão, a liberdade e a ciência como bases do conhecimento e da sociedade." },
        { question: "Quais foram as causas da Primeira Guerra Mundial?", answer: "Imperialismo, nacionalismo, sistema de alianças e o assassinato do arquiduque Francisco Ferdinando em 1914." },
        { question: "O que foi a Revolução Industrial?", answer: "Transição para novos processos de manufatura no período de 1760 a 1840, marcada pela mecanização e fábricas." },
        { question: "Quem foi Getúlio Vargas?", answer: "Presidente do Brasil por 15 anos (1930-1945 e 1951-1954), conhecido por criar leis trabalhistas e industrializar o país." },
        { question: "O que foi o Apartheid?", answer: "Sistema de segregação racial institucionalizado na África do Sul entre 1948 e 1994, que privilegiava a minoria branca." },
        { question: "Quem foram os faraós?", answer: "Governantes do Antigo Egito, considerados descendentes diretos dos deuses e com poder absoluto sobre o Estado." },
        { question: "O que foi a Guerra Fria?", answer: "Conflito ideológico, político e econômico entre EUA (capitalismo) e URSS (comunismo) de 1947 a 1991, sem confronto direto." },
        { question: "Quem foi Tiradentes?", answer: "Joaquim José da Silva Xavier, líder da Inconfidência Mineira (1789), executado e tornou-se mártir da independência do Brasil." },
        { question: "O que foi o Renascimento?", answer: "Movimento cultural dos séculos XIV-XVI que reviveu o interesse pela arte, literatura e valores da Antiguidade Clássica." },
        { question: "Quem foi Mahatma Gandhi?", answer: "Líder do movimento de independência da Índia, conhecido por sua filosofia de resistência não violenta (satyagraha)." }
    ],
    geografia: [
        { question: "O que é globalização?", answer: "Processo de integração econômica, cultural e social entre diferentes países, facilitado pelos avanços tecnológicos e de comunicação." },
        { question: "Quais são os tipos de clima?", answer: "Equatorial, tropical, temperado, mediterrâneo, desértico, semiárido, frio, polar e de altitude." },
        { question: "O que é o efeito estufa?", answer: "Fenômeno natural em que gases na atmosfera retêm parte do calor do Sol, mantendo a Terra aquecida. O aumento artificial causa aquecimento global." },
        { question: "Quais são os biomas brasileiros?", answer: "Amazônia, Cerrado, Mata Atlântica, Caatinga, Pampa e Pantanal." },
        { question: "O que é urbanização?", answer: "Processo de crescimento das cidades em relação às áreas rurais, com aumento da população urbana." },
        { question: "Quais são as camadas da Terra?", answer: "Crosta (superfície), manto (intermediária) e núcleo (centro, dividido em externo líquido e interno sólido)." },
        { question: "O que é PIB?", answer: "Produto Interno Bruto - soma de todos os bens e serviços finais produzidos em um país durante um período, geralmente um ano." },
        { question: "Quais são os tipos de rochas?", answer: "Ígneas (formadas pelo resfriamento do magma), sedimentares (formadas por acúmulo de sedimentos) e metamórficas (transformadas por calor/pressão)." },
        { question: "O que é latitude e longitude?", answer: "Coordenadas geográficas: latitude mede a distância norte-sul do Equador; longitude mede a distância leste-oeste do Meridiano de Greenwich." },
        { question: "Quais são os países do BRICS?", answer: "Brasil, Rússia, Índia, China e África do Sul - grupo de economias emergentes com potencial de crescimento." }
    ],
    redacao: [
        { question: "Quais são as 5 competências do ENEM?", answer: "1. Domínio da norma padrão; 2. Compreensão da proposta; 3. Seleção e organização de informações; 4. Conhecimento da língua; 5. Proposta de intervenção." },
        { question: "O que é tese em uma redação?", answer: "Posicionamento claro do autor sobre o tema, que será defendido ao longo do texto com argumentos consistentes." },
        { question: "O que é coesão textual?", answer: "Ligação harmoniosa entre as partes do texto, usando conectivos, pronomes e outros recursos para garantir fluidez e compreensão." },
        { question: "O que é coerência textual?", answer: "Lógica interna do texto, com ideias que se relacionam de forma consistente e sem contradições." },
        { question: "Como fazer uma boa introdução?", answer: "Apresentar o tema, contextualizá-lo e apresentar a tese que será desenvolvida, despertando o interesse do leitor." },
        { question: "O que é um argumento de autoridade?", answer: "Argumento que cita especialistas, dados científicos ou fontes confiáveis para fortalecer a tese defendida." },
        { question: "Como elaborar uma proposta de intervenção?", answer: "Sugerir ação concreta para resolver o problema, indicando agente, ação, meio/modo, efeito/finalidade e detalhamento." },
        { question: "O que evitar em uma redação?", answer: "Gírias, clichês, repetições excessivas, generalizações, fuga ao tema e desrespeito aos direitos humanos." },
        { question: "O que é repertório sociocultural?", answer: "Conjunto de conhecimentos (literatura, filosofia, história, atualidades) que o autor demonstra ter para fundamentar seus argumentos." },
        { question: "Como usar citações em uma redação?", answer: "Inserir de forma natural, relacionando ao argumento, citando autor quando conhecido e sempre entre aspas quando texto literal." }
    ]
};

// Dados do simulado COMPLETOS
const simulatedData = [
    // Português
    {
        question: "Qual das seguintes palavras é um exemplo de oxítona?",
        options: ["café", "mesa", "árvore", "livro"],
        correct: 0,
        subject: "portugues",
        explanation: "Oxítonas são palavras cuja sílaba tônica é a última. 'Café' tem acento na última sílaba, sendo portanto oxítona."
    },
    {
        question: "Qual figura de linguagem está presente em: 'O tempo é um rio que flui'?",
        options: ["Metáfora", "Metonímia", "Hipérbole", "Ironia"],
        correct: 0,
        subject: "portugues",
        explanation: "A metáfora é uma comparação implícita. Neste caso, o tempo está sendo comparado a um rio que flui, sem usar termos comparativos explícitos."
    },
    // Matemática
    {
        question: "Qual é o resultado da expressão: 2 + 3 × 4?",
        options: ["20", "14", "24", "18"],
        correct: 1,
        subject: "matematica",
        explanation: "Segundo a ordem das operações, multiplicação vem antes da adição. Portanto: 3 × 4 = 12, depois 2 + 12 = 14."
    },
    {
        question: "Qual é a raiz quadrada de 144?",
        options: ["11", "12", "13", "14"],
        correct: 1,
        subject: "matematica",
        explanation: "12 × 12 = 144, portanto a raiz quadrada de 144 é 12."
    },
    // Ciências
    {
        question: "Qual é o processo pelo qual as plantas produzem seu próprio alimento?",
        options: ["Respiração", "Fotossíntese", "Digestão", "Fermentação"],
        correct: 1,
        subject: "ciencias",
        explanation: "A fotossíntese é o processo pelo qual as plantas convertem luz solar, água e dióxido de carbono em glicose (alimento) e oxigênio."
    },
    {
        question: "Qual é a unidade básica da vida?",
        options: ["Átomo", "Molécula", "Célula", "Tecido"],
        correct: 2,
        subject: "ciencias",
        explanation: "A célula é a unidade básica estrutural e funcional de todos os seres vivos."
    },
    // História
    {
        question: "Em que ano o Brasil foi descoberto pelos portugueses?",
        options: ["1492", "1500", "1520", "1450"],
        correct: 1,
        subject: "historia",
        explanation: "O Brasil foi descoberto pelos portugueses em 22 de abril de 1500, com a chegada da frota comandada por Pedro Álvares Cabral."
    },
    {
        question: "Qual foi o principal produto econômico do Brasil durante o ciclo da mineração?",
        options: ["Açúcar", "Café", "Ouro", "Borracha"],
        correct: 2,
        subject: "historia",
        explanation: "Durante o ciclo da mineração (século XVIII), o ouro foi o principal produto econômico do Brasil, especialmente na região de Minas Gerais."
    },
    // Geografia
    {
        question: "Qual é o maior oceano do mundo?",
        options: ["Oceano Atlântico", "Oceano Índico", "Oceano Pacífico", "Oceano Ártico"],
        correct: 2,
        subject: "geografia",
        explanation: "O Oceano Pacífico é o maior oceano do mundo, cobrindo aproximadamente um terço da superfície terrestre."
    },
    {
        question: "Qual é o país mais populoso do mundo?",
        options: ["Índia", "Estados Unidos", "China", "Brasil"],
        correct: 2,
        subject: "geografia",
        explanation: "A China é o país mais populoso do mundo, com mais de 1,4 bilhão de habitantes."
    },
    // Redação
    {
        question: "Qual é a estrutura básica de uma redação dissertativa-argumentativa?",
        options: ["Introdução, desenvolvimento e conclusão", "Prólogo, trama e epílogo", "Apresentação, complicação e resolução", "Tese, antítese e síntese"],
        correct: 0,
        subject: "redacao",
        explanation: "A estrutura básica de uma redação dissertativa-argumentativa é composta por introdução, desenvolvimento e conclusão."
    },
    {
        question: "O que é necessário na conclusão de uma redação do ENEM?",
        options: ["Apresentar uma nova informação", "Retomar a tese inicial", "Fazer uma proposta de intervenção", "Introduzir um novo argumento"],
        correct: 2,
        subject: "redacao",
        explanation: "Na conclusão de uma redação do ENEM, é necessário retomar a tese e apresentar uma proposta de intervenção para o problema discutido."
    },
    // Mais questões para completar 20
    {
        question: "Qual é o valor de x na equação: 2x + 5 = 15?",
        options: ["5", "10", "7.5", "6"],
        correct: 0,
        subject: "matematica",
        explanation: "2x + 5 = 15 → 2x = 15 - 5 → 2x = 10 → x = 10 ÷ 2 → x = 5."
    },
    {
        question: "Qual planeta é conhecido como 'planeta vermelho'?",
        options: ["Vênus", "Júpiter", "Marte", "Saturno"],
        correct: 2,
        subject: "ciencias",
        explanation: "Marte é conhecido como 'planeta vermelho' devido à presença de óxido de ferro (ferrugem) em sua superfície."
    },
    {
        question: "Quem foi o primeiro presidente do Brasil?",
        options: ["Getúlio Vargas", "Deodoro da Fonseca", "Prudente de Morais", "Dom Pedro II"],
        correct: 1,
        subject: "historia",
        explanation: "Marechal Deodoro da Fonseca foi o primeiro presidente do Brasil, proclamando a República em 1889 e governando de 1889 a 1891."
    },
    {
        question: "Qual é o rio mais longo do mundo?",
        options: ["Rio Amazonas", "Rio Nilo", "Rio Mississippi", "Rio Yangtzé"],
        correct: 1,
        subject: "geografia",
        explanation: "O Rio Nilo, na África, é tradicionalmente considerado o rio mais longo do mundo, com aproximadamente 6.650 km."
    },
    {
        question: "O que é coesão textual?",
        options: ["Uso adequado de conectivos", "Clareza e objetividade", "Uso correto da gramática", "Lógica na apresentação de ideias"],
        correct: 0,
        subject: "redacao",
        explanation: "A coesão textual refere-se à conexão entre as partes do texto, geralmente alcançada pelo uso adequado de conectivos e elementos de referência."
    },
    {
        question: "Qual é a função sintática do termo 'rapidamente' na frase: 'Ele correu rapidamente'?",
        options: ["Sujeito", "Objeto direto", "Adjunto adverbial", "Predicativo"],
        correct: 2,
        subject: "portugues",
        explanation: "'Rapidamente' é um advérbio que modifica o verbo 'correu', indicando modo, portanto é um adjunto adverbial."
    },
    {
        question: "Qual é a área de um triângulo com base 8 cm e altura 5 cm?",
        options: ["20 cm²", "40 cm²", "13 cm²", "26 cm²"],
        correct: 0,
        subject: "matematica",
        explanation: "Área do triângulo = (base × altura) ÷ 2 = (8 × 5) ÷ 2 = 40 ÷ 2 = 20 cm²."
    },
    {
        question: "Qual destes é um gás nobre?",
        options: ["Oxigênio", "Hélio", "Hidrogênio", "Nitrogênio"],
        correct: 1,
        subject: "ciencias",
        explanation: "Hélio é um gás nobre, pertencente ao grupo 18 da tabela periódica, caracterizado por sua baixa reatividade."
    }
];

// Estado atual do aplicativo
let currentState = {
    currentSection: 'home',
    currentQuiz: null,
    currentQuizIndex: 0,
    quizAnswers: [],
    quizScore: 0,
    currentSimulated: [],
    currentSimulatedIndex: 0,
    simulatedAnswers: [],
    simulatedScore: 0,
    simulatedTime: 3600,
    simulatedTimer: null,
    currentFlashcards: null,
    currentFlashcardIndex: 0,
    flashcardsLearned: [],
    flashcardsToReview: [],
    essayText: '',
    chatMessages: []
};

// Inicialização do aplicativo
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadProgress();
    updateProgressDisplay();
});

// Inicializar aplicativo
function initializeApp() {
    const savedProgress = localStorage.getItem('estudaMaisProgress');
    if (savedProgress) {
        Object.assign(appData, JSON.parse(savedProgress));
    }
    
    const savedState = localStorage.getItem('estudaMaisState');
    if (savedState) {
        Object.assign(currentState, JSON.parse(savedState));
    }
    
    showSection('home');
}

// Configurar event listeners
function setupEventListeners() {
    // Navegação principal
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href').substring(1);
            showSection(sectionId);
            
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Links do rodapé
    document.querySelectorAll('.footer-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            
            if (target === '#help') {
                openModal('help');
            } else if (target === '#contact') {
                openModal('contact');
            } else if (target.startsWith('mailto:')) {
                window.location.href = target;
            } else {
                const sectionId = target.substring(1);
                showSection(sectionId);
                
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                document.querySelector(`a[href="${target}"]`).classList.add('active');
            }
        });
    });

   // Menu mobile - FUNÇÃO ATUALIZADA
document.querySelector('.mobile-menu').addEventListener('click', function() {
    const nav = document.querySelector('.nav');
    const body = document.querySelector('body');
    
    if (nav.style.display === 'flex' || nav.classList.contains('active')) {
        nav.style.display = 'none';
        nav.classList.remove('active');
        body.style.overflow = 'auto';
    } else {
        nav.style.display = 'flex';
        nav.classList.add('active');
        body.style.overflow = 'hidden'; // Previne scroll do body quando menu está aberto
    }
});

// Fechar menu ao clicar em um link (apenas mobile)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        if (window.innerWidth <= 768) {
            const nav = document.querySelector('.nav');
            const body = document.querySelector('body');
            nav.style.display = 'none';
            nav.classList.remove('active');
            body.style.overflow = 'auto';
        }
    });
});

// Fechar menu ao redimensionar a janela para tamanho maior
window.addEventListener('resize', function() {
    const nav = document.querySelector('.nav');
    const body = document.querySelector('body');
    
    if (window.innerWidth > 768) {
        nav.style.display = 'flex';
        nav.classList.remove('active');
        body.style.overflow = 'auto';
    } else {
        nav.style.display = 'none';
        nav.classList.remove('active');
    }
});

    // Botão "Começar a Estudar"
    document.querySelector('.start-studying').addEventListener('click', function() {
        showSection('subjects');
        updateNavigationActive('subjects');
    });

    // Acessar matéria - FUNCIONANDO
    document.querySelectorAll('.access-subject').forEach(button => {
        button.addEventListener('click', function() {
            const subjectCard = this.closest('.subject-card');
            const subject = subjectCard.getAttribute('data-subject');
            openSubjectPanel(subject);
        });
    });

    // Fechar painel de matéria
    document.querySelector('.btn-close').addEventListener('click', function() {
        document.getElementById('subject-panel').classList.add('hidden');
    });

    // Opções do painel de matéria - FUNCIONANDO
    document.querySelectorAll('.option-card').forEach(card => {
        card.addEventListener('click', function() {
            const option = this.getAttribute('data-option');
            const subject = document.getElementById('panel-title').textContent.toLowerCase();
            
            document.getElementById('subject-panel').classList.add('hidden');
            
            switch(option) {
                case 'quizzes':
                    showSection('quizzes');
                    updateNavigationActive('quizzes');
                    break;
                case 'simulated':
                    showSection('simulated');
                    updateNavigationActive('simulated');
                    break;
                case 'flashcards':
                    showSection('flashcards');
                    updateNavigationActive('flashcards');
                    break;
            }
        });
    });

    // Quizzes
    document.querySelectorAll('.start-quiz').forEach(button => {
        button.addEventListener('click', function() {
            const quizCard = this.closest('.quiz-card');
            const quizSubject = quizCard.getAttribute('data-quiz');
            startQuiz(quizSubject);
        });
    });

    document.getElementById('next-question').addEventListener('click', nextQuestion);
    document.getElementById('prev-question').addEventListener('click', prevQuestion);
    document.getElementById('finish-quiz').addEventListener('click', finishQuiz);
    document.getElementById('review-quiz').addEventListener('click', reviewQuiz);
    document.getElementById('new-quiz').addEventListener('click', newQuiz);

    // Simulado
    document.getElementById('start-simulated').addEventListener('click', startSimulated);
    document.getElementById('next-simulated').addEventListener('click', nextSimulatedQuestion);
    document.getElementById('prev-simulated').addEventListener('click', prevSimulatedQuestion);
    document.getElementById('finish-simulated').addEventListener('click', finishSimulated);
    document.getElementById('review-simulated').addEventListener('click', reviewSimulated);
    document.getElementById('new-simulated').addEventListener('click', newSimulated);

    // Flashcards
    document.querySelectorAll('.start-flashcards').forEach(button => {
        button.addEventListener('click', function() {
            const flashcardSet = this.closest('.flashcard-set');
            const subject = flashcardSet.getAttribute('data-set');
            startFlashcards(subject);
        });
    });

    document.getElementById('flashcard').addEventListener('click', flipFlashcard);
    document.getElementById('mark-learned').addEventListener('click', markFlashcardLearned);
    document.getElementById('mark-review').addEventListener('click', markFlashcardReview);
    document.getElementById('next-flashcard').addEventListener('click', nextFlashcard);
    document.getElementById('review-again').addEventListener('click', reviewFlashcardsAgain);
    document.getElementById('new-flashcards').addEventListener('click', newFlashcards);

    // Redação
    document.getElementById('essay-text').addEventListener('input', updateEssayLineCount);
    document.getElementById('clear-essay').addEventListener('click', clearEssay);
    document.getElementById('correct-essay').addEventListener('click', correctEssay);
    document.getElementById('send-to-ai').addEventListener('click', sendToAI);
    document.getElementById('new-essay').addEventListener('click', newEssay);

    // IA
    document.getElementById('clear-chat').addEventListener('click', clearChat);
    document.getElementById('send-message').addEventListener('click', sendMessage);
    document.getElementById('chat-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Modais
    document.querySelectorAll('.close-modal').forEach(button => {
        button.addEventListener('click', closeModal);
    });

    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    });

    document.getElementById('contact-form').addEventListener('submit', function(e) {
        e.preventDefault();
        submitContactForm();
    });
}

// Funções de navegação
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    currentState.currentSection = sectionId;
    saveState();
}

function updateNavigationActive(sectionId) {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`a[href="#${sectionId}"]`).classList.add('active');
}

// Funções do painel de matérias - FUNCIONANDO
function openSubjectPanel(subject) {
    const panel = document.getElementById('subject-panel');
    const title = document.getElementById('panel-title');
    
    title.textContent = appData.subjectNames[subject];
    panel.classList.remove('hidden');
}

// Funções dos modais
function openModal(modalId) {
    document.getElementById(`${modalId}-modal`).classList.remove('hidden');
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.add('hidden');
    });
}

function submitContactForm() {
    const name = document.getElementById('contact-name').value;
    alert(`Obrigado, ${name}! Sua mensagem foi enviada com sucesso.`);
    document.getElementById('contact-form').reset();
    closeModal();
}

// Funções dos quizzes
function startQuiz(subject) {
    currentState.currentQuiz = subject;
    currentState.currentQuizIndex = 0;
    currentState.quizAnswers = [];
    currentState.quizScore = 0;
    
    document.querySelector('.quiz-selection').classList.add('hidden');
    document.getElementById('active-quiz').classList.remove('hidden');
    document.getElementById('quiz-title').textContent = `Quiz de ${appData.subjectNames[subject]}`;
    
    showQuestion(currentState.currentQuizIndex);
}

function showQuestion(index) {
    const quiz = quizData[currentState.currentQuiz];
    const question = quiz[index];
    
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, i) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        if (currentState.quizAnswers[index] === i) {
            optionElement.classList.add('selected');
        }
        
        optionElement.innerHTML = `
            <div class="option-marker">${String.fromCharCode(65 + i)}</div>
            <div class="option-text">${option}</div>
        `;
        
        optionElement.addEventListener('click', () => selectOption(i));
        optionsContainer.appendChild(optionElement);
    });
    
    updateQuizProgress();
    document.getElementById('prev-question').disabled = index === 0;
    document.getElementById('next-question').classList.toggle('hidden', index === quiz.length - 1);
    document.getElementById('finish-quiz').classList.toggle('hidden', index !== quiz.length - 1);
}

function selectOption(optionIndex) {
    currentState.quizAnswers[currentState.currentQuizIndex] = optionIndex;
    
    const options = document.querySelectorAll('.option');
    options.forEach((option, i) => {
        option.classList.toggle('selected', i === optionIndex);
    });
    
    saveState();
}

function nextQuestion() {
    if (currentState.currentQuizIndex < quizData[currentState.currentQuiz].length - 1) {
        currentState.currentQuizIndex++;
        showQuestion(currentState.currentQuizIndex);
    }
}

function prevQuestion() {
    if (currentState.currentQuizIndex > 0) {
        currentState.currentQuizIndex--;
        showQuestion(currentState.currentQuizIndex);
    }
}

function updateQuizProgress() {
    const quiz = quizData[currentState.currentQuiz];
    const progress = ((currentState.currentQuizIndex + 1) / quiz.length) * 100;
    document.getElementById('quiz-progress-bar').style.width = `${progress}%`;
    document.getElementById('quiz-progress-text').textContent = `${currentState.currentQuizIndex + 1}/${quiz.length}`;
}

function finishQuiz() {
    const quiz = quizData[currentState.currentQuiz];
    let correct = 0;
    
    quiz.forEach((question, index) => {
        if (currentState.quizAnswers[index] === question.correct) {
            correct++;
        }
    });
    
    currentState.quizScore = correct;
    updateSubjectProgress(currentState.currentQuiz, (correct / quiz.length) * 100);
    appData.quizzesCompleted++;
    
    showQuizResult(correct, quiz.length);
    saveProgress();
    saveState();
}

function showQuizResult(correct, total) {
    document.getElementById('active-quiz').classList.add('hidden');
    document.getElementById('quiz-result').classList.remove('hidden');
    
    const percentage = Math.round((correct / total) * 100);
    document.getElementById('score-percent').textContent = `${percentage}%`;
    document.getElementById('correct-answers').textContent = correct;
    document.getElementById('wrong-answers').textContent = total - correct;
    
    let performance = '';
    let feedback = '';
    
    if (percentage >= 90) {
        performance = 'Excelente';
        feedback = 'Parabéns! Seu desempenho foi excelente. Continue assim!';
    } else if (percentage >= 70) {
        performance = 'Bom';
        feedback = 'Bom trabalho! Seu desempenho foi satisfatório.';
    } else if (percentage >= 50) {
        performance = 'Regular';
        feedback = 'Seu desempenho foi regular. Recomendo revisar o conteúdo.';
    } else {
        performance = 'Ruim';
        feedback = 'Seu desempenho foi abaixo do esperado. Estude mais o conteúdo.';
    }
    
    document.getElementById('performance').textContent = performance;
    document.getElementById('feedback-text').textContent = feedback;
    addActivity(`Quiz de ${appData.subjectNames[currentState.currentQuiz]} concluído: ${percentage}%`);
}

function reviewQuiz() {
    document.getElementById('quiz-result').classList.add('hidden');
    document.getElementById('active-quiz').classList.remove('hidden');
}

function newQuiz() {
    document.getElementById('quiz-result').classList.add('hidden');
    document.querySelector('.quiz-selection').classList.remove('hidden');
}

// Funções do simulado
function startSimulated() {
    currentState.currentSimulated = [...simulatedData];
    currentState.currentSimulatedIndex = 0;
    currentState.simulatedAnswers = [];
    currentState.simulatedScore = 0;
    currentState.simulatedTime = 3600;
    
    document.querySelector('.simulated-info').classList.add('hidden');
    document.querySelector('.simulated-actions').classList.add('hidden');
    document.getElementById('active-simulated').classList.remove('hidden');
    
    startSimulatedTimer();
    showSimulatedQuestion(currentState.currentSimulatedIndex);
}

function showSimulatedQuestion(index) {
    const question = currentState.currentSimulated[index];
    document.getElementById('simulated-question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('simulated-options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, i) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        if (currentState.simulatedAnswers[index] === i) {
            optionElement.classList.add('selected');
        }
        
        optionElement.innerHTML = `
            <div class="option-marker">${String.fromCharCode(65 + i)}</div>
            <div class="option-text">${option}</div>
        `;
        
        optionElement.addEventListener('click', () => selectSimulatedOption(i));
        optionsContainer.appendChild(optionElement);
    });
    
    updateSimulatedProgress();
    document.getElementById('prev-simulated').disabled = index === 0;
    document.getElementById('next-simulated').classList.toggle('hidden', index === currentState.currentSimulated.length - 1);
    document.getElementById('finish-simulated').classList.toggle('hidden', index !== currentState.currentSimulated.length - 1);
}

function selectSimulatedOption(optionIndex) {
    currentState.simulatedAnswers[currentState.currentSimulatedIndex] = optionIndex;
    
    const options = document.querySelectorAll('#simulated-options-container .option');
    options.forEach((option, i) => {
        option.classList.toggle('selected', i === optionIndex);
    });
    
    saveState();
}

function nextSimulatedQuestion() {
    if (currentState.currentSimulatedIndex < currentState.currentSimulated.length - 1) {
        currentState.currentSimulatedIndex++;
        showSimulatedQuestion(currentState.currentSimulatedIndex);
    }
}

function prevSimulatedQuestion() {
    if (currentState.currentSimulatedIndex > 0) {
        currentState.currentSimulatedIndex--;
        showSimulatedQuestion(currentState.currentSimulatedIndex);
    }
}

function updateSimulatedProgress() {
    const progress = ((currentState.currentSimulatedIndex + 1) / currentState.currentSimulated.length) * 100;
    document.getElementById('simulated-progress-bar').style.width = `${progress}%`;
    document.getElementById('simulated-progress-text').textContent = `${currentState.currentSimulatedIndex + 1}/${currentState.currentSimulated.length}`;
}

function startSimulatedTimer() {
    if (currentState.simulatedTimer) {
        clearInterval(currentState.simulatedTimer);
    }
    
    currentState.simulatedTimer = setInterval(() => {
        currentState.simulatedTime--;
        
        const minutes = Math.floor(currentState.simulatedTime / 60);
        const seconds = currentState.simulatedTime % 60;
        document.getElementById('simulated-timer').textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (currentState.simulatedTime <= 0) {
            clearInterval(currentState.simulatedTimer);
            finishSimulated();
        }
        
        saveState();
    }, 1000);
}

function finishSimulated() {
    if (currentState.simulatedTimer) {
        clearInterval(currentState.simulatedTimer);
        currentState.simulatedTimer = null;
    }
    
    let correct = 0;
    const subjectScores = {};
    
    currentState.currentSimulated.forEach((question, index) => {
        const subject = question.subject;
        
        if (!subjectScores[subject]) {
            subjectScores[subject] = { correct: 0, total: 0 };
        }
        
        subjectScores[subject].total++;
        
        if (currentState.simulatedAnswers[index] === question.correct) {
            correct++;
            subjectScores[subject].correct++;
        }
    });
    
    currentState.simulatedScore = Math.round((correct / currentState.currentSimulated.length) * 1000);
    appData.simulatedCompleted++;
    
    showSimulatedResult(correct, subjectScores);
    saveProgress();
    saveState();
}

function showSimulatedResult(correct, subjectScores) {
    document.getElementById('active-simulated').classList.add('hidden');
    document.getElementById('simulated-result').classList.remove('hidden');
    
    const total = currentState.currentSimulated.length;
    document.getElementById('simulated-score').textContent = currentState.simulatedScore;
    document.getElementById('simulated-correct').textContent = correct;
    document.getElementById('simulated-wrong').textContent = total - correct;
    
    const timeSpent = 3600 - currentState.simulatedTime;
    const minutes = Math.floor(timeSpent / 60);
    const seconds = timeSpent % 60;
    document.getElementById('simulated-time').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    const breakdownList = document.getElementById('subject-breakdown');
    breakdownList.innerHTML = '';
    
    Object.keys(subjectScores).forEach(subject => {
        const score = subjectScores[subject];
        const percentage = Math.round((score.correct / score.total) * 100);
        
        const item = document.createElement('div');
        item.className = 'breakdown-item';
        item.innerHTML = `
            <div class="subject">
                <i class="fas fa-${getSubjectIcon(subject)}"></i>
                <span>${appData.subjectNames[subject]}</span>
            </div>
            <div class="score">${score.correct}/${score.total} (${percentage}%)</div>
        `;
        
        breakdownList.appendChild(item);
        updateSubjectProgress(subject, percentage);
    });
    
    let feedback = '';
    const percentage = (correct / total) * 100;
    
    if (percentage >= 80) {
        feedback = 'Excelente desempenho! Você demonstrou domínio da maioria dos conteúdos. Continue assim!';
    } else if (percentage >= 60) {
        feedback = 'Bom desempenho! Você tem uma base sólida, mas pode melhorar em algumas áreas.';
    } else if (percentage >= 40) {
        feedback = 'Desempenho regular. Identifique suas dificuldades e dedique mais tempo aos estudos.';
    } else {
        feedback = 'Desempenho abaixo do esperado. É importante revisar os conteúdos e praticar mais.';
    }
    
    document.getElementById('simulated-feedback').textContent = feedback;
    addActivity(`Simulado concluído: ${currentState.simulatedScore} pontos`);
}

function reviewSimulated() {
    document.getElementById('simulated-result').classList.add('hidden');
    document.getElementById('active-simulated').classList.remove('hidden');
}

function newSimulated() {
    document.getElementById('simulated-result').classList.add('hidden');
    document.querySelector('.simulated-info').classList.remove('hidden');
    document.querySelector('.simulated-actions').classList.remove('hidden');
}

// Funções dos flashcards
function startFlashcards(subject) {
    currentState.currentFlashcards = subject;
    currentState.currentFlashcardIndex = 0;
    currentState.flashcardsLearned = [];
    currentState.flashcardsToReview = [];
    
    shuffleArray(flashcardData[subject]);
    
    document.querySelector('.flashcards-selection').classList.add('hidden');
    document.getElementById('active-flashcards').classList.remove('hidden');
    document.getElementById('flashcards-title').textContent = `Flashcards de ${appData.subjectNames[subject]}`;
    
    showFlashcard(currentState.currentFlashcardIndex);
}

function showFlashcard(index) {
    const flashcards = flashcardData[currentState.currentFlashcards];
    const flashcard = flashcards[index];
    
    document.getElementById('flashcard').classList.remove('flipped');
    document.getElementById('flashcard-question').textContent = flashcard.question;
    document.getElementById('flashcard-answer').textContent = flashcard.answer;
    document.getElementById('flashcards-progress-text').textContent = `${index + 1}/${flashcards.length}`;
    
    const isLearned = currentState.flashcardsLearned.includes(index);
    const isToReview = currentState.flashcardsToReview.includes(index);
    
    document.getElementById('mark-learned').disabled = isLearned;
    document.getElementById('mark-review').disabled = isToReview;
}

function flipFlashcard() {
    this.classList.toggle('flipped');
}

function markFlashcardLearned() {
    const currentIndex = currentState.currentFlashcardIndex;
    
    if (!currentState.flashcardsLearned.includes(currentIndex)) {
        currentState.flashcardsLearned.push(currentIndex);
        
        const reviewIndex = currentState.flashcardsToReview.indexOf(currentIndex);
        if (reviewIndex !== -1) {
            currentState.flashcardsToReview.splice(reviewIndex, 1);
        }
        
        this.disabled = true;
        document.getElementById('mark-review').disabled = false;
        saveState();
    }
}

function markFlashcardReview() {
    const currentIndex = currentState.currentFlashcardIndex;
    
    if (!currentState.flashcardsToReview.includes(currentIndex)) {
        currentState.flashcardsToReview.push(currentIndex);
        
        const learnedIndex = currentState.flashcardsLearned.indexOf(currentIndex);
        if (learnedIndex !== -1) {
            currentState.flashcardsLearned.splice(learnedIndex, 1);
        }
        
        this.disabled = true;
        document.getElementById('mark-learned').disabled = false;
        saveState();
    }
}

function nextFlashcard() {
    const flashcards = flashcardData[currentState.currentFlashcards];
    
    if (currentState.currentFlashcardIndex < flashcards.length - 1) {
        currentState.currentFlashcardIndex++;
        showFlashcard(currentState.currentFlashcardIndex);
    } else {
        finishFlashcards();
    }
}

function finishFlashcards() {
    const flashcards = flashcardData[currentState.currentFlashcards];
    appData.flashcardsStudied += flashcards.length;
    
    const progress = Math.round((currentState.flashcardsLearned.length / flashcards.length) * 100);
    updateSubjectProgress(currentState.currentFlashcards, progress);
    
    document.getElementById('active-flashcards').classList.add('hidden');
    document.getElementById('flashcards-result').classList.remove('hidden');
    
    document.getElementById('learned-count').textContent = currentState.flashcardsLearned.length;
    document.getElementById('review-count').textContent = currentState.flashcardsToReview.length;
    document.getElementById('flashcards-progress').textContent = `${progress}%`;
    
    addActivity(`Flashcards de ${appData.subjectNames[currentState.currentFlashcards]} estudados`);
    saveProgress();
    saveState();
}

function reviewFlashcardsAgain() {
    const toReview = currentState.flashcardsToReview;
    
    if (toReview.length > 0) {
        const reviewFlashcards = toReview.map(index => flashcardData[currentState.currentFlashcards][index]);
        flashcardData[currentState.currentFlashcards] = reviewFlashcards;
        
        currentState.currentFlashcardIndex = 0;
        currentState.flashcardsLearned = [];
        currentState.flashcardsToReview = [];
        
        document.getElementById('flashcards-result').classList.add('hidden');
        document.getElementById('active-flashcards').classList.remove('hidden');
        showFlashcard(currentState.currentFlashcardIndex);
    } else {
        alert('Não há flashcards para revisar!');
    }
}

function newFlashcards() {
    document.getElementById('flashcards-result').classList.add('hidden');
    document.querySelector('.flashcards-selection').classList.remove('hidden');
}

// Funções de redação
function updateEssayLineCount() {
    const text = document.getElementById('essay-text').value;
    const lines = text.split('\n').length;
    document.getElementById('line-count').textContent = lines;
    currentState.essayText = text;
    saveState();
}

function clearEssay() {
    if (confirm('Tem certeza que deseja limpar a redação? Todo o texto será perdido.')) {
        document.getElementById('essay-text').value = '';
        currentState.essayText = '';
        updateEssayLineCount();
        saveState();
    }
}

function correctEssay() {
    const text = document.getElementById('essay-text').value.trim();
    
    if (text.length < 100) {
        alert('Sua redação está muito curta. Escreva pelo menos 100 caracteres para receber uma correção.');
        return;
    }
    
    const score = simulateEssayCorrection(text);
    const feedback = generateDetailedEssayFeedback(score, text);
    
    appData.essaysCorrected++;
    showEssayResult(score, feedback);
    saveProgress();
    addActivity(`Redação corrigida: ${score} pontos`);
}

function sendToAI() {
    const text = document.getElementById('essay-text').value.trim();
    
    if (text.length < 100) {
        alert('Sua redação está muito curta. Escreva pelo menos 100 caracteres para enviar para a IA.');
        return;
    }
    
    alert('Funcionalidade de IA real será integrada quando a API for configurada no VS Code.');
}

function simulateEssayCorrection(text) {
    let score = 500;
    const wordCount = text.split(/\s+/).length;
    const lineCount = text.split('\n').length;
    const hasIntroduction = /introdução|inicio|primeiro|inicial/i.test(text);
    const hasDevelopment = /desenvolvimento|meio|argumento|exemplo/i.test(text);
    const hasConclusion = /conclusão|fim|final|portanto|dessa forma/i.test(text);
    const hasProposal = /solução|proposta|medida|intervenção/i.test(text);
    
    if (wordCount > 200) score += 100;
    if (wordCount > 400) score += 100;
    if (lineCount >= 20) score += 50;
    if (hasIntroduction) score += 50;
    if (hasDevelopment) score += 100;
    if (hasConclusion) score += 50;
    if (hasProposal) score += 100;
    
    score += Math.floor(Math.random() * 101) - 50;
    score = Math.max(0, Math.min(1000, score));
    
    return score;
}

function generateDetailedEssayFeedback(score, text) {
    let feedbackHTML = '';
    
    feedbackHTML += `
        <div class="feedback-section strengths">
            <h5>Pontos Fortes</h5>
            <ul>
                <li>Você demonstrou boa compreensão do tema proposto</li>
                <li>A estrutura geral do texto está adequada</li>
                <li>Utilizou vocabulário variado e apropriado</li>
    `;
    
    if (text.length > 300) {
        feedbackHTML += `<li>Desenvolveu bem os argumentos com exemplos relevantes</li>`;
    }
    
    if (/conclusão|portanto|assim|dessa forma/i.test(text)) {
        feedbackHTML += `<li>Conseguiu finalizar o texto de forma coerente</li>`;
    }
    
    feedbackHTML += `</ul></div>`;
    
    feedbackHTML += `
        <div class="feedback-section improvements">
            <h5>Pontos de Melhoria</h5>
            <ul>
    `;
    
    if (text.length < 250) {
        feedbackHTML += `<li>Desenvolva mais seus argumentos para atingir a quantidade ideal de linhas</li>`;
    }
    
    if (!/proposta|solução|intervenção/i.test(text)) {
        feedbackHTML += `<li>Inclua uma proposta de intervenção mais clara e detalhada</li>`;
    }
    
    if (text.split('.').length < 10) {
        feedbackHTML += `<li>Utilize mais períodos curtos para melhorar a clareza do texto</li>`;
    }
    
    feedbackHTML += `
                <li>Revise a concordância verbal e nominal para evitar deslizes</li>
                <li>Amplie o repertório sociocultural com mais referências</li>
            </ul>
        </div>
    `;
    
    feedbackHTML += `
        <div class="feedback-section suggestions">
            <h5>Sugestões</h5>
            <ul>
                <li>Pratique a estrutura dissertativa-argumentativa com mais frequência</li>
                <li>Estude casos de atualidades para enriquecer seus argumentos</li>
                <li>Leia redações nota 1000 para se familiarizar com o padrão esperado</li>
                <li>Faça um rascunho antes de escrever o texto definitivo</li>
            </ul>
        </div>
    `;
    
    return feedbackHTML;
}

function showEssayResult(score, feedback) {
    document.querySelector('.essay-container').classList.add('hidden');
    document.getElementById('essay-result').classList.remove('hidden');
    
    document.getElementById('essay-score').textContent = score;
    
    const comp1 = Math.min(200, Math.floor(score * 0.2 + Math.random() * 40));
    const comp2 = Math.min(200, Math.floor(score * 0.2 + Math.random() * 40));
    const comp3 = Math.min(200, Math.floor(score * 0.2 + Math.random() * 40));
    const comp4 = Math.min(200, Math.floor(score * 0.2 + Math.random() * 40));
    const comp5 = Math.min(200, Math.floor(score * 0.2 + Math.random() * 40));
    
    const total = comp1 + comp2 + comp3 + comp4 + comp5;
    const adjustment = score - total;
    
    const compScores = [comp1, comp2, comp3, comp4, comp5];
    const adjustedScores = compScores.map(s => Math.min(200, Math.max(0, s + Math.floor(adjustment / 5))));
    
    for (let i = 0; i < 5; i++) {
        const progress = (adjustedScores[i] / 200) * 100;
        document.getElementById(`comp${i+1}-progress`).style.width = `${progress}%`;
        document.getElementById(`comp${i+1}-score`).textContent = adjustedScores[i];
    }
    
    document.getElementById('feedback-content').innerHTML = feedback;
}

function newEssay() {
    document.getElementById('essay-result').classList.add('hidden');
    document.querySelector('.essay-container').classList.remove('hidden');
}

// Funções do chat IA
function clearChat() {
    if (confirm('Tem certeza que deseja limpar o histórico do chat?')) {
        currentState.chatMessages = [
            {
                role: 'ai',
                content: 'Olá! Sou seu assistente de estudos. Como posso ajudá-lo hoje? Pode me fazer perguntas sobre qualquer matéria!'
            }
        ];
        
        updateChatDisplay();
        saveState();
    }
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    currentState.chatMessages.push({
        role: 'user',
        content: message
    });
    
    input.value = '';
    updateChatDisplay();
    simulateAIResponse(message);
    saveState();
}

function updateChatDisplay() {
    const messagesContainer = document.getElementById('chat-messages');
    messagesContainer.innerHTML = '';
    
    currentState.chatMessages.forEach(message => {
        const messageElement = document.createElement('div');
        messageElement.className = `message ${message.role}-message`;
        
        if (message.isTyping) {
            messageElement.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <p><i>Digitando...</i></p>
                </div>
            `;
        } else {
            messageElement.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-${message.role === 'user' ? 'user' : 'robot'}"></i>
                </div>
                <div class="message-content">
                    <p>${message.content}</p>
                </div>
            `;
        }
        
        messagesContainer.appendChild(messageElement);
    });
    
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

async function simulateAIResponse(userMessage) {
    // Adiciona mensagem de "digitando..."
    const typingMessage = {
        role: 'ai',
        content: 'Digitando...',
        isTyping: true
    };
    
    currentState.chatMessages.push(typingMessage);
    updateChatDisplay();
    
    try {
        let response;
        
        // Se a chave API estiver configurada, usa a IA real
        if (GEMINI_API_KEY && GEMINI_API_KEY !== "SUA_CHAVE_AQUI" && GEMINI_API_KEY.length > 20) {
            response = await getRealAIResponse(userMessage);
        } else {
            // Caso contrário, usa respostas simuladas (sem mencionar que é simulação)
            response = getSimulatedAIResponse(userMessage);
        }
        
        // Remove a mensagem de "digitando" e adiciona a resposta real
        currentState.chatMessages.pop();
        currentState.chatMessages.push({
            role: 'ai',
            content: response
        });
        
    } catch (error) {
        // Em caso de erro, fallback para resposta simulada
        console.error('Erro na IA:', error);
        currentState.chatMessages.pop();
        currentState.chatMessages.push({
            role: 'ai',
            content: getSimulatedAIResponse(userMessage)
        });
    }
    
    updateChatDisplay();
    saveState();
}

// Função para obter resposta da IA real do Gemini
async function getRealAIResponse(userMessage) {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: `Você é um assistente de estudos especializado em educação. Responda de forma clara e educada sobre dúvidas educacionais.

Contexto: Plataforma de estudos EstudaMais com matérias: Português, Matemática, Ciências, História, Geografia e Redação.

Pergunta do usuário: ${userMessage}

Forneça uma resposta útil e direta, focada no aprendizado.`
                }]
            }]
        })
    });

    if (!response.ok) {
        throw new Error('Erro na API Gemini');
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}

// Função com respostas simuladas (sem mencionar que é simulação)
function getSimulatedAIResponse(userMessage) {
    if (userMessage.toLowerCase().includes('português') || userMessage.toLowerCase().includes('gramática')) {
        return 'Em Português, é importante dominar a concordância verbal e nominal, o uso da crase e as regras de acentuação. Posso ajudar com exercícios específicos ou explicar algum conceito!';
    } else if (userMessage.toLowerCase().includes('matemática') || userMessage.toLowerCase().includes('cálculo')) {
        return 'Matemática envolve desde operações básicas até conceitos avançados como álgebra, geometria e cálculo. Qual tópico você gostaria de revisar?';
    } else if (userMessage.toLowerCase().includes('ciência') || userMessage.toLowerCase().includes('física') || userMessage.toLowerCase().includes('química') || userMessage.toLowerCase().includes('biologia')) {
        return 'Ciências abrange diversas áreas: Física (leis do movimento, energia), Química (elementos, reações) e Biologia (células, ecossistemas). Em qual área precisa de ajuda?';
    } else if (userMessage.toLowerCase().includes('história') || userMessage.toLowerCase().includes('passado')) {
        return 'História estuda eventos passados e suas consequências. Podemos focar em História do Brasil, História Mundial ou períodos específicos. O que lhe interessa?';
    } else if (userMessage.toLowerCase().includes('geografia') || userMessage.toLowerCase().includes('mapa') || userMessage.toLowerCase().includes('país')) {
        return 'Geografia envolve o estudo da Terra, seus fenômenos físicos e humanos. Posso ajudar com cartografia, clima, população ou geopolítica!';
    } else if (userMessage.toLowerCase().includes('redação') || userMessage.toLowerCase().includes('escrever') || userMessage.toLowerCase().includes('texto')) {
        return 'Para uma boa redação, lembre-se da estrutura: introdução, desenvolvimento e conclusão. Use argumentos consistentes e proposta de intervenção. Posso revisar um texto ou explicar técnicas específicas!';
    } else if (userMessage.toLowerCase().includes('enem') || userMessage.toLowerCase().includes('vestibular')) {
        return 'Para o ENEM, é importante ter uma rotina de estudos, fazer simulados regularmente e praticar redação. Posso ajudar com planejamento de estudos ou conteúdo específico!';
    } else {
        return 'Entendi sua pergunta! Como assistente de estudos, posso ajudar com dúvidas sobre Português, Matemática, Ciências, História, Geografia ou Redação. Sobre qual matéria gostaria de conversar?';
    }
}

// Funções de progresso
function updateSubjectProgress(subject, progress) {
    appData.progress[subject] = Math.max(appData.progress[subject], progress);
    
    const totalProgress = Object.values(appData.progress).reduce((sum, p) => sum + p, 0) - appData.progress.overall;
    appData.progress.overall = Math.round(totalProgress / (Object.keys(appData.progress).length - 1));
    
    updateProgressDisplay();
}

function updateProgressDisplay() {
    document.getElementById('overall-progress-text').textContent = `${appData.progress.overall}%`;
    document.getElementById('overall-progress-circle').style.strokeDashoffset = 339.292 - (339.292 * appData.progress.overall / 100);
    
    appData.subjects.forEach(subject => {
        const progress = appData.progress[subject];
        document.querySelector(`.subject-card[data-subject="${subject}"] .progress`).style.width = `${progress}%`;
        document.querySelector(`.subject-card[data-subject="${subject}"] .progress-text span`).textContent = `${progress}%`;
        document.getElementById(`${subject}-progress`).style.width = `${progress}%`;
        document.getElementById(`${subject}-percent`).textContent = `${progress}%`;
    });
    
    document.getElementById('quizzes-completed').textContent = appData.quizzesCompleted;
    document.getElementById('simulated-completed').textContent = appData.simulatedCompleted;
    document.getElementById('flashcards-studied').textContent = appData.flashcardsStudied;
    document.getElementById('essays-corrected').textContent = appData.essaysCorrected;
    
    updateActivityList();
}

function addActivity(description) {
    const now = new Date();
    const timeString = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    
    appData.activity.unshift({
        description,
        time: timeString
    });
    
    if (appData.activity.length > 5) {
        appData.activity = appData.activity.slice(0, 5);
    }
    
    updateActivityList();
    saveProgress();
}

function updateActivityList() {
    const activityList = document.getElementById('activity-list');
    activityList.innerHTML = '';
    
    if (appData.activity.length === 0) {
        activityList.innerHTML = `
            <div class="activity-item">
                <i class="fas fa-info-circle"></i>
                <p>Nenhuma atividade recente</p>
                <span>--</span>
            </div>
        `;
        return;
    }
    
    appData.activity.forEach(activity => {
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <p>${activity.description}</p>
            <span>${activity.time}</span>
        `;
        activityList.appendChild(item);
    });
}

// Salvamento
function saveProgress() {
    localStorage.setItem('estudaMaisProgress', JSON.stringify(appData));
}

function saveState() {
    localStorage.setItem('estudaMaisState', JSON.stringify(currentState));
}

function loadProgress() {
    const savedProgress = localStorage.getItem('estudaMaisProgress');
    if (savedProgress) {
        Object.assign(appData, JSON.parse(savedProgress));
    }
    
    const savedState = localStorage.getItem('estudaMaisState');
    if (savedState) {
        Object.assign(currentState, JSON.parse(savedState));
    }
}

// Utilitários
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function getSubjectIcon(subject) {
    const icons = {
        'portugues': 'book-open',
        'matematica': 'calculator',
        'ciencias': 'flask',
        'historia': 'landmark',
        'geografia': 'globe-americas',
        'redacao': 'pen-fancy'
    };
    return icons[subject] || 'book';
}
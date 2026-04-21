const questions = [
    // --- CAUSAS ---
    {
        question: "Qual atividade é uma das maiores responsáveis pela emissão de CO2 no transporte?",
        answers: ["Uso de bicicletas", "Caminhadas", "Queima de combustíveis fósseis", "Uso de patins"],
        correct: "Queima de combustíveis fósseis"
    },
    {

        question: "Como as indústrias mais contribuem para o aquecimento global?",
        answers: ["Plantando árvores", "Lançando gases estufa", "Economizando água", "Usando luz solar"],
        correct: "Lançando gases estufa"
    },
    {
        question: "O desmatamento prejudica o clima porque:",
        answers: ["As árvores limpam o CO2 do ar", "As árvores esfriam o solo", "Aumenta a chuva", "Melhora a sombra"],
        correct: "As árvores limpam o CO2 do ar"
    },
    {
        question: "Qual o principal perigo das queimadas para a atmosfera?",
        answers: ["Liberação massiva de fumaça e carbono", "Produção de oxigênio", "Resfriamento da terra", "Aumento da umidade"],
        correct: "Liberação massiva de fumaça e carbono"
    },

    // --- CONSEQUÊNCIAS ---
    {
        question: "O derretimento das calotas polares causa diretamente o quê?",
        answers: ["Aumento do nível do mar", "Mais gelo nos rios", "Diminuição das chuvas", "Aumento das florestas"],
        correct: "Aumento do nível do mar"
    },
    {
        question: "O aumento do nível do mar ameaça principalmente:",
        answers: ["As montanhas", "O interior das florestas", "Cidades costeiras e ilhas", "Os desertos"],
        correct: "Cidades costeiras e ilhas"
    },
    {
        question: "Furacões e secas extremas são exemplos de:",
        answers: ["Eventos climáticos comuns", "Eventos climáticos extremos", "Mudanças naturais", "Fenômenos de inverno"],
        correct: "Eventos climáticos extremos"
    },
    {
        question: "A perda de biodiversidade significa que:",
        answers: ["Mais animais estão nascendo", "Espécies de plantas e animais estão sumindo", "O solo está mais fértil", "A água está mais limpa"],
        correct: "Espécies de plantas e animais estão sumindo"
    },

    // --- O QUE PODEMOS FAZER? ---
    {
        question: "Qual destas é considerada uma fonte de Energia Renovável?",
        answers: ["Carvão mineral", "Petróleo", "Energia Solar", "Gás natural"],
        correct: "Energia Solar"
    },
    {
        question: "O transporte sustentável foca em veículos que:",
        answers: ["Poluem mais", "Usam eletricidade ou biocombustíveis", "Consomem muito diesel", "São mais lentos"],
        correct: "Usam eletricidade ou biocombustíveis"
    },
    {
        question: "Preservar as florestas ajuda a:",
        answers: ["Aumentar o calor", "Manter o equilíbrio do clima e chuvas", "Secar os rios", "Diminuir o oxigênio"],
        correct: "Manter o equilíbrio do clima e chuvas"
    },
    {
        question: "A regra de 'Reduzir o Desperdício' ajuda o planeta pois:",
        answers: ["Gera mais lixo", "Economiza recursos naturais e energia", "Aumenta o consumo", "Gasta mais dinheiro"],
        correct: "Economiza recursos naturais e energia"
    },
    {
        question: "O derretimento das calotas polares causa o quê?",
        answers: ["Aumento do mar", "Mais terra firme", "Menos chuvas", "Resfriamento global"],
        correct: "Aumento do mar"
    }
    // Adicione quantas quiser aqui...

];

let current = 0;
let score = 0;
let selected = null; // Armazena a resposta atual

function showQuestion() {
    selected = null; // Reseta a seleção para a nova pergunta
    const q = questions[current];
    document.getElementById("question").innerText = q.question;
    
    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach(answer => {
        const btn = document.createElement("button");
        btn.innerText = answer;
        btn.className = "answer";
        
        btn.onclick = () => {
            if (selected) return; // Impede mudar a resposta depois de clicar
            selected = answer;
            
            const btns = document.querySelectorAll('.answer');
            btns.forEach(b => {
                // Mostra o que é certo e o que o usuário errou
                if(b.innerText === q.correct) b.classList.add('correct');
                if(b.innerText === selected && selected !== q.correct) b.classList.add('wrong');
                if(b.innerText === selected) b.classList.add('selected');
            });

            if (selected === q.correct) score++;
        };
        answersDiv.appendChild(btn);
    });
}

function nextQuestion() {
    // --- TRAVA DE SEGURANÇA ---
    if (selected === null) {
        alert("Por favor, selecione uma resposta antes de continuar!");
        return; // Sai da função e não deixa passar
    }

    if (current < questions.length - 1) {
        current++;
        showQuestion();
    } else {
        // Tela de resultado final
        const container = document.getElementById("quiz");
        document.getElementById("question").innerText = "Quiz Finalizado!";
        document.getElementById("answers").innerHTML = `
            <div style="font-size: 1.5rem; margin: 20px 0; color: white;">
                Você acertou <strong>${score}</strong> de <strong>${questions.length}</strong>!
            </div>
        `;
    }
}

function restartQuiz() {
    current = 0;
    score = 0;
    showQuestion();
}

// Inicia o quiz ao carregar
showQuestion();


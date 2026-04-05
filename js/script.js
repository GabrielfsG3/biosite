const questions = [
    {
        question: "Qual o principal gás do efeito estufa emitido por humanos?",
        answers: ["Oxigênio", "CO2", "Nitrogênio", "Argônio"],
        correct: "CO2"
    },
    {
        question: "O derretimento das calotas polares causa o quê?",
        answers: ["Aumento do mar", "Mais terra firme", "Menos chuvas", "Resfriamento global"],
        correct: "Aumento do mar"
    }
    ,
    {
        question: "O derretimento das calotas polares causa o quê?",
        answers: ["Aumento do mar", "Mais terra firme", "Menos chuvas", "Resfriamento global"],
        correct: "Aumento do mar"
    },
    {
        question: "O derretimento das calotas polares causa o quê?",
        answers: ["Aumento do mar", "Mais terra firme", "Menos chuvas", "Resfriamento global"],
        correct: "Aumento do mar"
    },
    {
        question: "O derretimento das calotas polares causa o quê?",
        answers: ["Aumento do mar", "Mais terra firme", "Menos chuvas", "Resfriamento global"],
        correct: "Aumento do mar"
    },
    {
        question: "O derretimento das calotas polares causa o quê?",
        answers: ["Aumento do mar", "Mais terra firme", "Menos chuvas", "Resfriamento global"],
        correct: "Aumento do mar"
    },
    {
        question: "O derretimento das calotas polares causa o quê?",
        answers: ["Aumento do mar", "Mais terra firme", "Menos chuvas", "Resfriamento global"],
        correct: "Aumento do mar"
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
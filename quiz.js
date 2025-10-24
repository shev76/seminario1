document.addEventListener('DOMContentLoaded', () => {
    const quizBox = document.getElementById('quiz-box');
    const questionText = document.getElementById('question-text');
    const answersContainer = document.getElementById('answers-container');
    const nextButton = document.getElementById('next-btn');
    const resultsDiv = document.getElementById('results');
    const scoreSummary = document.getElementById('score-summary');
    const feedbackText = document.getElementById('feedback');
    const restartButton = document.getElementById('restart-quiz-btn');
    const progressBar = document.getElementById('progress-bar');

    // Array de perguntas
    const quizData = [
        {
            question: "Qual o principal benefício de manter uma estrutura de diretórios 'rasa' (poucos níveis de profundidade)?",
            answers: ["Reduz a necessidade de compressão de dados.", "Facilita a navegação e a localização rápida de arquivos.", "Aumenta a segurança contra vírus.", "Permite o uso de nomes de arquivos mais longos."],
            correct: "Facilita a navegação e a localização rápida de arquivos."
        },
        {
            question: "O que é a extensão de um arquivo (ex: .pdf, .jpg)?",
            answers: ["É a data de criação do arquivo.", "Define o tamanho máximo que o arquivo pode ter.", "Indica o formato do arquivo e o programa que deve abri-lo.", "É a versão de compressão do arquivo."],
            correct: "Indica o formato do arquivo e o programa que deve abri-lo."
        },
        {
            question: "Qual termo descreve uma coleção hierárquica de arquivos e subpastas?",
            answers: ["Compressão de Dados.", "Estrutura de Diretório.", "Nomeclatura Inteligente.", "Metadado."],
            correct: "Estrutura de Diretório."
        },
        {
            question: "Qual o objetivo principal da compressão de dados (como em arquivos ZIP ou RAR)?",
            answers: ["Aumentar a velocidade de acesso ao arquivo.", "Proteger o arquivo com senha.", "Reduzir o tamanho do arquivo para armazenamento ou transferência.", "Mudar o formato do arquivo."],
            correct: "Reduzir o tamanho do arquivo para armazenamento ou transferência."
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;
    let answered = false;

    // --- Funções de Controle do Quiz ---

    function initializeQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        answered = false;
        quizBox.style.display = 'block';
        resultsDiv.style.display = 'none';
        loadQuestion();
    }

    function loadQuestion() {
        // Garante que o botão next esteja desabilitado
        nextButton.disabled = true;
        answered = false;
        answersContainer.innerHTML = ''; // Limpa as opções anteriores

        if (currentQuestionIndex < quizData.length) {
            const currentQuestion = quizData[currentQuestionIndex];
            questionText.textContent = `Q${currentQuestionIndex + 1}: ${currentQuestion.question}`;

            // Cria e exibe as opções de resposta
            currentQuestion.answers.forEach(answer => {
                const option = document.createElement('div');
                option.classList.add('answer-option');
                option.textContent = answer;
                option.addEventListener('click', () => selectAnswer(option, answer, currentQuestion.correct));
                answersContainer.appendChild(option);
            });

            updateProgressBar();

        } else {
            showResults();
        }
    }

    function selectAnswer(selectedOption, selectedAnswer, correctAnswer) {
        if (answered) return; // Impede cliques múltiplos

        answered = true;
        nextButton.disabled = false;

        // Desabilita todas as opções
        document.querySelectorAll('.answer-option').forEach(opt => opt.classList.add('disabled'));

        if (selectedAnswer === correctAnswer) {
            score++;
            selectedOption.classList.add('correct');
        } else {
            selectedOption.classList.add('incorrect');
            // Opcionalmente, destaca a resposta correta
            document.querySelectorAll('.answer-option').forEach(opt => {
                if (opt.textContent === correctAnswer) {
                    opt.classList.add('correct');
                }
            });
        }
    }

    function nextQuestion() {
        if (!answered) return;

        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }

    function updateProgressBar() {
        const progress = (currentQuestionIndex / quizData.length) * 100;
        progressBar.style.width = `${progress}%`;
    }
    
    function showResults() {
        quizBox.style.display = 'none';
        resultsDiv.style.display = 'block';

        const percentage = Math.round((score / quizData.length) * 100);
        scoreSummary.textContent = `Você acertou ${score} de ${quizData.length} perguntas (${percentage}%).`;

        if (percentage >= 80) {
            feedbackText.innerHTML = "Excelente! Seu domínio sobre o tema é de um **verdadeiro especialista**. Continue assim!";
        } else if (percentage >= 50) {
            feedbackText.innerHTML = "Bom trabalho! Você possui uma **base sólida** de conhecimento. Revise os tópicos para aprimorar!";
        } else {
            feedbackText.innerHTML = "É hora de revisar! Seu sistema de arquivos precisa de uma **reorganização** urgente. Volte e leia o conteúdo!";
        }
        
        // Finaliza a barra de progresso
        progressBar.style.width = '100%'; 
    }

    // --- Event Listeners ---
    nextButton.addEventListener('click', nextQuestion);
    restartButton.addEventListener('click', initializeQuiz);

    // Inicia o quiz
    initializeQuiz();
});
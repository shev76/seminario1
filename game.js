document.addEventListener('DOMContentLoaded', () => {
    const fileQueue = document.getElementById('file-queue');
    const folders = document.querySelectorAll('.folder');
    const scoreElement = document.getElementById('score');
    const restartButton = document.getElementById('restart-button');
    let score = 0;
    const WINNING_SCORE = 5;

    // Lista de arquivos com suas categorias corretas
    const filesData = [
        { name: "Orcamento_2025.xlsx", category: "trabalho" },
        { name: "Foto_Ferias_Praia.jpg", category: "imagens" },
        { name: "Relatorio_Mensal.pdf", category: "documentos" },
        { name: "Logo_Final_v3.png", category: "imagens" },
        { name: "Contrato_Cliente_A.docx", category: "documentos" },
        { name: "Brainstorm_Site.txt", category: "trabalho" },
        { name: "Planta_Jardim.jpeg", category: "imagens" },
        { name: "Guia_UX_v1.pdf", category: "trabalho" }
    ];

    let currentFiles = [];

    // --- Funções de Inicialização e Jogo ---

    function initializeGame() {
        score = 0;
        scoreElement.textContent = score;
        restartButton.style.display = 'none';
        fileQueue.innerHTML = '';
        
        // Seleciona 5 arquivos aleatórios para esta rodada
        currentFiles = shuffleArray(filesData).slice(0, WINNING_SCORE);
        
        currentFiles.forEach(file => {
            const fileElement = document.createElement('div');
            fileElement.className = 'file';
            fileElement.textContent = file.name;
            fileElement.setAttribute('draggable', true);
            fileElement.dataset.correctCategory = file.category;
            fileQueue.appendChild(fileElement);
        });
        
        attachDragListeners();
    }

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
    
    function checkWinCondition() {
        if (score >= WINNING_SCORE) {
            alert('🎉 Parabéns! Você é um mestre classificador! Seu sistema de arquivos está impecável.');
            restartButton.style.display = 'inline-block';
            // Remove os listeners de arrastar para impedir mais jogadas
            const files = document.querySelectorAll('.file');
            files.forEach(file => {
                file.removeEventListener('dragstart', handleDragStart);
            });
        }
    }

    // --- Event Handlers de Drag and Drop ---

    let draggedItem = null;

    function attachDragListeners() {
        const files = document.querySelectorAll('.file');
        files.forEach(file => {
            file.addEventListener('dragstart', handleDragStart);
        });

        folders.forEach(folder => {
            folder.addEventListener('dragover', handleDragOver);
            folder.addEventListener('dragleave', handleDragLeave);
            folder.addEventListener('drop', handleDrop);
        });
    }

    function handleDragStart(e) {
        draggedItem = this;
        // Transfere o nome da categoria correta para o drop
        e.dataTransfer.setData('text/plain', this.dataset.correctCategory);
        
        setTimeout(() => {
            this.classList.add('dragging');
        }, 0);
    }

    function handleDragOver(e) {
        e.preventDefault(); // Necessário para permitir o drop
        if (draggedItem) {
            this.classList.add('drag-over');
        }
    }

    function handleDragLeave() {
        this.classList.remove('drag-over');
    }

    function handleDrop(e) {
        e.preventDefault();
        this.classList.remove('drag-over');

        if (!draggedItem) return;

        draggedItem.classList.remove('dragging');

        const correctCategory = e.dataTransfer.getData('text/plain');
        const targetCategory = this.dataset.category;

        if (correctCategory === targetCategory) {
            // Drop CORRETO
            score++;
            scoreElement.textContent = score;
            
            // Efeito visual de sucesso
            draggedItem.style.backgroundColor = '#28a745'; // Verde
            draggedItem.textContent = `${draggedItem.textContent} - OK!`;
            
            // Remove o arquivo do jogo
            draggedItem.setAttribute('draggable', false);
            setTimeout(() => {
                draggedItem.remove();
                checkWinCondition();
            }, 500);

        } else {
            // Drop ERRADO
            // Efeito visual de erro
            draggedItem.style.backgroundColor = '#dc3545'; // Vermelho
            draggedItem.textContent = `${draggedItem.textContent} - ERRO!`;

            // Volta o item após um pequeno atraso
            setTimeout(() => {
                draggedItem.style.backgroundColor = '#012a38'; // Cor original
                draggedItem.textContent = draggedItem.textContent.replace(' - ERRO!', '');
            }, 1000);
        }

        draggedItem = null;
    }
    
    // Inicia o jogo
    initializeGame();
    
    // Listener para o botão de restart
    restartButton.addEventListener('click', initializeGame);
});
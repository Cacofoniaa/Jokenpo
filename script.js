// Aguarda o DOM carregar antes de executar o script
document.addEventListener('DOMContentLoaded', () => {

    // Seleciona os elementos do DOM
    const pedraButton = document.getElementById('pedra');
    const papelButton = document.getElementById('papel');
    const tesouraButton = document.getElementById('tesoura');

    const userChoiceDisplay = document.getElementById('user-choice');
    const computerChoiceDisplay = document.getElementById('computer-choice');
    const resultMessageDisplay = document.getElementById('result-message');

    const userScoreDisplay = document.getElementById('user-score');
    const computerScoreDisplay = document.getElementById('computer-score');

    // Inicializa o placar
    let userScore = 0;
    let computerScore = 0;

    const choices = ['pedra', 'papel', 'tesoura'];
    
    // Mapeia os nomes das escolhas para os emojis
    const displayMap = {
        pedra: 'Pedra 🗿',
        papel: 'Papel 📄',
        tesoura: 'Tesoura ✂️'
    };

    // Adiciona os event listeners aos botões
    pedraButton.addEventListener('click', () => playGame('pedra'));
    papelButton.addEventListener('click', () => playGame('papel'));
    tesouraButton.addEventListener('click', () => playGame('tesoura'));

    /**
     * Função principal do jogo
     * @param {string} userChoice - A escolha do usuário ('pedra', 'papel' ou 'tesoura')
     */
    function playGame(userChoice) {
        // 1. Obter a escolha do computador
        const computerChoice = getComputerChoice();

        // 2. Determinar o vencedor
        const result = determineWinner(userChoice, computerChoice);

        // 3. Atualizar o placar
        updateScore(result);

        // 4. Exibir os resultados
        displayResults(userChoice, computerChoice, result);
    }

    /**
     * Gera uma escolha aleatória para o computador
     * @returns {string} - 'pedra', 'papel' ou 'tesoura'
     */
    function getComputerChoice() {
        const randomIndex = Math.floor(Math.random() * 3);
        return choices[randomIndex];
    }

    /**
     * Determina o vencedor com base nas escolhas
     * @param {string} user - Escolha do usuário
     * @param {string} computer - Escolha do computador
     * @returns {string} - 'win', 'lose' ou 'draw'
     */
    function determineWinner(user, computer) {
        if (user === computer) {
            return 'draw'; // Empate
        }
        
        // Condições de vitória do usuário
        if (
            (user === 'pedra' && computer === 'tesoura') ||
            (user === 'papel' && computer === 'pedra') ||
            (user === 'tesoura' && computer === 'papel')
        ) {
            return 'win'; // Usuário venceu
        } else {
            return 'lose'; // Usuário perdeu
        }
    }

    /**
     * Atualiza o placar com base no resultado
     * @param {string} result - 'win', 'lose' ou 'draw'
     */
    function updateScore(result) {
        if (result === 'win') {
            userScore++;
            userScoreDisplay.textContent = userScore;
        } else if (result === 'lose') {
            computerScore++;
            computerScoreDisplay.textContent = computerScore;
        }
    }

    /**
     * Exibe as escolhas e a mensagem de resultado na tela
     * @param {string} user - Escolha do usuário
     * @param {string} computer - Escolha do computador
     * @param {string} result - 'win', 'lose' ou 'draw'
     */
    function displayResults(user, computer, result) {
        // Exibe as escolhas com os emojis
        userChoiceDisplay.textContent = displayMap[user];
        computerChoiceDisplay.textContent = displayMap[computer];

        // Remove classes de cor anteriores
        resultMessageDisplay.classList.remove('win', 'lose', 'draw');

        // Adiciona a classe e a mensagem corretas
        switch (result) {
            case 'win':
                resultMessageDisplay.textContent = 'Você Venceu!';
                resultMessageDisplay.classList.add('win');
                break;
            case 'lose':
                resultMessageDisplay.textContent = 'Você Perdeu!';
                resultMessageDisplay.classList.add('lose');
                break;
            case 'draw':
                resultMessageDisplay.textContent = 'Empate!';
                resultMessageDisplay.classList.add('draw');
                break;
        }
    }
});
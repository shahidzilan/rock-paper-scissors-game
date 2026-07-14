const choices = ['rock', 'paper', 'scissors'];
const choiceEmojis = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️'
};

let playerScore = 0;
let computerScore = 0;

const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const playerChoiceEl = document.getElementById('player-choice');
const computerChoiceEl = document.getElementById('computer-choice');
const resultEl = document.getElementById('result');
const choiceBtns = document.querySelectorAll('.choice-btn');
const resetBtn = document.getElementById('reset-btn');

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'draw';
    }
    
    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'win';
    }
    
    return 'lose';
}

function updateScore(winner) {
    if (winner === 'win') {
        playerScore++;
        playerScoreEl.textContent = playerScore;
    } else if (winner === 'lose') {
        computerScore++;
        computerChoiceEl.textContent = computerScore;
    }
}

function showChoice(element, choice) {
    element.querySelector('.choice-icon').textContent = choiceEmojis[choice];
    element.classList.add('active');
}

function resetChoices() {
    playerChoiceEl.classList.remove('active');
    computerChoiceEl.classList.remove('active');
    playerChoiceEl.querySelector('.choice-icon').textContent = '?';
    computerChoiceEl.querySelector('.choice-icon').textContent = '?';
}

function playRound(playerChoice) {
    const computerChoice = getComputerChoice();
    
    resetChoices();
    
    setTimeout(() => {
        showChoice(playerChoiceEl, playerChoice);
        
        setTimeout(() => {
            showChoice(computerChoiceEl, computerChoice);
            
            const winner = determineWinner(playerChoice, computerChoice);
            
            resultEl.className = 'result ' + winner;
            
            if (winner === 'win') {
                resultEl.innerHTML = '<p>You Win! 🎉</p>';
                playerScore++;
                playerScoreEl.textContent = playerScore;
            } else if (winner === 'lose') {
                resultEl.innerHTML = '<p>You Lose! 😢</p>';
                computerScore++;
                computerScoreEl.textContent = computerScore;
            } else {
                resultEl.innerHTML = '<p>Draw! 🤝</p>';
            }
        }, 300);
    }, 100);
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = '0';
    computerScoreEl.textContent = '0';
    resetChoices();
    resultEl.className = 'result';
    resultEl.innerHTML = '<p>Choose your weapon!</p>';
}

choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const choice = btn.dataset.choice;
        playRound(choice);
    });
});

resetBtn.addEventListener('click', resetGame);

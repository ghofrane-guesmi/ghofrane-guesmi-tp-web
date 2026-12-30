// =========================================
// Configuration du jeu
// =========================================
const MAX_SCORE = 5;
const CHOICES = ["pierre", "feuille", "ciseaux"];
const EMOJIS = { pierre: "✊", feuille: "✋", ciseaux: "✌️" };

let playerScore = 0;
let cpuScore = 0;
let roundNumber = 0;

const playerScoreEl = document.getElementById("player-score");
const cpuScoreEl = document.getElementById("cpu-score");
const resultBanner = document.getElementById("result-banner");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");
const historyList = document.getElementById("history-list");

function getCpuChoice() {
    const index = Math.floor(Math.random() * CHOICES.length);
    return CHOICES[index];
}

function getRoundResult(player, cpu) {
    if (player === cpu) return "draw";
    if (
        (player === "pierre" && cpu === "ciseaux") ||
        (player === "feuille" && cpu === "pierre") ||
        (player === "ciseaux" && cpu === "feuille")
    ) {
        return "win";
    }
    return "lose";
}

function addHistory(player, cpu, result) {
    roundNumber += 1;
    const li = document.createElement("li");
    const label = result === "win" ? "Gagné" : result === "lose" ? "Perdu" : "Égalité";
    li.textContent = `Manche ${roundNumber} : ${EMOJIS[player]} ${player} vs ${EMOJIS[cpu]} ${cpu} — ${label}`;
    historyList.prepend(li);
}

function endGame(winnerMessage, cssClass) {
    resultBanner.textContent = winnerMessage;
    resultBanner.className = `result-banner ${cssClass}`;
    choiceButtons.forEach((btn) => {
        btn.disabled = true;
    });
}

function playRound(playerChoice) {
    if (playerScore >= MAX_SCORE || cpuScore >= MAX_SCORE) return;

    const cpuChoice = getCpuChoice();
    const result = getRoundResult(playerChoice, cpuChoice);

    if (result === "win") {
        playerScore += 1;
        playerScoreEl.textContent = playerScore;
        resultBanner.textContent = `Gagné ! ${EMOJIS[playerChoice]} bat ${EMOJIS[cpuChoice]}`;
        resultBanner.className = "result-banner win";
    } else if (result === "lose") {
        cpuScore += 1;
        cpuScoreEl.textContent = cpuScore;
        resultBanner.textContent = `Perdu ! ${EMOJIS[cpuChoice]} bat ${EMOJIS[playerChoice]}`;
        resultBanner.className = "result-banner lose";
    } else {
        resultBanner.textContent = `Égalité ! Vous avez tous les deux joué ${EMOJIS[playerChoice]}`;
        resultBanner.className = "result-banner draw";
    }

    addHistory(playerChoice, cpuChoice, result);

    if (playerScore === MAX_SCORE) {
        endGame("Bravo ! Vous avez gagné la partie (5 points) !", "win");
    } else if (cpuScore === MAX_SCORE) {
        endGame("Dommage ! L'ordinateur remporte la partie (5 points).", "lose");
    }
}

function resetGame() {
    playerScore = 0;
    cpuScore = 0;
    roundNumber = 0;
    playerScoreEl.textContent = "0";
    cpuScoreEl.textContent = "0";
    resultBanner.textContent = "Choisissez votre coup pour commencer !";
    resultBanner.className = "result-banner";
    historyList.innerHTML = "";
    choiceButtons.forEach((btn) => {
        btn.disabled = false;
    });
}

choiceButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        playRound(btn.dataset.choice);
    });
});

resetBtn.addEventListener("click", resetGame);
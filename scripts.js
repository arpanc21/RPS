let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    let choose = Math.floor(Math.random() * 3)
    if (choose === 0)
        {return "rock"}
    else if (choose === 1)
        {return "paper"}
    else return "scissors"
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        results.textContent = "It's a tie!";
    }
    else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++;
        results.textContent = "You win! Rock beats Scissors.";
    }
    else if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore++;
        results.textContent = "You lose! Paper beats Rock.";
    }
    else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        results.textContent = "You win! Paper beats Rock.";
    }
    else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        results.textContent = "You lose! Scissors beats Paper.";
    }
    else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++;
        results.textContent = "You win! Scissors beats Paper.";
    }
    else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++;
        results.textContent = "You lose! Rock beats Scissors.";
    }

    results.textContent += ` Score: You ${humanScore} - ${computerScore} Computer`;
}

const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");

rockButton.addEventListener("click", function() {
    playRound("rock", getComputerChoice());
});

paperButton.addEventListener("click", function() {
    playRound("paper", getComputerChoice());
});

scissorsButton.addEventListener("click", function() {
    playRound("scissors", getComputerChoice());
});

const results = document.querySelector("#results");
let computerScore = 0;
let humanScore = 0;
const btnRock = document.getElementById("rock");
const btnPaper = document.getElementById("paper");
const btnScissors = document.getElementById("scissors");
const hScoreDisplay = document.getElementById("h-score");
const cScoreDisplay = document.getElementById("c-score");
const matchHistoryContainer = document.getElementById("match-history");
const winnerDisplayContainer = document.getElementById("winner-display");
btnRock.addEventListener("click", () => {playRound("rock", getComputerChoice())});
btnPaper.addEventListener("click", () => {playRound("paper", getComputerChoice())});
btnScissors.addEventListener("click", () => {playRound("scissors", getComputerChoice())});

// get random computer input
function getComputerChoice(){
  choice = Math.floor(Math.random() * 3);
  if (choice == 0){
    return 'rock';
  } else if(choice == 1){
    return 'paper';
  } else {
    return 'scissors';
  }
}


function playRound(humanChoice, computerChoice){
    if(humanChoice == 'rock' && computerChoice == 'paper'){
        const gameMessage = document.createElement("p");
        gameMessage.textContent = 'You lose! Paper beats Rock';
        matchHistoryContainer.appendChild(gameMessage);
        console.log('You lose! Paper beats Rock');
        ++computerScore;
        cScoreDisplay.textContent = computerScore;
    } else if(humanChoice == 'rock' && computerChoice == 'scissors'){
        const gameMessage = document.createElement("p");
        gameMessage.textContent = 'You win! Rock beats Scissors!';
        matchHistoryContainer.appendChild(gameMessage);
        console.log('You win! Rock beats Scissors!');
        ++humanScore;
        hScoreDisplay.textContent = humanScore;
    } else if(humanChoice == 'scissors' && computerChoice == 'rock'){
        const gameMessage = document.createElement("p");
        gameMessage.textContent = 'You lose! Scissors beats Rock!';
        matchHistoryContainer.appendChild(gameMessage);
        console.log('You lose! Scissors beats Rock!');
        ++computerScore;
        cScoreDisplay.textContent = computerScore;
    }  else if(humanChoice == 'scissors' && computerChoice == 'paper'){
        const gameMessage = document.createElement("p");
        gameMessage.textContent = 'You win! Scissors beats Paper!';
        matchHistoryContainer.appendChild(gameMessage);
        console.log('You win! Scissors beats Paper!');
        ++humanScore;
        hScoreDisplay.textContent = humanScore;
    }  else if(humanChoice == 'paper' && computerChoice == 'rock'){
        const gameMessage = document.createElement("p");
        gameMessage.textContent = 'You win! Paper beats Rock!';
        matchHistoryContainer.appendChild(gameMessage);
        console.log('You win! Paper beats Rock!');
        ++humanScore;
        hScoreDisplay.textContent = humanScore;
    }  else if(humanChoice == 'paper' && computerChoice == 'scissors'){
        const gameMessage = document.createElement("p");
        gameMessage.textContent = 'You lose! Scissors beats Paper!';
        matchHistoryContainer.appendChild(gameMessage);
        console.log('You lose Scissors beats Paper!');
        ++computerScore;
        cScoreDisplay.textContent = computerScore;
    } 
    else{
        const gameMessage = document.createElement("p");
        gameMessage.textContent = 'Drawn game!';
        matchHistoryContainer.appendChild(gameMessage);
        console.log('Drawn Game!')
    }
    if(humanScore === 5){
        const displayWinner = document.createElement("h1");
        displayWinner.textContent = "Human wins!";
        winnerDisplayContainer.appendChild(displayWinner);
    }
    if(computerScore === 5){
        const displayWinner = document.createElement("h1");
        displayWinner.textContent = "Computer wins!";
        winnerDisplayContainer.appendChild(displayWinner);
    }
}
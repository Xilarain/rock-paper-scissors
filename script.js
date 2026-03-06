
let humanScore = 0;
let computerScore = 0;



function getHumanChoice(){
    const humanChoice = prompt('Type rock, paper, or scissors.')
    return humanChoice.toLowerCase();
}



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
        console.log('You lose! Paper beats Rock');
        ++computerScore;
    } else if(humanChoice == 'rock' && computerChoice == 'scissors'){
        console.log('You win! Rock beats Scissors!');
        ++humanScore;
    } else if(humanChoice == 'scissors' && computerChoice == 'rock'){
        console.log('You lose! Scissors beats Rock!');
        ++computerScore;
    } else{
        console.log('Drawn Game!')
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
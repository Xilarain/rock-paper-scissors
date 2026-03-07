// get humans input
function getHumanChoice(){
    const humanChoice = prompt('Type rock, paper, or scissors.')
    return humanChoice.toLowerCase();
}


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

// loops 5 rounds of rock paper scissors, declares a winner at the end or drawn game
function playGame(){
let humanScore = 0;
let computerScore = 0;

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
          }  else if(humanChoice == 'scissors' && computerChoice == 'paper'){
              console.log('You win! Scissors beats Paper!');
              ++humanScore;
          }  else if(humanChoice == 'paper' && computerChoice == 'rock'){
              console.log('You win! Paper beats Rock!');
              ++humanScore;
          }  else if(humanChoice == 'paper' && computerChoice == 'scissors'){
              console.log('You lose Scissors beats Paper!');
              ++computerScore;
          } 
          else{
              console.log('Drawn Game!')
          }
      }
      for(let i = 0; i < 5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        console.log("Human's Choice: " + humanSelection);
        console.log("Computer's Choice: " + computerSelection);
        playRound(humanSelection, computerSelection);

        console.log("Human's Score: " + humanScore);
         console.log("Computer's Score: " + computerScore);
      }
      if(humanScore < computerScore){
        console.log("Computer wins!");
      } else if( computerScore < humanScore){
        console.log("Human wins!");
      } else {
        console.log("Draw!");
      }
}


playGame();
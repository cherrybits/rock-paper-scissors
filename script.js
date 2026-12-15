/* PSEUDOCODE*/

/*
1. FUNCTION to get computer's choice
   - write a function that randomize number 0, 1, 2
   - return a string of "rock" or "paper" or "scissors"  
2. FUNCTION to get human's choice
   - write a function to get a user input
   - uses prompt for input
   - make the input case insensitive
3. Keep track of human's score and computer score
   - Initialize the score to 0
   - Increment each time either wins
4. FUNCTION for each round
   - compare the choices between human and computer
   - output a string that indicates if user wins/lose
5. LOOP and CALL playround (number 4) 5 times
6. Game Over + display end score
*/
let playerScore = 0;
let computerScore = 0;

function getComputerChoice(){
  let choice = Math.floor(Math.random() * 3);

  switch (choice) {
    case 0:
      return "rock";
      break;
    case 1:
      return "paper";
      break;
    case 2:
      return "scissors";
      break;
    default:
      return "rock"; 
  }
}

function getPlayerChoice(){
  let choice = prompt("Rock, Paper, Scissors?", "rock");

  return choice.toLowerCase();
}

function capitalize(string){
  if (!string) return "";
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}

function playRound(playerChoice, computerChoice){
  let result = 0;
  /* result : 0 = tie, 1 = win, 2 = lose*/
  if (playerChoice === "rock"){
    if (computerChoice === "scissors"){
      result = 1;
    } else if (computerChoice === "paper"){
      result = 2;
    }
  } else if(playerChoice === "paper"){
    if (computerChoice === "rock"){
      result = 1;
    } else if(computerChoice ==="scissors"){
      result = 2;
    }

  } else if(playerChoice ==="scissors"){
    if (computerChoice ==="paper"){
      result = 1 ;
    } else if(computerChoice ==="rock"){
      result = 2;
    }
  }

  if (result === 1){
    console.log("You win! " + capitalize(playerChoice) + " beats " + capitalize(computerChoice));
    playerScore++;
  } else if (result === 2){
    console.log("You lose! " + capitalize(computerChoice) + " beats " + capitalize(playerChoice));
    computerScore++; 
  } else{
    console.log("It's a tie!")
  }
}




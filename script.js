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

function outputChoice(playerChoice, computerChoice){
  console.log("My Choice: " + playerChoice + ".");
  console.log("Computer Choice: " + computerChoice + ".");
}

function outputRound(round){
  console.log("Round " + round);
}

function generateMessage(result, playerChoice, computerChoice){
  if (result === 1){
    console.log("You win! " + capitalize(playerChoice) + " beats " + capitalize(computerChoice));
  } else if (result === 2){
    console.log("You lose! " + capitalize(computerChoice) + " beats " + capitalize(playerChoice));
  } else if (result === 0){
    console.log("It's a tie!")
  }
}

function generateGameConclusion(playerScore, computerScore){
  if(playerScore > computerScore){
    console.log("Congratulations you win!");
  }else if(computerScore > playerScore){
    console.log("You lost! Better luck next time!!");
  } else{
    console.log("It ended with a tie~!");
  }
}

function outpuTotalScore(playerScore, computerScore){
  console.log("Total Score");
  console.log("My Score: " + playerScore + ". " + "Computer Score: " + computerScore + ".");
}

function playGame(){
  let playerScore = 0;
  let computerScore = 0;

  function playRound(playerChoice, computerChoice){
    /* result : 0 = tie, 1 = win, 2 = lose*/
    if (playerChoice === "rock"){
      if (computerChoice === "scissors"){
        return 1;
      } else if (computerChoice === "paper"){
        return 2;
      } else{
        return 0;
     }
    } else if(playerChoice === "paper"){
      if (computerChoice === "rock"){
        return 1;
      } else if(computerChoice === "scissors"){
        return 2;
      } else{
        return 0;
      }

    } else if(playerChoice ==="scissors"){
      if (computerChoice ==="paper"){
        return 1;
      } else if(computerChoice ==="rock"){
        return 2;
      } else{
        return 0;
      }
    }
  }

  function updateScore(result){
    if (result === 1){
      playerScore++;
    } else if (result === 2){
      computerScore++;
    }
  }

  const rounds = 5;

  for(let i = 0; i < rounds; i++){
  outputRound(i+1);
  let playerChoice = getPlayerChoice();
  let computerChoice = getComputerChoice();

  const result = playRound(playerChoice, computerChoice);
  outputChoice(playerChoice, computerChoice);
  generateMessage(result, playerChoice, computerChoice);
  updateScore(result);
  }

   generateGameConclusion(playerScore, computerScore);
   outpuTotalScore(playerScore, computerScore);

}

playGame();




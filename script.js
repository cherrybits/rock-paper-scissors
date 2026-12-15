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

function getHumanChoice(){
  let choice = prompt("Rock, Paper, Scissors?", "rock");

  return choice.toLowerCase();
}


const humanScore = 0;
const computerScore = 0;


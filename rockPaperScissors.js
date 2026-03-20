// Moves available
const moves = ["rock", "paper", "scissors"];

// Get the player's move from the command line arguments and convert to lowercase
const playerMove = process.argv[2]?.toLowerCase();

// Check if the player's input is valid; if not, show a message and exit
if (!moves.includes(playerMove)) {
  console.log("Please choose rock, paper, or scissors.");
  process.exit();
}

// Get a random move for the computer
const computerMove = moves[Math.floor(Math.random() * moves.length)];

let result = "";

// The games rules
if (playerMove === computerMove) {
  result = "Draw!";
} else if (
  (playerMove === "rock" && computerMove === "scissors") ||
  (playerMove === "paper" && computerMove === "rock") ||
  (playerMove === "scissors" && computerMove === "paper")
) {
  // I win
  result = "You win!";
} else {
  // If it's not, I lose
  result = "You lose!";
}

// Display the choices and the final result
console.log(
  `You chose ${playerMove}. Computer chose ${computerMove}. ${result}`,
);

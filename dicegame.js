function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

function decideWinner(playerRoll, computerRoll) {
  if (playerRoll > computerRoll) {
    return "Player Wins 🎉";
  } else if (computerRoll > playerRoll) {
    return "Computer Wins 💻";
  } else {
    return "It's a Draw 🤝";
  }
}

function playDiceGame() {
  const player = rollDice();
  const computer = rollDice();

  document.getElementById("playerDice").innerText = player;
  document.getElementById("computerDice").innerText = computer;

  const result = decideWinner(player, computer);
  document.getElementById("result").innerText = result;
}
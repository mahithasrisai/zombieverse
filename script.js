const gameArea = document.getElementById("gameArea");
const scoreText = document.getElementById("score");
const healthText = document.getElementById("health");
const gameOverScreen = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");

let score = 0;
let health = 5;
let gameRunning = true;

function createZombie() {
  if (!gameRunning) return;

  const zombie = document.createElement("div");
  zombie.classList.add("zombie");

  zombie.style.left = Math.random() * 450 + "px";
  zombie.style.top = "0px";

  gameArea.appendChild(zombie);

  let speed = Math.random() * 2 + 1;

  const move = setInterval(() => {
    let top = parseInt(zombie.style.top);
    zombie.style.top = top + speed + "px";

    if (top > 450) {
      clearInterval(move);
      zombie.remove();
      health--;
      healthText.innerText = health;

      if (health <= 0) endGame();
    }
  }, 20);

  zombie.addEventListener("click", () => {
    clearInterval(move);
    zombie.remove();
    score++;
    scoreText.innerText = score;
  });
}

function endGame() {
  gameRunning = false;
  gameArea.innerHTML = "";
  gameOverScreen.style.display = "block";
  finalScore.innerText = score;
}

function restartGame() {
  score = 0;
  health = 5;
  gameRunning = true;
  scoreText.innerText = score;
  healthText.innerText = health;
  gameOverScreen.style.display = "none";
}

setInterval(createZombie, 1000);
S
let score = 0;
let energy = 1000;
let power = 1;

const scoreText = document.getElementById("score");
const energyText = document.getElementById("energy");
const tapButton = document.getElementById("tapButton");
const upgradeButton = document.getElementById("upgradeButton");
const dailyButton = document.getElementById("dailyButton");

function updateScreen() {
  scoreText.innerText = score;
  energyText.innerText = energy;

  upgradeButton.innerText =
    "⚡ Upgrade — " + (100 * power) + " DMD";
}

tapButton.onclick = function () {
  if (energy >= power) {
    score += power;
    energy -= power;
    updateScreen();
  }
};

upgradeButton.onclick = function () {
  const cost = 100 * power;

  if (score >= cost) {
    score -= cost;
    power++;
    updateScreen();
  } else {
    alert("Not enough DMD!");
  }
};

dailyButton.onclick = function () {
  score += 500;
  updateScreen();
  alert("🎁 You received 500 DMD!");
};

// Regenerate energy
setInterval(function () {
  if (energy < 1000) {
    energy += 1;
    updateScreen();
  }
}, 1000);

updateScreen();

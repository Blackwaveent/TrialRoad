let race = "Human";
let bossHp = 150;
let xp = 0;
let moodStage = 0;

// Load saved data when game starts
function loadGame() {
  const savedBossHp = localStorage.getItem("bossHp");
  const savedXp = localStorage.getItem("xp");
  const savedMood = localStorage.getItem("moodStage");
  const savedRace = localStorage.getItem("race");

  if (savedBossHp !== null) bossHp = parseInt(savedBossHp);
  if (savedXp !== null) xp = parseInt(savedXp);
  if (savedMood !== null) moodStage = parseInt(savedMood);
  if (savedRace !== null) race = savedRace;
}

// Save game anytime something changes
function saveGame() {
  localStorage.setItem("bossHp", bossHp);
  localStorage.setItem("xp", xp);
  localStorage.setItem("moodStage", moodStage);
}

function updateUI() {
  document.getElementById("raceText").innerText = race;
  document.getElementById("bossHp").innerText = bossHp;
  document.getElementById("xp").innerText = xp + " XP";
  updateCompanion();
}

function updateCompanion() {
  const text = document.getElementById("companionText");

  if (moodStage === 0) {
    text.innerText = "\"We will see if you are worthy of this path.\"";
  } else if (moodStage === 1) {
    text.innerText = "\"You move... more consistently than I expected.\"";
  } else if (moodStage === 2) {
    text.innerText = "\"The stone does not feel as heavy today, does it?\"";
  } else {
    text.innerText = "\"I will follow your progress with interest.\"";
  }
}

function logWorkout() {
  let damage = 30;
  let xpGain = 10;

  // RACE BONUSES
  if (race === "Giant") {
    damage += 10; // stronger damage
  }

  if (race === "Elf") {
    xpGain += 5; // faster growth
  }

  bossHp -= damage;
  xp += xpGain;
  moodStage += 1;

  if (bossHp <= 0) {
    bossHp = 0;
    document.getElementById("story").innerText =
      "The Goblin Warlord collapses. The Road opens further.";
  }

  saveGame();   // 🔥 SAVE AFTER EVERY ACTION
  updateUI();
}

function resetBoss() {
  bossHp = 150;
  xp = 0;
  moodStage = 0;

  document.getElementById("story").innerText =
    "A new Goblin Warlord emerges from the shadows...";
  // save current race and stats
  localStorage.setItem("race", race);
  saveGame(); // 🔥 SAVE RESET TOO
  updateUI();
}

// Start game
loadGame();
updateUI();
function setRace(newRace) {
  race = newRace;
  saveGame();
  updateUI();
}
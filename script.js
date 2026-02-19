// ===============================
// DAILY QUEST SYSTEM LOGIC
// ===============================

// XP + Level variables
let xp = 0;
let level = 1;
let maxXP = 100;

// Load saved data from localStorage
if (localStorage.getItem("xp")) {
  xp = parseInt(localStorage.getItem("xp"));
  level = parseInt(localStorage.getItem("level"));
}

// Update UI
updateUI();
startCountdown();

// ===============================
// QUEST BUTTON CLICK
// ===============================
document.getElementById("questBtn").addEventListener("click", () => {

  const lastCompleted = localStorage.getItem("lastQuestDate");
  const today = new Date().toDateString();

  // Prevent multiple completions per day
  if (lastCompleted === today) {
    alert("You already completed today's quest.");
    return;
  }

  // Give XP
  xp += 25;

  // Level up check
  if (xp >= maxXP) {
    xp = 0;
    level++;
  }

  // Save progress
  localStorage.setItem("xp", xp);
  localStorage.setItem("level", level);
  localStorage.setItem("lastQuestDate", today);

  updateUI();
});

// ===============================
// ARMY BUTTON (Placeholder)
// ===============================
document.getElementById("armyBtn").addEventListener("click", () => {
  alert("Army system coming soon...");
});

// ===============================
// UPDATE UI FUNCTION
// ===============================
function updateUI() {
  document.getElementById("xp").innerText = xp;
  document.getElementById("level").innerText = level;

  const percentage = (xp / maxXP) * 100;
  document.getElementById("xpFill").style.width = percentage + "%";
}

// ===============================
// COUNTDOWN UNTIL NEXT DAY
// ===============================
function startCountdown() {
  const countdownEl = document.getElementById("countdown");

  setInterval(() => {
    const now = new Date();
    const tomorrow = new Date();
    tomorrow.setHours(24,0,0,0);

    const diff = tomorrow - now;

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    countdownEl.innerText =
      `${hours.toString().padStart(2,'0')}:` +
      `${minutes.toString().padStart(2,'0')}:` +
      `${seconds.toString().padStart(2,'0')}`;
  }, 1000);
}

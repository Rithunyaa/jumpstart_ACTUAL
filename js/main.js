const moods = [
  "cozy",
  "bored",
  "happy",
  "creative"
];

let moodIndex = 0;
const moodText = document.getElementById("mood-text");
const cycleBtn = document.getElementById("cycle-mood");

if (cycleBtn && moodText) {
  cycleBtn.addEventListener("click", () => {
    moodIndex = (moodIndex + 1) % moods.length;
    moodText.textContent = moods[moodIndex];
  });
}
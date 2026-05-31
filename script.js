<script>
let drawCount = 0;

const tarotDeck = [
  { name: "0. THE FOOL 🌀", emoji: "🤸", interp: ["New start", "Take leap", "Pure faith"] },
  { name: "I. THE MAGICIAN ✨", emoji: "🧙", interp: ["Use your tools", "Manifest goals", "Power present"] },
  { name: "II. HIGH PRIESTESS 👁️", emoji: "🧎‍♀️", interp: ["Trust intuition", "Secrets emerge", "Listen inward"] },
  { name: "III. THE EMPRESS 👑", emoji: "👸", interp: ["Abundance arrives", "Nature heals", "Create beauty"] },
  { name: "IV. THE EMPEROR 🏛️", emoji: "🤴", interp: ["Build structure", "Establish order", "Assert control"] },
  { name: "V. THE HIEROPHANT 📜", emoji: "🏫", interp: ["Seek tradition", "Learn lessons", "Spiritual growth"] },
  { name: "VI. THE LOVERS 💞", emoji: "👩‍❤️‍👨", interp: ["Choose connection", "Harmonious union", "Aligned values"] },
  { name: "VII. THE CHARIOT 🏎️", emoji: "🐎", interp: ["Move forward", "Win victory", "Focus energy"] },
  { name: "VIII. STRENGTH 🦁", emoji: "🦁", interp: ["Inner fortitude", "Gentle control", "Compassion wins"] },
  { name: "IX. THE HERMIT 🕯️", emoji: "🚶", interp: ["Find solitude", "Seek wisdom", "Look within"] },
  { name: "X. WHEEL OF FORTUNE 🎡", emoji: "🎰", interp: ["Cycles change", "Embrace luck", "Destiny shifts"] },
  { name: "XI. JUSTICE ⚖️", emoji: "⚖️", interp: ["Seek balance", "Truth prevails", "Face consequences"] },
  { name: "XII. THE HANGED MAN 🙃", emoji: "🙃", interp: ["Let go", "Shift view", "Pause now"] },
  { name: "XIII. DEATH 💀", emoji: "💀", interp: ["Endings bloom", "Release past", "Major shift"] },
  { name: "XIV. TEMPERANCE 🧪", emoji: "⚗️", interp: ["Find harmony", "Mix elements", "Stay patient"] },
  { name: "XV. THE DEVIL 😈", emoji: "😈", interp: ["Break chains", "Face shadows", "Reclaim power"] },
  { name: "XVI. THE TOWER ⚡", emoji: "🏰", interp: ["Sudden change", "Break structure", "Truth strikes"] },
  { name: "XVII. THE STAR ⭐", emoji: "🌟", interp: ["Find hope", "Healing light", "Believe again"] },
  { name: "XVIII. THE MOON 🌙", emoji: "🌙", interp: ["Trust instincts", "Navigate illusion", "Face fears"] },
  { name: "XIX. THE SUN ☀️", emoji: "🌞", interp: ["Success bright", "Gain clarity", "Pure joy"] },
  { name: "XX. JUDGEMENT 🔔", emoji: "📢", interp: ["Hear call", "Total renewal", "Own truth"] },
  { name: "XXI. THE WORLD 🌍", emoji: "🪐", interp: ["Cycle complete", "Global success", "True wholeness"] }
];

const animations = ["vibe-bounce", "vibe-shake", "vibe-spin"];

function drawTarotCard() {
  drawCount++;
  if (drawCount > 3) drawCount = 1; 
  
  const statusBanner = document.getElementById('vibe-status-banner');
  const faceElement = document.getElementById('target-face');
  const rotationWrapper = document.getElementById('wrapper-rotation');
  const luckyCard = tarotDeck[Math.floor(Math.random() * tarotDeck.length)];
  const interpretation = luckyCard.interp[Math.floor(Math.random() * luckyCard.interp.length)];
  
  // Define colors for each phase
  let timelineLabel = "";
  if (drawCount === 1) {
      timelineLabel = "PAST: ";
      statusBanner.style.color = "#ff4444"; // Red for Past
  } else if (drawCount === 2) {
      timelineLabel = "PRESENT: ";
      statusBanner.style.color = "#ffdd00"; // Yellow for Present
  } else {
      timelineLabel = "FUTURE: ";
      statusBanner.style.color = "#44ccff"; // Blue for Future
  }

  const isReversed = Math.random() < 0.5;
  const reverseTag = isReversed ? " (REV)" : "";

  rotationWrapper.style.transform = isReversed ? "rotate(180deg)" : "rotate(0deg)";
  statusBanner.innerText = timelineLabel + luckyCard.name + reverseTag;
  document.getElementById('interp-zone').innerText = interpretation;
  faceElement.innerText = luckyCard.emoji;
  
  faceElement.className = "";
  void faceElement.offsetWidth;
  faceElement.classList.add(animations[Math.floor(Math.random() * animations.length)]);
}
</script>
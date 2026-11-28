const titles = [
  "Sweet Like Strawberry 🍓",
  "Pink Shades & Memories 🌸",
  "A Little Piece of Yesterday 💌"
];

const quotes = [
  "\"Beberapa hal tetap terasa manis, bahkan saat hanya tinggal kenangan.\"",
  "\"Setiap kali melihat warna pink dan stroberi, ada bagian kecil dari cerita lama yang ikut teringat.\"",
  "\"Bukan tentang mengulang waktu, hanya menghargai hal-hal baik yang pernah singgah.\"",
  "\"Manis yang sederhana, tapi cukup untuk diingat lama.\""
];

const typingEl = document.getElementById("typing-text");
const quoteText = document.getElementById("quote-text");
const nextQuoteBtn = document.getElementById("next-quote-btn");
const toggleBerryBtn = document.getElementById("toggle-berry-btn");
const petalsContainer = document.getElementById("petals-container");

let titleIdx = 0;
let charIdx = 0;
let isDeleting = false;

function runTyping() {
  const word = titles[titleIdx];
  if (!isDeleting) {
    typingEl.textContent = word.slice(0, ++charIdx);
    if (charIdx === word.length) {
      isDeleting = true;
      setTimeout(runTyping, 1800);
      return;
    }
  } else {
    typingEl.textContent = word.slice(0, --charIdx);
    if (charIdx === 0) {
      isDeleting = false;
      titleIdx = (titleIdx + 1) % titles.length;
    }
  }
  setTimeout(runTyping, isDeleting ? 45 : 85);
}

let quoteIdx = 0;
nextQuoteBtn.addEventListener("click", () => {
  quoteIdx = (quoteIdx + 1) % quotes.length;
  quoteText.style.opacity = 0;
  setTimeout(() => {
    quoteText.textContent = quotes[quoteIdx];
    quoteText.style.opacity = 1;
  }, 200);
});

function spawnBerry() {
  const icons = ["🍓", "🌸", "🩷", "✨"];
  const item = document.createElement("span");
  item.className = "falling-item";
  item.textContent = icons[Math.floor(Math.random() * icons.length)];
  item.style.left = Math.random() * 100 + "vw";
  item.style.animationDuration = 4 + Math.random() * 4 + "s";
  petalsContainer.appendChild(item);

  setTimeout(() => item.remove(), 8000);
}

toggleBerryBtn.addEventListener("click", () => {
  for (let i = 0; i < 14; i++) {
    setTimeout(spawnBerry, i * 120);
  }
});

setInterval(spawnBerry, 900);
runTyping();

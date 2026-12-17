/* ==========================================================
   CARD CONTENT — edit this object to personalize the card.
   No build step needed: save the file and refresh the page.
   ========================================================== */
const CARD = {
  eyebrow: "Cambrian College · IoT Data Analytics · Season's greetings",
  headline: "Happy Holidays,",
  recipient: "Cambrian IoT Students 2026!",
  message:
    "This term you wired sensors, read data from devices, and connected things that " +
    "had never talked to each other. Every blinking LED, every first \"Hello, World!\", " +
    "and every late-night debugging session got you closer to building real IoT solutions. " +
    "Wishing you a restful break and a bright 2027 full of curious minds.",
  stats: ["📡 Sensors connected", "☁️ Data sent to the cloud", "🐛 Bugs squashed", "💚 Gratitude: 100%"],
  signature: "— Jupsimar Singh, IoT Data Analytics",
  snowflakes: 120,
  lightColors: ["#f85149", "#3fb950", "#e3b341", "#58a6ff", "#a371f7"],
  contribColors: ["#0e4429", "#006d32", "#26a641", "#39d353", "#f85149", "#e3b341"],
  confettiOnOpen: true,
};

/* ---------- Fill in the text ---------- */
document.getElementById("eyebrow").textContent = CARD.eyebrow;
document.getElementById("headline").textContent = CARD.headline;
document.getElementById("recipient").textContent = CARD.recipient;
document.getElementById("message-text").textContent = CARD.message;
document.getElementById("signature").textContent = CARD.signature;

/* ---------- IoT challenge: simulated live sensors ----------
   Each reading updates every 2 seconds, like data arriving from a device. */
const SENSORS = [
  { label: "🌡️ Room temp", unit: "°C", base: 21, range: 2, digits: 1 },
  { label: "💧 Humidity", unit: "%", base: 40, range: 8, digits: 0 },
  { label: "💡 LEDs on", unit: "", base: 12, range: 0, digits: 0 },
];
const sensorItems = SENSORS.map((sn) => {
  const li = document.createElement("li");
  li.className = "sensor";
  return li;
});
function updateSensors() {
  SENSORS.forEach((sn, i) => {
    const v = sn.base + (Math.random() * 2 - 1) * sn.range;
    sensorItems[i].textContent = `${sn.label}: ${v.toFixed(sn.digits)}${sn.unit}`;
  });
}
updateSensors();
setInterval(updateSensors, 2000);
const statsList = document.getElementById("stats");
CARD.stats.forEach((s) => {
  const li = document.createElement("li");
  li.textContent = s;
  statsList.appendChild(li);
});
sensorItems.forEach((li) => statsList.appendChild(li));

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let paused = reduceMotion;

/* ---------- String lights ---------- */
const lights = document.querySelector(".lights");
const bulbCount = Math.max(8, Math.floor(window.innerWidth / 48));
for (let i = 0; i < bulbCount; i++) {
  const li = document.createElement("li");
  li.style.setProperty("--bulb", CARD.lightColors[i % CARD.lightColors.length]);
  li.style.setProperty("--delay", `${(i % 5) * 0.3}s`);
  lights.appendChild(li);
}

/* ---------- Contribution-graph squares ---------- */
const contrib = document.getElementById("contrib");
const columns = Math.min(52, Math.floor(window.innerWidth / 18));
const squares = [];
for (let i = 0; i < columns * 4; i++) {
  const sq = document.createElement("span");
  contrib.appendChild(sq);
  squares.push(sq);
}
function lightRandomSquare() {
  if (paused) return;
  const sq = squares[Math.floor(Math.random() * squares.length)];
  sq.style.backgroundColor =
    CARD.contribColors[Math.floor(Math.random() * CARD.contribColors.length)];
  setTimeout(() => (sq.style.backgroundColor = ""), 2500);
}
setInterval(lightRandomSquare, 120);

/* ---------- Falling snow ---------- */
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");
let flakes = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
function makeFlake(startAtTop) {
  return {
    x: Math.random() * canvas.width,
    y: startAtTop ? -10 : Math.random() * canvas.height,
    r: Math.random() * 2.5 + 0.8,
    speed: Math.random() * 0.8 + 0.4,
    drift: Math.random() * 0.6 - 0.3,
  };
}
resize();
window.addEventListener("resize", resize);
flakes = Array.from({ length: CARD.snowflakes }, () => makeFlake(false));

/* Confetti pieces share the same canvas as snow */
let confetti = [];
function burstConfetti(x, y) {
  const colors = [...CARD.lightColors, "#ffffff"];
  for (let i = 0; i < 140; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 7 + 2;
    confetti.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      size: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI,
      spin: Math.random() * 0.3 - 0.15,
      life: 160,
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  for (const f of flakes) {
    if (!paused) {
      f.y += f.speed;
      f.x += f.drift + Math.sin(f.y / 40) * 0.3;
      if (f.y > canvas.height + 5) Object.assign(f, makeFlake(true));
    }
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const c of confetti) {
    if (!paused) {
      c.vy += 0.18;
      c.x += c.vx;
      c.y += c.vy;
      c.vx *= 0.99;
      c.rot += c.spin;
      c.life--;
    }
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    ctx.fillStyle = c.color;
    ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
    ctx.restore();
  }
  confetti = confetti.filter((c) => c.life > 0);

  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);

/* ---------- Gift interaction ---------- */
const gift = document.getElementById("gift");
const message = document.getElementById("message");
gift.addEventListener("click", () => {
  if (gift.classList.contains("open")) return;
  gift.classList.add("open");
  gift.setAttribute("aria-expanded", "true");
  message.hidden = false;
  if (CARD.confettiOnOpen && !paused) {
    const rect = gift.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 3);
  }
});

/* ---------- Pause / play animations ---------- */
const toggle = document.getElementById("motion-toggle");
function applyPaused() {
  document.body.classList.toggle("paused", paused);
  toggle.textContent = paused ? "Play animations" : "Pause animations";
  toggle.setAttribute("aria-pressed", String(paused));
}
toggle.addEventListener("click", () => {
  paused = !paused;
  applyPaused();
});
applyPaused();

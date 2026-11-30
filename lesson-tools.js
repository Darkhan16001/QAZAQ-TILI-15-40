"use strict";

const canvas = document.getElementById("interactiveBoard");
const context = canvas.getContext("2d");

const STORAGE = "darkhan_tools_" + location.pathname;

let drawing = false;
let tool = "pen";
let color = "#111111";
let size = 4;

function resizeBoard() {
  const old = document.createElement("canvas");
  old.width = canvas.width;
  old.height = canvas.height;

  if (canvas.width && canvas.height) {
    old.getContext("2d").drawImage(canvas, 0, 0);
  }

  canvas.width = Math.max(400, canvas.clientWidth * devicePixelRatio);
  canvas.height = Math.max(250, canvas.clientHeight * devicePixelRatio);

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);

  if (old.width && old.height) {
    context.drawImage(old, 0, 0, canvas.width, canvas.height);
  }
}

resizeBoard();

function position(event) {
  const rect = canvas.getBoundingClientRect();

  return {
    x: (event.clientX - rect.left) * canvas.width / rect.width,
    y: (event.clientY - rect.top) * canvas.height / rect.height
  };
}

canvas.addEventListener("pointerdown", event => {
  drawing = true;
  canvas.setPointerCapture(event.pointerId);

  const p = position(event);

  context.beginPath();
  context.moveTo(p.x, p.y);

  context.lineWidth = size * devicePixelRatio;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.strokeStyle = tool === "eraser" ? "#ffffff" : color;

  context.lineTo(p.x + 0.01, p.y + 0.01);
  context.stroke();
});

canvas.addEventListener("pointermove", event => {
  if (!drawing) return;

  const p = position(event);

  context.lineTo(p.x, p.y);
  context.stroke();
});

canvas.addEventListener("pointerup", () => drawing = false);
canvas.addEventListener("pointercancel", () => drawing = false);

document.getElementById("pen").onclick = () => tool = "pen";
document.getElementById("eraser").onclick = () => tool = "eraser";

document.getElementById("boardColor").oninput = event => {
  color = event.target.value;
  tool = "pen";
};

document.getElementById("boardSize").oninput = event => {
  size = Number(event.target.value);
};

document.getElementById("clearBoard").onclick = () => {
  if (!confirm("Тақтаны толық тазалаймыз ба?")) return;

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
};

document.getElementById("saveBoard").onclick = () => {
  const link = document.createElement("a");
  link.download = "QAZAQ_TILI_TAQTA.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
};

// 80 минуттық таймер
let startedAt = null;
let accumulated = 0;
let interval = null;

function showTime() {
  const elapsed = accumulated +
    (startedAt ? Date.now() - startedAt : 0);

  const remaining = Math.max(0, 4800000 - elapsed);
  const total = Math.ceil(remaining / 1000);

  const minutes = Math.floor(total / 60);
  const seconds = total % 60;

  document.getElementById("timer").textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
}

document.getElementById("startTimer").onclick = () => {
  if (startedAt) return;
  startedAt = Date.now();
  clearInterval(interval);
  interval = setInterval(showTime, 1000);
  showTime();
};

document.getElementById("pauseTimer").onclick = () => {
  if (!startedAt) return;
  accumulated += Date.now() - startedAt;
  startedAt = null;
  clearInterval(interval);
  showTime();
};

document.getElementById("resetTimer").onclick = () => {
  startedAt = null;
  accumulated = 0;
  clearInterval(interval);
  showTime();
};

showTime();

// 3 команданың ұпайлары
const teams = [
  { name: "Кино тарихшылары", students: 9 },
  { name: "Емле шеберлері", students: 8 },
  { name: "Тасымал білгірлері", students: 8 }
];

let scores = [0, 0, 0];

try {
  const stored = JSON.parse(localStorage.getItem(STORAGE));
  if (Array.isArray(stored) && stored.length === 3 &&
      stored.every(n => Number.isInteger(n) && n >= 0)) {
    scores = stored;
  }
} catch (error) {
  console.warn("Ұпайларды оқу қатесі", error);
}

function saveScores() {
  localStorage.setItem(STORAGE, JSON.stringify(scores));
}

function renderScores() {
  document.getElementById("teamScores").innerHTML =
    teams.map((team, index) => `
      <div class="team">
        <h3>${index + 1}-команда</h3>
        <p>${team.name}</p>
        <p>${team.students} оқушы</p>
        <div class="points">${scores[index]}</div>
        <div class="row" style="justify-content:center">
          <button data-score="${index}" data-delta="1">+1</button>
          <button data-score="${index}" data-delta="2">+2</button>
          <button data-score="${index}" data-delta="3">+3</button>
          <button data-score="${index}" data-delta="-1">-1</button>
        </div>
      </div>
    `).join("");

  document.querySelectorAll("[data-score]").forEach(button => {
    button.addEventListener("click", () => {
      const team = Number(button.dataset.score);
      const delta = Number(button.dataset.delta);

      scores[team] = Math.max(0, scores[team] + delta);
      saveScores();
      renderScores();
    });
  });
}

renderScores();

document.getElementById("resetScores").onclick = () => {
  if (!confirm("Барлық команда ұпайын тазалаймыз ба?")) return;
  scores = [0, 0, 0];
  saveScores();
  renderScores();
};

document.getElementById("showWinner").onclick = () => {
  const highest = Math.max(...scores);
  const winners = teams.filter((team, i) => scores[i] === highest);

  document.getElementById("winner").textContent =
    winners.length === 1
      ? "🏆 Жеңімпаз: " + winners[0].name + " — " + highest + " ұпай"
      : "🤝 Ұпайлар тең: " +
        winners.map(team => team.name).join(", ");
};
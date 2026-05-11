const birthday = new Date("2026-05-18T00:00:00+05:30").getTime();
const countdownTitle = document.querySelector("#countdownTitle");
const daysEl = document.querySelector("#days");
const hoursEl = document.querySelector("#hours");
const minutesEl = document.querySelector("#minutes");
const secondsEl = document.querySelector("#seconds");
const canvas = document.querySelector("#confettiCanvas");
const ctx = canvas.getContext("2d");
const surpriseCover = document.querySelector("#surpriseCover");
const birthdayPage = document.querySelector("#birthdayPage");
const openSurpriseButton = document.querySelector("#openSurprise");
const colors = ["#ef6f8f", "#ff8d73", "#ffd166", "#6bd6c4", "#78a8ff"];
let confetti = [];

document.querySelectorAll(".memory-card img").forEach((image, index) => {
  const setPlaceholder = () => {
    const label = encodeURIComponent(`Add photo ${index + 1}`);
    image.src =
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%23ffe8ef'/%3E%3Cstop offset='.55' stop-color='%23fff7ec'/%3E%3Cstop offset='1' stop-color='%23edf8ff'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='1000' fill='url(%23g)'/%3E%3Ccircle cx='400' cy='355' r='108' fill='%23ffffff' opacity='.76'/%3E%3Cpath d='M220 720c46-126 132-190 180-190s134 64 180 190' fill='%23ffffff' opacity='.76'/%3E%3Ctext x='400' y='845' text-anchor='middle' font-family='Arial,sans-serif' font-size='56' font-weight='700' fill='%238d3152'%3E${label}%3C/text%3E%3C/svg%3E`;
  };

  image.addEventListener("error", setPlaceholder);

  if (image.complete && image.naturalWidth === 0) {
    setPlaceholder();
  }
});

function updateCountdown() {
  const distance = birthday - Date.now();

  if (distance <= 0) {
    countdownTitle.textContent = "Today is her birthday";
    daysEl.textContent = "0";
    hoursEl.textContent = "0";
    minutesEl.textContent = "0";
    secondsEl.textContent = "0";
    return;
  }

  const seconds = Math.floor(distance / 1000);
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  daysEl.textContent = days;
  hoursEl.textContent = hours;
  minutesEl.textContent = minutes;
  secondsEl.textContent = remainingSeconds;
}

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function makeConfettiPiece() {
  return {
    x: Math.random() * window.innerWidth,
    y: -20,
    size: Math.random() * 8 + 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    speed: Math.random() * 3 + 2,
    drift: Math.random() * 2 - 1,
  };
}

function burstConfetti(amount = 140) {
  confetti = Array.from({ length: amount }, makeConfettiPiece);
}

function drawConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  confetti = confetti.filter((piece) => piece.y < window.innerHeight + 30);
  confetti.forEach((piece) => {
    piece.y += piece.speed;
    piece.x += piece.drift;
    piece.rotation += 5;

    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate((piece.rotation * Math.PI) / 180);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.55);
    ctx.restore();
  });

  requestAnimationFrame(drawConfetti);
}

openSurpriseButton.addEventListener("click", () => {
  surpriseCover.classList.add("is-opened");
  birthdayPage.classList.remove("is-hidden");
  birthdayPage.classList.add("is-visible");
  document.body.classList.add("surprise-open");
  window.scrollTo({ top: 0, behavior: "smooth" });
  burstConfetti(240);
});

document.querySelector("#celebrateButton").addEventListener("click", () => {
  burstConfetti();
});

document.querySelector(".sparkle-button").addEventListener("click", () => {
  burstConfetti(220);
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
updateCountdown();
setInterval(updateCountdown, 1000);
drawConfetti();

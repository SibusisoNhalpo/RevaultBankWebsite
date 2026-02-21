// === Show Join Form ===
function showJoinForm() {
  const form = document.getElementById("joinForm");
  form.classList.toggle("hidden");
  form.scrollIntoView({ behavior: "smooth" });
}

// === Smooth Scroll for Nav Links ===
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// === Background Floating Particles ===
const bgCanvas = document.getElementById("particleCanvas");
const bgCtx = bgCanvas.getContext("2d");
let bgParticles = [];

function resizeBgCanvas() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeBgCanvas);
resizeBgCanvas();

for (let i = 0; i < 80; i++) {
  bgParticles.push({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    r: Math.random() * 2,
    d: Math.random() * 2
  });
}

function drawBgParticles() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  bgCtx.fillStyle = "rgba(106, 17, 203, 0.8)";
  bgCtx.beginPath();
  bgParticles.forEach(p => {
    bgCtx.moveTo(p.x, p.y);
    bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
  });
  bgCtx.fill();
  moveBgParticles();
}

function moveBgParticles() {
  bgParticles.forEach(p => {
    p.y += Math.sin(p.d) + 1;
    if (p.y > bgCanvas.height) {
      p.y = 0;
      p.x = Math.random() * bgCanvas.width;
    }
  });
}

setInterval(drawBgParticles, 30);

// === Scroll Progress Bar ===
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  document.getElementById("progress-bar").style.width = scrollPercent + "%";
});

// === Futuristic Cursor ===
const cursor = document.querySelector(".cursor");
const cursorTrail = document.querySelector(".cursor-trail");

document.addEventListener("mousemove", e => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
  cursorTrail.style.left = `${e.clientX}px`;
  cursorTrail.style.top = `${e.clientY}px`;
});

document.addEventListener("mousedown", () => {
  cursor.style.transform = "translate(-50%, -50%) scale(1.5)";
});
document.addEventListener("mouseup", () => {
  cursor.style.transform = "translate(-50%, -50%) scale(1)";
});

// === Cursor Particle Sparks ===
const cursorCanvas = document.getElementById("cursorParticles");
const cursorCtx = cursorCanvas.getContext("2d");
let cursorParticles = [];

function resizeCursorCanvas() {
  cursorCanvas.width = window.innerWidth;
  cursorCanvas.height = window.innerHeight;
}
resizeCursorCanvas();
window.addEventListener("resize", resizeCursorCanvas);

document.addEventListener("mousemove", e => {
  for (let i = 0; i < 4; i++) {
    cursorParticles.push({
      x: e.clientX,
      y: e.clientY,
      size: Math.random() * 4 + 1,
      color: `hsl(${260 + Math.random() * 40}, 100%, 70%)`,
      speedX: (Math.random() - 0.5) * 2,
      speedY: (Math.random() - 0.5) * 2,
      life: 1
    });
  }
});

function animateCursorParticles() {
  cursorCtx.clearRect(0, 0, cursorCanvas.width, cursorCanvas.height);
  cursorParticles.forEach((p, i) => {
    p.x += p.speedX;
    p.y += p.speedY;
    p.life -= 0.02;
    p.size *= 0.96;

    cursorCtx.globalAlpha = p.life;
    cursorCtx.fillStyle = p.color;
    cursorCtx.beginPath();
    cursorCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    cursorCtx.fill();

    if (p.life <= 0) cursorParticles.splice(i, 1);
  });
  requestAnimationFrame(animateCursorParticles);
}
animateCursorParticles();

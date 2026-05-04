const recipientNameInput = document.getElementById('recipientName');
const messageInput = document.getElementById('customMessage');
const themeSelect = document.getElementById('themeSelect');
const copyButton = document.getElementById('copyButton');
const toggleConfettiButton = document.getElementById('toggleConfetti');
const addWishButton = document.getElementById('addWishButton');
const wishList = document.getElementById('wishList');
const audioToggle = document.getElementById('audioToggle');
const audioElement = document.getElementById('backgroundAudio');
const recipientNameDisplay = document.getElementById('recipientNameDisplay');
const messagePreview = document.getElementById('messagePreview');
const birthdayDateDisplay = document.getElementById('birthdayDateDisplay');
const startButton = document.getElementById('startButton');
const confettiCanvas = document.getElementById('confettiCanvas');
const confettiContext = confettiCanvas.getContext('2d');

let confettiParticles = [];
let confettiRunning = true;
const confettiColors = ['#ff76c6', '#ffe280', '#4cc3ff', '#d963ff', '#87ffcb'];
const totalConfetti = 120;

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = confettiCanvas.parentElement.offsetHeight;
}

function createParticle() {
  return {
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height - confettiCanvas.height,
    size: Math.random() * 8 + 6,
    tilt: Math.random() * 10 - 10,
    velocityX: Math.random() * 1.5 - 0.75,
    velocityY: Math.random() * 2 + 1.5,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
    tiltAngleIncrement: Math.random() * 0.07 + 0.05,
    tiltAngle: 0,
  };
}

function initConfetti() {
  confettiParticles = Array.from({ length: totalConfetti }, createParticle);
}

function drawConfetti() {
  confettiContext.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  if (!confettiRunning) {
    return;
  }

  confettiParticles.forEach((particle) => {
    particle.tiltAngle += particle.tiltAngleIncrement;
    particle.x += particle.velocityX;
    particle.y += particle.velocityY;
    particle.tilt = Math.sin(particle.tiltAngle) * 12;

    confettiContext.fillStyle = particle.color;
    confettiContext.beginPath();
    confettiContext.ellipse(
      particle.x,
      particle.y,
      particle.size * 0.65,
      particle.size,
      particle.tiltAngle,
      0,
      Math.PI * 2
    );
    confettiContext.fill();

    if (particle.y > confettiCanvas.height + 20 || particle.x < -30 || particle.x > confettiCanvas.width + 30) {
      Object.assign(particle, createParticle());
      particle.y = -20;
    }
  });

  requestAnimationFrame(drawConfetti);
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
}

function updateCard() {
  const name = recipientNameInput.value.trim() || 'Friend';
  const message = messageInput.value.trim() || 'Wishing you a joyful celebration filled with love and sparkle.';

  recipientNameDisplay.textContent = `Dear ${name},`;
  messagePreview.textContent = message;
  birthdayDateDisplay.textContent = `A special wish just for ${name}`;
}

function copyShareText() {
  const name = recipientNameInput.value.trim() || 'Friend';
  const message = messageInput.value.trim() || 'Wishing you a joyful celebration filled with love and sparkle.';
  const textToCopy = `Happy Birthday ${name}!\n\n${message}\n\nOpen the birthday page to celebrate together.`;

  navigator.clipboard.writeText(textToCopy)
    .then(() => {
      copyButton.textContent = 'Copied!';
      setTimeout(() => {
        copyButton.textContent = 'Copy share link';
      }, 1800);
    })
    .catch(() => {
      window.alert('Copy failed. Please select the message and copy it manually.');
    });
}

function toggleConfetti() {
  confettiRunning = !confettiRunning;
  toggleConfettiButton.textContent = confettiRunning ? 'Pause confetti' : 'Play confetti';

  if (confettiRunning) {
    drawConfetti();
  } else {
    confettiContext.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

function addWish() {
  const wishText = window.prompt('Add a birthday wish:');
  if (!wishText) {
    return;
  }

  const newItem = document.createElement('li');
  newItem.textContent = wishText.trim();
  wishList.prepend(newItem);
}

function toggleAudio() {
  if (audioElement.paused) {
    audioElement.play()
      .then(() => {
        audioToggle.textContent = 'Pause music';
      })
      .catch(() => {
        audioToggle.textContent = 'Audio file missing';
      });
  } else {
    audioElement.pause();
    audioToggle.textContent = 'Play music';
  }
}

function handleAudioStatus() {
  audioElement.addEventListener('error', () => {
    audioToggle.textContent = 'No audio file loaded';
    audioToggle.disabled = true;
  });
}

document.getElementById('customForm').addEventListener('submit', (event) => {
  event.preventDefault();
  updateCard();
});

startButton.addEventListener('click', () => {
  document.getElementById('customForm').scrollIntoView({ behavior: 'smooth' });
});

toggleConfettiButton.addEventListener('click', toggleConfetti);
copyButton.addEventListener('click', copyShareText);
addWishButton.addEventListener('click', addWish);
audioToggle.addEventListener('click', toggleAudio);
themeSelect.addEventListener('change', (event) => applyTheme(event.target.value));

window.addEventListener('resize', () => {
  resizeCanvas();
});

window.addEventListener('DOMContentLoaded', () => {
  resizeCanvas();
  initConfetti();
  applyTheme(themeSelect.value);
  updateCard();
  drawConfetti();
  handleAudioStatus();
});

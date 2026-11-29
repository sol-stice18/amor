const openLetterBtn = document.getElementById('openLetterBtn');
const letter = document.getElementById('letter');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const answerText = document.getElementById('answerText');
const heartsContainer = document.getElementById('heartsContainer');

openLetterBtn.addEventListener('click', () => {
  letter.classList.remove('hidden');
  openLetterBtn.classList.add('hidden');
});

function moveNoButton() {
  const x = Math.floor(Math.random() * 180) - 90;
  const y = Math.floor(Math.random() * 100) - 50;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveNoButton();
});

function spawnHearts() {
  const icons = ['❤️', '💖', '💕', '💘', '💗'];
  for (let i = 0; i < 25; i++) {
    setTimeout(() => {
      const heart = document.createElement('span');
      heart.classList.add('heart');
      heart.textContent = icons[Math.floor(Math.random() * icons.length)];
      heart.style.left = Math.random() * 100 + 'vw';
      heartsContainer.appendChild(heart);
      setTimeout(() => heart.remove(), 3000);
    }, i * 100);
  }
}

yesBtn.addEventListener('click', () => {
  answerText.classList.remove('hidden');
  noBtn.classList.add('hidden');
  spawnHearts();
});
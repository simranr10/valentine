let flippedCount = 0;

function flipPage(btn) {
  const page = btn.parentElement;
  page.classList.add("flipped");
  flippedCount++;

  playSound();

  if (flippedCount === document.querySelectorAll('.page').length - 1) {
    setTimeout(showSurprise, 7000);
  }
}

function playSound() {
  const audio = new Audio("../sounds/page-flip.mp3");
  audio.volume = 0.15;
  audio.play();
}

function showSurprise() {
  document.querySelector('.surprise').classList.add('show');
}


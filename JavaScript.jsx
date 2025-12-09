let currentSlide = 0;
const totalSlides = 3;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator-dot');

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === index) {
      slide.classList.add('active');
    }
  });

  indicators.forEach((dot, i) => {
    dot.classList.remove('active');
    if (i === index) {
      dot.classList.add('active');
    }
  });

  currentSlide = index;
}

function nextSlide() {
  const next = (currentSlide + 1) % totalSlides;
  showSlide(next);
}

function prevSlide() {
  const prev = (currentSlide - 1 + totalSlides) % totalSlides;
  showSlide(prev);
}

document.getElementById('nextBtn').addEventListener('click', nextSlide);
document.getElementById('prevBtn').addEventListener('click', prevSlide);

indicators.forEach((dot, index) => {
  dot.addEventListener('click', () => showSlide(index));
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') prevSlide();
  if (e.key === 'ArrowRight') nextSlide();
});

// Auto-advance carousel every 5 seconds
let autoPlayInterval = setInterval(nextSlide, 5000);

// Pause auto-play on hover
document.querySelector('.carousel-wrapper').addEventListener('mouseenter', () => {
  clearInterval(autoPlayInterval);
});

document.querySelector('.carousel-wrapper').addEventListener('mouseleave', () => {
  autoPlayInterval = setInterval(nextSlide, 5000);
});
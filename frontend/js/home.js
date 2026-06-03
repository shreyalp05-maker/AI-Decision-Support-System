/* Home Page JavaScript */

// ===== THEME TOGGLE (handled globally by app.js) =====

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll('.stat-card, .feature-card, .step-body, .testimonial-card, .pt-card, .cta-inner');
reveals.forEach((el, i) => {
  el.classList.add('reveal');
  if (i % 3 === 1) el.classList.add('reveal-delay-1');
  if (i % 3 === 2) el.classList.add('reveal-delay-2');
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// ===== ACTIVE NAV LINK (handled globally by app.js) =====

// ===== ANIMATED STAT COUNTERS =====
function animateCounter(el, target, suffix) {
  let start = 0; const dur = 2000; const step = 16;
  const inc = target / (dur / step);
  const timer = setInterval(() => {
    start += inc;
    if (start >= target) { el.textContent = target.toLocaleString() + suffix; clearInterval(timer); }
    else el.textContent = Math.floor(start).toLocaleString() + suffix;
  }, step);
}

const statsObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = document.getElementById('stat-farmers');
      if (el) animateCounter(el, 1200, '+');
      statsObs.disconnect();
    }
  });
}, { threshold: 0.5 });
const statSection = document.querySelector('.stats-section');
if (statSection) statsObs.observe(statSection);

// ===== STICKY HEADER SHADOW =====
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
  if (header) {
    if (window.scrollY > 10) header.style.boxShadow = 'var(--shadow-lg)';
    else header.style.boxShadow = 'none';
  }
});

// ===== MOBILE MENU (handled globally by app.js) =====

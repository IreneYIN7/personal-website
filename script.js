// =========================================================
// Personal Website — script.js
// =========================================================

// --- Navbar scroll effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// --- Mobile menu toggle ---
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// --- Typed title effect ---
const titles = [
  'Machine Learning Engineer',
  'AI Enthusiast',
  'Deep Learning Explorer',
  'Building Intelligent Systems',
];

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typedTitle');

function type() {
  const current = titles[titleIndex];

  if (isDeleting) {
    typedEl.innerHTML = current.slice(0, charIndex - 1) + '<span class="cursor"></span>';
    charIndex--;
  } else {
    typedEl.innerHTML = current.slice(0, charIndex + 1) + '<span class="cursor"></span>';
    charIndex++;
  }

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    delay = 400;
  }

  setTimeout(type, delay);
}

type();

// --- Intersection Observer for fade-in ---
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

// Add fade-in class to sections and cards
document.querySelectorAll(
  '#about .container > *, #resume .container > *, #portfolio .container > *, #contact .container > *, .project-card, .timeline-item'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// --- Footer year ---
document.getElementById('year').textContent = new Date().getFullYear();

// --- Contact form (frontend only — add backend/service to handle sends) ---
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'Sent! ✓';
  btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Message';
    btn.style.background = '';
    btn.disabled = false;
    contactForm.reset();
  }, 3000);
});

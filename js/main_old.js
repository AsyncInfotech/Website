/* ============================================
   ASYNC INFOTECH — Main JS
   Animations + Interactions + SEO helpers
============================================ */

// ── Navbar scroll effect ──────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── Hamburger menu ────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(l =>
  l.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  })
);

// Close menu on outside click
document.addEventListener('click', e => {
  if (navLinks.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !hamburger.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  }
});

// ── Contact form → WhatsApp ───────────────
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  const name    = e.target.querySelector('input[type="text"]').value;
  const phone   = e.target.querySelector('input[type="tel"]').value;
  const message = e.target.querySelector('textarea').value;
  const service = e.target.querySelector('select').value;
  const text = encodeURIComponent(
    `Hello Async Infotech!\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nMessage: ${message}`
  );
  window.open(`https://wa.me/919432140363?text=${text}`, '_blank');
});

// ── Scroll Reveal ─────────────────────────
const revealEls = document.querySelectorAll(
  '.service-card, .port-card, .pf-card, .price-card, ' +
  '.val-card, .number-card, .addon-card, .faq-item, ' +
  '.service-detail-card, .why-item, .value-item, ' +
  '.contact-item, .process-step, .pf-details, .about-right'
);

revealEls.forEach((el, i) => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(32px)';
  el.style.transition = `opacity 0.6s ease ${(i % 4) * 0.1}s, transform 0.6s ease ${(i % 4) * 0.1}s, border-color 0.3s ease`;
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ── Section title fade-in ─────────────────
document.querySelectorAll('.section-title, .section-tag, .page-hero h1, .page-hero p').forEach((el, i) => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(20px)';
  el.style.transition = `opacity 0.7s ease ${i * 0.08}s, transform 0.7s ease ${i * 0.08}s`;
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      el.style.opacity   = '1';
      el.style.transform = 'translateY(0)';
    }
  }, { threshold: 0.2 }).observe(el);
});

// ── Animated counters ─────────────────────
function animateCounter(el, target, duration = 1800) {
  const num    = parseFloat(target.replace(/[^0-9.]/g, ''));
  const suffix = target.replace(/[0-9.]/g, '');
  let start    = null;
  function step(ts) {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * num) + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target, entry.target.textContent.trim());
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num, .big-num').forEach(el => counterObserver.observe(el));

// ── Parallax on hero bg ───────────────────
const heroBgImg = document.querySelector('.hero-bg-img');
if (heroBgImg) {
  window.addEventListener('scroll', () => {
    heroBgImg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }, { passive: true });
}

// ── Cursor glow ───────────────────────────
const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
document.body.appendChild(cursorGlow);

let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;
document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
(function animateCursor() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;
  cursorGlow.style.left = glowX + 'px';
  cursorGlow.style.top  = glowY + 'px';
  requestAnimationFrame(animateCursor);
})();

// ── Card tilt on hover ────────────────────
document.querySelectorAll('.service-card, .price-card, .port-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * -5;
    const ry = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) *  5;
    card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// ── Scroll progress bar ───────────────────
const progressBar = document.createElement('div');
progressBar.className = 'page-progress';
document.body.prepend(progressBar);
window.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  progressBar.style.width = pct + '%';
}, { passive: true });

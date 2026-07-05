// ---------- mobile nav toggle ----------
const navToggle = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');
navToggle.addEventListener('click', () => {
  siteNav.classList.toggle('open');
});
siteNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => siteNav.classList.remove('open'));
});

// ---------- header shrink on scroll ----------
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ---------- scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// ---------- ember / smoke particles ----------
const canvas = document.getElementById('embers');
const ctx = canvas.getContext('2d');
let particles = [];
let w, h;

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize, { passive: true });
resize();

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const PARTICLE_COUNT = reducedMotion ? 0 : (w < 640 ? 18 : 34);

function makeParticle() {
  return {
    x: Math.random() * w,
    y: h + Math.random() * 100,
    r: Math.random() * 1.8 + 0.6,
    speed: Math.random() * 0.6 + 0.25,
    drift: (Math.random() - 0.5) * 0.4,
    life: Math.random() * 1,
    flicker: Math.random() * 0.02 + 0.01,
    hueShift: Math.random()
  };
}

for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(makeParticle());

function draw() {
  ctx.clearRect(0, 0, w, h);
  particles.forEach(p => {
    p.y -= p.speed;
    p.x += Math.sin(p.y * 0.01) * p.drift;
    p.life += p.flicker;

    if (p.y < -20) {
      Object.assign(p, makeParticle(), { y: h + 20 });
    }

    const alpha = 0.35 + Math.sin(p.life) * 0.25;
    const color = p.hueShift > 0.5
      ? `rgba(199,154,75,${Math.max(alpha, 0)})`
      : `rgba(138,58,46,${Math.max(alpha * 0.8, 0)})`;

    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 6;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(draw);
}
if (!reducedMotion) draw();

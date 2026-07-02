/* =========================================================
   GULLY RASOI — ANIMATION ENGINE
========================================================= */

/* ---------- Preloader ---------- */
function runPreloader(){
  const bar = document.getElementById('preloaderProgress');
  const pre = document.getElementById('preloader');
  let progress = 0;
  const tick = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100){
      progress = 100;
      clearInterval(tick);
      setTimeout(() => {
        pre.classList.add('done');
        document.body.style.overflow = '';
        initHeroReveal();
      }, 350);
    }
    bar.style.width = progress + '%';
  }, 180);
  document.body.style.overflow = 'hidden';
}

/* ---------- Hero character-by-character reveal ---------- */
function initHeroReveal(){
  const el = document.getElementById('heroTitle');
  const text = 'Gully Rasoi';
  el.innerHTML = '';
  [...text].forEach((ch, i) => {
    const span = document.createElement('span');
    span.className = 'char';
    span.style.animationDelay = (i * 0.045) + 's';
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    el.appendChild(span);
  });
  document.querySelectorAll('.hero .reveal-up').forEach(node => {
    setTimeout(() => node.classList.add('reveal-in'), 500 + (parseInt(node.dataset.delay || 0) * 220));
  });
}

/* ---------- Ember / floating-spice particle canvas ---------- */
function initEmberCanvas(canvasId, density){
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  function resize(){
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }

  function makeParticle(){
    return {
      x: Math.random() * w,
      y: h + Math.random() * 100,
      r: Math.random() * 2.2 + 0.6,
      speed: Math.random() * 0.6 + 0.25,
      drift: (Math.random() - 0.5) * 0.6,
      alpha: Math.random() * 0.5 + 0.2,
      hue: Math.random() > 0.5 ? '212,175,55' : '255,153,51',
      flicker: Math.random() * 0.02 + 0.005
    };
  }

  function init(){
    resize();
    const count = Math.max(18, Math.floor((w * h) / (density || 16000)));
    particles = Array.from({ length: count }, makeParticle);
  }

  function step(){
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.y -= p.speed;
      p.x += Math.sin(p.y * 0.01) * p.drift;
      p.alpha += (Math.random() - 0.5) * p.flicker;
      p.alpha = Math.max(0.05, Math.min(0.75, p.alpha));
      if (p.y < -10){
        p.y = h + 10;
        p.x = Math.random() * w;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue},${p.alpha})`;
      ctx.shadowBlur = 6;
      ctx.shadowColor = `rgba(${p.hue},.8)`;
      ctx.fill();
    });
    requestAnimationFrame(step);
  }

  window.addEventListener('resize', () => { resize(); });
  init();
  requestAnimationFrame(step);
}

/* ---------- Scroll reveal via IntersectionObserver ---------- */
function initScrollReveal(){
  const targets = document.querySelectorAll('.reveal-up:not(.hero .reveal-up), .reveal-zoom');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('reveal-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  targets.forEach(t => io.observe(t));
}

/* ---------- Navbar: blur on scroll + progress bar + active link ---------- */
function initNavScroll(){
  const nav = document.getElementById('navbar');
  const progress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');

  function onScroll(){
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 60);
    backToTop.classList.toggle('show', y > 700);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (docHeight > 0 ? (y / docHeight) * 100 : 0) + '%';

    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 140;
      if (y >= top) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Mobile nav toggle ---------- */
function initMobileNav(){
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

/* ---------- Ripple effect ---------- */
function initRipple(){
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.ripple');
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement('span');
    ripple.className = 'ripple-el';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
}

/* ---------- Back to top ---------- */
function initBackToTop(){
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- Floating decorative spices in hero ---------- */
function initFloatingSpices(){
  const hero = document.querySelector('.hero-content');
  const spices = ['🌶️', '🫙', '🌿', '⭐', '🪔'];
  spices.forEach((spice, i) => {
    const span = document.createElement('span');
    span.className = 'floating-spice';
    span.textContent = spice;
    span.style.left = (8 + i * 20) + '%';
    span.style.top = (10 + (i % 2) * 60) + '%';
    span.style.animationDelay = (i * 1.1) + 's';
    span.style.animationDuration = (7 + i) + 's';
    document.querySelector('.hero').appendChild(span);
  });
}

/* ---------- Animated counters ---------- */
function initCounters(){
  const counters = document.querySelectorAll('.counter-num');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1600;
      const start = performance.now();
      function frame(now){
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target).toLocaleString('en-IN') + suffix;
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = target.toLocaleString('en-IN') + suffix;
      }
      requestAnimationFrame(frame);
      io.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => io.observe(c));
}
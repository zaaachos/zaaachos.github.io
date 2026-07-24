/* ============================================
   GIORGOS ZACHARIADIS — Portfolio Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── THEME ── */
  const body = document.body;
  const themeBtn = document.getElementById('themeToggle');
  const stored = localStorage.getItem('gz-theme') || 'dark';
  if (stored === 'light') body.classList.add('light');

  themeBtn.addEventListener('click', () => {
    body.classList.toggle('light');
    localStorage.setItem('gz-theme', body.classList.contains('light') ? 'light' : 'dark');
  });

  /* ── PROGRESS BAR ── */
  const bar = document.createElement('div');
  bar.className = 'progress-bar';
  const fill = document.createElement('div');
  fill.className = 'progress-fill';
  bar.appendChild(fill);
  document.body.prepend(bar);

  /* ── NAV SCROLL ── */
  const nav = document.querySelector('.nav');
  let lastY = 0;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const doc = document.documentElement;
    const pct = (y / (doc.scrollHeight - doc.clientHeight)) * 100;
    fill.style.width = pct + '%';
    nav.classList.toggle('scrolled', y > 20);
    lastY = y;
  }, { passive: true });

  /* ── SMOOTH SCROLL for nav links ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll(
    '.panel-headline .line, .panel-headline-md .line, .panel-headline-sm, ' +
    '.eyebrow, .panel-sub, .panel-body, .panel-list, ' +
    '.hero-cta, .socials, .stats-row, .exp-item, ' +
    '.proj-card, .cert-item, .skill-col, .edu-block, .pub-block, .contact-actions'
  );

  revealEls.forEach((el, i) => {
    el.setAttribute('data-reveal', '');
    el.style.transitionDelay = (i % 6) * 60 + 'ms';
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  /* ── CUSTOM CURSOR (desktop only) ── */
  if (window.matchMedia('(pointer: fine)').matches) {
    const dot  = document.createElement('div');
    const ring = document.createElement('div');
    dot.className  = 'cursor-dot';
    ring.className = 'cursor-ring';
    document.body.append(dot, ring);

    let rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      dot.style.left  = e.clientX + 'px';
      dot.style.top   = e.clientY + 'px';
      // ring lags behind
      rx += (e.clientX - rx) * 0.12;
      ry += (e.clientY - ry) * 0.12;
    });

    function animRing() {
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animRing);
    }
    animRing();

    // Grow ring on hoverable elements
    document.querySelectorAll('a, button, .proj-card, .cert-item, .exp-item').forEach(el => {
      el.addEventListener('mouseenter', () => {
        ring.style.width  = '56px';
        ring.style.height = '56px';
        ring.style.borderColor = 'rgba(0,212,255,0.7)';
      });
      el.addEventListener('mouseleave', () => {
        ring.style.width  = '32px';
        ring.style.height = '32px';
        ring.style.borderColor = 'rgba(0,212,255,0.4)';
      });
    });
  }

  /* ── PANEL HEADLINE STAGGER ── */
  // Each .line inside a headline gets a delay based on its index
  document.querySelectorAll('.panel-headline, .panel-headline-md').forEach(headline => {
    headline.querySelectorAll('.line').forEach((line, i) => {
      if (line.hasAttribute('data-reveal')) {
        line.style.transitionDelay = i * 80 + 'ms';
      }
    });
  });

});

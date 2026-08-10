document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const nav = document.getElementById('siteNav');
  const themeBtn = document.getElementById('themeToggle');
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  const updateThemeButton = () => {
    if (!themeBtn) return;
    const isDark = body.classList.contains('dark');
    themeBtn.classList.toggle('dark', isDark);
    themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    themeBtn.setAttribute('aria-pressed', String(isDark));
  };

  const storedTheme = localStorage.getItem('gz-theme');
  if (storedTheme === 'dark') {
    body.classList.add('dark');
  }
  updateThemeButton();

  themeBtn?.addEventListener('click', () => {
    body.classList.toggle('dark');
    localStorage.setItem('gz-theme', body.classList.contains('dark') ? 'dark' : 'light');
    updateThemeButton();
  });

  const progress = document.createElement('div');
  progress.className = 'progress';
  const progressFill = document.createElement('span');
  progress.appendChild(progressFill);
  document.body.prepend(progress);

  const onScroll = () => {
    const y = window.scrollY;
    const doc = document.documentElement;
    const total = doc.scrollHeight - doc.clientHeight;
    const pct = total > 0 ? (y / total) * 100 : 0;
    progressFill.style.width = `${pct}%`;
    nav?.classList.toggle('scrolled', y > 12);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      const target = href ? document.querySelector(href) : null;
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      if (navLinks?.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuBtn?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  menuBtn?.addEventListener('click', () => {
    const isOpen = navLinks?.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;

    if (!nav.contains(target) && navLinks?.classList.contains('open')) {
      navLinks.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    }
  });

  const revealEls = document.querySelectorAll('[data-reveal]');
  revealEls.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 6) * 70}ms`;
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -28px 0px' });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('revealed'));
  }
});

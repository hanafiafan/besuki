(function () {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = window.matchMedia('(min-width: 1200px)');
  const header = document.querySelector('header');
  const menu = document.querySelector('.menu');
  const toggle = document.querySelector('.menu-mob');
  const groups = [...menu.children];

  function setSub(group, open) {
    group.classList.toggle('open', open);
    group.querySelector('button').setAttribute('aria-expanded', open);
  }
  function setMenu(open) {
    menu.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    document.querySelectorAll('main, footer, .fab').forEach((el) => { el.inert = open; });
    document.body.style.overflow = open ? 'hidden' : '';
  }

  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('active')));
  wide.addEventListener('change', () => { setMenu(false); groups.forEach((g) => setSub(g, false)); });

  groups.forEach((group) => {
    group.addEventListener('mouseenter', () => { if (wide.matches) setSub(group, true); });
    group.addEventListener('mouseleave', () => { if (wide.matches) setSub(group, false); });
    group.addEventListener('focusout', (e) => { if (wide.matches && !group.contains(e.relatedTarget)) setSub(group, false); });
    group.querySelector('button').addEventListener('click', (e) => {
      // klik mouse di layar lebar: submenu sudah dibuka oleh hover, jangan ditutup
      setSub(group, wide.matches && e.detail > 0 ? true : !group.classList.contains('open'));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = groups.filter((g) => g.classList.contains('open'));
    if (open.length) {
      open.forEach((g) => setSub(g, false));
      open[0].querySelector('button').focus();
    } else if (menu.classList.contains('active')) {
      setMenu(false);
      toggle.focus();
    }
  });

  menu.querySelectorAll('a').forEach((link) => {
    if (link.href !== location.origin + location.pathname) return;
    link.setAttribute('aria-current', 'page');
    link.closest('.menu > li').classList.add('current');
  });

  // tombol yang fiturnya belum aktif
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  let timer;
  document.querySelectorAll('[data-inactive]').forEach((btn) => btn.addEventListener('click', () => {
    toast.textContent = 'Formulir belum aktif. Hubungi kami melalui alamat di halaman ini.';
    clearTimeout(timer);
    timer = setTimeout(() => { toast.textContent = ''; }, 3200);
  }));

  // slider
  const slides = document.querySelectorAll('.slide');
  if (slides.length) {
    const dots = document.querySelectorAll('.dots button');
    const pause = document.querySelector('.slide-pause');
    let current = 0;
    let auto;
    const show = (n) => {
      current = (n + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle('on', i === current);
        slide.setAttribute('aria-hidden', i !== current);
      });
      dots.forEach((dot, i) => (i === current ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current')));
    };
    const setPaused = (paused) => {
      clearInterval(auto);
      if (!paused) auto = setInterval(() => show(current + 1), 5000);
      pause.setAttribute('aria-pressed', paused);
      pause.textContent = paused ? 'Putar slide' : 'Jeda slide';
    };
    dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); setPaused(true); }));
    pause.addEventListener('click', () => setPaused(pause.getAttribute('aria-pressed') !== 'true'));
    setPaused(still);
  }

  document.querySelector('.marquee-pause')?.addEventListener('click', (event) => {
    const button = event.currentTarget;
    const paused = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', paused);
    button.textContent = paused ? 'Jalankan gerakan' : 'Jeda gerakan';
    button.closest('.marquee').classList.toggle('paused', paused);
  });

  const steps = document.querySelectorAll('.steps');
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 10);
    if (still) return;
    steps.forEach((el) => {
      const p = (window.innerHeight * 0.85 - el.getBoundingClientRect().top) / (window.innerHeight * 0.45);
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)));
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (still || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
      const el = entry.target;
      el.style.transitionDelay = i * 90 + 'ms';
      el.classList.add('in');
      observer.unobserve(el);
      // lepas kelas agar hover tidak ikut tertunda
      setTimeout(() => { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; }, 1000 + i * 90);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.about-content, .title, .adv-item, .steps li, .split > *, .latest article, .cta .wrap, .vision, .value, .card, .contact > div').forEach((el) => {
    el.classList.add('rv');
    observer.observe(el);
  });
})();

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

  // slider hero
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

  // formulir maklon: susun pesan lalu buka WhatsApp
  document.querySelector('form[data-whatsapp]')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const lines = [...new FormData(form)].filter(([, value]) => value.trim()).map(([key, value]) => key + ': ' + value.trim());
    window.open('https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent('Halo Besuki, saya ingin bertanya tentang maklon.\n' + lines.join('\n')), '_blank', 'noopener');
  });

  // scroll progress, header state & subtle hero parallax
  const heroBox = document.querySelector('.hero-slider');
  let ticking = false;
  const updateScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.documentElement.style.setProperty('--scroll-p', max > 0 ? Math.min(1, y / max) : 0);
    if (!still && heroBox && y < 800) {
      document.documentElement.style.setProperty('--hero-py', (y * 0.14).toFixed(1) + 'px');
    }
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateScroll);
  }, { passive: true });
  updateScroll();

  // staggered reveal saat scroll
  document.querySelectorAll('[data-reveal-group]').forEach((group) => {
    [...group.children].forEach((child, idx) => {
      child.style.setProperty('--reveal-delay', `${Math.min(idx, 6) * 75}ms`);
    });
  });

  const revealTargets = document.querySelectorAll('[data-reveal], [data-reveal-group]');
  if (revealTargets.length && !still && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // tab proses produksi interaktif
  const craftTabs = [...document.querySelectorAll('[data-craft-tab]')];
  const craftPanels = [...document.querySelectorAll('.craft-panel')];
  if (craftTabs.length && craftPanels.length) {
    const activateCraft = (index) => {
      craftTabs.forEach((tab, i) => {
        const active = i === index;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active);
      });
      craftPanels.forEach((panel, i) => {
        const active = i === index;
        panel.classList.toggle('is-active', active);
        if (active) panel.removeAttribute('hidden');
        else panel.setAttribute('hidden', '');
      });
    };
    craftTabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activateCraft(i));
      tab.addEventListener('keydown', (e) => {
        if (!['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) return;
        e.preventDefault();
        const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
        const next = (i + dir + craftTabs.length) % craftTabs.length;
        activateCraft(next);
        craftTabs[next].focus();
      });
    });
  }
})();

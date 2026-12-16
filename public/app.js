(function () {
  function toast(message) {
    let el = document.getElementById('clone-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'clone-toast';
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#111;color:#fff;padding:10px 14px;border-radius:8px;font:14px/1.4 system-ui,sans-serif;z-index:2147483647;opacity:0;transition:opacity .2s';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.style.opacity = '1';
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.style.opacity = '0'; }, 3200);
  }

  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      toast('Formulir belum aktif. Hubungi kami melalui alamat di halaman ini.');
    });
  });

  document.querySelectorAll('a[href="#"], a[data-clone-unlinked="true"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      toast('Fitur ini belum aktif.');
    });
  });

  document.querySelectorAll('.btn-contact-form').forEach((btn) => {
    btn.addEventListener('click', () => toast('Formulir belum aktif. Hubungi kami melalui alamat di halaman ini.'));
  });

  $(function () {
    var $menu = $('.menu');
    var $mob = $('.menu-mob');
    var $close = $('.close-menu-mob');
    var $logo = $('.logo');
    var $behind = $('main, footer, .bjhs-fab');
    function wide() { return window.innerWidth > 1500; }

    function setMenu(open) {
      $menu.toggleClass('active', open);
      $logo.toggleClass('active', open);
      $mob.toggle(!open).attr('aria-expanded', open);
      $close.toggle(open);
      $behind.prop('inert', open);
      $('body').css('overflow', open ? 'hidden' : '');
      $('.body').css('overflow', open ? 'clip' : '');
    }
    function setSub($dd, open) {
      $dd.toggleClass('active', open).children('ul').toggle(open);
      $dd.children('button').attr('aria-expanded', open);
    }
    function reset() {
      $mob.css('display', '');
      $close.css('display', '');
      $menu.removeClass('active');
      $logo.removeClass('active');
      $mob.attr('aria-expanded', false);
      $behind.prop('inert', false);
      $('body, .body').css('overflow', '');
      $('.menu .dropdown').each(function () { setSub($(this), false); });
    }

    $mob.on('click', function () { setMenu(true); $close.trigger('focus'); });
    $close.on('click', function () { setMenu(false); $mob.trigger('focus'); });
    $('.menu a').on('click', function () { if (!wide()) setMenu(false); });

    $('.menu .dropdown').each(function () {
      var $dd = $(this);
      $dd.on('mouseenter', function () { if (wide()) setSub($dd, true); });
      $dd.on('mouseleave', function () { if (wide()) setSub($dd, false); });
      $dd.on('focusout', function (e) { if (wide() && !this.contains(e.relatedTarget)) setSub($dd, false); });
      $dd.on('click', function (e) {
        if ($dd.children('ul')[0].contains(e.target)) return;
        // klik mouse di layar lebar: submenu sudah dibuka oleh hover, jangan ditutup
        setSub($dd, wide() && e.originalEvent.detail > 0 ? true : !$dd.hasClass('active'));
      });
    });

    $(document).on('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var $open = $('.menu .dropdown.active');
      if ($open.length) {
        $open.each(function () { setSub($(this), false); });
        $open.first().children('button').trigger('focus');
      } else if ($menu.hasClass('active')) {
        $close.trigger('click');
      }
    });

    var wasWide = wide();
    $(window).on('resize', function () {
      if (wide() !== wasWide) { wasWide = wide(); reset(); }
    });

    var $slider = $('.home-slider');
    var $pause = $('.ph-slide-pause');
    function setPaused(paused) {
      $slider.slick(paused ? 'slickPause' : 'slickPlay');
      $pause.attr('aria-pressed', paused).text(paused ? 'Putar slide' : 'Jeda slide');
    }
    if ($slider.hasClass('slick-initialized')) {
      $pause.on('click', function () { setPaused($pause.attr('aria-pressed') !== 'true'); });
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
    } else {
      $pause.hide();
    }

    $(document).on('click', 'a.video-box', function () {
      var $this = $(this);
      $('#popup-video img.thumb').attr('src', $this.data('cover-image'));
      $('#popup-video .video-date').html($this.data('timestamp'));
      $('#popup-video .video-title').html($this.data('title'));
      openPopup('popup-video');
    });

    $('.trigger-sound').on('click', function () {
      var vid = document.getElementById('video-html');
      if (!vid) return;
      if ($(this).hasClass('sound-act')) {
        $(this).removeClass('sound-act');
        vid.muted = true;
      } else {
        $(this).addClass('sound-act');
        vid.muted = false;
      }
    });
  });
})();

(function () {
  const header = document.querySelector('header');
  const steps = document.querySelectorAll('.ph-steps');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  document.querySelectorAll('header .menu a').forEach((link) => {
    if (link.href !== location.origin + location.pathname) return;
    link.setAttribute('aria-current', 'page');
    link.closest('.dropdown')?.classList.add('current');
  });

  document.querySelector('.ph-marquee-pause')?.addEventListener('click', (event) => {
    const paused = event.currentTarget.getAttribute('aria-pressed') !== 'true';
    event.currentTarget.setAttribute('aria-pressed', paused);
    event.currentTarget.textContent = paused ? 'Jalankan gerakan' : 'Jeda gerakan';
    event.currentTarget.closest('.ph-marquee').classList.toggle('paused', paused);
  });

  if (still || !('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll('.about-content, .ph-title, .ph-lead, .ph-adv-item, .ph-steps li, .ph-split img, .ph-split-grid > div, .ph-news article, .home-medsos .headtitle, .ph-cta .wrapper, .vision-content, .grid .boxTri, .ph-brand-grid a, .news .news-box, .contentImg .boxx, .cs-box2 > div');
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
  targets.forEach((el) => { el.classList.add('rv'); observer.observe(el); });
})();

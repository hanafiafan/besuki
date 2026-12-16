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
    var $searchMob = $('.search-mob');

    function openMenu() {
      $menu.addClass('active');
      $logo.addClass('active');
      $mob.fadeOut('fast');
      $close.fadeIn('fast');
      if ($searchMob.length) $searchMob.fadeOut('fast');
      $('body').css('overflow', 'hidden');
      $('.body').css('overflow', 'clip');
      $mob.attr('aria-expanded', 'true');
    }
    function closeMenu() {
      $menu.removeClass('active');
      $logo.removeClass('active');
      $mob.fadeIn('fast');
      $close.fadeOut('fast');
      if ($searchMob.length) $searchMob.fadeIn('fast');
      $('body').removeAttr('style');
      $('.body').css('overflow', '');
      $mob.attr('aria-expanded', 'false');
    }

    $mob.on('click', function (e) { e.preventDefault(); if ($menu.hasClass('active')) closeMenu(); else openMenu(); });
    $close.on('click', function (e) { e.preventDefault(); closeMenu(); });
    $('.menu a').on('click', function () { if (window.innerWidth <= 1500) closeMenu(); });

    $('.menu .dropdown').each(function () {
      var $dd = $(this);
      if (window.innerWidth > 1500) {
        $dd.hover(function () { $dd.find('ul').show(); }, function () { $dd.find('ul').hide(); });
      } else {
        $dd.on('click', function (e) {
          e.stopPropagation();
          var open = $dd.hasClass('active');
          $dd.toggleClass('active');
          $dd.find('ul').toggle(!open);
        });
      }
    });

    $(window).on('resize', function () {
      $('.menu .dropdown').removeClass('active').find('ul').hide();
      if (window.innerWidth > 1500) {
        $('body').removeAttr('style');
        $('.body').css('overflow', '');
      }
    });

    $('.btn-search').on('click', function () {
      var $li = $(this).parent();
      $('.menu > li').not($li).not($li.parent().find('li.languange')).hide();
      $li.addClass('active');
      $li.find('.search-box').animate({ width: '300px' });
    });
    $('.btn-close').on('click', function () {
      var $li = $(this).parent().parent();
      $li.removeClass('active');
      $li.find('.search-box').animate({ width: '0px' });
      var self = this;
      setTimeout(function () { $('.menu > li').not($(self)).fadeIn('fast'); }, 400);
    });
    $('.btn-search-mob').on('click', function () {
      var $box = $(this).parent();
      $box.addClass('active');
      $('.menu-mob').fadeOut('fast');
      $box.find('.search-box').animate({ width: '273px' });
      $box.find('.search-box > input').focus();
    });
    $('.btn-close-search').on('click', function () {
      var $box = $(this).parent().parent();
      $('.menu-mob').fadeIn('fast');
      $box.removeClass('active');
      $box.find('.search-box').animate({ width: '0px' });
    });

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

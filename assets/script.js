(function () {
  var translations = {
    co: {
      heading: 'Situ in custruzzione',
      message: 'Semu à travaglià nant’à stu situ. Ci vole à vultà prestu !',
      footer: '© curinga.corsica',
      title: 'curinga.corsica — Situ in custruzzione',
      navLabel: 'Lingua'
    },
    fr: {
      heading: 'Site en construction',
      message: 'Nous travaillons sur ce site. Revenez bientôt !',
      footer: '© curinga.corsica',
      title: 'curinga.corsica — Site en construction',
      navLabel: 'Langue'
    },
    en: {
      heading: 'Site under construction',
      message: 'We’re working on this site. Please check back soon!',
      footer: '© curinga.corsica',
      title: 'curinga.corsica — Site under construction',
      navLabel: 'Language'
    }
  };

  var DEFAULT_LANG = 'co';
  var buttons = document.querySelectorAll('.lang-switch button');
  var animatedEls = document.querySelectorAll('[data-i18n]');

  function replaySwap() {
    animatedEls.forEach(function (el, i) {
      el.classList.remove('lang-swap');
      void el.offsetWidth; /* force reflow so the animation restarts */
      el.style.animationDelay = (i * 60) + 'ms'; /* small stagger */
      el.classList.add('lang-swap');
    });
  }

  function setLang(lang, animate) {
    if (!translations[lang]) lang = DEFAULT_LANG;
    var t = translations[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelector('[data-i18n="heading"]').textContent = t.heading;
    document.querySelector('[data-i18n="message"]').textContent = t.message;
    document.querySelector('[data-i18n="footer"]').textContent = t.footer;
    document.querySelector('.lang-switch').setAttribute('aria-label', t.navLabel);
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });
    try { localStorage.setItem('lang', lang); } catch (e) {}
    if (animate) replaySwap();
  }

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  setLang(saved || DEFAULT_LANG, false); /* no animation on initial load */

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang, true); });
  });
})();

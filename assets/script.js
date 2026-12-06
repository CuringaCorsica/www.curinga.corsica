// Language switcher for www.curinga.corsica.
// Loaded as a classic script with `defer`; the block below scopes all
// declarations, so no IIFE is needed and nothing leaks to the global scope.
// (A classic script is used instead of type="module" so the page also works
// when opened directly from disk via file://, where modules are blocked.)

{
const translations = {
  co: {
    langName: 'Corsu',
    heading: 'Situ in custruzzione',
    message: 'Semu à travaglià nant’à stu situ. Ci vole à vultà prestu !',
    footer: '© {year} curinga.corsica',
    title: 'curinga.corsica — Situ in custruzzione',
    navLabel: 'Lingua'
  },
  fr: {
    langName: 'Français',
    heading: 'Site en construction',
    message: 'Nous travaillons sur ce site. Revenez bientôt !',
    footer: '© {year} curinga.corsica',
    title: 'curinga.corsica — Site en construction',
    navLabel: 'Langue'
  },
  en: {
    langName: 'English',
    heading: 'Site under construction',
    message: 'We’re working on this site. Please check back soon!',
    footer: '© {year} curinga.corsica',
    title: 'curinga.corsica — Site under construction',
    navLabel: 'Language'
  }
};

const DEFAULT_LANG = 'co';

const langSelect = document.querySelector('.lang-select');
const toggle = document.querySelector('.lang-toggle');
const menu = document.querySelector('.lang-menu');
const options = [...menu.querySelectorAll('[role="option"]')];
const animatedEls = [...document.querySelectorAll('[data-i18n]')];

// Sliding highlight behind the selected menu option.
const thumb = document.createElement('span');
thumb.className = 'lang-thumb no-anim';
thumb.setAttribute('aria-hidden', 'true');
menu.insertBefore(thumb, menu.firstChild);
menu.classList.add('js-thumb');

let thumbSized = false;

function moveThumb(btn) {
  thumb.style.left = btn.offsetLeft + 'px';
  thumb.style.top = btn.offsetTop + 'px';
  thumb.style.width = btn.offsetWidth + 'px';
  thumb.style.height = btn.offsetHeight + 'px';
  thumbSized = true;
}

// Subtle fade/lift on the translated elements when the locale changes.
function replaySwap() {
  animatedEls.forEach((el, i) => {
    el.classList.remove('lang-swap');
    void el.offsetWidth; // force reflow so the animation restarts
    el.style.animationDelay = (i * 40) + 'ms';
    el.classList.add('lang-swap');
  });
}

function setLang(lang, { animate = false } = {}) {
  if (!translations[lang]) lang = DEFAULT_LANG;
  const t = translations[lang];

  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelector('[data-i18n="heading"]').textContent = t.heading;
  document.querySelector('[data-i18n="message"]').textContent = t.message;
  document.querySelector('[data-i18n="footer"]').textContent =
    t.footer.replace('{year}', new Date().getFullYear());
  document.querySelector('[data-i18n="langName"]').textContent = t.langName;

  toggle.setAttribute('aria-label', t.navLabel);
  menu.setAttribute('aria-label', t.navLabel);

  options.forEach((opt) => {
    const selected = opt.dataset.lang === lang;
    opt.setAttribute('aria-selected', selected ? 'true' : 'false');
    if (selected && !menu.hidden) moveThumb(opt); // hidden menu => zero measurements
  });

  try { localStorage.setItem('lang', lang); } catch (e) { /* private mode */ }
  if (animate) replaySwap();
}

function openMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  langSelect.classList.toggle('open', open);
  if (open) {
    // measure now that the menu is visible; skip the slide on the very first sizing
    const active = menu.querySelector('[aria-selected="true"]');
    if (active) {
      const animate = thumbSized;
      if (!animate) thumb.classList.add('no-anim');
      moveThumb(active);
      if (!animate) {
        void thumb.offsetWidth;
        thumb.classList.remove('no-anim');
      }
    }
  }
}

toggle.addEventListener('click', () => openMenu(menu.hidden));

options.forEach((opt) => {
  opt.addEventListener('click', () => {
    setLang(opt.dataset.lang, { animate: true });
    openMenu(false);
  });
});

document.addEventListener('click', (e) => {
  if (!langSelect.contains(e.target)) openMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') openMenu(false);
});
window.addEventListener('resize', () => {
  const active = menu.querySelector('[aria-selected="true"]');
  if (active && !menu.hidden) moveThumb(active);
});

// Initial locale: saved choice, else the default (Corsican). No animation on load.
let saved = null;
try { saved = localStorage.getItem('lang'); } catch (e) { /* private mode */ }
setLang(saved || DEFAULT_LANG);
void thumb.offsetWidth;
thumb.classList.remove('no-anim'); // enable the slide transition from now on
}

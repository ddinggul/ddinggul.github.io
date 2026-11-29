/* ─────────────────────────────────────────────
   Junseo Choi — site preferences & interactions

   Loaded synchronously in <head> on every page so
   the saved theme and language are applied before
   first paint (no flash of the wrong theme).
   Everything that touches the page body waits for
   DOMContentLoaded.

   Preferences (localStorage):
     theme    → "dark" (default) | "light"
     language → "en" (default)   | "ko"   (legacy "Kor" accepted)
   ───────────────────────────────────────────── */
(() => {
  const root = document.documentElement;

  const store = {
    get(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch { /* storage unavailable */ }
    },
  };

  const readTheme = () => (store.get('theme') === 'light' ? 'light' : 'dark');
  const readLanguage = () => (['ko', 'Kor'].includes(store.get('language')) ? 'ko' : 'en');

  const THEME_COLOR = { dark: '#0b0a08', light: '#fbf8f1' };

  const STRINGS = {
    en: {
      toLight: 'Switch to light theme',
      toDark: 'Switch to dark theme',
      toOtherLanguage: '한국어로 보기 (Switch to Korean)',
      menu: 'menu',
      close: 'close',
      copy: 'copy',
      copied: 'copied',
    },
    ko: {
      toLight: '라이트 모드로 전환',
      toDark: '다크 모드로 전환',
      toOtherLanguage: 'View in English (영어로 보기)',
      menu: 'menu',
      close: 'close',
      copy: '복사',
      copied: '복사됨',
    },
  };

  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  };

  const t = (key) => STRINGS[root.dataset.language || 'en'][key];

  /* ── apply (safe to call before <body> exists) ── */
  let titleEn = null;

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLOR[theme]);
    const button = document.getElementById('theme-toggle');
    if (button) {
      button.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
      button.setAttribute('aria-label', theme === 'dark' ? t('toLight') : t('toDark'));
    }
  }

  function applyLanguage(language) {
    root.dataset.language = language;
    root.lang = language;

    const title = document.querySelector('title');
    if (title) {
      if (titleEn === null) titleEn = title.textContent;
      document.title = language === 'ko' && title.dataset.ko ? title.dataset.ko : titleEn;
    }

    const button = document.getElementById('language-toggle');
    if (button) {
      button.textContent = language === 'ko' ? 'Kor' : 'Eng';
      button.setAttribute('aria-label', t('toOtherLanguage'));
    }

    // theme label is language-dependent too
    applyTheme(root.dataset.theme || readTheme());

    document.querySelectorAll('.copy-button').forEach((b) => { b.textContent = t('copy'); });
  }

  // first pass: runs in <head>, before paint
  root.dataset.theme = readTheme();
  root.dataset.language = readLanguage();
  root.lang = root.dataset.language;

  /* ── wire up once the body exists ── */
  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(root.dataset.language);

    const themeToggle = document.getElementById('theme-toggle');
    const languageToggle = document.getElementById('language-toggle');

    themeToggle?.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      store.set('theme', next);
      applyTheme(next);
    });

    languageToggle?.addEventListener('click', () => {
      const next = root.dataset.language === 'ko' ? 'en' : 'ko';
      store.set('language', next);
      applyLanguage(next);
    });

    // keep other open tabs in sync
    window.addEventListener('storage', (event) => {
      if (event.key === 'theme') applyTheme(readTheme());
      if (event.key === 'language') applyLanguage(readLanguage());
    });

    /* mobile navigation */
    const nav = document.getElementById('site-nav');
    const menuButton = document.querySelector('.menu-button');

    if (nav && menuButton) {
      const setOpen = (open, { returnFocus = false } = {}) => {
        nav.classList.toggle('open', open);
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.textContent = open ? t('close') : t('menu');
        if (open) nav.querySelector('a')?.focus();
        if (!open && returnFocus) menuButton.focus();
      };

      menuButton.addEventListener('click', () => setOpen(!nav.classList.contains('open')));

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
          setOpen(false, { returnFocus: true });
        }
      });

      document.addEventListener('click', (event) => {
        if (nav.classList.contains('open') && !nav.contains(event.target) && !menuButton.contains(event.target)) {
          setOpen(false);
        }
      });

      // leaving the menu with Tab closes it
      nav.addEventListener('focusout', (event) => {
        if (nav.classList.contains('open') && event.relatedTarget && !nav.contains(event.relatedTarget) && event.relatedTarget !== menuButton) {
          setOpen(false);
        }
      });

      // back to desktop layout → reset the disclosure
      window.matchMedia('(min-width: 961px)').addEventListener('change', (event) => {
        if (event.matches) setOpen(false);
      });
    }

    /* footer year */
    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());

    /* print buttons (cv.html) */
    document.querySelectorAll('[data-print]').forEach((button) => {
      button.addEventListener('click', () => window.print());
    });

    /* copy buttons: <button class="copy-button" data-copy-target="id"> */
    document.querySelectorAll('.copy-button[data-copy-target]').forEach((button) => {
      button.addEventListener('click', async () => {
        const target = document.getElementById(button.dataset.copyTarget);
        if (!target || !navigator.clipboard) return;
        try {
          await navigator.clipboard.writeText(target.textContent.trim());
          button.textContent = t('copied');
          setTimeout(() => { button.textContent = t('copy'); }, 1600);
        } catch { /* clipboard blocked */ }
      });
    });

    /* optional files: an element with [data-optional-file] and `hidden`
       is revealed only if the file it links to actually exists.
       (e.g. the CV PDF download — no dead links before the file is added) */
    if (location.protocol.startsWith('http')) {
      document.querySelectorAll('[data-optional-file][hidden]').forEach((el) => {
        const href = el.getAttribute('href');
        if (!href) return;
        fetch(href, { method: 'HEAD', cache: 'no-store' })
          .then((response) => { if (response.ok) el.hidden = false; })
          .catch(() => { /* stays hidden */ });
      });
    }
  });
})();

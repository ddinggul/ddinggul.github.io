const elements = {
  nav: document.querySelector('#site-nav'),
  menuButton: document.querySelector('.menu-button'),
  languageToggle: document.querySelector('#language-toggle'),
  themeToggle: document.querySelector('#theme-toggle'),
};

const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
document.documentElement.dataset.theme = localStorage.getItem('theme') || systemTheme;
document.documentElement.dataset.language = ['ko', 'Kor'].includes(localStorage.getItem('language')) ? 'ko' : 'en';

const ICONS = {
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
};
const themeIcon = (theme) => (theme === 'dark' ? ICONS.sun : ICONS.moon);
const langLabel = (lang) => (lang === 'ko' ? 'Kor' : 'Eng');

elements.themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
  elements.themeToggle.innerHTML = themeIcon(next);
});

elements.languageToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.language === 'ko' ? 'en' : 'ko';
  document.documentElement.dataset.language = next;
  localStorage.setItem('language', next);
  elements.languageToggle.textContent = langLabel(next);
});

elements.menuButton.addEventListener('click', () => {
  const isOpen = elements.nav.classList.toggle('open');
  elements.menuButton.setAttribute('aria-expanded', String(isOpen));
});

elements.themeToggle.innerHTML = themeIcon(document.documentElement.dataset.theme);
elements.languageToggle.textContent = langLabel(document.documentElement.dataset.language);
document.querySelector('#year').textContent = new Date().getFullYear();

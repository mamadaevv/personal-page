(function () {
  'use strict';

  var LANG_KEY = 'lang';
  var THEME_KEY = 'theme';
  var DEFAULT_LANG = 'en';

  function getLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromUrl = params.get('lang') || params.get('l');
      if (fromUrl === 'ru' || fromUrl === 'en') return fromUrl;
    } catch (e) {}
    try {
      var stored = localStorage.getItem(LANG_KEY);
      if (stored === 'ru' || stored === 'en') return stored;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function applyLang(lang) {
    document.body.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    try {
      var url = new URL(window.location.href);
      if (url.searchParams.get('lang') !== lang) {
        url.searchParams.set('lang', lang);
        window.history.replaceState({}, '', url.toString());
      }
    } catch (e) {}
    updateLocalizedMetadata(lang);
    updateArchiveLink(lang);
  }

  function updateLocalizedMetadata(lang) {
    var title = document.getElementById('pageTitle');
    if (title) {
      var titleText = title.getAttribute(lang === 'ru' ? 'data-title-ru' : 'data-title-en');
      if (titleText) document.title = titleText;
    }
    var description = document.getElementById('pageDescription');
    if (description) {
      var descriptionText = description.getAttribute(lang === 'ru' ? 'data-description-ru' : 'data-description-en');
      if (descriptionText) description.setAttribute('content', descriptionText);
    }
    var portrait = document.querySelector('.portrait img');
    if (portrait) {
      var altText = portrait.getAttribute(lang === 'ru' ? 'data-alt-ru' : 'data-alt-en');
      if (altText) portrait.setAttribute('alt', altText);
    }
  }

  function updateArchiveLink(lang) {
    var links = document.querySelectorAll('a[href^="/old-site/"], a[href^="/cases/"], a[href^="/#"], a[href^="/?lang="]');
    Array.prototype.forEach.call(links, function (link) {
      try {
        var url = new URL(link.href, window.location.href);
        var targetLang = link.getAttribute('data-language') || lang;
        url.searchParams.set('lang', targetLang);
        link.href = url.pathname + url.search + url.hash;
      } catch (e) {}
    });
  }
  function toggleLang() {
    var current = document.body.getAttribute('data-lang') || DEFAULT_LANG;
    applyLang(current === 'ru' ? 'en' : 'ru');
  }

  // Theme: auto | light | dark
  function getTheme() {
    try {
      var stored = localStorage.getItem(THEME_KEY);
      if (stored === 'auto' || stored === 'light' || stored === 'dark') return stored;
    } catch (e) {}
    return 'auto';
  }

  function applyTheme(theme) {
    if (theme !== 'auto' && theme !== 'light' && theme !== 'dark') theme = 'auto';
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    updateThemeIcon(theme);
  }

  function cycleTheme() {
    var current = getTheme();
    var next = current === 'auto' ? 'dark' : current === 'dark' ? 'light' : 'auto';
    applyTheme(next);
  }

  function updateThemeIcon(theme) {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.setAttribute('data-theme', theme);
  }

  // Email anti-spam assembly
  function assembleEmail() {
    var user = 'nik';
    var domain = 'mamadaevv.site';
    var email = user + '@' + domain;
    var link = document.getElementById('emailLink');
    if (link) link.href = 'mailto:' + email;
    var social = document.getElementById('emailSocial');
    if (social) social.href = 'mailto:' + email;
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(getLang());
    applyTheme(getTheme());
    var langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.addEventListener('click', toggleLang);
    var themeBtn = document.getElementById('themeToggle');
    if (themeBtn) themeBtn.addEventListener('click', cycleTheme);
    assembleEmail();
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });
})();

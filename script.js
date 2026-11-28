(function () {
  'use strict';

  var STORAGE_KEY = 'lang';
  var DEFAULT_LANG = 'ru';

  function getLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'ru' || stored === 'en') return stored;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function applyLang(lang) {
    document.body.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    var btn = document.getElementById('langToggle');
    if (btn) {
      // show the language we will switch TO
      btn.textContent = lang === 'ru' ? 'EN' : 'RU';
    }
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function toggleLang() {
    var current = document.body.getAttribute('data-lang') || DEFAULT_LANG;
    applyLang(current === 'ru' ? 'en' : 'ru');
  }

  // Email anti-spam assembly
  function assembleEmail() {
    var user = 'mikola_foto';
    var domain = 'mail.ru';
    var email = user + '@' + domain;
    var link = document.getElementById('emailLink');
    if (link) {
      link.href = 'mailto:' + email;
      link.textContent = email;
      var spans = link.querySelectorAll('span');
      spans.forEach(function (s) { s.remove(); });
    }
    var social = document.getElementById('emailSocial');
    if (social) social.href = 'mailto:' + email;
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(getLang());
    var btn = document.getElementById('langToggle');
    if (btn) btn.addEventListener('click', toggleLang);
    assembleEmail();
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });
})();

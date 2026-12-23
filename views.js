// View counter shown in the footer, shared by all visitors.
// GitHub Pages has no server, so the total is stored by Abacus (https://abacus.jasoncameron.dev),
// a free service that needs no account and sets no cookie.
// One visit counts once, even if the visitor opens several pages or reloads.
(function () {
  var API = 'https://abacus.jasoncameron.dev';
  var NAMESPACE = 'pf-7k3q9x2mvd';
  // Tests on a computer use another key, so they never change the real total.
  var isLive = /(^|\.)louis-albertini\.fr$/.test(location.hostname);
  var KEY = isLive ? 'views' : 'views-test';

  var foot = document.querySelector('.site-footer .foot');
  if (!foot || !window.fetch) return;

  var total = null;
  var label = document.createElement('p');
  label.className = 'views';
  label.hidden = true;
  foot.insertBefore(label, foot.lastElementChild);

  function render() {
    if (total === null) return;
    var i18n = window.siteI18n;
    var lang = i18n ? i18n.lang() : 'en';
    var word = total === 1 ? 'view' : 'views';
    if (i18n) word = i18n.t(total === 1 ? 'views.one' : 'views.many', word);
    label.textContent = total.toLocaleString(lang) + ' ' + word;
    label.hidden = false;
  }

  var counted = false;
  try { counted = sessionStorage.getItem('viewed') === '1'; } catch (e) { /* private mode */ }

  // If the service is unavailable, the counter stays hidden and the site works as usual.
  fetch(API + (counted ? '/get/' : '/hit/') + NAMESPACE + '/' + KEY, { referrerPolicy: 'no-referrer' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      if (typeof data.value !== 'number') return;
      try { sessionStorage.setItem('viewed', '1'); } catch (e) { /* private mode */ }
      total = data.value;
      render();
    })
    .catch(function () {});

  document.addEventListener('site:lang', render);
})();

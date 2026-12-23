// Projects page: category filters (one active at a time) + live counter.
(function () {
  var chips = document.querySelectorAll('[data-filter]');
  if (!chips.length) return;
  var items = document.querySelectorAll('[data-cat]');
  var count = document.getElementById('count');

  var current = 'all';

  function apply(filter) {
    current = filter;
    var n = 0;
    items.forEach(function (item) {
      var show = filter === 'all' || item.getAttribute('data-cat').split(' ').indexOf(filter) !== -1;
      item.hidden = !show;
      if (show) n++;
    });
    var word = n === 1 ? 'project' : 'projects';
    if (window.siteI18n) word = window.siteI18n.t(n === 1 ? 'count.one' : 'count.many', word);
    count.textContent = n + ' ' + word;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) {
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });
      apply(chip.getAttribute('data-filter'));
    });
  });

  document.addEventListener('site:lang', function () { apply(current); });
})();

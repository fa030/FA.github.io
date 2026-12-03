(function () {
  'use strict';

  // Mobile menu
  var menuToggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('nav');
  menuToggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Dark mode
  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-theme', saved || (prefersDark ? 'dark' : 'light'));
  themeToggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Filter and search
  var filterButtons = document.querySelectorAll('#filters .pill');
  var search = document.getElementById('search');
  var empty = document.getElementById('empty');
  var items = document.querySelectorAll('.card, .fav-list li');
  var sections = document.querySelectorAll('.hobby');
  var current = 'all';

  function apply() {
    var q = search.value.trim().toLowerCase();
    var shown = 0;
    items.forEach(function (el) {
      var hobbyOk = current === 'all' || el.dataset.hobby === current;
      var text = (el.textContent + ' ' + (el.dataset.tags || '')).toLowerCase();
      var ok = hobbyOk && (!q || text.indexOf(q) !== -1);
      el.hidden = !ok;
      if (ok) shown++;
    });
    sections.forEach(function (sec) {
      var visible = sec.querySelector('.card:not([hidden]), .fav-list li:not([hidden])');
      sec.hidden = !visible;
    });
    empty.hidden = shown !== 0;
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      current = btn.dataset.filter;
      filterButtons.forEach(function (b) { b.classList.toggle('active', b === btn); });
      apply();
    });
  });
  search.addEventListener('input', apply);
})();

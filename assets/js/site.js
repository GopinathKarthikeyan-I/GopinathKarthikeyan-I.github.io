(function () {
  // ---------- Theme toggle ----------
  var root = document.documentElement;
  var btn = document.getElementById('theme-btn');
  function label() {
    if (!btn) return;
    var dark = root.getAttribute('data-theme') !== 'light';
    btn.querySelector('span').textContent = dark ? 'Light' : 'Dark';
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    });
    label();
  }

  // ---------- Copy buttons on code blocks ----------
  document.querySelectorAll('.post-body pre').forEach(function (pre) {
    var host = pre.closest('div.highlighter-rouge, figure.highlight') || pre.parentElement;
    host.style.position = 'relative';
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'copy';
    b.textContent = 'Copy';
    b.setAttribute('aria-label', 'Copy code to clipboard');
    b.addEventListener('click', function () {
      var text = pre.innerText;
      var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { b.textContent = 'Press Ctrl+C'; });
      } else { b.textContent = 'Press Ctrl+C'; }
    });
    host.appendChild(b);
  });

  // ---------- Table of contents ----------
  var toc = document.getElementById('toc-list');
  if (toc) {
    var heads = document.querySelectorAll('.post-body h2');
    if (heads.length < 2) {
      var box = document.getElementById('toc');
      if (box) box.style.display = 'none';
    } else {
      heads.forEach(function (h, i) {
        if (!h.id) h.id = 'section-' + (i + 1);
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        toc.appendChild(li);
      });
    }
  }

  // ---------- Blog filter + search ----------
  var list = document.getElementById('post-grid');
  if (list) {
    var cards = Array.prototype.slice.call(list.querySelectorAll('[data-tags]'));
    var search = document.getElementById('post-search');
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
    var empty = document.getElementById('no-match');
    var active = 'all';
    function apply() {
      var q = (search && search.value || '').trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (c) {
        var tags = (c.getAttribute('data-tags') || '').toLowerCase().split('|');
        var text = (c.getAttribute('data-text') || '').toLowerCase();
        var ok = (active === 'all' || tags.indexOf(active) !== -1) && (!q || text.indexOf(q) !== -1);
        c.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    }
    chips.forEach(function (ch) {
      ch.addEventListener('click', function () {
        active = ch.getAttribute('data-filter');
        chips.forEach(function (o) { o.setAttribute('aria-pressed', o === ch ? 'true' : 'false'); });
        apply();
      });
    });
    if (search) search.addEventListener('input', apply);
  }
})();

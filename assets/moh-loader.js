/* Moh Studi! pixel loading screen.
   Shown for a short delay before moving between the home page and a subject app.
   Links opt in with the class "moh-go" (optional data-c="#hex" sets the book colour). */
(function () {
  var DELAY = 900;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!document.querySelector('link[href*="Pixelify+Sans"]')) {
    var f = document.createElement('link');
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500;700&display=swap';
    document.head.appendChild(f);
  }

  var css = document.createElement('style');
  css.textContent =
    '#mohLd{position:fixed;inset:0;z-index:2147483647;background:#1b1f4b;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;opacity:0;pointer-events:none;transition:opacity .12s steps(2);font:500 20px/1.2 "Pixelify Sans",system-ui,sans-serif}' +
    '#mohLd.on{opacity:1;pointer-events:auto}' +
    '#mohLd svg{display:block;width:120px;height:100px;shape-rendering:crispEdges}' +
    '#mohLd .mohBar{all:unset;display:flex;gap:5px;padding:5px;margin:0;background:transparent;box-shadow:0 -4px 0 #fff,0 4px 0 #fff,-4px 0 0 #fff,4px 0 0 #fff}' +
    '#mohLd .mohBar i{all:unset;display:block;flex:none;width:14px;height:20px;background:#3a3f78}' +
    '#mohLd .mohBar i.f{background:#ffc93c}' +
    '#mohLd .mohDots::after{content:"";animation:mohD 1s steps(4) infinite}' +
    '@keyframes mohD{0%{content:""}25%{content:"."}50%{content:".."}75%{content:"..."}}' +
    '@media (prefers-reduced-motion:reduce){#mohLd,#mohLd .mohDots::after{transition:none;animation:none}#mohLd .mohDots::after{content:"..."}}';
  document.head.appendChild(css);

  var ld = document.createElement('div');
  ld.id = 'mohLd';
  ld.setAttribute('role', 'status');
  ld.setAttribute('aria-live', 'polite');
  ld.innerHTML = '<svg viewBox="0 0 24 20" aria-hidden="true"></svg><div class="mohBar"></div><div>Memuatkan<span class="mohDots"></span></div>';

  function R(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>'; }
  function book(col, f) {
    var s = R(1, 4, 10, 13, col) + R(2, 5, 9, 11, '#fff') + R(12, 4, 10, 13, col) + R(12, 5, 9, 11, '#fff') + R(11, 3, 2, 15, '#0b0d2e');
    for (var i = 0; i < 4; i++) s += R(4, 7 + i * 2, 6, 1, '#b8bce0') + R(14, 7 + i * 2, 6, 1, '#b8bce0');
    var pages = [R(12, 5, 9, 11, '#ffe9a8'), R(12, 3, 6, 13, '#ffe9a8'), R(11, 2, 2, 15, '#ffe9a8'), R(6, 3, 6, 13, '#ffe9a8'), R(3, 5, 9, 11, '#ffe9a8')];
    return s + pages[f];
  }

  var timers = [];
  function clear() { timers.forEach(clearInterval); timers = []; }
  function hide() { clear(); ld.classList.remove('on'); }

  function show(col, href) {
    if (!ld.isConnected) document.body.appendChild(ld);
    var svg = ld.querySelector('svg'), bar = ld.querySelector('.mohBar');
    bar.innerHTML = new Array(11).join('<i></i>');
    svg.innerHTML = book(col, 0);
    if (still) {
      for (var k = 0; k < 10; k++) bar.children[k].className = 'f';
    } else {
      var fr = 1, n = 0;
      timers.push(setInterval(function () { svg.innerHTML = book(col, fr++ % 5); }, 110));
      timers.push(setInterval(function () { if (n < 10) bar.children[n++].className = 'f'; }, DELAY / 10));
    }
    // force a paint before adding .on so the fade runs
    void ld.offsetWidth;
    ld.classList.add('on');
    setTimeout(function () { window.location.href = href; }, DELAY);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.moh-go');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#') return;
    e.preventDefault();
    show(a.getAttribute('data-c') || '#ffc93c', a.href);
  });

  // coming back with the browser's Back button can restore a page with the screen still up
  window.addEventListener('pageshow', hide);
})();

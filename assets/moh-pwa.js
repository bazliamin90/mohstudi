/* Moh Studi! web app: version label, install button, silent update check and
   the one-time "updated" notice. Needs version.js loaded first. */
(function () {
  var V = self.MOH_VERSION || '1.0';
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var $ = function (id) { return document.getElementById(id); };

  // 1. version under the title
  var lbl = $('ver'); if (lbl) lbl.textContent = 'v' + V;

  // 2. one-time notice after an update
  var seen = get('moh:ver');
  if (seen && seen !== V) {
    var n = $('upd');
    if (n) {
      $('updTxt').textContent = 'Aplikasi telah dikemas kini ke versi ' + V + '. Selamat belajar!';
      n.hidden = false;
      $('updX').addEventListener('click', function () { n.hidden = true; });
    }
  }
  set('moh:ver', V);

  // 3. service worker + silent update check
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    try {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        reg.update().catch(function () {});
      }).catch(function () {});
    } catch (e) {}
    // ask the server for the latest version without using any cache
    fetch('version.js?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (t) {
        var m = /MOH_VERSION\s*=\s*['"]([^'"]+)/.exec(t);
        if (m && m[1] !== V) {
          // a newer version is online: reload once quietly to pick it up
          var k = 'moh:reloadFor';
          try { if (sessionStorage.getItem(k) === m[1]) return; sessionStorage.setItem(k, m[1]); } catch (e) { return; }
          location.reload();
        }
      }).catch(function () {});
  }

  // 4. install button
  var btn = $('inst'), help = $('instHelp');
  if (!btn) return;
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  if (standalone) return; // already installed and opened as an app
  var ua = navigator.userAgent || '';
  var ios = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var deferred = null;
  btn.hidden = false;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
  window.addEventListener('appinstalled', function () { btn.hidden = true; help.hidden = true; deferred = null; });
  btn.addEventListener('click', function () {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; }).catch(function () {});
      return;
    }
    $('instSteps').innerHTML = ios
      ? '<li>Tekan butang <b>Kongsi</b> <span aria-hidden="true">(petak dengan anak panah ke atas)</span> di bawah atau di atas skrin.</li><li>Pilih <b>Tambah ke Skrin Utama</b> (Add to Home Screen).</li><li>Tekan <b>Tambah</b>.</li>'
      : '<li>Tekan butang menu pelayar <b>⋮</b> di penjuru atas.</li><li>Pilih <b>Pasang aplikasi</b> atau <b>Tambah ke skrin utama</b>.</li><li>Tekan <b>Pasang</b>.</li>';
    help.hidden = !help.hidden;
  });
  $('instX').addEventListener('click', function () { help.hidden = true; });
})();

// Google Analytics 4. Visitors in Europe are asked first; nothing from Google loads until they accept.
(function () {
  var ID = 'G-6EMQN0W7PX';
  var KEY = 'ares-analytics-consent';

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function load() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var europe = !tz || /^(Europe\/|Arctic\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Asia\/(Nicosia|Famagusta)|Africa\/Ceuta)/.test(tz);

  function ask() {
    var bar = document.createElement('div');
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Cookie choice');
    bar.className = 'cookie-bar';
    bar.innerHTML = '<p>We use Google Analytics cookies to count visits. <a href="/privacy.html">Privacy note</a></p>' +
      '<button type="button" data-v="yes">Accept</button><button type="button" data-v="no">No thanks</button>';
    var css = document.createElement('style');
    css.textContent =
      '.cookie-bar{position:fixed;left:16px;bottom:16px;z-index:460;max-width:340px;background:#0d0d12;color:#EDE8DF;' +
      'border:1px solid rgba(212,168,75,.35);border-radius:12px;padding:14px 16px;font:13px/1.6 Inter,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.55)}' +
      '.cookie-bar p{margin:0 0 10px}.cookie-bar a{color:#D4A84B}' +
      '.cookie-bar button{cursor:pointer;margin-right:8px;padding:8px 16px;border-radius:999px;border:1px solid #D4A84B;background:transparent;color:#EDE8DF;font:600 12px Inter,sans-serif}' +
      '@media (max-width:680px){.cookie-bar{right:88px;max-width:none}}';
    bar.addEventListener('click', function (e) {
      var v = e.target.getAttribute('data-v');
      if (!v) return;
      save(v);
      bar.remove();
      if (v === 'yes') load();
    });
    document.head.appendChild(css);
    document.body.appendChild(bar);
  }

  var choice = read();
  if (!europe || choice === 'yes') load();
  else if (choice !== 'no') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ask);
    else ask();
  }

  // "Change my cookie choice" button on the privacy page.
  document.addEventListener('click', function (e) {
    if (e.target.id !== 'cookie-choice') return;
    try { localStorage.removeItem(KEY); } catch (err) {}
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') !== 0) return;
      ['', ';domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
        document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
      });
    });
    location.reload();
  });
})();

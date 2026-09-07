/* Adds a menu button to the top navigation on small screens.
   The pages are rendered client-side, so we wait for nav.nav to appear. */
(function () {
  function setup(nav) {
    if (nav.querySelector('.nav-toggle')) return;
    var btn = document.createElement('button');
    btn.className = 'nav-toggle';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span></span>';
    var logo = nav.querySelector(':scope > a');
    if (logo && logo.nextSibling) nav.insertBefore(btn, logo.nextSibling); else nav.appendChild(btn);

    function close() { nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (a && nav.classList.contains('is-open')) close();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) close(); });
  }

  function init() {
    var nav = document.querySelector('nav.nav');
    if (nav) { setup(nav); return true; }
    return false;
  }

  if (!init()) {
    var obs = new MutationObserver(function () { if (init()) obs.disconnect(); });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }
})();

document.addEventListener('DOMContentLoaded', function () {
  // Åpner og lukker menyen på mobil
  var btn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Lukk meny' : 'Åpne meny');
    });
  }

  // Nedtelling til neste fest: <span data-countdown="ÅÅÅÅ-MM-DD">
  // Teksten i span-en vises hvis datoen er passert eller JavaScript er av.
  document.querySelectorAll('[data-countdown]').forEach(function (el) {
    var p = el.getAttribute('data-countdown').split('-');
    var fest = new Date(+p[0], +p[1] - 1, +p[2]);
    var now = new Date();
    var idag = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var dager = Math.round((fest - idag) / 86400000);
    if (dager > 1) el.textContent = 'OM ' + dager + ' DAGER';
    else if (dager === 1) el.textContent = 'I MORGEN';
    else if (dager === 0) el.textContent = 'I KVELD';
  });

  // Bildeserie i toppen av forsiden: bytter hvert 5. sekund.
  // Pilene (vises ved hover), prikkene og sveip på mobil blar frem og tilbake.
  var slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1) {
    var dots = document.querySelectorAll('.hero-dots button');
    var aktiv = 0, timer;
    function vis(i) {
      aktiv = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('is-active', n === aktiv); });
      dots.forEach(function (d, n) { d.classList.toggle('is-active', n === aktiv); });
    }
    function start() { clearInterval(timer); timer = setInterval(function () { vis(aktiv + 1); }, 5000); }
    function bla(i) { vis(i); start(); }
    var prev = document.querySelector('.hero-prev'), next = document.querySelector('.hero-next');
    if (prev) prev.addEventListener('click', function () { bla(aktiv - 1); });
    if (next) next.addEventListener('click', function () { bla(aktiv + 1); });
    dots.forEach(function (d, n) { d.addEventListener('click', function () { bla(n); }); });
    var hero = document.querySelector('.m-hero'), x0 = null;
    if (hero) {
      hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      hero.addEventListener('touchend', function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) bla(aktiv + (dx < 0 ? 1 : -1));
      });
    }
    start();
  }

});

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


});

(function () {
  /* Year */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Header scroll state */
  var header = document.getElementById('header');
  var hero = document.getElementById('hero');
  function onScroll() {
    if (!hero) return;
    header.classList.toggle('scrolled', window.scrollY > hero.offsetHeight - 100);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile nav */
  var burger = document.getElementById('burger');
  var mnav = document.getElementById('mnav');
  var mclose = document.getElementById('mclose');
  burger.addEventListener('click', function () { mnav.classList.add('open') });
  mclose.addEventListener('click', function () { mnav.classList.remove('open') });
  mnav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { mnav.classList.remove('open') });
  });

  /* Locations dropdown: hover/focus opens it via CSS; click and Escape for touch and keyboard */
  document.querySelectorAll('.nav-dd').forEach(function (dd) {
    var btn = dd.querySelector('.nav-dd__btn');
    function set(open) { dd.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false') }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!dd.classList.contains('open')) });
    dd.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus() } });
    dd.addEventListener('focusout', function (e) { if (!dd.contains(e.relatedTarget)) set(false) });
    document.addEventListener('click', function () { set(false) });
  });

  /* Review carousel scroll */
  var tscroll = document.getElementById('tscroll');
  if (tscroll) {
    var prev = tscroll.parentElement.querySelector('.tscroll-btn--prev');
    var next = tscroll.parentElement.querySelector('.tscroll-btn--next');
    function updateBtns() {
      if (prev) prev.disabled = tscroll.scrollLeft < 8;
      if (next) next.disabled = tscroll.scrollLeft + tscroll.offsetWidth >= tscroll.scrollWidth - 8;
    }
    tscroll.addEventListener('scroll', updateBtns, { passive: true });
    updateBtns();
    if (prev) prev.addEventListener('click', function () { tscroll.scrollLeft -= 364 });
    if (next) next.addEventListener('click', function () { tscroll.scrollLeft += 364 });
  }

  /* Reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { io.observe(el) });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible') });
  }
})();

/* ============================================================
   Kartik Ohari · Ray White Manukau — interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---- Mobile navigation ---- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  function closeNav() {
    nav.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });
  }

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- Reviews: switch with the numbers, and rotate on their own ---- */
  var voices = document.querySelectorAll('.voice');
  var voiceBtns = document.querySelectorAll('.voice-nav button');
  if (voices.length) {
    var current = 0;
    var timer;
    var show = function (i) {
      current = i;
      voices.forEach(function (v, n) { v.classList.toggle('active', n === i); });
      voiceBtns.forEach(function (b, n) { b.classList.toggle('active', n === i); });
    };
    voiceBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        clearInterval(timer); // the visitor has taken over
        show(Number(b.getAttribute('data-i')));
      });
    });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = setInterval(function () { show((current + 1) % voices.length); }, 7000);
    }
  }

  /* ---- FAQ: close other items when one opens ---- */
  var faqs = document.querySelectorAll('.faq__item');
  faqs.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqs.forEach(function (other) { if (other !== item) other.open = false; });
      }
    });
  });

  /* ---- Current year in footer ---- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

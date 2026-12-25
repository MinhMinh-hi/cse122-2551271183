'use strict';

(function () {
  var topLink = document.querySelector('.footer-nav a[href="#top"]');
  var cards = document.querySelectorAll('.luoi-ky-quan .the');
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (topLink) {
    topLink.addEventListener('click', function (event) {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth'
      });
    });
  }

  cards.forEach(function (card) {
    card.setAttribute('tabindex', '0');
    var title = card.querySelector('h2');
    if (title) {
      card.setAttribute('aria-label', title.textContent.trim());
    }
  });
})();

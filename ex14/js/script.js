'use strict';

(function () {
  var topLink = document.querySelector('.footer-nav a[href="#top"]');
  var cards = document.querySelectorAll('.luoi-ky-quan .the');

  if (topLink) {
    topLink.addEventListener('click', function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  cards.forEach(function (card) {
    card.setAttribute('tabindex', '0');
  });
})();

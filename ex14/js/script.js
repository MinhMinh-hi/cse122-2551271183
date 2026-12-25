'use strict';

(function () {
  var topLink = document.querySelector('.footer-nav a[href="#top"]');
  var cards = document.querySelectorAll('.luoi-ky-quan .the');
  if (!topLink && !cards.length) {
    return;
  }
  window.__ex14Cards = cards.length;
})();

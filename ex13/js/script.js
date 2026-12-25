'use strict';

(function () {
  var refs = {
    hTens: document.getElementById('hour-tens'),
    hOnes: document.getElementById('hour-ones'),
    mTens: document.getElementById('minute-tens'),
    mOnes: document.getElementById('minute-ones'),
    sTens: document.getElementById('second-tens'),
    sOnes: document.getElementById('second-ones'),
    greeting: document.getElementById('loi-chao'),
    colons: document.querySelectorAll('.clock-colon')
  };

  if (!refs.hTens || !refs.hOnes || !refs.mTens || !refs.mOnes || !refs.sTens || !refs.sOnes) {
    return;
  }

  function digitSrc(d) {
    return 'images/0' + d + '.gif';
  }

  function setDigit(imgEl, digit, label) {
    var nextSrc = digitSrc(digit);
    if (imgEl.getAttribute('src') !== nextSrc) {
      imgEl.setAttribute('src', nextSrc);
    }
    imgEl.setAttribute('alt', label + ': ' + digit);
  }

  function getGreeting(hour) {
    if (hour >= 5 && hour < 12) {
      return 'Chào buổi sáng';
    }
    if (hour >= 12 && hour < 18) {
      return 'Chào buổi chiều';
    }
    return 'Chào buổi tối';
  }

  function updateClock() {
    var now = new Date();
    var h = now.getHours();
    var m = now.getMinutes();
    var s = now.getSeconds();

    setDigit(refs.hTens, Math.floor(h / 10), 'Chữ số hàng chục giờ');
    setDigit(refs.hOnes, h % 10, 'Chữ số hàng đơn vị giờ');
    setDigit(refs.mTens, Math.floor(m / 10), 'Chữ số hàng chục phút');
    setDigit(refs.mOnes, m % 10, 'Chữ số hàng đơn vị phút');
    setDigit(refs.sTens, Math.floor(s / 10), 'Chữ số hàng chục giây');
    setDigit(refs.sOnes, s % 10, 'Chữ số hàng đơn vị giây');

    refs.colons.forEach(function (colon) {
      colon.classList.toggle('is-off', s % 2 === 1);
    });

    if (refs.greeting) {
      refs.greeting.textContent = getGreeting(h);
    }
  }

  updateClock();
  window.setInterval(updateClock, 1000);
})();

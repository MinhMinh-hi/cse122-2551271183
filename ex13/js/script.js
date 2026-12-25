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

    refs.hTens.src = digitSrc(Math.floor(h / 10));
    refs.hOnes.src = digitSrc(h % 10);
    refs.mTens.src = digitSrc(Math.floor(m / 10));
    refs.mOnes.src = digitSrc(m % 10);
    refs.sTens.src = digitSrc(Math.floor(s / 10));
    refs.sOnes.src = digitSrc(s % 10);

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

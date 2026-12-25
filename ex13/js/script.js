'use strict';

(function () {
  var refs = {
    hTens: document.getElementById('hour-tens'),
    hOnes: document.getElementById('hour-ones'),
    mTens: document.getElementById('minute-tens'),
    mOnes: document.getElementById('minute-ones'),
    sTens: document.getElementById('second-tens'),
    sOnes: document.getElementById('second-ones'),
    greeting: document.getElementById('loi-chao')
  };

  if (!refs.hTens || !refs.hOnes || !refs.mTens || !refs.mOnes || !refs.sTens || !refs.sOnes) {
    return;
  }

  window.__ex13Ready = true;
})();

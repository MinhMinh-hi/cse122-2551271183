'use strict';

(function () {
  var exprEl = document.getElementById('phep-tinh');
  var resultEl = document.getElementById('ket-qua');
  var keypadEl = document.querySelector('.ban-phim');

  if (!exprEl || !resultEl || !keypadEl) {
    return;
  }

  var state = {
    expression: '12 + 8 × 3',
    justEvaluated: true
  };

  window.__ex15State = state;
})();

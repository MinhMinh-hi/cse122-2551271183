'use strict';

(function () {
  var formEl = document.getElementById('frmClb');
  var resultEl = document.getElementById('ketQua');
  var nameEl = document.getElementById('hoTen');
  var idEl = document.getElementById('maSv');
  var emailEl = document.getElementById('email');
  var classEl = document.getElementById('lop');
  var goalEl = document.getElementById('mucTieu');
  var agreeEl = document.getElementById('camKet');

  if (!formEl || !resultEl || !nameEl || !idEl || !emailEl || !classEl || !agreeEl) {
    return;
  }

  window.__ex26Ready = Boolean(goalEl);
})();

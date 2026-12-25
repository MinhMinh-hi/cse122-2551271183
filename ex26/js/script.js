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

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function getSelectedSkill() {
    var checked = formEl.querySelector('input[name="kn"]:checked');
    return checked ? checked.value : 'HTML5 / CSS3';
  }

  function showAlert(isError, message) {
    resultEl.classList.remove('d-none', 'theme-success', 'theme-danger');
    resultEl.classList.add(isError ? 'theme-danger' : 'theme-success');
    resultEl.textContent = message;
  }

  window.__ex26Helpers = { getSelectedSkill: getSelectedSkill, showAlert: showAlert, emailRe: EMAIL_RE };
})();

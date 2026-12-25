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

  formEl.addEventListener('submit', function (event) {
    event.preventDefault();
    var hoTen = nameEl.value.trim();
    var maSv = idEl.value.trim();
    var email = emailEl.value.trim();

    if (!hoTen) {
      showAlert(true, 'Vui lòng nhập họ và tên.');
      nameEl.focus();
      return;
    }
    if (!maSv) {
      showAlert(true, 'Vui lòng nhập mã sinh viên.');
      idEl.focus();
      return;
    }
    if (!EMAIL_RE.test(email)) {
      showAlert(true, 'Vui lòng nhập địa chỉ email hợp lệ.');
      emailEl.focus();
      return;
    }
    if (!agreeEl.checked) {
      showAlert(true, 'Vui lòng xác nhận cam kết tham gia sinh hoạt CLB.');
      agreeEl.focus();
      return;
    }

    var goalNote = goalEl && goalEl.value.trim() ? ' — Mục tiêu: ' + goalEl.value.trim() : '';
    showAlert(
      false,
      'Đăng ký thành công! Sinh viên ' + hoTen + ' (' + maSv + ', lớp ' + classEl.value + ') — Kỹ năng: ' + getSelectedSkill() + goalNote + '.'
    );
  });

  formEl.addEventListener('reset', function () {
    resultEl.classList.add('d-none');
    resultEl.textContent = '';
  });
})();

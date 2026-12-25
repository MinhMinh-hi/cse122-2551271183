'use strict';

(function () {
  var formEl = document.getElementById('form-dk');
  var fields = {
    name: { input: document.getElementById('ho-ten'), msg: document.getElementById('tb-ho-ten') },
    email: { input: document.getElementById('email'), msg: document.getElementById('tb-email') },
    pass: { input: document.getElementById('mat-khau'), msg: document.getElementById('tb-mat-khau') },
    confirm: { input: document.getElementById('xac-nhan'), msg: document.getElementById('tb-xac-nhan') }
  };

  if (!formEl || !fields.name.input || !fields.email.input || !fields.pass.input || !fields.confirm.input) {
    return;
  }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldState(field, isValid, message) {
    field.input.classList.toggle('loi', !isValid);
    field.input.classList.toggle('dung', isValid);
    field.input.setAttribute('aria-invalid', isValid ? 'false' : 'true');
    if (field.msg) {
      field.msg.textContent = message;
      field.msg.classList.toggle('loi', !isValid);
      field.msg.classList.toggle('dung', isValid);
    }
    return isValid;
  }

  function validateName() {
    var val = fields.name.input.value.trim();
    if (!val) return setFieldState(fields.name, false, 'Vui lòng nhập họ và tên.');
    if (val.length < 2) return setFieldState(fields.name, false, 'Họ và tên phải có ít nhất 2 ký tự.');
    return setFieldState(fields.name, true, 'Hợp lệ.');
  }

  function validateEmail() {
    var val = fields.email.input.value.trim();
    if (!val) return setFieldState(fields.email, false, 'Vui lòng nhập địa chỉ email.');
    if (!EMAIL_RE.test(val)) return setFieldState(fields.email, false, 'Địa chỉ email không đúng định dạng.');
    return setFieldState(fields.email, true, 'Email hợp lệ.');
  }

  function validatePass() {
    var val = fields.pass.input.value;
    if (!val) return setFieldState(fields.pass, false, 'Vui lòng nhập mật khẩu.');
    if (val.length < 6) return setFieldState(fields.pass, false, 'Mật khẩu phải có tối thiểu 6 ký tự.');
    return setFieldState(fields.pass, true, 'Mật khẩu hợp lệ.');
  }

  function validateConfirm() {
    var val = fields.confirm.input.value;
    if (!val) return setFieldState(fields.confirm, false, 'Vui lòng xác nhận lại mật khẩu.');
    if (val !== fields.pass.input.value) return setFieldState(fields.confirm, false, 'Mật khẩu xác nhận không khớp.');
    return setFieldState(fields.confirm, true, 'Mật khẩu khớp.');
  }

  fields.name.input.addEventListener('input', validateName);
  fields.email.input.addEventListener('blur', validateEmail);
  fields.pass.input.addEventListener('input', function () {
    validatePass();
    if (fields.confirm.input.value) {
      validateConfirm();
    }
  });
  fields.confirm.input.addEventListener('input', validateConfirm);

  formEl.addEventListener('submit', function (event) {
    event.preventDefault();
    var okName = validateName();
    var okEmail = validateEmail();
    var okPass = validatePass();
    var okConfirm = validateConfirm();

    if (!okName) { fields.name.input.focus(); return; }
    if (!okEmail) { fields.email.input.focus(); return; }
    if (!okPass) { fields.pass.input.focus(); return; }
    if (!okConfirm) { fields.confirm.input.focus(); return; }

    var summary = formEl.querySelector('.ket-qua-form');
    if (!summary) {
      summary = document.createElement('p');
      summary.className = 'ket-qua-form tb dung';
      summary.setAttribute('role', 'status');
      summary.setAttribute('aria-live', 'polite');
      formEl.appendChild(summary);
    }
    summary.textContent = 'Đăng ký thành công cho ' + fields.name.input.value.trim() + ' (' + fields.email.input.value.trim() + ')!';
  });
})();

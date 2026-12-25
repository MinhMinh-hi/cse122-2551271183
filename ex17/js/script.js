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

  window.__ex17Ready = true;
})();

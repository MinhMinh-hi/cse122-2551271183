'use strict';

(function () {
  var DAYS_VI = [
    'Chủ Nhật',
    'Thứ Hai',
    'Thứ Ba',
    'Thứ Tư',
    'Thứ Năm',
    'Thứ Sáu',
    'Thứ Bảy'
  ];

  var resultEl = document.getElementById('ket-qua');
  var greetingEl = document.getElementById('loi-chao');
  var formEl = document.getElementById('form-lich');
  var dayInput = document.getElementById('inp-ngay');
  var monthInput = document.getElementById('inp-thang');
  var yearInput = document.getElementById('inp-nam');

  if (!resultEl || !greetingEl || !formEl || !dayInput || !monthInput || !yearInput) {
    return;
  }

  window.__ex12State = {
    days: DAYS_VI,
    ready: true
  };
})();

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

  function getGreetingByHour(hour) {
    if (hour >= 5 && hour < 12) {
      return 'Chào buổi sáng!';
    }
    if (hour >= 12 && hour < 18) {
      return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
  }

  function isValidDate(day, month, year) {
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
      return false;
    }
    if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }
    var d = new Date(year, month - 1, day);
    d.setFullYear(year);
    return d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day;
  }

  function setInputsValidity(isValid) {
    [dayInput, monthInput, yearInput].forEach(function (inp) {
      inp.setAttribute('aria-invalid', isValid ? 'false' : 'true');
    });
  }

  function renderCalendar(day, month, year) {
    var d = new Date(year, month - 1, day);
    d.setFullYear(year);
    var dayName = DAYS_VI[d.getDay()];

    var yearNode = resultEl.querySelector('.nam');
    var monthNode = resultEl.querySelector('.thang');
    var dayNode = resultEl.querySelector('.ngay');
    var dowNode = resultEl.querySelector('.thu');

    if (yearNode) yearNode.textContent = String(year);
    if (monthNode) monthNode.textContent = 'Tháng ' + month;
    if (dayNode) dayNode.textContent = String(day);
    if (dowNode) dowNode.textContent = dayName;

    setInputsValidity(true);
    greetingEl.textContent = getGreetingByHour(new Date().getHours());
  }

  formEl.addEventListener('submit', function (event) {
    event.preventDefault();
    var day = parseInt(dayInput.value, 10);
    var month = parseInt(monthInput.value, 10);
    var year = parseInt(yearInput.value, 10);

    if (!isValidDate(day, month, year)) {
      setInputsValidity(false);
      greetingEl.textContent = 'Ngày tháng năm không hợp lệ! Vui lòng kiểm tra lại.';
      dayInput.focus();
      return;
    }

    renderCalendar(day, month, year);
  });

  var now = new Date();
  dayInput.value = String(now.getDate());
  monthInput.value = String(now.getMonth() + 1);
  yearInput.value = String(now.getFullYear());
  renderCalendar(now.getDate(), now.getMonth() + 1, now.getFullYear());
})();

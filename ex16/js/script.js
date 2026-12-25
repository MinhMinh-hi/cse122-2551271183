'use strict';

(function () {
  var STORAGE_KEY = 'cse122_ex16_todos';
  var DEFAULT_TASKS = [
    { id: 1, text: 'Ôn tập HTML5 Semantic & Accessibility', done: true },
    { id: 2, text: 'Hoàn thiện bài tập JavaScript To-do List', done: false },
    { id: 3, text: 'Kiểm tra giao diện Responsive trên Mobile 390px', done: false }
  ];

  var formEl = document.getElementById('form-viec');
  var inputEl = document.getElementById('o-nhap-viec');
  var listEl = document.getElementById('danh-sach');
  var statusEl = document.getElementById('chan-trang');

  if (!formEl || !inputEl || !listEl || !statusEl) {
    return;
  }

  window.__ex16DefaultCount = DEFAULT_TASKS.length;
  window.__ex16StorageKey = STORAGE_KEY;
})();

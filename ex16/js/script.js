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

  function loadTasks() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (e) {
      // Ignore storage restrictions
    }
    return DEFAULT_TASKS.slice();
  }

  function saveTasks(items) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  var tasks = loadTasks();

  function renderTasks() {
    listEl.innerHTML = '';
    tasks.forEach(function (task) {
      var li = document.createElement('li');
      li.className = 'viec' + (task.done ? ' done' : '');
      li.dataset.id = String(task.id);

      var toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'o-kiem';
      toggleBtn.setAttribute('aria-pressed', task.done ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', (task.done ? 'Bỏ đánh dấu hoàn thành: ' : 'Đánh dấu hoàn thành: ') + task.text);

      var textSpan = document.createElement('span');
      textSpan.className = 'ten-viec';
      textSpan.textContent = task.text;

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'nut-xoa';
      delBtn.textContent = 'Xoá';
      delBtn.setAttribute('aria-label', 'Xoá việc: ' + task.text);

      li.appendChild(toggleBtn);
      li.appendChild(textSpan);
      li.appendChild(delBtn);
      listEl.appendChild(li);
    });

    var remaining = tasks.filter(function (t) { return !t.done; }).length;
    statusEl.textContent = 'Còn ' + remaining + ' việc chưa hoàn thành';
  }

  formEl.addEventListener('submit', function (event) {
    event.preventDefault();
    var text = inputEl.value.trim();
    if (!text) {
      inputEl.focus();
      return;
    }
    tasks.push({ id: Date.now(), text: text, done: false });
    saveTasks(tasks);
    inputEl.value = '';
    renderTasks();
    inputEl.focus();
  });

  listEl.addEventListener('click', function (event) {
    var row = event.target.closest('li.viec');
    if (!row) {
      return;
    }
    var id = Number(row.dataset.id);
    if (event.target.closest('.nut-xoa')) {
      tasks = tasks.filter(function (t) { return t.id !== id; });
      saveTasks(tasks);
      renderTasks();
      return;
    }
    if (event.target.closest('.o-kiem') || event.target.closest('.ten-viec')) {
      tasks = tasks.map(function (t) {
        return t.id === id ? { id: t.id, text: t.text, done: !t.done } : t;
      });
      saveTasks(tasks);
      renderTasks();
    }
  });

  renderTasks();
})();

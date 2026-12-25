'use strict';

(function () {
  var STORAGE_KEY = 'cse122_ex22_theme';
  var toggleBtn = document.getElementById('cong-gat');
  var statusEl = document.getElementById('trang-thai');

  if (!toggleBtn || !statusEl) {
    return;
  }

  function readSavedTheme() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function saveTheme(isDark) {
    try {
      window.localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  function applyTheme(isDark) {
    document.body.classList.toggle('toi', isDark);
    document.documentElement.classList.toggle('force-light', !isDark);
    toggleBtn.setAttribute('aria-checked', isDark ? 'true' : 'false');
    statusEl.textContent = isDark
      ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
      : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
  }

  toggleBtn.addEventListener('click', function () {
    var nextIsDark = !document.body.classList.contains('toi');
    applyTheme(nextIsDark);
    saveTheme(nextIsDark);
  });

  var saved = readSavedTheme();
  var initialDark = saved ? saved === 'dark' : document.body.classList.contains('toi');
  applyTheme(initialDark);
})();

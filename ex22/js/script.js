'use strict';

(function () {
  var STORAGE_KEY = 'cse122_ex22_theme';
  var toggleBtn = document.getElementById('cong-gat');
  var statusEl = document.getElementById('trang-thai');

  if (!toggleBtn || !statusEl) {
    return;
  }

  function applyTheme(isDark) {
    document.body.classList.toggle('toi', isDark);
    document.documentElement.classList.toggle('force-light', !isDark);
    toggleBtn.setAttribute('aria-checked', isDark ? 'true' : 'false');
    statusEl.textContent = isDark
      ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
      : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
  }

  applyTheme(document.body.classList.contains('toi'));
})();

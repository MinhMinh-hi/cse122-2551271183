'use strict';

(function () {
  var STORAGE_KEY = 'cse122_ex22_theme';
  var toggleBtn = document.getElementById('cong-gat');
  var statusEl = document.getElementById('trang-thai');

  if (!toggleBtn || !statusEl) {
    return;
  }

  window.__ex22StorageKey = STORAGE_KEY;
})();

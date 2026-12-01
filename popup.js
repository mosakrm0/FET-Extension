/* ============================================================
   FET Portal 95 — Popup Script
   Persists bauTheme and bauEnabled to chrome.storage.local
   ============================================================ */
(function () {
  'use strict';

  const body = document.getElementById('popup');
  const enabledCheckbox = document.getElementById('enabledCheckbox');
  const themeLight = document.getElementById('themeLight');
  const themeDark = document.getElementById('themeDark');

  function applyUI(theme, enabled) {
    const isDark = theme === 'dark';
    body.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeDark.checked = isDark;
    themeLight.checked = !isDark;
    enabledCheckbox.checked = enabled !== false;
  }

  chrome.storage.local.get(['bauTheme', 'bauEnabled'], function (result) {
    const theme = result.bauTheme === 'dark' ? 'dark' : 'light';
    const enabled = result.bauEnabled !== false;
    applyUI(theme, enabled);
  });

  enabledCheckbox.addEventListener('change', function () {
    chrome.storage.local.set({ bauEnabled: enabledCheckbox.checked });
  });

  themeLight.addEventListener('change', function () {
    if (themeLight.checked) {
      body.setAttribute('data-theme', 'light');
      chrome.storage.local.set({ bauTheme: 'light' });
    }
  });

  themeDark.addEventListener('change', function () {
    if (themeDark.checked) {
      body.setAttribute('data-theme', 'dark');
      chrome.storage.local.set({ bauTheme: 'dark' });
    }
  });
})();

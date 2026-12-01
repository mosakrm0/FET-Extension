/* ============================================================
   FET Portal 95 — Content Script (Isolated World)
   Bridges chrome.storage.local <-> page MAIN world
   Injects Tajawal font + modern-ui.js when enabled
   ============================================================ */
(function () {
  'use strict';

  if (window.__FET95_CONTENT_LOADED__) return;
  window.__FET95_CONTENT_LOADED__ = true;

  function applyThemeToDOM(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    try { localStorage.setItem('bau-theme', t); } catch (e) {}
    document.documentElement.setAttribute('data-theme', t);
    if (document.body) {
      document.body.setAttribute('data-theme', t);
    }
    window.dispatchEvent(new CustomEvent('fet95-theme-sync', { detail: { theme: t } }));
  }

  function injectAssets() {
    const parent = document.head || document.documentElement;
    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap';
    parent.appendChild(font);

    const scripts = [
      'modern-ui.js',
      'modules/grades-plan.js',
      'modules/registration.js',
      'modules/portal-apps.js',
      'modules/bootstrap.js'
    ];
    for (let i = 0; i < scripts.length; i++) {
      const script = document.createElement('script');
      script.src = chrome.runtime.getURL(scripts[i]);
      script.charset = 'utf-8';
      script.async = false;
      parent.appendChild(script);
    }
  }

  function startBodyObserver() {
    const observer = new MutationObserver(function (mutations) {
      for (const m of mutations) {
        if (m.attributeName === 'data-theme' && document.body) {
          const theme = document.body.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
          document.documentElement.setAttribute('data-theme', theme);
          try {
            chrome.storage.local.set({ bauTheme: theme });
          } catch (e) {}
        }
      }
    });

    if (document.body) {
      observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
    } else {
      document.addEventListener('DOMContentLoaded', function () {
        if (document.body) {
          observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
        }
      });
    }
  }

  // Initial load from chrome.storage.local
  try {
    chrome.storage.local.get(['bauTheme', 'bauEnabled'], function (result) {
      const enabled = result.bauEnabled !== false;
      const theme = result.bauTheme === 'dark' ? 'dark' : 'light';

      if (!enabled) {
        document.documentElement.setAttribute('data-fet95-disabled', 'true');
        if (document.body) document.body.classList.remove('bau-modern');
        return;
      }

      document.documentElement.removeAttribute('data-fet95-disabled');
      applyThemeToDOM(theme);
      injectAssets();
      startBodyObserver();
    });
  } catch (e) {
    // Fallback if storage is unavailable
    injectAssets();
    startBodyObserver();
  }

  // Live sync across all open tabs when popup or another tab changes settings
  try {
    chrome.storage.onChanged.addListener(function (changes, areaName) {
      if (areaName !== 'local') return;
      if (changes.bauEnabled) {
        window.location.reload();
        return;
      }
      if (changes.bauTheme) {
        applyThemeToDOM(changes.bauTheme.newValue);
      }
    });
  } catch (e) {}
})();

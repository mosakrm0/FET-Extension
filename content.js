/* ============================================================
   BAU Portal 95 — Content Script (Isolated World)
   Bridges chrome.storage.local <-> page MAIN world
   Cloaks page at document_start to prevent legacy/unstyled FOUC,
   waits for styles.css + DOMContentLoaded, then injects scripts
   ============================================================ */
(function () {
  'use strict';

  if (window.__FET95_CONTENT_LOADED__) return;
  window.__FET95_CONTENT_LOADED__ = true;

  let lastSyncedTheme = null;
  let isApplyingTheme = false;
  let observerStarted = false;
  let assetsInjected = false;
  let scriptsInjected = false;
  let cssReady = false;
  let domReady = document.readyState !== 'loading';

  /* Synchronous boot cloak at document_start to eliminate login/desktop flash */
  let hintTheme = 'light';
  try {
    if (localStorage.getItem('bau-theme') === 'dark') hintTheme = 'dark';
  } catch (e) {}
  if (hintTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  const cloakStyle = document.createElement('style');
  cloakStyle.id = 'fet95-boot-cloak';
  cloakStyle.textContent =
    'html:not([data-fet95-ready="true"]):not([data-fet95-disabled="true"]),' +
    'html:not([data-fet95-ready="true"]):not([data-fet95-disabled="true"]) body{' +
    'visibility:hidden!important;background:#008080!important;}' +
    'html[data-theme="dark"]:not([data-fet95-ready="true"]):not([data-fet95-disabled="true"]),' +
    'html[data-theme="dark"]:not([data-fet95-ready="true"]):not([data-fet95-disabled="true"]) body{' +
    'background:#092626!important;}';
  (document.head || document.documentElement).appendChild(cloakStyle);

  function revealPage() {
    document.documentElement.setAttribute('data-fet95-ready', 'true');
    const cloak = document.getElementById('fet95-boot-cloak');
    if (cloak && cloak.parentNode) cloak.parentNode.removeChild(cloak);
  }

  const safetyTimer = setTimeout(revealPage, 2500);

  function applyThemeToDOM(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    lastSyncedTheme = t;
    isApplyingTheme = true;
    try { localStorage.setItem('bau-theme', t); } catch (e) {}
    document.documentElement.setAttribute('data-theme', t);
    if (document.body) {
      document.body.setAttribute('data-theme', t);
    }
    isApplyingTheme = false;
    window.dispatchEvent(new CustomEvent('fet95-theme-sync', { detail: { theme: t } }));
  }

  function tryInjectScripts() {
    if (!assetsInjected || !cssReady || !domReady || scriptsInjected) return;
    scriptsInjected = true;

    const parent = document.head || document.documentElement;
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
      if (i === scripts.length - 1) {
        const done = function () {
          clearTimeout(safetyTimer);
          if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(revealPage);
          } else {
            setTimeout(revealPage, 0);
          }
        };
        script.addEventListener('load', done, { once: true });
        script.addEventListener('error', done, { once: true });
      }
      parent.appendChild(script);
    }
  }

  if (!domReady) {
    document.addEventListener('DOMContentLoaded', function () {
      domReady = true;
      tryInjectScripts();
    }, { once: true });
  }

  function injectAssets() {
    if (assetsInjected) return;
    assetsInjected = true;

    const parent = document.head || document.documentElement;
    const styleLink = document.createElement('link');
    styleLink.id = 'fet95-styles';
    styleLink.rel = 'stylesheet';
    styleLink.href = chrome.runtime.getURL('styles.css');

    const cssFallback = setTimeout(function () {
      cssReady = true;
      tryInjectScripts();
    }, 1500);

    const onCssReady = function () {
      clearTimeout(cssFallback);
      cssReady = true;
      tryInjectScripts();
    };
    styleLink.addEventListener('load', onCssReady, { once: true });
    styleLink.addEventListener('error', onCssReady, { once: true });
    parent.appendChild(styleLink);

    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap';
    parent.appendChild(font);

    if (document.readyState !== 'loading') domReady = true;
    tryInjectScripts();
  }

  function startBodyObserver() {
    if (observerStarted) return;
    observerStarted = true;

    const observer = new MutationObserver(function (mutations) {
      if (isApplyingTheme) return;
      for (const m of mutations) {
        if (m.attributeName === 'data-theme' && document.body) {
          const theme = document.body.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
          if (theme === lastSyncedTheme) continue;
          lastSyncedTheme = theme;
          document.documentElement.setAttribute('data-theme', theme);
          try {
            chrome.storage.local.set({ bauTheme: theme }, function () {
              if (chrome.runtime && chrome.runtime.lastError) {
                /* ignore storage write error */
              }
            });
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
      }, { once: true });
    }
  }

  function showReloadBanner() {
    if (document.getElementById('fet95-reload-banner')) return;
    const host = document.body || document.documentElement;
    if (!host) return;

    const banner = document.createElement('div');
    banner.id = 'fet95-reload-banner';
    banner.setAttribute('dir', 'rtl');
    banner.setAttribute('role', 'status');
    banner.style.cssText =
      'position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:2147483647;' +
      'background:#C0C0C0;color:#000;border:2px solid #000;box-shadow:inset 1px 1px 0 #FFF,inset -1px -1px 0 #808080,2px 2px 8px rgba(0,0,0,0.35);' +
      'padding:8px 12px;display:flex;align-items:center;gap:10px;font-family:Tahoma,Arial,sans-serif;font-size:13px;max-width:92vw;flex-wrap:wrap;';

    const msg = document.createElement('span');
    msg.textContent = 'تم إيقاف واجهة Windows 95. أعد تحميل الصفحة لاستعادة الواجهة الأصلية.';

    const btnStyle =
      'background:#C0C0C0;color:#000;border:1px solid #000;box-shadow:inset 1px 1px 0 #FFF,inset -1px -1px 0 #808080;' +
      'padding:3px 10px;cursor:pointer;font-family:inherit;font-size:12px;font-weight:bold;';

    const reloadBtn = document.createElement('button');
    reloadBtn.type = 'button';
    reloadBtn.textContent = 'إعادة تحميل الآن';
    reloadBtn.style.cssText = btnStyle;
    reloadBtn.addEventListener('click', function () {
      window.location.reload();
    });

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = 'إغلاق';
    closeBtn.style.cssText = btnStyle;
    closeBtn.addEventListener('click', function () {
      if (banner.parentNode) banner.parentNode.removeChild(banner);
    });

    banner.appendChild(msg);
    banner.appendChild(reloadBtn);
    banner.appendChild(closeBtn);
    host.appendChild(banner);
  }

  // Initial load from chrome.storage.local
  try {
    chrome.storage.local.get(['bauTheme', 'bauEnabled'], function (result) {
      const hasError = Boolean(chrome.runtime && chrome.runtime.lastError) || !result;
      const enabled = hasError ? true : result.bauEnabled !== false;
      const theme = !hasError && result.bauTheme === 'dark' ? 'dark' : 'light';

      if (!enabled) {
        clearTimeout(safetyTimer);
        document.documentElement.setAttribute('data-fet95-disabled', 'true');
        revealPage();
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
    applyThemeToDOM('light');
    injectAssets();
    startBodyObserver();
  }

  // Live sync across all open tabs when popup or another tab changes settings
  try {
    chrome.storage.onChanged.addListener(function (changes, areaName) {
      if (areaName !== 'local') return;
      if (changes.bauEnabled) {
        const enabled = changes.bauEnabled.newValue !== false;
        const styleLink = document.getElementById('fet95-styles');
        if (enabled) {
          const oldBanner = document.getElementById('fet95-reload-banner');
          if (oldBanner && oldBanner.parentNode) oldBanner.parentNode.removeChild(oldBanner);

          document.documentElement.removeAttribute('data-fet95-disabled');
          if (styleLink) styleLink.disabled = false;
          if (!assetsInjected) {
            try {
              chrome.storage.local.get(['bauTheme'], function (res) {
                const hasErr = Boolean(chrome.runtime && chrome.runtime.lastError) || !res;
                const t = !hasErr && res.bauTheme === 'dark' ? 'dark' : 'light';
                applyThemeToDOM(t);
                injectAssets();
                startBodyObserver();
              });
            } catch (e) {
              applyThemeToDOM('light');
              injectAssets();
              startBodyObserver();
            }
          } else {
            if (document.body) document.body.classList.add('bau-modern');
            revealPage();
          }
        } else {
          document.documentElement.setAttribute('data-fet95-disabled', 'true');
          revealPage();
          if (styleLink) styleLink.disabled = true;
          if (document.body) document.body.classList.remove('bau-modern');
          if (assetsInjected) showReloadBanner();
        }
      }
      if (changes.bauTheme) {
        applyThemeToDOM(changes.bauTheme.newValue);
      }
    });
  } catch (e) {}
})();

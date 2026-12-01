/* ============================================================
   BAU Portal 95 — Bootstrap Loader
   Executes last (after modern-ui.js and all feature modules)
   so initial page render uses every upgraded dashboard module.
   ============================================================ */
(function () {
  'use strict';

  if (window.__FET95_BOOTSTRAPPED__) return;
  window.__FET95_BOOTSTRAPPED__ = true;

  if (!window.BAU95) {
    console.warn('[FET95] window.BAU95 not found; skipping bootstrap.');
    return;
  }

  if (typeof window.doOnLoad === 'function') {
    try {
      window.doOnLoad();
    } catch (e) {
      console.error('[FET95] doOnLoad error:', e);
    }
  }

  console.log('[FET95] Win95 Remastered Desktop OS & modules bootstrapped ✅');
})();

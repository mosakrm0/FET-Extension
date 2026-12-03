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
    console.warn('[BAU95] window.BAU95 not found; skipping bootstrap.');
    return;
  }

  const eqItem = document.getElementById('bauStartEq');
  if (eqItem && typeof window.showEqualizationForm === 'function') {
    eqItem.hidden = false;
  }

  if (typeof window.doOnLoad === 'function') {
    const origDoOnLoad = window.doOnLoad;
    let didRun = false;
    window.doOnLoad = function () {
      didRun = true;
      return origDoOnLoad.apply(this, arguments);
    };

    const runDoOnLoad = function () {
      try {
        window.doOnLoad();
      } catch (e) {
        console.error('[BAU95] doOnLoad error:', e);
      }
    };

    if (document.readyState === 'complete') {
      runDoOnLoad();
    } else {
      window.addEventListener('load', function () {
        if (!didRun) runDoOnLoad();
      }, { once: true });
    }
  }

  console.log('[BAU95] Win95 Remastered Desktop OS & modules bootstrapped ✅');
})();

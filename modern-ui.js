/* ============================================================
   BAU Portal 95 — Win95 Remastered Interactive Desktop OS Core
   MAIN-world Shell & Shared BAU95 UI Runtime:
   - Interactive Win95 Desktop + Shortcut Icons + Student Widget
   - Single Active Tabbed App Window (Minimize / Maximize / Restore)
   - Authentic Win95 Start Menu ("BAU 95" vertical banner)
   - Win95 Network Logon Dialog (zero icon overlap, real error check)
   - Null-safe legacy sendRMIRequest patch
   - Shared window.BAU95 namespace for modular App Dashboards
   ============================================================ */
(function () {
  'use strict';

  if (window.__FET95_UI_LOADED__) return;
  window.__FET95_UI_LOADED__ = true;

  /* ── Colorful Retro 32px/16px SVG Icons ─────────────────── */
  const IC = {
    announcements: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" fill="#FFD54F" stroke="#000" stroke-width="1.5"/><path d="M13.73 21a2 2 0 0 1-3.46 0" fill="none" stroke="#000" stroke-width="1.5"/></svg>',
    payment: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" fill="#81C784" stroke="#000" stroke-width="1.5"/><rect x="2" y="8" width="20" height="3" fill="#000080"/><rect x="5" y="14" width="6" height="2" fill="#FFD54F"/></svg>',
    register: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 4h14v17H5z" fill="#FFF" stroke="#000" stroke-width="1.5"/><rect x="8" y="2" width="8" height="4" fill="#D2B48C" stroke="#000" stroke-width="1.5"/><path d="M8 13l2.5 2.5L16 10" fill="none" stroke="#007A3D" stroke-width="2"/></svg>',
    plan: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" fill="#4FC3F7" stroke="#000" stroke-width="1.5"/><rect x="13" y="3" width="8" height="8" fill="#FFD54F" stroke="#000" stroke-width="1.5"/><rect x="3" y="13" width="8" height="8" fill="#81C784" stroke="#000" stroke-width="1.5"/><rect x="13" y="13" width="8" height="8" fill="#E57373" stroke="#000" stroke-width="1.5"/></svg>',
    grades: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" fill="#FFF" stroke="#000" stroke-width="1.5"/><rect x="6" y="13" width="3" height="5" fill="#E57373"/><rect x="10.5" y="9" width="3" height="9" fill="#FFD54F"/><rect x="15" y="6" width="3" height="12" fill="#007A3D"/></svg>',
    services: '<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#B0BEC5" stroke="#000" stroke-width="1.5"/><circle cx="12" cy="12" r="3" fill="#FFF" stroke="#000" stroke-width="1.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#000" stroke-width="2"/></svg>',
    questions: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M21 15H7l-4 4V4h18z" fill="#FFF59D" stroke="#000" stroke-width="1.5"/><line x1="7" y1="8" x2="17" y2="8" stroke="#000080" stroke-width="1.5"/><line x1="7" y1="11.5" x2="14" y2="11.5" stroke="#000080" stroke-width="1.5"/></svg>',
    password: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" fill="#FFD54F" stroke="#000" stroke-width="1.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="#000" stroke-width="2"/><circle cx="12" cy="15.5" r="1.5" fill="#000"/></svg>',
    transfer: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="2" y="4" width="9" height="11" fill="#90CAF9" stroke="#000" stroke-width="1.5"/><rect x="13" y="9" width="9" height="11" fill="#A5D6A7" stroke="#000" stroke-width="1.5"/><path d="M11 7h5l-2-2M13 17H8l2 2" fill="none" stroke="#000" stroke-width="1.5"/></svg>',
    logout: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="3" y="3" width="10" height="18" fill="#E57373" stroke="#000" stroke-width="1.5"/><path d="M13 12h8m-3-3l3 3-3 3" fill="none" stroke="#000" stroke-width="2"/></svg>',
    univ: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M2 20h20M4 20V10M20 20V10M12 2L2 8h20L12 2z" fill="#E0E0E0" stroke="#000" stroke-width="1.5"/><path d="M8 11v6M12 11v6M16 11v6" stroke="#000080" stroke-width="2"/></svg>',
    startFlag: '<svg width="16" height="16" viewBox="0 0 16 16"><rect x="1" y="1" width="6" height="6" fill="#FF3D00"/><rect x="9" y="1" width="6" height="6" fill="#00C853"/><rect x="1" y="9" width="6" height="6" fill="#2979FF"/><rect x="9" y="9" width="6" height="6" fill="#FFD600"/></svg>',
    print: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5h20v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    desktop: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" fill="#008080" stroke="#000" stroke-width="1.5"/><rect x="8" y="17" width="8" height="3" fill="#C0C0C0" stroke="#000" stroke-width="1.5"/><line x1="5" y1="20" x2="19" y2="20" stroke="#000" stroke-width="2"/></svg>',
    equalization: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" fill="#E8F5E9" stroke="#000" stroke-width="1.5"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#000080" stroke-width="1.5"/><circle cx="17" cy="17" r="3" fill="#FFD54F" stroke="#000" stroke-width="1.2"/></svg>',
    computer: '<svg width="48" height="48" viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="26" fill="#C0C0C0" stroke="#000" stroke-width="2"/><rect x="10" y="10" width="28" height="18" fill="#008080" stroke="#000" stroke-width="1.5"/><rect x="18" y="32" width="12" height="5" fill="#808080" stroke="#000" stroke-width="2"/><rect x="10" y="37" width="28" height="5" fill="#C0C0C0" stroke="#000" stroke-width="2"/><circle cx="24" cy="19" r="4" fill="#FFD54F" stroke="#000" stroke-width="1.5"/></svg>'
  };

  /* ── Helpers ────────────────────────────────────────────── */
  function _esc(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function _val(v) {
    return v == null ? '' : String(v);
  }

  function _safeText(v) {
    return _esc(_decode(v));
  }

  function _sanitizeTitle(html) {
    if (html == null) return '';
    return String(html)
      .replace(/<\s*(script|iframe|object|embed|svg|style|form|input|button|textarea|select|img|link|meta)\b[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, '')
      .replace(/<\s*(script|iframe|object|embed|svg|style|form|input|button|textarea|select|img|link|meta)\b[^>]*\/?>/gi, '')
      .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/\b(?:href|src)\s*=\s*(["'])\s*(?:javascript|vbscript|data:text\/html)[^"']*\1/gi, '');
  }

  let _decodeEl = null;
  function _decode(str) {
    let s = _val(str);
    if (s.indexOf('&') === -1 && s.indexOf('<') === -1) return s.replace(/\u00A0/g, ' ');
    if (!_decodeEl) _decodeEl = document.createElement('textarea');
    for (let pass = 0; pass < 2; pass++) {
      _decodeEl.innerHTML = s;
      const next = _decodeEl.value || '';
      if (next === s) break;
      s = next;
      if (s.indexOf('&') === -1 && s.indexOf('<') === -1) break;
    }
    return s.replace(/\u00A0/g, ' ');
  }

  function _getTheme() {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    try { return localStorage.getItem('bau-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; }
  }

  function _syncThemeUI(theme) {
    const isDark = theme === 'dark';
    const lbl = document.getElementById('bauLbl');
    if (lbl) lbl.textContent = isDark ? 'نهاري' : 'ليلي';
    const fab = document.getElementById('bauThemeFab');
    if (fab) fab.textContent = isDark ? '☀️ نهاري' : '🌙 ليلي';
  }

  function _setTheme(t) {
    const theme = t === 'dark' ? 'dark' : 'light';
    try { localStorage.setItem('bau-theme', theme); } catch (e) {}
    document.documentElement.setAttribute('data-theme', theme);
    if (document.body) document.body.setAttribute('data-theme', theme);
    _syncThemeUI(theme);
  }

  function _toggleTheme() {
    _setTheme(_getTheme() === 'dark' ? 'light' : 'dark');
  }

  window.addEventListener('fet95-theme-sync', function (e) {
    if (e && e.detail && e.detail.theme) _syncThemeUI(e.detail.theme);
  });

  function _basePath() {
    const p = window.location.pathname;
    const idx = p.indexOf('/reg_new/');
    return idx > -1 ? p.substring(0, idx) + '/reg_new' : '/reg_new';
  }

  const _clockTimers = {};
  function _startClock(elId) {
    if (_clockTimers[elId]) {
      clearInterval(_clockTimers[elId]);
      delete _clockTimers[elId];
    }
    let sawEl = false;
    function tick() {
      const el = document.getElementById(elId);
      if (!el) {
        if (sawEl && _clockTimers[elId]) {
          clearInterval(_clockTimers[elId]);
          delete _clockTimers[elId];
        }
        return;
      }
      sawEl = true;
      const now = new Date();
      el.textContent = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    }
    tick();
    _clockTimers[elId] = setInterval(tick, 15000);
  }

  function _errorCard(title, message, showReload) {
    return '<div class="bau-card">' +
      '<div class="bau-card-header"><h2>' + _esc(title || 'تنبيه النظام') + '</h2></div>' +
      '<div class="bau-card-body"><div class="bau-error-state">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="40" height="40"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>' +
      '<p>' + _esc(message || 'جاري تحميل البيانات... يرجى الانتظار أو إعادة تحميل الصفحة') + '</p>' +
      (showReload ? '<button type="button" class="bau-btn-primary" onclick="window.location.reload()">إعادة تحميل الصفحة</button>' : '') +
      '</div></div></div>';
  }

  /* ── 1. LOGIN PAGE (Win95 Network Logon Dialog) ─────────── */
  const loginForm = document.querySelector('form[action*="login"]');
  if (loginForm) {
    const action = loginForm.getAttribute('action') || '/reg_new/actions/login';
    const method = (loginForm.getAttribute('method') || 'post').toLowerCase();
    const enctype = loginForm.getAttribute('enctype') || '';
    const origUserInput = loginForm.querySelector('input[type="text"], input:not([type])');
    const origPassInput = loginForm.querySelector('input[type="password"]');
    const userFieldName = (origUserInput && origUserInput.getAttribute('name')) || 'username';
    const passFieldName = (origPassInput && origPassInput.getAttribute('name')) || 'password';
    const userMaxLen = origUserInput ? origUserInput.getAttribute('maxlength') : null;
    const passMaxLen = origPassInput ? origPassInput.getAttribute('maxlength') : null;
    let forgotHref = '';
    let portalHref = '';
    let college = 'بوابة الطالب الإلكترونية';

    let hiddenInputsHTML = '';
    const hiddens = loginForm.querySelectorAll('input[type="hidden"]');
    for (let hi = 0; hi < hiddens.length; hi++) {
      const hName = hiddens[hi].getAttribute('name');
      const hVal = hiddens[hi].getAttribute('value') || '';
      if (hName) {
        hiddenInputsHTML += '<input type="hidden" name="' + _esc(hName) + '" value="' + _esc(hVal) + '">';
      }
    }

    const allLinks = document.querySelectorAll('a[href]');
    for (let li = 0; li < allLinks.length; li++) {
      const lh = allLinks[li].getAttribute('href') || '';
      if (lh.indexOf('stpass') > -1 || lh.indexOf('stpwd') > -1) forgotHref = lh;
      if (lh.indexOf('UserPortal') > -1) portalHref = lh;
    }

    const blueF = document.querySelectorAll('font[color="#0000FF"], font[color="blue"]');
    for (let fi = 0; fi < blueF.length; fi++) {
      const ft = (blueF[fi].textContent || '').trim();
      if (ft.indexOf('كلية') > -1 || ft.indexOf('مركز الجامعة') > -1 || ft.indexOf('الدراسات العليا') > -1) { college = ft; break; }
    }

    // Only show error banner for real login errors (ignore headings like "دخول الطلاب :")
    let loginErrorText = '';
    const errKeywords = ['خطأ', 'غير صحيح', 'فشل', 'موقوف', 'انتهت', 'حاول', 'تأكد', 'error', 'invalid'];
    const errNodes = document.querySelectorAll('font[color="red"], font[color="#FF0000"], font[color="#ff0000"], [style*="color:red"], [style*="color: red"]');
    for (let ei = 0; ei < errNodes.length; ei++) {
      const txt = (errNodes[ei].textContent || '').trim();
      const lower = txt.toLowerCase();
      if (txt && errKeywords.some(function (kw) { return lower.indexOf(kw) > -1; })) {
        loginErrorText = txt;
        break;
      }
    }

    const theme = _getTheme();
    const enctypeAttr = enctype ? ' enctype="' + _esc(enctype) + '"' : '';
    const userMaxAttr = userMaxLen ? ' maxlength="' + _esc(userMaxLen) + '"' : '';
    const passMaxAttr = passMaxLen ? ' maxlength="' + _esc(passMaxLen) + '"' : '';
    document.body.innerHTML =
      '<div class="bau-login-container">' +
      '<div class="bau-login-wrapper">' +
      '<div class="win95-window bau-login-card">' +
      '<div class="win95-titlebar">' +
      '<div class="win95-titlebar-title"><span class="win95-app-icon">' + IC.univ + '</span><span>تسجيل الدخول إلى شبكة البوابة — Windows 95</span></div>' +
      '<div class="win95-titlebar-controls"><span class="win95-win-btn" aria-hidden="true">?</span><span class="win95-win-btn" aria-hidden="true">×</span></div>' +
      '</div>' +
      '<div class="bau-login-dialog-body">' +
      '<div class="bau-login-emblem">' +
      '<div class="bau-login-computer">' + IC.computer + '</div>' +
      '<div class="bau-login-brand">' +
      '<h1 class="bau-login-title">جامعة البلقاء التطبيقية</h1>' +
      '<p class="bau-login-college">' + _esc(college) + '</p>' +
      '<p class="bau-login-system">نظام التسجيل الإلكتروني</p>' +
      '</div>' +
      '</div>' +
      (loginErrorText ? '<div class="win95-error-banner" role="alert"><strong>خطأ:</strong> ' + _esc(loginErrorText) + '</div>' : '') +
      '<form class="bau-login-form" method="' + _esc(method) + '" action="' + _esc(action) + '"' + enctypeAttr + '>' +
      hiddenInputsHTML +
      '<div class="bau-login-row"><label class="bau-form-label" for="bauLoginUser">رقم الطالب:</label><input id="bauLoginUser" type="text" name="' + _esc(userFieldName) + '"' + userMaxAttr + ' class="bau-input" placeholder="أدخل رقم الطالب" required autocomplete="username"></div>' +
      '<div class="bau-login-row"><label class="bau-form-label" for="bauLoginPass">كلمة المرور:</label><input id="bauLoginPass" type="password" name="' + _esc(passFieldName) + '"' + passMaxAttr + ' class="bau-input" placeholder="أدخل كلمة المرور" required autocomplete="current-password"></div>' +
      '<div class="bau-login-actions">' +
      '<button type="submit" class="bau-login-btn">موافق</button>' +
      '<button type="reset" class="bau-btn-outline">مسح</button>' +
      '</div>' +
      '</form>' +
      ((forgotHref || portalHref) ? (
        '<fieldset class="win95-groupbox bau-login-extra">' +
        '<legend>روابط مساعدة</legend>' +
        '<div class="bau-login-links-row">' +
        (forgotHref ? '<a href="' + _esc(forgotHref) + '" class="bau-login-link">نسيت كلمة المرور؟</a>' : '') +
        (portalHref ? '<a href="' + _esc(portalHref) + '" class="bau-login-link" target="_blank" rel="noopener">بوابة البلقاء الإلكترونية</a>' : '') +
        '</div>' +
        '</fieldset>'
      ) : '') +
      '</div>' +
      '</div>' +
      '<div class="bau-login-footer"><p>جامعة البلقاء التطبيقية &copy; ' + new Date().getFullYear() + '</p></div>' +
      '</div>' +
      '<div class="win95-taskbar">' +
      '<div class="win95-taskbar-right"><span class="win95-task-tab active">' + IC.univ + '<span>تسجيل الدخول</span></span></div>' +
      '<div class="win95-tray">' +
      '<button type="button" class="bau-theme-fab" id="bauThemeFab">' + (theme === 'dark' ? '☀️ نهاري' : '🌙 ليلي') + '</button>' +
      '<span class="win95-clock" id="bauClockLogin">--:--</span>' +
      '</div>' +
      '</div>' +
      '</div>';

    document.body.className = 'bau-modern bau-login-page';
    document.body.setAttribute('data-theme', theme);
    document.body.setAttribute('dir', 'rtl');
    document.getElementById('bauThemeFab').onclick = _toggleTheme;
    _startClock('bauClockLogin');
    console.log('[FET95] Login ✅');
    return;
  }

  /* ── 2. DETECT MAIN PORTAL VS STANDALONE SUBPAGE ────────── */
  const isMainPortal = Boolean(
    document.getElementById('workspace') ||
    document.getElementById('prompt_workspace') ||
    typeof window.showAnnouncements === 'function' ||
    typeof window.getBlockCode === 'function'
  );

  if (!isMainPortal) {
    const theme = _getTheme();
    document.body.classList.add('bau-modern', 'bau-standalone');
    document.body.setAttribute('data-theme', theme);
    document.body.setAttribute('dir', 'rtl');
    console.log('[FET95] Standalone subpage styled ✅');
    return;
  }

  /* ── 3. MAIN PORTAL (Win95 Interactive Desktop + Window) ── */
  const prevWorkspace = document.getElementById('workspace');
  const prevPrompt = document.getElementById('prompt_workspace');
  const prevTemp = document.getElementById('temp');
  const savedWorkspaceHTML = prevWorkspace ? prevWorkspace.innerHTML : '';
  const savedPromptHTML = prevPrompt ? prevPrompt.innerHTML : '';
  const savedTempHTML = prevTemp ? prevTemp.innerHTML : '';

  const NAV = [
    { ic: IC.announcements, label: 'الإعلانات', fn: 'showAnnouncements' },
    { ic: IC.payment, label: 'محاسبة التسجيل', fn: 'showPayment' },
    { ic: IC.register, label: 'التسجيل', fn: 'showRegistration' },
    { ic: IC.plan, label: 'الخطة المفرغة', fn: 'showClassificationsMarks' },
    { ic: IC.grades, label: 'كشف العلامات', fn: 'showSemestersMarks' },
    { ic: IC.services, label: 'خدمات التسجيل', fn: 'showReports' },
    { ic: IC.questions, label: 'الاستفسارات', fn: 'showQuestions' },
    { ic: IC.password, label: 'كلمة المرور', fn: 'showPasswordForm' },
    { ic: IC.transfer, label: 'طلب تحويل', fn: 'showTransferForm' }
  ];

  const theme = _getTheme();
  const yr = new Date().getFullYear();

  let desktopIconsHTML = '';
  let startItemsHTML = '';
  let tabsHTML = '';

  for (let n = 0; n < NAV.length; n++) {
    desktopIconsHTML +=
      '<button type="button" class="win95-desktop-icon" data-idx="' + n + '" data-fn="' + NAV[n].fn + '">' +
      '<span class="win95-desktop-icon-img">' + NAV[n].ic + '</span>' +
      '<span class="win95-desktop-icon-label">' + NAV[n].label + '</span>' +
      '</button>';

    startItemsHTML +=
      '<button type="button" class="win95-start-item" data-idx="' + n + '" data-fn="' + NAV[n].fn + '">' +
      '<span class="win95-start-item-icon">' + NAV[n].ic + '</span>' +
      '<span>' + NAV[n].label + '</span>' +
      '</button>';

    tabsHTML +=
      '<button type="button" class="win95-window-tab" role="tab" data-idx="' + n + '" data-fn="' + NAV[n].fn + '">' +
      '<span class="win95-tab-icon">' + NAV[n].ic + '</span>' +
      '<span>' + NAV[n].label + '</span>' +
      '</button>';
  }

  document.body.innerHTML =
    '<div id="prompt_workspace" style="display:none;"></div>' +
    '<div class="win95-desktop-os">' +
    '  <div class="win95-desktop-layer hidden" id="bauDesktopLayer">' +
    '    <div class="win95-desktop-icons" aria-label="اختصارات سطح المكتب">' + desktopIconsHTML + '</div>' +
    '    <div class="win95-window win95-desktop-widget" id="bauDesktopWidget">' +
    '      <div class="win95-titlebar"><div class="win95-titlebar-title"><span class="win95-app-icon">' + IC.univ + '</span><span>بطاقة الطالب</span></div></div>' +
    '      <div class="win95-widget-body" id="bauWidgetBody">جاري تحميل بيانات الطالب...</div>' +
    '    </div>' +
    '  </div>' +
    '  <div class="win95-window win95-app-window" id="bauAppWindow">' +
    '    <header class="win95-titlebar">' +
    '      <div class="win95-titlebar-title">' +
    '        <span class="win95-app-icon">' + IC.univ + '</span>' +
    '        <span id="bauWindowTitle">بوابة الطالب — جامعة البلقاء التطبيقية</span>' +
    '      </div>' +
    '      <div class="win95-titlebar-controls">' +
    '        <button type="button" class="win95-win-btn" id="bauMinBtn" title="تصغير إلى سطح المكتب" aria-label="تصغير">_</button>' +
    '        <button type="button" class="win95-win-btn" id="bauMaxBtn" title="تكبير / استعادة" aria-label="تكبير">□</button>' +
    '        <button type="button" class="win95-win-btn" id="bauCloseBtn" title="إغلاق إلى سطح المكتب" aria-label="إغلاق">×</button>' +
    '      </div>' +
    '    </header>' +
    '    <div class="win95-window-toolbar">' +
    '      <div class="win95-window-tabs" role="tablist">' + tabsHTML + '</div>' +
    '      <div class="win95-toolbar-actions">' +
    '        <button type="button" class="bau-btn-sm win95-tool-btn" id="bauPrintBtn" title="طباعة">' + IC.print + '<span>طباعة</span></button>' +
    '      </div>' +
    '    </div>' +
    '    <main id="workspace" class="bau-workspace"></main>' +
    '    <footer class="win95-statusbar">' +
    '      <span class="win95-status-panel" id="bauStatusText">جاهز</span>' +
    '      <span class="win95-status-panel">جامعة البلقاء التطبيقية &copy; ' + yr + ' — <a href="https://www.bau.edu.jo" target="_blank" rel="noopener">www.bau.edu.jo</a></span>' +
    '    </footer>' +
    '  </div>' +
    '</div>' +
    '<div class="win95-window win95-start-menu" id="bauStartMenu" hidden>' +
    '  <div class="win95-start-banner"><span>BAU 95</span></div>' +
    '  <div class="win95-start-list">' +
    startItemsHTML +
    '    <button type="button" class="win95-start-item" id="bauStartEq" data-fn="showEqualizationForm"' + (typeof window.showEqualizationForm === 'function' ? '' : ' hidden') + '><span class="win95-start-item-icon">' + IC.equalization + '</span><span>معادلة مواد دبلوم</span></button>' +
    '    <div class="win95-start-sep"></div>' +
    '    <button type="button" class="win95-start-item" id="bauStartPrint"><span class="win95-start-item-icon">' + IC.print + '</span><span>طباعة الصفحة</span></button>' +
    '    <button type="button" class="win95-start-item" id="bauStartTheme"><span>تبديل المظهر (نهاري / ليلي)</span></button>' +
    '    <div class="win95-start-sep"></div>' +
    '    <a href="' + _esc(_basePath()) + '/actions/logout" class="win95-start-item win95-start-logout"><span class="win95-start-item-icon">' + IC.logout + '</span><span>إيقاف التشغيل (خروج)</span></a>' +
    '  </div>' +
    '</div>' +
    '<div class="win95-taskbar">' +
    '  <div class="win95-taskbar-right">' +
    '    <button type="button" class="win95-start-btn" id="bauStartBtn" aria-expanded="false">' + IC.startFlag + '<span>ابدأ</span></button>' +
    '    <button type="button" class="win95-show-desktop-btn" id="bauShowDesktopBtn" title="إظهار سطح المكتب">' + IC.desktop + '</button>' +
    '    <button type="button" class="win95-task-tab active" id="bauTaskTab">' + IC.univ + '<span id="bauTaskTabTitle">بوابة الطالب</span></button>' +
    '  </div>' +
    '  <div class="win95-tray">' +
    '    <button type="button" class="bau-theme-toggle" id="bauTheme" title="تبديل المظهر"><span id="bauLbl">' + (theme === 'dark' ? 'نهاري' : 'ليلي') + '</span></button>' +
    '    <span class="win95-clock" id="bauClock">--:--</span>' +
    '  </div>' +
    '</div>' +
    '<div id="temp" style="display:none"></div>';

  if (savedWorkspaceHTML) document.getElementById('workspace').innerHTML = savedWorkspaceHTML;
  if (savedPromptHTML) document.getElementById('prompt_workspace').innerHTML = savedPromptHTML;
  if (savedTempHTML) document.getElementById('temp').innerHTML = savedTempHTML;

  document.body.className = 'bau-modern';
  document.body.setAttribute('data-theme', theme);
  document.body.setAttribute('dir', 'rtl');

  /* ── Desktop & Window Controls ──────────────────────────── */
  const appWindow = document.getElementById('bauAppWindow');
  const startMenu = document.getElementById('bauStartMenu');
  const startBtn = document.getElementById('bauStartBtn');
  const taskTab = document.getElementById('bauTaskTab');

  function _closeStartMenu() {
    const hadFocusInside = !startMenu.hidden && document.activeElement && startMenu.contains(document.activeElement);
    startMenu.hidden = true;
    startBtn.setAttribute('aria-expanded', 'false');
    startBtn.classList.remove('pressed');
    if (hadFocusInside) startBtn.focus();
  }

  function _toggleStartMenu(e) {
    if (e) e.stopPropagation();
    const opening = startMenu.hidden;
    if (opening) {
      const eqItem = document.getElementById('bauStartEq');
      if (eqItem) eqItem.hidden = typeof window.showEqualizationForm !== 'function';
    }
    startMenu.hidden = !opening;
    startBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
    startBtn.classList.toggle('pressed', opening);
    if (opening) {
      const firstItem = startMenu.querySelector('.win95-start-item');
      if (firstItem) firstItem.focus();
    }
  }

  function _minimizeWindow() {
    appWindow.classList.add('minimized');
    const dl = document.getElementById('bauDesktopLayer');
    if (dl) dl.classList.remove('hidden');
    taskTab.classList.remove('active');
  }

  function _restoreWindow() {
    appWindow.classList.remove('minimized');
    const dl = document.getElementById('bauDesktopLayer');
    if (dl) dl.classList.add('hidden');
    taskTab.classList.add('active');
  }

  function _toggleMinimize() {
    if (appWindow.classList.contains('minimized')) _restoreWindow();
    else _minimizeWindow();
  }

  startBtn.addEventListener('click', _toggleStartMenu);
  document.getElementById('bauMinBtn').addEventListener('click', _minimizeWindow);
  document.getElementById('bauCloseBtn').addEventListener('click', _minimizeWindow);
  document.getElementById('bauShowDesktopBtn').addEventListener('click', _toggleMinimize);
  taskTab.addEventListener('click', _toggleMinimize);
  document.getElementById('bauMaxBtn').addEventListener('click', function () {
    appWindow.classList.toggle('maximized');
  });

  document.getElementById('bauTheme').addEventListener('click', _toggleTheme);
  document.getElementById('bauStartTheme').addEventListener('click', function () {
    _toggleTheme();
    _closeStartMenu();
  });
  document.getElementById('bauPrintBtn').addEventListener('click', function () { window.print(); });
  document.getElementById('bauStartPrint').addEventListener('click', function () {
    _closeStartMenu();
    window.print();
  });

  document.addEventListener('click', function (e) {
    if (!startMenu.hidden && !startMenu.contains(e.target) && e.target !== startBtn && !startBtn.contains(e.target)) {
      _closeStartMenu();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!startMenu.hidden) {
        _closeStartMenu();
        return;
      }
      const active = document.activeElement;
      if (active && active.matches && active.matches('.bau-global-search, .bau-marks-filter, .bau-courses-filter') && active.value) {
        active.value = '';
        active.dispatchEvent(new Event('input', { bubbles: true }));
      }
      return;
    }

    const active = document.activeElement;
    const isTyping = active && (
      active.tagName === 'INPUT' ||
      active.tagName === 'TEXTAREA' ||
      active.tagName === 'SELECT' ||
      active.isContentEditable
    );
    if (isTyping) return;

    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const ws = document.getElementById('workspace');
      const searchEl = ws ? ws.querySelector('.bau-global-search, .bau-marks-filter, .bau-courses-filter') : null;
      if (searchEl && searchEl.offsetParent !== null) {
        e.preventDefault();
        searchEl.focus();
      }
      return;
    }

    if (e.altKey && !e.ctrlKey && !e.metaKey && e.key >= '1' && e.key <= '9') {
      const idx = parseInt(e.key, 10) - 1;
      if (NAV[idx]) {
        e.preventDefault();
        _navigateTo(NAV[idx].fn);
      }
    }
  });

  let _wsRenderSeq = 0;
  let _desktopLaunchGuard = null;

  function _applyNavChrome(idx, fallbackTitle) {
    const tabs = document.querySelectorAll('.win95-window-tab[data-idx]');
    for (let i = 0; i < tabs.length; i++) {
      tabs[i].classList.remove('active');
      tabs[i].setAttribute('aria-selected', 'false');
    }
    let titleText = fallbackTitle || 'بوابة الطالب';
    if (typeof idx === 'number' && idx >= 0 && tabs[idx] && NAV[idx]) {
      tabs[idx].classList.add('active');
      tabs[idx].setAttribute('aria-selected', 'true');
      titleText = NAV[idx].label;
      if (!appWindow.classList.contains('minimized')) {
        try { tabs[idx].scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
      }
    }
    const winTitle = document.getElementById('bauWindowTitle');
    const tabTitle = document.getElementById('bauTaskTabTitle');
    const statusText = document.getElementById('bauStatusText');
    if (winTitle) winTitle.textContent = 'بوابة الطالب — ' + titleText;
    if (tabTitle) tabTitle.textContent = titleText;
    if (statusText) statusText.textContent = 'القسم الحالي: ' + titleText;
  }

  function _setActiveNavByFn(fnName) {
    if (!fnName) return;
    for (let i = 0; i < NAV.length; i++) {
      if (NAV[i].fn === fnName) {
        _applyNavChrome(i, NAV[i].label);
        return;
      }
    }
    if (fnName === 'showEqualizationForm') {
      _applyNavChrome(-1, 'معادلة مواد دبلوم');
    }
  }

  appWindow.addEventListener('click', function (e) {
    if (!_desktopLaunchGuard) return;
    const g = _desktopLaunchGuard;
    if (Date.now() > g.until) {
      _desktopLaunchGuard = null;
      return;
    }
    const dx = Math.abs((e.clientX || 0) - g.x);
    const dy = Math.abs((e.clientY || 0) - g.y);
    if (dx <= 16 && dy <= 16) {
      _desktopLaunchGuard = null;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
    }
  }, true);

  function _navigateTo(fnName, sourceEvent) {
    _closeStartMenu();
    const wasMinimized = appWindow.classList.contains('minimized');
    const isDesktopIcon = Boolean(
      sourceEvent &&
      sourceEvent.currentTarget &&
      sourceEvent.currentTarget.classList &&
      sourceEvent.currentTarget.classList.contains('win95-desktop-icon')
    );

    _setActiveNavByFn(fnName);
    const seqBefore = _wsRenderSeq;

    try {
      if (fnName && typeof window[fnName] === 'function') {
        try {
          window[fnName]();
        } catch (err) {
          console.error('[FET95] Section error:', fnName, err);
          const detail = err && err.message ? ' — ' + err.message : '';
          window.setWorkspaceContent(_errorCard('خطأ في التشغيل', 'تعذر فتح القسم المطلوب (' + fnName + ')' + detail, true));
        }
      } else {
        window.setWorkspaceContent(_errorCard('جاري التحميل', 'لم تكتمل تهيئة وظائف البوابة بعد. يرجى الانتظار لحظة أو إعادة تحميل الصفحة.', true));
      }
      if (_wsRenderSeq === seqBefore) {
        window.setWorkspaceContent(_errorCard('تنبيه النظام', 'تعذر تحميل القسم المطلوب حالياً. يرجى المحاولة مرة أخرى.', true));
      }
    } finally {
      _restoreWindow();
      if (wasMinimized && isDesktopIcon && sourceEvent.detail > 0) {
        _desktopLaunchGuard = {
          x: sourceEvent.clientX || 0,
          y: sourceEvent.clientY || 0,
          until: Date.now() + 500
        };
      }
      if (wasMinimized) {
        const ws = document.getElementById('workspace');
        if (ws) ws.scrollTop = 0;
        const activeTab = appWindow.querySelector('.win95-window-tab.active');
        if (activeTab) {
          try { activeTab.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
        }
      }
    }
  }

  const navTriggers = document.querySelectorAll('[data-fn]');
  for (let i = 0; i < navTriggers.length; i++) {
    navTriggers[i].addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      _navigateTo(this.getAttribute('data-fn'), e);
    });
  }

  /* Populate Desktop Student Widget */
  function _refreshDesktopWidget() {
    const wb = document.getElementById('bauWidgetBody');
    if (!wb) return;
    try {
      if (typeof window.getStudent === 'function') {
        const s = window.getStudent();
        if (s) {
          wb.innerHTML =
            '<div class="win95-widget-row"><span>الاسم:</span><strong>' + _safeText(s.arabicName) + '</strong></div>' +
            '<div class="win95-widget-row"><span>الرقم:</span><strong>' + _safeText(s.id) + '</strong></div>' +
            '<div class="win95-widget-row"><span>الحالة:</span><strong>' + _safeText(s.statusDesc) + '</strong></div>' +
            '<div class="win95-widget-row"><span>المالية:</span><strong>' + _safeText(s.financial) + '</strong></div>';
        }
      }
    } catch (e) {}
  }
  _refreshDesktopWidget();
  _startClock('bauClock');

  /* ══════════════════════════════════════════════════════════
     SHARED BAU95 NAMESPACE & HYBRID VIEW ENGINE
     ══════════════════════════════════════════════════════════ */

  function getViewMode() {
    try {
      const saved = localStorage.getItem('bau-view-mode');
      if (saved === 'cards' || saved === 'grid') return saved;
    } catch (e) {}
    return (window.innerWidth && window.innerWidth <= 640) ? 'cards' : 'grid';
  }

  function setViewMode(mode) {
    const m = mode === 'cards' ? 'cards' : 'grid';
    try { localStorage.setItem('bau-view-mode', m); } catch (e) {}
    const views = document.querySelectorAll('.bau-hybrid-view');
    for (let i = 0; i < views.length; i++) {
      views[i].classList.toggle('bau-view-cards', m === 'cards');
      views[i].classList.toggle('bau-view-grid', m === 'grid');
    }
    const btns = document.querySelectorAll('.bau-view-toggle-btn[data-view-mode]');
    for (let i = 0; i < btns.length; i++) {
      const isActive = btns[i].getAttribute('data-view-mode') === m;
      btns[i].classList.toggle('active', isActive);
      btns[i].setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }
  }

  function renderViewToggle() {
    const mode = getViewMode();
    return '<div class="bau-view-toggle" role="group" aria-label="تبديل طريقة العرض">' +
      '<button type="button" class="bau-view-toggle-btn' + (mode === 'grid' ? ' active' : '') + '" data-view-mode="grid" aria-pressed="' + (mode === 'grid' ? 'true' : 'false') + '">جدول</button>' +
      '<button type="button" class="bau-view-toggle-btn' + (mode === 'cards' ? ' active' : '') + '" data-view-mode="cards" aria-pressed="' + (mode === 'cards' ? 'true' : 'false') + '">بطاقات</button>' +
      '</div>';
  }

  function gradeInfo(result, status) {
    const resRaw = _decode(result).trim();
    const stRaw = _decode(status).trim();
    const resClean = resRaw.replace(/^[\s(\[\u200E\u200F]+|[\s)\]\u200E\u200F]+$/g, '').trim();
    const resUp = resClean.replace(/\s+/g, '').toUpperCase();
    const combined = (resRaw + ' ' + stRaw).trim();
    const combinedUp = combined.toUpperCase();

    if (!resClean && !stRaw) {
      return { cls: 'inprogress', filterKey: 'pending' };
    }
    if (
      combined.indexOf('مسجل') > -1 ||
      combined.indexOf('غير مكتمل') > -1 ||
      combined.indexOf('قيد الدراسة') > -1 ||
      resUp === 'I' || resUp === 'IP' || resUp === 'INC'
    ) {
      return { cls: 'inprogress', filterKey: 'pending' };
    }

    if (
      resUp === 'F' || resUp === 'FA' || resUp === 'W' || resUp === 'WF' || resUp === 'DN' || resUp === 'FAIL' ||
      resUp === 'D-' || resUp === '-D' ||
      combined.indexOf('راسب') > -1 ||
      combined.indexOf('محروم') > -1 ||
      combined.indexOf('منسحب') > -1 ||
      combined.indexOf('غير ناجح') > -1
    ) {
      return { cls: 'fail', filterKey: 'fail' };
    }

    if (resClean !== '' && /^-?\d+(\.\d+)?$/.test(resClean)) {
      const num = parseFloat(resClean);
      if (num >= 90) return { cls: 'honor', filterKey: 'pass' };
      if (num >= 50) return { cls: 'pass', filterKey: 'pass' };
      return { cls: 'fail', filterKey: 'fail' };
    }

    if (/^A[+-]?$/.test(resUp)) {
      return { cls: 'honor', filterKey: 'pass' };
    }
    if (/^[BCD][+-]?$/.test(resUp) || resUp === 'P' || resUp === 'PASS') {
      return { cls: 'pass', filterKey: 'pass' };
    }

    if (
      combined.indexOf('ناجح') > -1 ||
      combined.indexOf('معادل') > -1 ||
      combined.indexOf('معفى') > -1 ||
      combined.indexOf('مجتاز') > -1 ||
      combinedUp.indexOf('EXEMPT') > -1
    ) {
      return { cls: 'pass', filterKey: 'pass' };
    }

    if (!resClean || resClean === '-' || resClean === '—') {
      return { cls: 'inprogress', filterKey: 'pending' };
    }

    return { cls: 'neutral', filterKey: 'pending' };
  }

  function renderStudentRibbon(extraChipsHTML) {
    try {
      const s = typeof window.getStudent === 'function' ? (window.getStudent() || {}) : {};
      let can = false;
      try {
        can = typeof window.canChangeEnglishName === 'function' ? Boolean(window.canChangeEnglishName()) : false;
      } catch (e) {}

      return '<div class="bau-student-ribbon">' +
        '<div class="bau-ribbon-bar">' +
        '<div class="bau-ribbon-chips">' +
        '<div class="bau-ribbon-chip bau-ribbon-name"><span class="bau-ribbon-lbl">الطالب:</span><strong>' + _safeText(s.arabicName) + '</strong></div>' +
        '<div class="bau-ribbon-chip"><span class="bau-ribbon-lbl">الرقم:</span><strong id="bauStudentIdVal">' + _safeText(s.id) + '</strong>' +
        '<button type="button" class="bau-btn-sm bau-copy-id-btn" data-copy-id="' + _esc(_val(s.id)) + '">نسخ</button></div>' +
        '<div class="bau-ribbon-chip"><span class="bau-ribbon-lbl">الحالة:</span><strong>' + _safeText(s.statusDesc) + '</strong></div>' +
        '<div class="bau-ribbon-chip"><span class="bau-ribbon-lbl">المالية:</span><strong>' + _safeText(s.financial) + '</strong></div>' +
        _val(extraChipsHTML) +
        '</div>' +
        '<button type="button" class="bau-btn-sm bau-ribbon-toggle-btn" aria-expanded="false">التفاصيل ▾</button>' +
        '</div>' +
        '<div class="bau-ribbon-details">' +
        '<div class="bau-info-grid bau-info-compact">' +
        '<div class="bau-info-item" id="english_name_section"><span class="bau-info-label">الاسم بالانجليزية</span><span class="bau-info-value">' + _safeText(s.englishName) + '</span>' + (can ? '<input type="button" class="bau-btn-sm" id="ch1" value="تغيير" onclick="doChangeName();">' : '') + '</div>' +
        '<div class="bau-info-item" id="english_place_section"><span class="bau-info-label">مكان الولادة بالانجليزية</span><span class="bau-info-value">' + _safeText(s.englishBornName) + '</span>' + (can ? '<input type="button" class="bau-btn-sm" id="ch2" value="تغيير" onclick="doChangeEnglishBornPlace();">' : '') + '</div>' +
        '<div class="bau-info-item" id="arabic_place_section"><span class="bau-info-label">مكان الولادة بالعربية</span><span class="bau-info-value" id="arb_born_val">' + _safeText(s.arabicBornName) + '</span>' + (can ? '<input type="button" class="bau-btn-sm" id="ch3" value="تغيير" onclick="doChangeArabicBornPlace();">' : '') + '</div>' +
        '<div class="bau-info-item" id="national_no_section"><span class="bau-info-label">الرقم الوطني</span><span class="bau-info-value">' + _safeText(s.nationalNo) + '</span>' + (can ? '<input type="button" class="bau-btn-sm" id="ch4" value="تغيير" onclick="doChangeNationalNo();">' : '') + '</div>' +
        '<div class="bau-info-item"><span class="bau-info-label">حالة التسجيل</span><span class="bau-info-value">' + _safeText(s.regStatus) + '</span></div>' +
        (can ? '<div class="bau-info-item bau-info-full" id="button_section"><span class="bau-info-label">أقر بأن جميع المعلومات صحيحة</span><input type="button" class="bau-btn-primary" id="ch5" value="اعتماد" onclick="doConfirmInfo();"></div>' : '') +
        '</div>' +
        '</div>' +
        '</div>';
    } catch (e) {
      return _errorCard('معلومات الطالب');
    }
  }

  function renderHybridMarks(marks, opts) {
    const list = Array.isArray(marks) ? marks : [];
    const options = opts || {};
    const showSearch = options.showSearch !== undefined ? Boolean(options.showSearch) : true;
    const showStatusPills = Boolean(options.showStatusPills);
    const showToggle = options.showToggle !== undefined ? Boolean(options.showToggle) : (showSearch || showStatusPills);
    const categoryCompleted = Boolean(options.categoryCompleted);
    const idPrefix = _val(options.idPrefix);

    const viewCls = getViewMode() === 'cards' ? 'bau-view-cards' : 'bau-view-grid';
    const idAttr = idPrefix ? ' id="' + _esc(idPrefix) + 'hybrid"' : '';

    if (list.length === 0) {
      return '<div' + idAttr + ' class="bau-hybrid-view ' + viewCls + '"><div class="bau-error-state"><p>لا توجد مواد لعرضها</p></div></div>';
    }

    let toolbarHTML = '';
    if (showSearch || showStatusPills || showToggle) {
      toolbarHTML = '<div class="bau-hybrid-toolbar">' +
        (showSearch ? '<input type="text" class="bau-input bau-marks-filter" placeholder="بحث سريع برقم المادة أو اسمها...">' : '') +
        (showStatusPills
          ? '<div class="bau-filter-pills" role="group" aria-label="تصفية حسب النتيجة">' +
            '<button type="button" class="bau-pill active" data-filter="all">الكل</button>' +
            '<button type="button" class="bau-pill" data-filter="pass">ناجح</button>' +
            '<button type="button" class="bau-pill" data-filter="pending">غير مكتمل</button>' +
            (categoryCompleted ? '<button type="button" class="bau-pill" data-filter="optional">اختياري</button>' : '') +
            '<button type="button" class="bau-pill" data-filter="fail">راسب</button>' +
            '</div>'
          : '') +
        (showToggle ? renderViewToggle() : '') +
        '</div>';
    }

    let rowsHTML = '';
    let cardsHTML = '';
    for (let i = 0; i < list.length; i++) {
      const m = list[i] || {};
      const idStr = _val(m.id);
      const nameStr = _val(m.name);
      const hrsStr = _val(m.hours);
      const resStr = _val(m.result).trim();
      const stStr = _val(m.status).trim();
      const idSafe = _safeText(idStr);
      const nameSafe = _safeText(nameStr);
      const hrsSafe = _safeText(hrsStr);
      const resDecoded = _decode(resStr).trim();
      const stDecoded = _decode(stStr).trim();
      const stSafe = _esc(stDecoded);
      const info = gradeInfo(resStr, stStr);
      const isOptional = categoryCompleted && info.filterKey === 'pending';
      const effFilterKey = isOptional ? 'optional' : info.filterKey;
      const effCls = isOptional ? 'neutral' : info.cls;
      const resDisplay = resDecoded ? _esc(resDecoded) : (isOptional ? 'اختياري' : '—');
      const searchAttr = _esc((_decode(idStr) + ' ' + _decode(nameStr) + ' ' + _decode(hrsStr) + ' ' + resDecoded + ' ' + stDecoded + (isOptional ? ' اختياري' : '')).toLowerCase());
      const pillHTML = '<span class="bau-grade-pill bau-grade-' + effCls + '"' + (resDecoded ? ' dir="ltr"' : '') + '>' + resDisplay + '</span>';

      rowsHTML += '<tr data-status="' + effFilterKey + '" data-search="' + searchAttr + '">' +
        '<td data-label="رقم المادة">' + idSafe + '</td>' +
        '<td data-label="اسم المادة">' + nameSafe + '</td>' +
        '<td data-label="الساعات" class="center">' + hrsSafe + '</td>' +
        '<td data-label="النتيجة" class="center">' + pillHTML + '</td>' +
        '<td data-label="ملاحظات">' + stSafe + '</td>' +
        '</tr>';

      cardsHTML += '<div class="bau-course-card" data-status="' + effFilterKey + '" data-search="' + searchAttr + '">' +
        '<div class="bau-course-card-head">' +
        '<div class="bau-course-card-title">' + nameSafe + '</div>' +
        pillHTML +
        '</div>' +
        '<div class="bau-course-card-meta">' +
        '<span class="bau-meta-badge" dir="ltr">' + idSafe + '</span>' +
        '<span class="bau-meta-badge">' + hrsSafe + ' ساعات</span>' +
        '</div>' +
        (stDecoded ? '<div class="bau-course-card-notes">' + stSafe + '</div>' : '') +
        '</div>';
    }

    const tableHTML = '<div class="bau-table-wrap"><table class="bau-table">' +
      '<thead><tr>' +
      '<th data-sort-col="0">رقم المادة</th>' +
      '<th data-sort-col="1">اسم المادة</th>' +
      '<th data-sort-col="2">الساعات</th>' +
      '<th data-sort-col="3">النتيجة</th>' +
      '<th data-sort-col="4">ملاحظات</th>' +
      '</tr></thead>' +
      '<tbody>' + rowsHTML + '</tbody></table></div>';

    const gridCardsHTML = '<div class="bau-course-cards">' + cardsHTML + '</div>';

    return '<div' + idAttr + ' class="bau-hybrid-view ' + viewCls + '">' +
      toolbarHTML +
      tableHTML +
      gridCardsHTML +
      '</div>';
  }

  function _applyScopedFilter(scope) {
    if (!scope) return;
    const searchEl = scope.querySelector('.bau-global-search') || scope.querySelector('.bau-marks-filter');
    const q = searchEl ? (searchEl.value || '').trim().toLowerCase() : '';
    const activePill = scope.querySelector('.bau-filter-pills .bau-pill.active');
    const status = activePill ? (activePill.getAttribute('data-filter') || 'all').toLowerCase() : 'all';
    const isFiltering = Boolean(q || (status && status !== 'all'));

    const rows = scope.querySelectorAll('.bau-hybrid-view tbody tr, .bau-marks-section tbody tr');
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const itemStatus = (row.getAttribute('data-status') || '').toLowerCase();
      const itemSearch = (row.getAttribute('data-search') || row.textContent || '').toLowerCase();
      const matchQ = !q || itemSearch.indexOf(q) > -1;
      const matchS = !status || status === 'all' || itemStatus === status;
      row.style.display = (matchQ && matchS) ? '' : 'none';
    }

    const cards = scope.querySelectorAll('.bau-hybrid-view .bau-course-card');
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const itemStatus = (card.getAttribute('data-status') || '').toLowerCase();
      const itemSearch = (card.getAttribute('data-search') || card.textContent || '').toLowerCase();
      const matchQ = !q || itemSearch.indexOf(q) > -1;
      const matchS = !status || status === 'all' || itemStatus === status;
      card.style.display = (matchQ && matchS) ? '' : 'none';
    }

    // Hide empty accordions & auto-expand matching accordions during global filtering
    const accordions = scope.querySelectorAll('.bau-accordion');
    for (let a = 0; a < accordions.length; a++) {
      const acc = accordions[a];
      const hasHybrid = acc.querySelector('.bau-hybrid-view');
      if (!hasHybrid) continue;

      if (!isFiltering) {
        acc.style.display = '';
        if (acc.dataset.bauWasCollapsed === '1') {
          acc.classList.add('collapsed');
          const head = acc.querySelector('.bau-accordion-head');
          if (head) head.setAttribute('aria-expanded', 'false');
        }
        delete acc.dataset.bauWasCollapsed;
        continue;
      }

      const accRows = acc.querySelectorAll('.bau-hybrid-view tbody tr');
      const accCards = acc.querySelectorAll('.bau-hybrid-view .bau-course-card');
      const items = accRows.length > 0 ? accRows : accCards;
      let visibleCount = 0;
      for (let k = 0; k < items.length; k++) {
        if (items[k].style.display !== 'none') visibleCount++;
      }

      if (visibleCount === 0) {
        acc.style.display = 'none';
      } else {
        acc.style.display = '';
        if (acc.dataset.bauWasCollapsed === undefined) {
          acc.dataset.bauWasCollapsed = acc.classList.contains('collapsed') ? '1' : '0';
        }
        acc.classList.remove('collapsed');
        const head = acc.querySelector('.bau-accordion-head');
        if (head) head.setAttribute('aria-expanded', 'true');
      }
    }

    // Empty-state "No results" feedback
    let totalVisible = 0;
    const checkItems = rows.length > 0 ? rows : cards;
    for (let i = 0; i < checkItems.length; i++) {
      if (checkItems[i].style.display !== 'none') totalVisible++;
    }
    let noResEl = scope.querySelector('.bau-no-results');
    if (isFiltering && checkItems.length > 0 && totalVisible === 0) {
      if (!noResEl) {
        noResEl = document.createElement('div');
        noResEl.className = 'bau-no-results';
        noResEl.textContent = 'لا توجد نتائج مطابقة للبحث.';
        scope.appendChild(noResEl);
      }
      noResEl.style.display = '';
    } else if (noResEl) {
      noResEl.style.display = 'none';
    }
  }

  function _copyToClipboard(text, btn) {
    function markCopied() {
      btn.textContent = 'تم النسخ';
      setTimeout(function () { btn.textContent = 'نسخ'; }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(function () {
        _fallbackCopy(text, markCopied);
      });
    } else {
      _fallbackCopy(text, markCopied);
    }
  }

  function _fallbackCopy(text, onDone) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (onDone) onDone();
    } catch (e) {}
  }

  function bindInteractive(root) {
    const container = root || document.getElementById('workspace') || document;
    if (!container || !container.querySelectorAll) return;

    // Ensure every .bau-hybrid-view reflects current mode
    const curMode = getViewMode();
    const hybrids = container.querySelectorAll('.bau-hybrid-view');
    for (let i = 0; i < hybrids.length; i++) {
      if (!hybrids[i].classList.contains('bau-view-cards') && !hybrids[i].classList.contains('bau-view-grid')) {
        hybrids[i].classList.add(curMode === 'cards' ? 'bau-view-cards' : 'bau-view-grid');
      }
    }

    // 1. View mode segmented toggle buttons
    const viewBtns = container.querySelectorAll('.bau-view-toggle-btn[data-view-mode]');
    for (let i = 0; i < viewBtns.length; i++) {
      if (viewBtns[i].dataset.bauBound) continue;
      viewBtns[i].dataset.bauBound = '1';
      viewBtns[i].addEventListener('click', function () {
        setViewMode(this.getAttribute('data-view-mode'));
      });
    }

    // 2. Local marks search & global dashboard search
    const searchInputs = container.querySelectorAll('.bau-marks-filter, .bau-global-search');
    for (let i = 0; i < searchInputs.length; i++) {
      if (searchInputs[i].dataset.bauBound) continue;
      searchInputs[i].dataset.bauBound = '1';
      searchInputs[i].addEventListener('input', function () {
        const isGlobal = this.classList.contains('bau-global-search');
        const scope = isGlobal
          ? (document.getElementById('workspace') || container)
          : (this.closest('.bau-hybrid-view') || this.closest('.bau-marks-section') || this.closest('.bau-card') || container);
        _applyScopedFilter(scope);
      });
    }

    // 3. Status filter pills
    const pills = container.querySelectorAll('.bau-filter-pills .bau-pill');
    for (let i = 0; i < pills.length; i++) {
      if (pills[i].dataset.bauBound) continue;
      pills[i].dataset.bauBound = '1';
      pills[i].addEventListener('click', function () {
        const group = this.closest('.bau-filter-pills');
        if (group) {
          const siblings = group.querySelectorAll('.bau-pill');
          for (let j = 0; j < siblings.length; j++) siblings[j].classList.remove('active');
        }
        this.classList.add('active');

        const hybrid = group ? group.closest('.bau-hybrid-view') : null;
        const dashControls = group ? group.closest('.bau-dash-controls') : null;
        const scope = hybrid
          ? hybrid
          : (dashControls
            ? (document.getElementById('workspace') || container)
            : ((group && group.closest('.bau-card')) || document.getElementById('workspace') || container));
        _applyScopedFilter(scope);
      });
    }

    // 4. Sortable DataGrid headers (numeric-aware ascending/descending)
    const sortHeaders = container.querySelectorAll('th[data-sort-col]');
    for (let i = 0; i < sortHeaders.length; i++) {
      if (sortHeaders[i].dataset.bauBound) continue;
      sortHeaders[i].dataset.bauBound = '1';
      sortHeaders[i].setAttribute('tabindex', '0');
      sortHeaders[i].setAttribute('role', 'button');
      sortHeaders[i].setAttribute('aria-sort', 'none');
      const handleSort = function () {
        const colIdx = parseInt(this.getAttribute('data-sort-col'), 10);
        if (isNaN(colIdx)) return;
        const table = this.closest('table');
        const tbody = table ? table.querySelector('tbody') : null;
        if (!tbody) return;

        const dir = this.classList.contains('sort-asc') ? 'desc' : 'asc';
        const allTh = table.querySelectorAll('thead th[data-sort-col]');
        for (let h = 0; h < allTh.length; h++) {
          allTh[h].classList.remove('sort-asc', 'sort-desc');
          allTh[h].setAttribute('aria-sort', 'none');
        }
        this.classList.add(dir === 'asc' ? 'sort-asc' : 'sort-desc');
        this.setAttribute('aria-sort', dir === 'asc' ? 'ascending' : 'descending');

        const rows = Array.prototype.slice.call(tbody.querySelectorAll('tr'));
        rows.sort(function (a, b) {
          const aCell = a.children[colIdx];
          const bCell = b.children[colIdx];
          const aText = aCell ? (aCell.textContent || '').trim() : '';
          const bText = bCell ? (bCell.textContent || '').trim() : '';
          const numRe = /^-?\d+(\.\d+)?$/;
          let cmp = 0;
          if (numRe.test(aText) && numRe.test(bText)) {
            cmp = parseFloat(aText) - parseFloat(bText);
          } else {
            cmp = aText.localeCompare(bText, 'ar', { numeric: true, sensitivity: 'base' });
          }
          return dir === 'asc' ? cmp : -cmp;
        });

        for (let r = 0; r < rows.length; r++) {
          tbody.appendChild(rows[r]);
        }
      };
      sortHeaders[i].addEventListener('click', handleSort);
      sortHeaders[i].addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleSort.call(this);
        }
      });
    }

    // 5. Collapsible accordions
    const accHeads = container.querySelectorAll('.bau-accordion-head');
    for (let i = 0; i < accHeads.length; i++) {
      if (accHeads[i].dataset.bauBound) continue;
      accHeads[i].dataset.bauBound = '1';
      accHeads[i].addEventListener('click', function (e) {
        if (e.target !== this && e.target.closest('a, input, select')) return;
        const acc = this.closest('.bau-accordion');
        if (!acc) return;
        const collapsed = acc.classList.toggle('collapsed');
        this.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      });
      accHeads[i].addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        if (e.target !== this && e.target.closest('a, input, select, button')) return;
        e.preventDefault();
        const acc = this.closest('.bau-accordion');
        if (!acc) return;
        const collapsed = acc.classList.toggle('collapsed');
        this.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      });
    }

    // 6. Expand All / Collapse All buttons
    const expandBtns = container.querySelectorAll('.bau-expand-all-btn');
    for (let i = 0; i < expandBtns.length; i++) {
      if (expandBtns[i].dataset.bauBound) continue;
      expandBtns[i].dataset.bauBound = '1';
      expandBtns[i].addEventListener('click', function () {
        const ws = document.getElementById('workspace') || container;
        const accs = ws.querySelectorAll('.bau-accordion');
        for (let a = 0; a < accs.length; a++) {
          accs[a].classList.remove('collapsed');
          const head = accs[a].querySelector('.bau-accordion-head');
          if (head) head.setAttribute('aria-expanded', 'true');
        }
      });
    }

    const collapseBtns = container.querySelectorAll('.bau-collapse-all-btn');
    for (let i = 0; i < collapseBtns.length; i++) {
      if (collapseBtns[i].dataset.bauBound) continue;
      collapseBtns[i].dataset.bauBound = '1';
      collapseBtns[i].addEventListener('click', function () {
        const ws = document.getElementById('workspace') || container;
        const accs = ws.querySelectorAll('.bau-accordion');
        for (let a = 0; a < accs.length; a++) {
          accs[a].classList.add('collapsed');
          const head = accs[a].querySelector('.bau-accordion-head');
          if (head) head.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // 7. Student ribbon collapsible details toggle
    const ribbonBtns = container.querySelectorAll('.bau-ribbon-toggle-btn');
    for (let i = 0; i < ribbonBtns.length; i++) {
      if (ribbonBtns[i].dataset.bauBound) continue;
      ribbonBtns[i].dataset.bauBound = '1';
      ribbonBtns[i].addEventListener('click', function () {
        const ribbon = this.closest('.bau-student-ribbon');
        const details = ribbon ? ribbon.querySelector('.bau-ribbon-details') : this.nextElementSibling;
        if (!details) return;
        const isOpen = details.classList.toggle('open');
        this.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        this.textContent = isOpen ? 'التفاصيل ▴' : 'التفاصيل ▾';
      });
    }

    // 8. Copy Student ID button
    const copyBtns = container.querySelectorAll('.bau-copy-id-btn');
    for (let i = 0; i < copyBtns.length; i++) {
      if (copyBtns[i].dataset.bauBound) continue;
      copyBtns[i].dataset.bauBound = '1';
      copyBtns[i].addEventListener('click', function () {
        const idEl = document.getElementById('bauStudentIdVal');
        const val = this.getAttribute('data-copy-id') || (idEl ? (idEl.textContent || '').trim() : '');
        if (val) _copyToClipboard(val, this);
      });
    }

    // 9. Registration courses catalog filter
    const courseFilters = container.querySelectorAll('.bau-courses-filter');
    for (let i = 0; i < courseFilters.length; i++) {
      if (courseFilters[i].dataset.bauBound) continue;
      courseFilters[i].dataset.bauBound = '1';
      courseFilters[i].addEventListener('input', function () {
        const q = (this.value || '').trim().toLowerCase();
        const scope = this.closest('.bau-card-body') || this.closest('.bau-card') || container;
        const items = scope.querySelectorAll('.bau-course-btn, .bau-catalog-card');
        let visibleCount = 0;
        for (let b = 0; b < items.length; b++) {
          const text = (items[b].getAttribute('data-search') || items[b].textContent || '').toLowerCase();
          const show = !q || text.indexOf(q) > -1;
          items[b].style.display = show ? '' : 'none';
          if (show) visibleCount++;
        }
        const grid = scope.querySelector('.bau-courses-grid') || scope;
        let noResEl = grid.querySelector('.bau-no-results');
        if (q && items.length > 0 && visibleCount === 0) {
          if (!noResEl) {
            noResEl = document.createElement('div');
            noResEl.className = 'bau-no-results';
            noResEl.textContent = 'لا توجد مواد مطابقة للبحث.';
            grid.appendChild(noResEl);
          }
          noResEl.style.display = '';
        } else if (noResEl) {
          noResEl.style.display = 'none';
        }
      });
    }

    // 10. Payment quick hour preset buttons
    const presetBtns = container.querySelectorAll('.bau-preset-btn');
    for (let i = 0; i < presetBtns.length; i++) {
      if (presetBtns[i].dataset.bauBound) continue;
      presetBtns[i].dataset.bauBound = '1';
      presetBtns[i].addEventListener('click', function () {
        const hrs = this.getAttribute('data-hours') || '';
        const hoursInput = document.getElementById('hours');
        if (hoursInput) {
          hoursInput.value = hrs;
          hoursInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
        const row = this.closest('.bau-preset-row') || container;
        const siblings = row.querySelectorAll('.bau-preset-btn');
        for (let s = 0; s < siblings.length; s++) siblings[s].classList.remove('active');
        this.classList.add('active');
      });
    }

    if (window.BAU95 && typeof window.BAU95.bindGpaCalc === 'function') {
      window.BAU95.bindGpaCalc(container);
    }
    if (window.BAU95 && typeof window.BAU95.bindTimetableActions === 'function') {
      window.BAU95.bindTimetableActions(container);
    }
  }

  /* Expose shared global BAU95 namespace */
  window.BAU95 = {
    esc: _esc,
    val: _val,
    safeText: _safeText,
    decode: _decode,
    card: function (blockId, title, content) {
      if (typeof window.getBlockCode === 'function') {
        return window.getBlockCode(blockId || '', title, content);
      }
      const idAttr = blockId ? ' id="' + _esc(blockId) + '"' : '';
      return '<div' + idAttr + ' class="bau-card">' +
        '<div class="bau-card-header"><h2>' + _sanitizeTitle(title) + '</h2></div>' +
        '<div class="bau-card-body">' + _val(content) + '</div>' +
        '</div>';
    },
    IC: IC,
    errorCard: _errorCard,
    getViewMode: getViewMode,
    setViewMode: setViewMode,
    renderViewToggle: renderViewToggle,
    gradeInfo: gradeInfo,
    renderStudentRibbon: renderStudentRibbon,
    renderHybridMarks: renderHybridMarks,
    bindInteractive: bindInteractive
  };

  /* ══════════════════════════════════════════════════════════
     CORE LEGACY OVERRIDES
     ══════════════════════════════════════════════════════════ */

  /* Zero-eval recursive-descent parser for JSON and legacy relaxed JS literals */
  function _parseRMIResponse(src) {
    try {
      return JSON.parse(src);
    } catch (jsonErr) {
      /* Fall through to relaxed object/array literal parser */
    }
    let pos = 0;
    const len = src.length;

    function skipWS() {
      while (pos < len) {
        const ch = src.charCodeAt(pos);
        if (ch === 32 || ch === 9 || ch === 10 || ch === 13 || ch === 0xFEFF) {
          pos++;
        } else {
          break;
        }
      }
    }

    function parseString(quote) {
      pos++; // skip opening quote
      let out = '';
      while (pos < len) {
        const ch = src[pos++];
        if (ch === quote) return out;
        if (ch === '\\') {
          if (pos >= len) throw new SyntaxError('Unterminated escape');
          const esc = src[pos++];
          if (esc === 'n') out += '\n';
          else if (esc === 'r') out += '\r';
          else if (esc === 't') out += '\t';
          else if (esc === 'b') out += '\b';
          else if (esc === 'f') out += '\f';
          else if (esc === '\\' || esc === '/' || esc === '\'' || esc === '"') out += esc;
          else if (esc === 'u') {
            const hex = src.slice(pos, pos + 4);
            if (!/^[0-9a-fA-F]{4}$/.test(hex)) throw new SyntaxError('Invalid unicode escape');
            out += String.fromCharCode(parseInt(hex, 16));
            pos += 4;
          } else if (esc === 'x') {
            const hex2 = src.slice(pos, pos + 2);
            if (!/^[0-9a-fA-F]{2}$/.test(hex2)) throw new SyntaxError('Invalid hex escape');
            out += String.fromCharCode(parseInt(hex2, 16));
            pos += 2;
          } else {
            out += esc;
          }
        } else {
          out += ch;
        }
      }
      throw new SyntaxError('Unterminated string');
    }

    function parseIdent() {
      const start = pos;
      while (pos < len && /[a-zA-Z0-9_$]/.test(src[pos])) pos++;
      return src.slice(start, pos);
    }

    function parseNumber() {
      const sub = src.slice(pos);
      const m = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(sub);
      if (!m) throw new SyntaxError('Invalid number at ' + pos);
      pos += m[0].length;
      return Number(m[0]);
    }

    function parseValue() {
      skipWS();
      if (pos >= len) throw new SyntaxError('Unexpected end of input');
      const ch = src[pos];
      if (ch === '{') {
        pos++;
        const obj = {};
        skipWS();
        if (src[pos] === '}') { pos++; return obj; }
        while (pos < len) {
          skipWS();
          let key;
          if (src[pos] === '"' || src[pos] === '\'') {
            key = parseString(src[pos]);
          } else if (/[a-zA-Z_$]/.test(src[pos])) {
            key = parseIdent();
          } else {
            throw new SyntaxError('Expected object key at ' + pos);
          }
          skipWS();
          if (src[pos] !== ':') throw new SyntaxError('Expected : at ' + pos);
          pos++;
          const val = parseValue();
          if (key !== '__proto__' && key !== 'constructor' && key !== 'prototype') {
            obj[key] = val;
          }
          skipWS();
          if (src[pos] === ',') {
            pos++;
            skipWS();
            if (src[pos] === '}') { pos++; return obj; }
          } else if (src[pos] === '}') {
            pos++;
            return obj;
          } else {
            throw new SyntaxError('Expected , or } at ' + pos);
          }
        }
        throw new SyntaxError('Unterminated object');
      }
      if (ch === '[') {
        pos++;
        const arr = [];
        skipWS();
        if (src[pos] === ']') { pos++; return arr; }
        while (pos < len) {
          arr.push(parseValue());
          skipWS();
          if (src[pos] === ',') {
            pos++;
            skipWS();
            if (src[pos] === ']') { pos++; return arr; }
          } else if (src[pos] === ']') {
            pos++;
            return arr;
          } else {
            throw new SyntaxError('Expected , or ] at ' + pos);
          }
        }
        throw new SyntaxError('Unterminated array');
      }
      if (ch === '"' || ch === '\'') return parseString(ch);
      if (ch === '-' || (ch >= '0' && ch <= '9')) return parseNumber();
      if (src.startsWith('true', pos) && !/[a-zA-Z0-9_$]/.test(src[pos + 4] || '')) { pos += 4; return true; }
      if (src.startsWith('false', pos) && !/[a-zA-Z0-9_$]/.test(src[pos + 5] || '')) { pos += 5; return false; }
      if (src.startsWith('null', pos) && !/[a-zA-Z0-9_$]/.test(src[pos + 4] || '')) { pos += 4; return null; }
      if (src.startsWith('undefined', pos) && !/[a-zA-Z0-9_$]/.test(src[pos + 9] || '')) { pos += 9; return null; }
      throw new SyntaxError('Unexpected token at ' + pos);
    }

    const parsed = parseValue();
    skipWS();
    if (src[pos] === ';') {
      pos++;
      skipWS();
    }
    if (pos !== len) throw new SyntaxError('Trailing characters at ' + pos);
    return parsed;
  }

  /* Patch legacy sendRMIRequest so void/null RMI responses don't throw.
     NOTE: Synchronous XHR (async = false) is intentionally preserved for
     backward compatibility with legacy portal callers that expect a
     synchronous return value from window.sendRMIRequest(params). */
  if (typeof window.sendRMIRequest === 'function') {
    window.sendRMIRequest = function (params) {
      let url = location.href;
      let index = url.indexOf('://') + 3;
      index = url.indexOf('/', index) + 1;
      index = url.indexOf('/', index) + 1;
      url = url.substring(0, index) + 'actions/rmiMethod';
      const xmlHttp = new XMLHttpRequest();
      xmlHttp.open('POST', url, false);
      xmlHttp.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
      xmlHttp.send(params);
      const text = (xmlHttp.responseText || '').trim();
      if (!text || text === 'null' || text === 'undefined') return null;
      let result = null;
      try {
        result = _parseRMIResponse(text);
      } catch (parseErr) {
        console.error('[FET95] Invalid response from sendRMIRequest:', parseErr);
        return null;
      }
      if (result && result.exception) throw result.exception;
      return result;
    };
  }

  window.getBlockCode = function (blockId, title, content) {
    const id = blockId ? ' id="' + _esc(blockId) + '"' : '';
    return '<div' + id + ' class="bau-card">' +
      '<div class="bau-card-header"><h2>' + _sanitizeTitle(title) + '</h2></div>' +
      '<div class="bau-card-body">' + _val(content) + '</div>' +
      '</div>';
  };

  window.setWorkspaceContent = function (content) {
    _wsRenderSeq++;
    const ws = document.getElementById('workspace');
    if (!ws) return;
    ws.innerHTML = '<div class="bau-content-animate">' + _val(content) + '</div>';
    try { ws.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { ws.scrollTop = 0; }
    window.BAU95.bindInteractive(ws);
    _refreshDesktopWidget();
  };

  const _origSetContentByID = window.setContentByID;
  window.setContentByID = function (tagId, content) {
    if (typeof _origSetContentByID === 'function') {
      _origSetContentByID(tagId, content);
    } else {
      const el = document.getElementById(tagId);
      if (el) el.innerHTML = content;
    }
    if (typeof tagId === 'string' && tagId.indexOf('remove_') === 0 && !content) {
      const idx = tagId.slice(7);
      const cardFeet = document.querySelectorAll('.bau-course-card-foot[data-remove-idx="' + idx + '"]');
      for (let i = 0; i < cardFeet.length; i++) {
        cardFeet[i].innerHTML = '';
        cardFeet[i].style.display = 'none';
      }
    }
    const target = document.getElementById(tagId);
    if (target) window.BAU95.bindInteractive(target);
  };

  const _origSetCurrentPage = window.setCurrentPage;
  window.setCurrentPage = function (pageId) {
    if (typeof _origSetCurrentPage === 'function') {
      try { _origSetCurrentPage(pageId); } catch (e) {}
    }
    const map = { 1: 0, 7: 1, 2: 2, 3: 3, 4: 4, 6: 5, 9: 6, 5: 7, 8: 8 };
    const extraTitles = { 10: 'البطاقة الذكية', 11: 'معادلة مواد دبلوم' };
    const idx = typeof map[pageId] === 'number' ? map[pageId] : -1;
    _applyNavChrome(idx, extraTitles[pageId] || 'بوابة الطالب');
  };

  window.getMainStudentInfoCode = function () {
    return window.BAU95.renderStudentRibbon();
  };

  window.getMarksTable = function (marks) {
    return window.BAU95.renderHybridMarks(marks, {
      showSearch: Array.isArray(marks) && marks.length >= 5,
      showStatusPills: false
    });
  };

  console.log('[BAU95] Win95 Remastered Desktop OS core loaded ✅');
})();

/* ============================================================
   FET Portal 95 — Win95 Remastered Interactive Desktop OS
   MAIN-world UI Engine:
   - Interactive Win95 Desktop + Shortcut Icons + Student Widget
   - Single Active Tabbed App Window (Minimize / Maximize / Restore)
   - Authentic Win95 Start Menu ("FET 95" vertical banner)
   - Win95 Network Logon Dialog (zero icon overlap, real error check)
   - Full legacy portal function overrides & IDs preserved
   ============================================================ */
(function () {
  'use strict';

  if (window.__FET95_UI_LOADED__) return;
  window.__FET95_UI_LOADED__ = true;

  /* ── Colorful Retro 32px/16px SVG Icons ─────────────────── */
  const IC = {
    announcements: '<svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" fill="#FFD54F" stroke="#000" stroke-width="1.5"/><path d="M13.73 21a2 2 0 0 1-3.46 0" fill="none" stroke="#000" stroke-width="1.5"/></svg>',
    payment: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" fill="#81C784" stroke="#000" stroke-width="1.5"/><rect x="2" y="8" width="20" height="3" fill="#000080"/><rect x="5" y="14" width="6" height="2" fill="#FFD54F"/></svg>',
    register: '<svg viewBox="0 0 24 24"><path d="M5 4h14v17H5z" fill="#FFF" stroke="#000" stroke-width="1.5"/><rect x="8" y="2" width="8" height="4" fill="#D2B48C" stroke="#000" stroke-width="1.5"/><path d="M8 13l2.5 2.5L16 10" fill="none" stroke="#007A3D" stroke-width="2"/></svg>',
    plan: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" fill="#4FC3F7" stroke="#000" stroke-width="1.5"/><rect x="13" y="3" width="8" height="8" fill="#FFD54F" stroke="#000" stroke-width="1.5"/><rect x="3" y="13" width="8" height="8" fill="#81C784" stroke="#000" stroke-width="1.5"/><rect x="13" y="13" width="8" height="8" fill="#E57373" stroke="#000" stroke-width="1.5"/></svg>',
    grades: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" fill="#FFF" stroke="#000" stroke-width="1.5"/><rect x="6" y="13" width="3" height="5" fill="#E57373"/><rect x="10.5" y="9" width="3" height="9" fill="#FFD54F"/><rect x="15" y="6" width="3" height="12" fill="#007A3D"/></svg>',
    services: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#B0BEC5" stroke="#000" stroke-width="1.5"/><circle cx="12" cy="12" r="3" fill="#FFF" stroke="#000" stroke-width="1.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#000" stroke-width="2"/></svg>',
    questions: '<svg viewBox="0 0 24 24"><path d="M21 15H7l-4 4V4h18z" fill="#FFF59D" stroke="#000" stroke-width="1.5"/><line x1="7" y1="8" x2="17" y2="8" stroke="#000080" stroke-width="1.5"/><line x1="7" y1="11.5" x2="14" y2="11.5" stroke="#000080" stroke-width="1.5"/></svg>',
    password: '<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" fill="#FFD54F" stroke="#000" stroke-width="1.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="#000" stroke-width="2"/><circle cx="12" cy="15.5" r="1.5" fill="#000"/></svg>',
    transfer: '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="9" height="11" fill="#90CAF9" stroke="#000" stroke-width="1.5"/><rect x="13" y="9" width="9" height="11" fill="#A5D6A7" stroke="#000" stroke-width="1.5"/><path d="M11 7h5l-2-2M13 17H8l2 2" fill="none" stroke="#000" stroke-width="1.5"/></svg>',
    logout: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="10" height="18" fill="#E57373" stroke="#000" stroke-width="1.5"/><path d="M13 12h8m-3-3l3 3-3 3" fill="none" stroke="#000" stroke-width="2"/></svg>',
    univ: '<svg viewBox="0 0 24 24"><path d="M2 20h20M4 20V10M20 20V10M12 2L2 8h20L12 2z" fill="#E0E0E0" stroke="#000" stroke-width="1.5"/><path d="M8 11v6M12 11v6M16 11v6" stroke="#000080" stroke-width="2"/></svg>',
    startFlag: '<svg viewBox="0 0 16 16"><rect x="1" y="1" width="6" height="6" fill="#FF3D00"/><rect x="9" y="1" width="6" height="6" fill="#00C853"/><rect x="1" y="9" width="6" height="6" fill="#2979FF"/><rect x="9" y="9" width="6" height="6" fill="#FFD600"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5h20v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    desktop: '<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" fill="#008080" stroke="#000" stroke-width="1.5"/><rect x="8" y="17" width="8" height="3" fill="#C0C0C0" stroke="#000" stroke-width="1.5"/><line x1="5" y1="20" x2="19" y2="20" stroke="#000" stroke-width="2"/></svg>',
    computer: '<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="26" fill="#C0C0C0" stroke="#000" stroke-width="2"/><rect x="10" y="10" width="28" height="18" fill="#008080" stroke="#000" stroke-width="1.5"/><rect x="18" y="32" width="12" height="5" fill="#808080" stroke="#000" stroke-width="2"/><rect x="10" y="37" width="28" height="5" fill="#C0C0C0" stroke="#000" stroke-width="2"/><circle cx="24" cy="19" r="4" fill="#FFD54F" stroke="#000" stroke-width="1.5"/></svg>'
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

  function _startClock(elId) {
    function tick() {
      const el = document.getElementById(elId);
      if (!el) return;
      const now = new Date();
      el.textContent = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    }
    tick();
    setInterval(tick, 15000);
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
      '<form class="bau-login-form" method="post" action="' + _esc(action) + '">' +
      hiddenInputsHTML +
      '<div class="bau-login-row"><label class="bau-form-label" for="bauLoginUser">رقم الطالب:</label><input id="bauLoginUser" type="text" name="username" class="bau-input" placeholder="أدخل رقم الطالب" required autocomplete="username"></div>' +
      '<div class="bau-login-row"><label class="bau-form-label" for="bauLoginPass">كلمة المرور:</label><input id="bauLoginPass" type="password" name="password" class="bau-input" placeholder="أدخل كلمة المرور" required autocomplete="current-password"></div>' +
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
      '<button type="button" class="win95-window-tab" data-idx="' + n + '" data-fn="' + NAV[n].fn + '">' +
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
    '      <span class="win95-status-panel">جامعة البلقاء التطبيقية &copy; ' + yr + ' — <a href="http://www.bau.edu.jo" target="_blank" rel="noopener">www.bau.edu.jo</a></span>' +
    '    </footer>' +
    '  </div>' +
    '</div>' +
    '<div class="win95-window win95-start-menu" id="bauStartMenu" hidden>' +
    '  <div class="win95-start-banner"><span>BAU 95</span></div>' +
    '  <div class="win95-start-list">' +
    startItemsHTML +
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
    startMenu.hidden = true;
    startBtn.setAttribute('aria-expanded', 'false');
    startBtn.classList.remove('pressed');
  }

  function _toggleStartMenu(e) {
    if (e) e.stopPropagation();
    const opening = startMenu.hidden;
    startMenu.hidden = !opening;
    startBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
    startBtn.classList.toggle('pressed', opening);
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
    if (e.key === 'Escape') _closeStartMenu();
  });

  function _navigateTo(fnName) {
    _closeStartMenu();
    _restoreWindow();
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
  }

  const navTriggers = document.querySelectorAll('[data-fn]');
  for (let i = 0; i < navTriggers.length; i++) {
    navTriggers[i].addEventListener('click', function () {
      _navigateTo(this.getAttribute('data-fn'));
    });
  }

  /* Populate Desktop Student Widget */
  function _refreshDesktopWidget() {
    const wb = document.getElementById('bauWidgetBody');
    if (!wb) return;
    try {
      if (typeof window.getStudent === 'function') {
        const s = window.getStudent();
        wb.innerHTML =
          '<div class="win95-widget-row"><span>الاسم:</span><strong>' + _val(s.arabicName) + '</strong></div>' +
          '<div class="win95-widget-row"><span>الرقم:</span><strong>' + _val(s.id) + '</strong></div>' +
          '<div class="win95-widget-row"><span>الحالة:</span><strong>' + _val(s.statusDesc) + '</strong></div>' +
          '<div class="win95-widget-row"><span>المالية:</span><strong>' + _val(s.financial) + '</strong></div>';
      }
    } catch (e) {}
  }
  _refreshDesktopWidget();
  _startClock('bauClock');

  /* ══════════════════════════════════════════════════════════
     OVERRIDE ALL RENDERING FUNCTIONS
     ══════════════════════════════════════════════════════════ */

  /* Patch legacy sendRMIRequest so void/null RMI responses don't throw */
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
      const text = xmlHttp.responseText;
      let result = null;
      try {
        result = JSON.parse(text);
      } catch (e) {
        // Fallback for non-strict JSON responses from legacy server
        // eslint-disable-next-line no-eval
        eval('result=' + text + ';');
      }
      if (result && result.exception) throw result.exception;
      return result;
    };
  }

  window.getBlockCode = function (blockId, title, content) {
    const id = blockId ? ' id="' + _esc(blockId) + '"' : '';
    return '<div' + id + ' class="bau-card">' +
      '<div class="bau-card-header"><h2>' + _val(title) + '</h2></div>' +
      '<div class="bau-card-body">' + _val(content) + '</div>' +
      '</div>';
  };

  function _bindFilters(root) {
    if (!root) return;
    const filters = root.querySelectorAll('.bau-marks-filter');
    for (let i = 0; i < filters.length; i++) {
      if (filters[i].dataset.bound) continue;
      filters[i].dataset.bound = '1';
      filters[i].addEventListener('input', function () {
        const q = (this.value || '').trim().toLowerCase();
        const wrap = this.closest('.bau-marks-section');
        if (!wrap) return;
        const rows = wrap.querySelectorAll('tbody tr');
        for (let r = 0; r < rows.length; r++) {
          const text = (rows[r].textContent || '').toLowerCase();
          rows[r].style.display = (!q || text.indexOf(q) > -1) ? '' : 'none';
        }
      });
    }

    const courseFilters = root.querySelectorAll('.bau-courses-filter');
    for (let i = 0; i < courseFilters.length; i++) {
      if (courseFilters[i].dataset.bound) continue;
      courseFilters[i].dataset.bound = '1';
      courseFilters[i].addEventListener('input', function () {
        const q = (this.value || '').trim().toLowerCase();
        const body = this.closest('.bau-card-body');
        const grid = body ? body.querySelector('.bau-courses-grid') : null;
        if (!grid) return;
        const btns = grid.querySelectorAll('.bau-course-btn');
        for (let b = 0; b < btns.length; b++) {
          const text = (btns[b].textContent || '').toLowerCase();
          btns[b].style.display = (!q || text.indexOf(q) > -1) ? '' : 'none';
        }
      });
    }
  }

  window.setWorkspaceContent = function (content) {
    const ws = document.getElementById('workspace');
    if (!ws) return;
    ws.innerHTML = '<div class="bau-content-animate">' + _val(content) + '</div>';
    try { ws.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { ws.scrollTop = 0; }
    _bindFilters(ws);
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
    const target = document.getElementById(tagId);
    if (target) _bindFilters(target);
  };

  const _origSetCurrentPage = window.setCurrentPage;
  window.setCurrentPage = function (pageId) {
    if (typeof _origSetCurrentPage === 'function') {
      try { _origSetCurrentPage(pageId); } catch (e) {}
    }
    const map = { 1: 0, 7: 1, 2: 2, 3: 3, 4: 4, 6: 5, 9: 6, 5: 7, 8: 8 };
    const extraTitles = { 10: 'البطاقة الذكية', 11: 'معادلة مواد دبلوم' };
    const tabs = document.querySelectorAll('.win95-window-tab[data-idx]');
    for (let i = 0; i < tabs.length; i++) {
      tabs[i].classList.remove('active');
      tabs[i].setAttribute('aria-selected', 'false');
    }
    const idx = map[pageId];
    let titleText = extraTitles[pageId] || 'بوابة الطالب';
    if (typeof idx !== 'undefined' && tabs[idx]) {
      tabs[idx].classList.add('active');
      tabs[idx].setAttribute('aria-selected', 'true');
      titleText = NAV[idx].label;
      try { tabs[idx].scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
    }
    const winTitle = document.getElementById('bauWindowTitle');
    const tabTitle = document.getElementById('bauTaskTabTitle');
    const statusText = document.getElementById('bauStatusText');
    if (winTitle) winTitle.textContent = 'بوابة الطالب — ' + titleText;
    if (tabTitle) tabTitle.textContent = titleText;
    if (statusText) statusText.textContent = 'القسم الحالي: ' + titleText;
  };

  window.getMainStudentInfoCode = function () {
    try {
      const s = getStudent();
      const can = canChangeEnglishName();
      const html = getBlockCode('', 'معلومات الطالب',
        '<div class="bau-info-grid">' +
        '<div class="bau-info-item"><span class="bau-info-label">رقم الطالب</span><div class="bau-info-value-row"><span class="bau-info-value" id="bauStudentIdVal">' + _val(s.id) + '</span><button type="button" class="bau-btn-sm bau-copy-id-btn" data-copy-id="' + _esc(_val(s.id)) + '">نسخ</button></div></div>' +
        '<div class="bau-info-item"><span class="bau-info-label">اسم الطالب</span><span class="bau-info-value">' + _val(s.arabicName) + '</span></div>' +
        '<div class="bau-info-item"><span class="bau-info-label">الحالة الاكاديمية</span><span class="bau-info-value">' + _val(s.statusDesc) + '</span></div>' +
        '<div class="bau-info-item" id="english_name_section"><span class="bau-info-label">الاسم بالانجليزية</span><span class="bau-info-value">' + _val(s.englishName) + '</span>' + (can ? '<input type="button" class="bau-btn-sm" id="ch1" value="تغيير" onclick="doChangeName();">' : '') + '</div>' +
        '<div class="bau-info-item"><span class="bau-info-label">المبلغ المطلوب للمالية</span><span class="bau-info-value">' + _val(s.financial) + '</span></div>' +
        '<div class="bau-info-item" id="english_place_section"><span class="bau-info-label">مكان الولادة بالانجليزية</span><span class="bau-info-value">' + _val(s.englishBornName) + '</span>' + (can ? '<input type="button" class="bau-btn-sm" id="ch2" value="تغيير" onclick="doChangeEnglishBornPlace();">' : '') + '</div>' +
        '<div class="bau-info-item" id="arabic_place_section"><span class="bau-info-label">مكان الولادة بالعربية</span><span class="bau-info-value" id="arb_born_val">' + _val(s.arabicBornName) + '</span>' + (can ? '<input type="button" class="bau-btn-sm" id="ch3" value="تغيير" onclick="doChangeArabicBornPlace();">' : '') + '</div>' +
        '<div class="bau-info-item" id="national_no_section"><span class="bau-info-label">الرقم الوطني</span><span class="bau-info-value">' + _val(s.nationalNo) + '</span>' + (can ? '<input type="button" class="bau-btn-sm" id="ch4" value="تغيير" onclick="doChangeNationalNo();">' : '') + '</div>' +
        '<div class="bau-info-item"><span class="bau-info-label">حالة التسجيل</span><span class="bau-info-value">' + _val(s.regStatus) + '</span></div>' +
        (can ? '<div class="bau-info-item bau-info-full" id="button_section"><span class="bau-info-label">أقر بأن جميع المعلومات صحيحة</span><input type="button" class="bau-btn-primary" id="ch5" value="اعتماد" onclick="doConfirmInfo();"></div>' : '') +
        '</div>'
      );
      setTimeout(function () {
        const copyBtns = document.querySelectorAll('.bau-copy-id-btn');
        for (let i = 0; i < copyBtns.length; i++) {
          if (copyBtns[i].dataset.bound) continue;
          copyBtns[i].dataset.bound = '1';
          copyBtns[i].addEventListener('click', function () {
            const val = this.getAttribute('data-copy-id') || '';
            const btn = this;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(val).then(function () {
                btn.textContent = 'تم النسخ';
                setTimeout(function () { btn.textContent = 'نسخ'; }, 1500);
              }).catch(function () {});
            }
          });
        }
      }, 0);
      return html;
    } catch (e) {
      return _errorCard('معلومات الطالب');
    }
  };

  window.getStudentInfoCodeForServices = function () {
    try {
      const s = getStudent();
      return getBlockCode('', 'معلومات الطالب',
        '<div class="bau-info-grid">' +
        '<div class="bau-info-item"><span class="bau-info-label">رقم الطالب</span><span class="bau-info-value">' + _val(s.id) + '</span></div>' +
        '<div class="bau-info-item"><span class="bau-info-label">اسم الطالب</span><span class="bau-info-value">' + _val(s.arabicName) + '</span></div>' +
        '<div class="bau-info-item"><span class="bau-info-label">الحالة الاكاديمية</span><span class="bau-info-value">' + _val(s.statusDesc) + '</span></div>' +
        '<div class="bau-info-item"><span class="bau-info-label">الحد الادنى</span><span class="bau-info-value">' + _val(getMinHours()) + '</span></div>' +
        '<div class="bau-info-item"><span class="bau-info-label">الحد الاعلى</span><span class="bau-info-value">' + _val(getMaxHours()) + '</span></div>' +
        '</div>' +
        '<div class="bau-action-bar">' +
        '<input type="button" class="bau-btn-primary" value="تأجيل الفصل" onclick="doPostpond()">' +
        '<input type="button" class="bau-btn-danger" value="الغاء التسجيل" onclick="doDeleteSemesterReg()">' +
        '<input type="button" class="bau-btn-outline" value="الانقطاع عن الدراسة" onclick="doCutStudy()">' +
        '<input type="button" class="bau-btn-outline" value="اسقاط الفصل" onclick="doDrawStudy()">' +
        '<input type="button" class="bau-btn-outline" value="اسقاط مادة" onclick="chooseCourseForDrop()">' +
        '<input type="button" class="bau-btn-outline" value="طلب اعتراض" onclick="chooseCourseForObjection()">' +
        '</div>'
      );
    } catch (e) {
      return _errorCard('معلومات الطالب');
    }
  };

  window.getMarksTable = function (marks) {
    const list = Array.isArray(marks) ? marks : [];
    const filterBar = list.length >= 6
      ? '<div class="bau-table-toolbar"><input type="text" class="bau-input bau-marks-filter" placeholder="بحث سريع برقم المادة أو اسمها..."></div>'
      : '';
    let code = '<div class="bau-marks-section">' + filterBar +
      '<div class="bau-table-wrap"><table class="bau-table">' +
      '<thead><tr><th>رقم المادة</th><th>اسم المادة</th><th>الساعات</th><th>النتيجة</th><th>ملاحظات</th></tr></thead><tbody>';
    for (let i = 0; i < list.length; i++) {
      const m = list[i] || {};
      code += '<tr>' +
        '<td data-label="رقم المادة">' + _val(m.id) + '</td>' +
        '<td data-label="اسم المادة">' + _val(m.name) + '</td>' +
        '<td data-label="الساعات" class="center">' + _val(m.hours) + '</td>' +
        '<td data-label="النتيجة" class="center" dir="ltr">' + _val(m.result) + '</td>' +
        '<td data-label="ملاحظات">' + _val(m.status) + '</td>' +
        '</tr>';
    }
    code += '</tbody></table></div></div>';
    return code;
  };

  window.getStudentSemestersCode = function () {
    try {
      const raw = getStudentSemesters();
      const semesters = Array.isArray(raw) ? raw : [];
      let code = getMainStudentInfoCode();
      for (let i = 0; i < semesters.length; i++) {
        const s = semesters[i] || {};
        code += getBlockCode('', 'الفصل: ' + _val(s.semester) + ' — السنة: ' + _val(s.year),
          '<div class="bau-info-grid bau-info-compact">' +
          '<div class="bau-info-item"><span class="bau-info-label">عدد الساعات</span><span class="bau-info-value">' + _val(s.hours) + '</span></div>' +
          '<div class="bau-info-item"><span class="bau-info-label">المعدل الفصلي</span><span class="bau-info-value bau-highlight">' + _val(s.average) + '</span></div>' +
          '<div class="bau-info-item"><span class="bau-info-label">ساعات النجاح التراكمية</span><span class="bau-info-value">' + _val(s.accumulativePassHours) + '</span></div>' +
          '<div class="bau-info-item"><span class="bau-info-label">الساعات التراكمية</span><span class="bau-info-value">' + _val(s.accumulativeHours) + '</span></div>' +
          '<div class="bau-info-item"><span class="bau-info-label">المعدل التراكمي</span><span class="bau-info-value bau-highlight">' + _val(s.finalAverage) + '</span></div>' +
          (s.remarks ? '<div class="bau-info-item"><span class="bau-info-label">ملاحظات</span><span class="bau-info-value">' + _val(s.remarks) + '</span></div>' : '') +
          '</div>' +
          getMarksTable(s.marks)
        );
      }
      return code;
    } catch (e) {
      return getMainStudentInfoCode() + _errorCard('كشف العلامات', 'لا توجد بيانات فصول متاحة للعرض حالياً.');
    }
  };

  window.getStudentClassificationsCode = function () {
    try {
      const raw = getStudentClassifications();
      const cls = Array.isArray(raw) ? raw : [];
      let code = getMainStudentInfoCode();
      for (let i = 0; i < cls.length; i++) {
        const c = cls[i] || {};
        code += getBlockCode('', _val(c.arabicName),
          '<div class="bau-info-grid bau-info-compact">' +
          '<div class="bau-info-item"><span class="bau-info-label">الساعات المطلوبة</span><span class="bau-info-value">' + _val(c.maxHours) + '</span></div>' +
          '<div class="bau-info-item"><span class="bau-info-label">الساعات المقطوعة</span><span class="bau-info-value">' + _val(c.currentHours) + '</span></div>' +
          '</div>' +
          getMarksTable(c.marks)
        );
      }
      return code;
    } catch (e) {
      return getMainStudentInfoCode() + _errorCard('الخطة المفرغة', 'لا توجد بيانات خطة متاحة للعرض حالياً.');
    }
  };

  window.getAnnouncementCode = function (a) {
    const item = a || {};
    return getBlockCode('', 'إعلان بتاريخ ' + _val(item.date), '<div class="bau-announcement-text">' + replaceLines(_val(item.text)) + '</div>');
  };

  window.getBankInfoFormCode = function () {
    return getBlockCode('', 'معلومات البطاقة الذكية',
      '<div class="bau-form-stack" style="max-width:600px">' +
      '<div class="bau-form-section">' +
      '<div class="bau-form-section-title"><span>الاسم باللغة الانجليزية من اربع مقاطع</span></div>' +
      '<div class="bau-form-2col">' +
      '<div class="bau-form-group"><label class="bau-form-label" for="name1">الاسم الأول</label><input type="text" class="bau-input" id="name1" placeholder="First Name"></div>' +
      '<div class="bau-form-group"><label class="bau-form-label" for="name2">الاسم الثاني</label><input type="text" class="bau-input" id="name2" placeholder="Second Name"></div>' +
      '<div class="bau-form-group"><label class="bau-form-label" for="name3">الاسم الثالث</label><input type="text" class="bau-input" id="name3" placeholder="Third Name"></div>' +
      '<div class="bau-form-group"><label class="bau-form-label" for="name4">الاسم الرابع</label><input type="text" class="bau-input" id="name4" placeholder="Last Name"></div>' +
      '</div>' +
      '</div>' +
      '<div class="bau-form-section">' +
      '<div class="bau-form-section-title"><span>معلومات التواصل</span></div>' +
      '<div class="bau-form-group"><label class="bau-form-label" for="mobile_no">رقم الموبايل</label><input type="text" class="bau-input" id="mobile_no" placeholder="07XXXXXXXX"></div>' +
      '<div class="bau-form-group"><label class="bau-form-label" for="email">البريد الالكتروني</label><input type="text" class="bau-input" id="email" placeholder="email@example.com"></div>' +
      '</div>' +
      '<div class="bau-form-group bau-form-center"><input type="button" class="bau-btn-primary" value="اعتماد المعلومات" onclick="doSubmitInfo();"></div>' +
      '</div>'
    );
  };

  window.getPasswordForm = function () {
    return getBlockCode('', 'تغيير كلمة المرور',
      '<div class="bau-form-stack">' +
      '<div class="bau-form-group"><label class="bau-form-label" for="old_password">كلمة المرور الحالية:</label><input type="password" class="bau-input" id="old_password"></div>' +
      '<div class="bau-form-group"><label class="bau-form-label" for="new_password">كلمة المرور الجديدة:</label><input type="password" class="bau-input" id="new_password"></div>' +
      '<div class="bau-form-group"><label class="bau-form-label" for="conf_password">تأكيد كلمة المرور:</label><input type="password" class="bau-input" id="conf_password"></div>' +
      '<div class="bau-form-group bau-form-center"><input type="button" class="bau-btn-primary" value="تغيير كلمة المرور" onclick="doChangePassword();"></div>' +
      '</div>'
    );
  };

  window.getPaymentForm = function () {
    return getBlockCode('', 'حساب الرسوم المطلوبة',
      '<div class="bau-form-stack">' +
      '<div class="bau-form-group"><label class="bau-form-label" for="hours">عدد الساعات المطلوب تسجيلها:</label><input type="text" class="bau-input" id="hours" value="' + _esc(_val(getReservedHours())) + '"></div>' +
      '<div class="bau-form-group"><label class="bau-form-label">المبلغ المطلوب:</label><div class="bau-info-value bau-highlight" id="amount">&nbsp;</div></div>' +
      '<div id="error_msg" class="bau-error-msg"></div>' +
      '<div class="bau-form-group bau-form-center"><input type="button" class="bau-btn-primary" value="حساب المبلغ المطلوب" onclick="doCalcPayment();"></div>' +
      '</div>'
    );
  };

  window.getReportCode = function (index, report) {
    return '<a href="actions/showReport?index=' + _esc(index) + '" target="blank" class="bau-report-link">' +
      '<span class="bau-report-num">' + (Number(index) + 1) + '</span>' +
      '<span class="bau-report-name">' + _val(report) + '</span>' +
      '</a>';
  };

  window.getQuestionFormCode = function () {
    return getBlockCode('', 'ادخال استفسار جديد',
      '<div class="bau-form-stack">' +
      '<div class="bau-form-group"><label class="bau-form-label" for="cor_no">رقم المادة:</label><input type="text" class="bau-input" id="cor_no" placeholder="رقم المادة"></div>' +
      '<div class="bau-form-group"><label class="bau-form-label" for="question_body">نص الاستفسار:</label><textarea class="bau-textarea" id="question_body" placeholder="اكتب استفسارك هنا..."></textarea></div>' +
      '<div class="bau-form-group bau-form-center"><input type="button" class="bau-btn-primary" value="ارسال الاستفسار" onclick="doSubmitQuestion();"></div>' +
      '</div>'
    );
  };

  window.getQuestionCode = function (q) {
    const item = q || {};
    return getBlockCode('', replaceLines(_val(item.text)), '<div class="bau-answer">' + replaceLines(_val(item.answer)) + '</div>');
  };

  window.getTransferForm = function (allowedSpecs) {
    const specs = Array.isArray(allowedSpecs) ? allowedSpecs : [];
    let opts = '';
    for (let i = 0; i < specs.length; i++) {
      opts += '<option value="' + _esc(_val(specs[i].id)) + '">' + _val(specs[i].name) + '</option>';
    }
    return getBlockCode('', 'طلبات التحويل',
      '<div class="bau-form-stack">' +
      '<div class="bau-form-group"><label class="bau-form-label" for="specs">التخصص المطلوب:</label><select class="bau-select" id="specs">' + opts + '</select></div>' +
      '<div class="bau-form-group bau-form-center"><input type="button" class="bau-btn-primary" value="تخزين الطلب" onclick="doApplyForTransfer();"></div>' +
      '</div>'
    );
  };

  /* ── Registration Overrides (from js/reg.js) ───────────── */
  window.getStudentInfoCode = function () {
    try {
      const s = getStudent();
      return getBlockCode('', 'معلومات الطالب',
        '<div class="bau-info-grid">' +
        '<div class="bau-info-item"><span class="bau-info-label">رقم الطالب</span><span class="bau-info-value">' + _val(s.id) + '</span></div>' +
        '<div class="bau-info-item"><span class="bau-info-label">اسم الطالب</span><span class="bau-info-value">' + _val(s.arabicName) + '</span></div>' +
        '<div class="bau-info-item"><span class="bau-info-label">الحالة الاكاديمية</span><span class="bau-info-value">' + _val(s.statusDesc) + '</span></div>' +
        '<div class="bau-info-item"><span class="bau-info-label">الحد الادنى للتسجيل</span><span class="bau-info-value">' + _val(getMinHours()) + '</span></div>' +
        '<div class="bau-info-item"><span class="bau-info-label">الحد الاعلى للتسجيل</span><span class="bau-info-value">' + _val(getMaxHours()) + '</span></div>' +
        '</div>'
      );
    } catch (e) {
      return _errorCard('معلومات الطالب');
    }
  };

  window.getClassificationsCode = function () {
    try {
      window.classifications = getPlanClassifications() || [];
      let itemsHTML = '';
      for (let i = 0; i < window.classifications.length; i++) {
        const c = window.classifications[i] || {};
        const cur = Number(c.currentHours) || 0;
        const max = Number(c.maxHours) || 0;
        const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((cur / max) * 100))) : 0;
        itemsHTML += '<div class="bau-info-item">' +
          '<span class="bau-info-label">' + _val(c.arabicName) + '</span>' +
          '<span class="bau-info-value"><span id="classification_' + _esc(_val(c.id)) + '">' + cur + '</span> من <span>' + max + '</span> ساعة معتمدة</span>' +
          '<div class="win95-progress" aria-label="' + pct + '%"><div class="win95-progress-fill" style="width:' + pct + '%"></div></div>' +
          '</div>';
      }
      return getBlockCode('', 'معلومات الخطة', '<div class="bau-info-grid bau-info-compact">' + itemsHTML + '</div>');
    } catch (e) {
      return _errorCard('معلومات الخطة');
    }
  };

  window.getCoursesCode = function () {
    try {
      window.courses = getAllowedCourses() || [];
      let btnsHTML = '';
      for (let i = 0; i < window.courses.length; i++) {
        const c = window.courses[i] || {};
        const nameEsc = _esc(_val(c.arabicName)).replace(/'/g, '&#39;');
        btnsHTML += '<button type="button" class="bau-course-btn" onclick="showCourseClasses(' + i + ',\'' + nameEsc + '\',' + Number(c.creditHours || 0) + ',' + Number(c.customHours || 0) + ',' + Number(c.remainingHours || 0) + ')">' +
          _val(c.arabicName) +
          '</button>';
      }
      const searchBar = window.courses.length >= 4
        ? '<div class="bau-table-toolbar"><input type="text" class="bau-input bau-courses-filter" placeholder="بحث سريع في المواد المطروحة..."></div>'
        : '';
      return getBlockCode('', 'معلومات المواد', searchBar + '<div class="bau-courses-grid">' + btnsHTML + '</div>');
    } catch (e) {
      return _errorCard('معلومات المواد');
    }
  };

  window.showCourseClasses = function (courseId, courseName, creditHours, customHours, remainingHours) {
    const sections = getCourseSections(courseId + 1);
    let code = '<div class="bau-error-state"><p>لا يوجد شعب مطروحة من هذه المادة</p></div>';

    if (typeof sections !== 'undefined' && sections.length > 0) {
      const daysArr = (typeof window.DAYS !== 'undefined') ? window.DAYS : ['', 'ح', 'ن', 'ث', 'ر', 'خ', 'س', 'ج'];
      const statusDesc = (typeof window.SECTION_STATUS_DESC !== 'undefined') ? window.SECTION_STATUS_DESC : ['', 'متاحة', 'ملغاة', 'مغلقة'];
      let rows = '';
      for (let i = 0; i < sections.length; i++) {
        const sec = sections[i] || {};
        let daysCode = '';
        let timesCode = '';
        let roomsCode = '';
        let instructorsCode = '';
        const times = sec.times || [];
        for (let j = 0; j < times.length; j++) {
          timesCode += _val(times[j].startHour) + ':' + _val(times[j].startMinute) + ' - ' + _val(times[j].endHour) + ':' + _val(times[j].endMinute) + '<br>';
          daysCode += _val(daysArr[times[j].day]) + '<br>';
        }
        const insts = sec.instructors || [];
        for (let j = 0; j < insts.length; j++) instructorsCode += _val(insts[j].arabicName) + '<br>';
        const rms = sec.rooms || [];
        for (let j = 0; j < rms.length; j++) roomsCode += _val(rms[j].arabicName) + '<br>';

        const st = Number(sec.status) || 1;
        const badgeCls = st === 2 ? 'win95-badge-canceled' : (st === 3 ? 'win95-badge-closed' : 'win95-badge-ok');
        let actionBtns = '<button type="button" class="bau-btn-sm" onclick="doAddCourseSection(' + i + ',' + Number(customHours || 0) + ',' + Number(remainingHours || 0) + ')">إضافة</button>';
        if (st === 3) {
          actionBtns = '<button type="button" class="bau-btn-sm" onclick="doOpenClassRequest(' + i + ')">طلب فتح الشعبة</button> ' + actionBtns;
        }

        rows += '<tr>' +
          '<td data-label="رقم الشعبة" class="center">' + _val(sec.id) + '</td>' +
          '<td data-label="الساعات" class="center">' + _val(creditHours) + '</td>' +
          '<td data-label="الأيام" class="center">' + daysCode + '</td>' +
          '<td data-label="الوقت" class="center" dir="ltr">' + timesCode + '</td>' +
          '<td data-label="المدرس">' + instructorsCode + '</td>' +
          '<td data-label="القاعات">' + roomsCode + '</td>' +
          '<td data-label="الحالة" class="center"><span class="win95-badge ' + badgeCls + '">' + _val(statusDesc[st]) + '</span></td>' +
          '<td data-label="إجراء" class="center">' + actionBtns + '</td>' +
          '</tr>';
      }

      code = '<div class="bau-table-wrap"><table class="bau-table">' +
        '<thead><tr><th>رقم الشعبة</th><th>الساعات</th><th>الأيام</th><th>الوقت</th><th>المدرس</th><th>القاعات</th><th>الحالة</th><th>إجراء</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table></div>';
    }

    code += '<div class="bau-action-bar"><button type="button" class="bau-btn-outline" onclick="showCourses()">الرجوع لقائمة المواد</button></div>';
    window.setContentByID('classes', getBlockCode('', _val(courseName), code));
  };

  window.getRegistrationCode = function () {
    try {
      const regCourses = getRegisteredCourses() || [];
      const regSections = getRegisteredSections() || [];
      const semesterName = getSemesterName();
      const daysArr = (typeof window.DAYS !== 'undefined') ? window.DAYS : ['', 'ح', 'ن', 'ث', 'ر', 'خ', 'س', 'ج'];
      const statusDesc = (typeof window.SECTION_STATUS_DESC !== 'undefined') ? window.SECTION_STATUS_DESC : ['', 'متاحة', 'ملغاة', 'مغلقة'];
      const confDesc = (typeof window.CONFIRMATION_STATUS !== 'undefined') ? window.CONFIRMATION_STATUS : ['غير مثبتة', 'مثبتة'];
      const canEdit = Boolean(window.doShowRegistration);

      let regHoursCount = 0;
      let rows = '';
      for (let i = 0; i < regSections.length; i++) {
        const rc = regCourses[i] || {};
        const rs = regSections[i] || {};
        regHoursCount += Number(rc.creditHours) || 0;
        let daysCode = '';
        let timesCode = '';
        let roomsCode = '';
        let instructorsCode = '';
        const times = rs.times || [];
        for (let j = 0; j < times.length; j++) {
          timesCode += _val(times[j].startHour) + ':' + _val(times[j].startMinute) + ' - ' + _val(times[j].endHour) + ':' + _val(times[j].endMinute) + '<br>';
          daysCode += _val(daysArr[times[j].day]) + '<br>';
        }
        const insts = rs.instructors || [];
        for (let j = 0; j < insts.length; j++) instructorsCode += _val(insts[j].arabicName) + '<br>';
        const rms = rs.rooms || [];
        for (let j = 0; j < rms.length; j++) roomsCode += _val(rms[j].arabicName) + '<br>';

        const st = Number(rs.status) || 1;
        const badgeCls = st === 2 ? 'win95-badge-canceled' : (st === 3 ? 'win95-badge-closed' : 'win95-badge-ok');
        const removeCell = canEdit
          ? '<td data-label="إجراء" class="center" id="remove_' + i + '"><button type="button" class="bau-btn-sm bau-btn-danger" onclick="doRemoveCourseSection(\'' + _esc(_val(rc.id)) + '\')">حذف</button></td>'
          : '<td data-label="إجراء" class="center" id="remove_' + i + '">—</td>';

        rows += '<tr>' +
          '<td data-label="رقم المادة" class="center">' + _val(rc.no) + '</td>' +
          '<td data-label="اسم المادة">' + _val(rc.arabicName) + '</td>' +
          '<td data-label="الساعات" class="center">' + _val(rc.creditHours) + '</td>' +
          '<td data-label="الشعبة" class="center">' + _val(rs.id) + '</td>' +
          '<td data-label="الأيام" class="center">' + daysCode + '</td>' +
          '<td data-label="الوقت" class="center" dir="ltr">' + timesCode + '</td>' +
          '<td data-label="المدرس">' + instructorsCode + '</td>' +
          '<td data-label="القاعات">' + roomsCode + '</td>' +
          '<td data-label="الحالة" class="center"><span class="win95-badge ' + badgeCls + '">' + _val(statusDesc[st]) + '</span></td>' +
          '<td data-label="حالة التسجيل" class="center">' + _val(confDesc[rs.confirmationStatus]) + '</td>' +
          removeCell +
          '</tr>';
      }

      const tableHTML = rows
        ? '<div class="bau-table-wrap"><table class="bau-table">' +
          '<thead><tr><th>رقم المادة</th><th>اسم المادة</th><th>الساعات</th><th>الشعبة</th><th>الأيام</th><th>الوقت</th><th>المدرس</th><th>القاعات</th><th>الحالة</th><th>حالة التسجيل</th><th>إجراء</th></tr></thead>' +
          '<tbody>' + rows + '</tbody></table></div>'
        : '<div class="bau-error-state"><p>لا يوجد أي مواد مسجلة حالياً</p></div>';

      const summaryHTML = '<div class="bau-reg-summary">' +
        '<span>مجموع الساعات المسجلة: <strong>' + regHoursCount + ' ساعة معتمدة</strong></span>' +
        (canEdit ? '<input type="button" class="bau-btn-primary" value="تثبيت الجدول الدراسي" onclick="doConfirm();">' : '') +
        '</div>';

      return getBlockCode('', 'المواد المسجلة — ' + _val(semesterName), tableHTML + summaryHTML);
    } catch (e) {
      return _errorCard('المواد المسجلة');
    }
  };

  window.getEqualizationForm = function () {
    return getBlockCode('', 'طلب معادلة مواد دبلوم',
      '<form id="equalization_form" name="equalization_form" action="actions/upload" enctype="multipart/form-data" method="post" class="bau-form-stack">' +
      '<div class="bau-form-group">' +
      '<label class="bau-form-label" for="certificates">تحميل ملف الوثائق (PDF):</label>' +
      '<input type="file" id="certificates" name="certificates" accept="application/pdf" class="bau-input">' +
      '</div>' +
      '<div class="bau-file-notice">الرجاء تحميل ملف بصيغة PDF يحتوي على صورة كشف العلامات والمصدقة مع مراعاة أن لا يزيد حجم الملف عن 1MB.</div>' +
      '<div class="bau-form-group bau-form-center">' +
      '<input type="button" class="bau-btn-primary" value="تخزين الطلب" onclick="doApplyForEqualization();">' +
      '</div>' +
      '</form>'
    );
  };

  /* ── Re-run initial page render if doOnLoad already fired ─ */
  if (typeof window.doOnLoad === 'function') {
    try { window.doOnLoad(); } catch (e) {}
  }

  console.log('[FET95] Win95 Remastered Desktop OS applied ✅');
})();

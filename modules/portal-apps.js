/* ============================================================
   BAU Portal 95 — Portal Apps Module
   Upgrades & overrides remaining portal apps:
   1. Announcements & Smart Card (getBankInfoFormCode, getAnnouncementCode)
   2. Services & Reports (getStudentInfoCodeForServices, getReportCode)
   3. Payment Dashboard (getPaymentForm)
   4. Questions & Answers (getQuestionFormCode, getQuestionCode)
   5. Password, Transfer & Equalization (getPasswordForm, getTransferForm, getEqualizationForm)
   ============================================================ */
(function () {
  'use strict';

  if (window.__FET95_PORTAL_APPS_LOADED__) return;
  window.__FET95_PORTAL_APPS_LOADED__ = true;

  const B = window.BAU95;
  if (!B) return;

  const _esc = B.esc;
  const _val = B.val;
  const _decode = B.decode;
  const IC = B.IC || {};

  function _safeText(v) {
    return _esc(_decode(_val(v)));
  }

  function _rawLines(str) {
    const text = _val(str);
    if (typeof window.replaceLines === 'function') {
      try { return window.replaceLines(text); } catch (e) {}
    }
    return text.replace(/&#13;&#10;|\r?\n/g, '<br>');
  }

  function _sanitizeHtml(html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = _val(html);
    const blocked = tpl.content.querySelectorAll('script,iframe,object,embed,form,meta,link,style,base');
    for (let i = 0; i < blocked.length; i++) {
      blocked[i].remove();
    }
    const all = tpl.content.querySelectorAll('*');
    for (let i = 0; i < all.length; i++) {
      const el = all[i];
      const attrs = el.attributes;
      for (let j = attrs.length - 1; j >= 0; j--) {
        const name = attrs[j].name.toLowerCase();
        const val = attrs[j].value.trim().toLowerCase();
        if (name.startsWith('on') || name === 'srcdoc') {
          el.removeAttribute(attrs[j].name);
        } else if ((name === 'href' || name === 'src' || name === 'action') &&
          (val.startsWith('javascript:') || val.startsWith('vbscript:') || val.startsWith('data:text/html'))) {
          el.removeAttribute(attrs[j].name);
        }
      }
    }
    return tpl.innerHTML;
  }

  function _plainLines(str) {
    const normalized = _val(str).replace(/&#13;&#10;|\r?\n/g, '\n');
    return _esc(_decode(normalized)).replace(/\n/g, '<br>');
  }

  function _card(title, body) {
    return B.card('', title, body);
  }

  /* ── Retro Win95 Inline SVG Icons for Services & Notices ── */
  const APP_IC = {
    smartCard: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" fill="#FFD54F" stroke="#000" stroke-width="1.5"/><rect x="5" y="9" width="5" height="4" fill="#FFF" stroke="#000" stroke-width="1.2"/><line x1="12" y1="10" x2="19" y2="10" stroke="#000080" stroke-width="1.5"/><line x1="12" y1="14" x2="17" y2="14" stroke="#000" stroke-width="1.5"/></svg>',
    bell: '<svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" fill="#FFD54F" stroke="#000" stroke-width="1.5"/><path d="M13.73 21a2 2 0 0 1-3.46 0" fill="none" stroke="#000" stroke-width="1.5"/></svg>',
    postpone: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" fill="#FFF" stroke="#000" stroke-width="1.5"/><rect x="3" y="5" width="18" height="4" fill="#000080"/><line x1="8" y1="3" x2="8" y2="7" stroke="#000" stroke-width="1.8"/><line x1="16" y1="3" x2="16" y2="7" stroke="#000" stroke-width="1.8"/><path d="M9 14h6m-2-2l2 2-2 2" fill="none" stroke="#000080" stroke-width="1.8"/></svg>',
    cancelReg: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" fill="#FFF" stroke="#000" stroke-width="1.5"/><path d="M8 9l8 8M16 9l-8 8" stroke="#A80000" stroke-width="2.2"/></svg>',
    cutStudy: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#FFF59D" stroke="#000" stroke-width="1.5"/><rect x="8.5" y="8" width="2.5" height="8" fill="#000"/><rect x="13" y="8" width="2.5" height="8" fill="#000"/></svg>',
    dropSemester: '<svg viewBox="0 0 24 24"><path d="M12 3L2 20h20L12 3z" fill="#FFCDD2" stroke="#A80000" stroke-width="1.8"/><line x1="12" y1="9" x2="12" y2="14" stroke="#A80000" stroke-width="2"/><circle cx="12" cy="17" r="1.1" fill="#A80000"/></svg>',
    dropCourse: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" fill="#FFF" stroke="#000" stroke-width="1.5"/><line x1="8" y1="8" x2="16" y2="8" stroke="#808080" stroke-width="1.5"/><line x1="8" y1="14" x2="16" y2="14" stroke="#A80000" stroke-width="2.2"/></svg>',
    objection: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" fill="#E3F2FD" stroke="#000" stroke-width="1.5"/><line x1="8" y1="8" x2="16" y2="8" stroke="#000080" stroke-width="1.5"/><line x1="8" y1="12" x2="14" y2="12" stroke="#000080" stroke-width="1.5"/><circle cx="15" cy="16" r="2.2" fill="#FFD54F" stroke="#000" stroke-width="1.2"/></svg>'
  };

  /* ── 1. Announcements & Smart Card ──────────────────────── */
  window.getBankInfoFormCode = function () {
    return '<div class="bau-accordion collapsed">' +
      '<div class="bau-accordion-head" role="button" tabindex="0">' +
        '<div class="bau-accordion-title">' +
          '<span class="win95-app-icon" aria-hidden="true">' + APP_IC.smartCard + '</span>' +
          '<span>معلومات البطاقة الذكية (انقر لتعبئة أو تعديل البيانات)</span>' +
        '</div>' +
        '<span class="bau-accordion-chevron" aria-hidden="true">▾</span>' +
      '</div>' +
      '<div class="bau-accordion-body">' +
        '<div class="bau-form-stack" style="max-width:620px">' +
          '<div class="bau-form-section">' +
            '<div class="bau-form-section-title"><span>الاسم باللغة الإنجليزية من أربع مقاطع</span></div>' +
            '<div class="bau-form-2col">' +
              '<div class="bau-form-group"><label class="bau-form-label" for="name1">الاسم الأول</label><input type="text" class="bau-input" id="name1" placeholder="First Name" dir="ltr"></div>' +
              '<div class="bau-form-group"><label class="bau-form-label" for="name2">الاسم الثاني</label><input type="text" class="bau-input" id="name2" placeholder="Second Name" dir="ltr"></div>' +
              '<div class="bau-form-group"><label class="bau-form-label" for="name3">الاسم الثالث</label><input type="text" class="bau-input" id="name3" placeholder="Third Name" dir="ltr"></div>' +
              '<div class="bau-form-group"><label class="bau-form-label" for="name4">الاسم الرابع</label><input type="text" class="bau-input" id="name4" placeholder="Last Name" dir="ltr"></div>' +
            '</div>' +
          '</div>' +
          '<div class="bau-form-section">' +
            '<div class="bau-form-section-title"><span>معلومات التواصل</span></div>' +
            '<div class="bau-form-2col">' +
              '<div class="bau-form-group"><label class="bau-form-label" for="mobile_no">رقم الموبايل</label><input type="text" class="bau-input" id="mobile_no" placeholder="07XXXXXXXX" dir="ltr"></div>' +
              '<div class="bau-form-group"><label class="bau-form-label" for="email">البريد الإلكتروني</label><input type="text" class="bau-input" id="email" placeholder="email@example.com" dir="ltr"></div>' +
            '</div>' +
          '</div>' +
          '<div class="bau-form-group bau-form-center">' +
            '<input type="button" class="bau-btn-primary" value="اعتماد المعلومات" onclick="doSubmitInfo();">' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  };

  window.getAnnouncementCode = function (a) {
    const item = a || {};
    const dateStr = _val(item.date).trim();
    return '<article class="bau-notice-card">' +
      '<div class="bau-notice-head">' +
        '<div class="bau-notice-title">' +
          '<span class="bau-notice-icon" aria-hidden="true">' + (IC.announcements || APP_IC.bell) + '</span>' +
          '<span>إعلان رسمي</span>' +
        '</div>' +
        '<span class="bau-notice-date">' + (_safeText(dateStr) || '—') + '</span>' +
      '</div>' +
      '<div class="bau-notice-body">' + _sanitizeHtml(_rawLines(item.text)) + '</div>' +
    '</article>';
  };

  /* ── 2. Services & Reports ──────────────────────────────── */
  const SERVICE_TILES = [
    {
      title: 'تأجيل الفصل',
      sub: 'تقديم طلب تأجيل للفصل الدراسي الحالي',
      handler: 'doPostpond()',
      icon: APP_IC.postpone,
      danger: false
    },
    {
      title: 'الغاء التسجيل',
      sub: 'إلغاء تسجيل الفصل الدراسي بالكامل',
      handler: 'doDeleteSemesterReg()',
      icon: APP_IC.cancelReg,
      danger: true
    },
    {
      title: 'الانقطاع عن الدراسة',
      sub: 'تقديم طلب انقطاع رسمي عن الدراسة',
      handler: 'doCutStudy()',
      icon: APP_IC.cutStudy,
      danger: false
    },
    {
      title: 'اسقاط الفصل',
      sub: 'سحب جميع مواد الفصل الدراسي الحالي',
      handler: 'doDrawStudy()',
      icon: APP_IC.dropSemester,
      danger: true
    },
    {
      title: 'اسقاط مادة',
      sub: 'اختيار مادة لإسقاطها من جدولك المسجل',
      handler: 'chooseCourseForDrop()',
      icon: APP_IC.dropCourse,
      danger: false
    },
    {
      title: 'طلب اعتراض',
      sub: 'تقديم طلب اعتراض على مادة أو علامة',
      handler: 'chooseCourseForObjection()',
      icon: APP_IC.objection,
      danger: false
    }
  ];

  window.getStudentInfoCodeForServices = function () {
    try {
      let minH = '—';
      let maxH = '—';
      try {
        if (typeof window.getMinHours === 'function') minH = _val(window.getMinHours());
      } catch (e) {}
      try {
        if (typeof window.getMaxHours === 'function') maxH = _val(window.getMaxHours());
      } catch (e) {}

      const extraChips =
        '<span class="bau-ribbon-chip"><span class="bau-ribbon-chip-label">الحد الأدنى:</span> <strong>' + _safeText(minH) + '</strong></span>' +
        '<span class="bau-ribbon-chip"><span class="bau-ribbon-chip-label">الحد الأعلى:</span> <strong>' + _safeText(maxH) + '</strong></span>';

      let tilesHTML = '';
      for (let i = 0; i < SERVICE_TILES.length; i++) {
        const t = SERVICE_TILES[i];
        const cls = 'bau-service-tile' + (t.danger ? ' bau-service-tile-danger' : '');
        tilesHTML += '<button type="button" class="' + cls + '" onclick="' + t.handler + '">' +
          '<span class="bau-service-tile-icon" aria-hidden="true">' + t.icon + '</span>' +
          '<span class="bau-service-tile-text">' +
            '<span class="bau-service-tile-title">' + _esc(t.title) + '</span>' +
            '<span class="bau-service-tile-sub">' + _esc(t.sub) + '</span>' +
          '</span>' +
        '</button>';
      }

      const ribbon = typeof B.renderStudentRibbon === 'function' ? B.renderStudentRibbon(extraChips) : '';
      return ribbon + _card('خدمات التسجيل السريعة', '<div class="bau-services-grid">' + tilesHTML + '</div>');
    } catch (e) {
      return B.errorCard('خدمات التسجيل', 'تعذر تحميل بيانات خدمات التسجيل حالياً.');
    }
  };

  window.getReportCode = function (index, report) {
    const idxNum = Number(index);
    const displayNum = isNaN(idxNum) ? _esc(_val(index)) : (idxNum + 1);
    return '<a href="actions/showReport?index=' + _esc(_val(index)) + '" target="_blank" rel="noopener noreferrer" class="bau-report-link">' +
      '<span class="bau-report-num">' + displayNum + '</span>' +
      '<span class="bau-report-name">' + _safeText(report) + '</span>' +
      '<span class="bau-report-action">فتح / طباعة ↗</span>' +
    '</a>';
  };

  /* ── 3. Payment Dashboard ───────────────────────────────── */
  window.getPaymentForm = function () {
    let reserved = '';
    try {
      if (typeof window.getReservedHours === 'function') {
        reserved = _val(window.getReservedHours()).trim();
      }
    } catch (e) {}

    const presets = [9, 12, 15, 18, 21];
    let presetBtns = '';
    for (let i = 0; i < presets.length; i++) {
      const h = presets[i];
      const active = reserved !== '' && Number(reserved) === h ? ' active' : '';
      presetBtns += '<button type="button" class="bau-preset-btn' + active + '" data-hours="' + h + '">' + h + ' ساعات</button>';
    }

    return _card('حساب الرسوم المطلوبة',
      '<div class="bau-form-stack">' +
        '<div class="bau-form-group">' +
          '<label class="bau-form-label" for="hours">عدد الساعات المطلوب تسجيلها:</label>' +
          '<input type="text" class="bau-input" id="hours" value="' + _safeText(reserved) + '" placeholder="أدخل عدد الساعات..." dir="ltr">' +
        '</div>' +
        '<div class="bau-form-group">' +
          '<span class="bau-form-label">اختيار سريع لعدد الساعات:</span>' +
          '<div class="bau-preset-row" role="group" aria-label="اختيار سريع للساعات">' + presetBtns + '</div>' +
        '</div>' +
        '<div class="bau-amount-lcd">' +
          '<span class="bau-amount-lcd-label">المبلغ المطلوب للدفع</span>' +
          '<div id="amount" class="bau-amount-lcd-val">&nbsp;</div>' +
        '</div>' +
        '<div id="error_msg" class="bau-error-msg"></div>' +
        '<div class="bau-form-group bau-form-center">' +
          '<input type="button" class="bau-btn-primary" value="حساب المبلغ المطلوب" onclick="doCalcPayment();">' +
        '</div>' +
      '</div>'
    );
  };

  /* ── 4. Questions & Answers ─────────────────────────────── */
  window.getQuestionFormCode = function () {
    return _card('إدخال استفسار جديد',
      '<div class="bau-form-stack">' +
        '<div class="bau-form-group">' +
          '<label class="bau-form-label" for="cor_no">رقم المادة:</label>' +
          '<input type="text" class="bau-input" name="cor_no" id="cor_no" placeholder="رقم المادة" dir="ltr">' +
        '</div>' +
        '<div class="bau-form-group">' +
          '<label class="bau-form-label" for="question_body">نص الاستفسار:</label>' +
          '<textarea class="bau-textarea" id="question_body" placeholder="اكتب استفسارك هنا..."></textarea>' +
        '</div>' +
        '<div class="bau-form-group bau-form-center">' +
          '<input type="button" class="bau-btn-primary" value="إرسال الاستفسار" onclick="doSubmitQuestion();">' +
        '</div>' +
      '</div>'
    );
  };

  window.getQuestionCode = function (q) {
    const item = q || {};
    const qText = _plainLines(item.text);
    const rawAns = _val(item.answer).trim();
    const aText = rawAns ? _sanitizeHtml(_rawLines(item.answer)) : '<span class="bau-qa-pending">بانتظار الرد من الجهة المختصة...</span>';

    return '<article class="bau-qa-card">' +
      '<div class="bau-qa-q">' +
        '<span class="bau-qa-label">سؤال الطالب</span>' +
        '<div class="bau-qa-body">' + qText + '</div>' +
      '</div>' +
      '<div class="bau-qa-a">' +
        '<span class="bau-qa-label">الرد الرسمي</span>' +
        '<div class="bau-qa-body">' + aText + '</div>' +
      '</div>' +
    '</article>';
  };

  /* ── 5. Password, Transfer & Equalization ───────────────── */
  window.getPasswordForm = function () {
    return _card('تغيير كلمة المرور',
      '<div class="bau-form-stack">' +
        '<div class="bau-form-group">' +
          '<label class="bau-form-label" for="old_password">كلمة المرور الحالية:</label>' +
          '<input type="password" class="bau-input" id="old_password" autocomplete="current-password" placeholder="أدخل كلمة المرور الحالية">' +
        '</div>' +
        '<div class="bau-form-group">' +
          '<label class="bau-form-label" for="new_password">كلمة المرور الجديدة:</label>' +
          '<input type="password" class="bau-input" id="new_password" autocomplete="new-password" placeholder="أدخل كلمة المرور الجديدة">' +
        '</div>' +
        '<div class="bau-form-group">' +
          '<label class="bau-form-label" for="conf_password">تأكيد كلمة المرور:</label>' +
          '<input type="password" class="bau-input" id="conf_password" autocomplete="new-password" placeholder="أعد إدخال كلمة المرور الجديدة">' +
        '</div>' +
        '<div class="bau-file-notice">ملاحظة: لا يُسمح باستخدام مسافات فارغة في كلمة المرور.</div>' +
        '<div class="bau-form-group bau-form-center">' +
          '<input type="button" class="bau-btn-primary" value="تغيير كلمة المرور" onclick="doChangePassword();">' +
        '</div>' +
      '</div>'
    );
  };

  window.getTransferForm = function (allowedSpecs) {
    const specs = Array.isArray(allowedSpecs) ? allowedSpecs : [];
    let opts = '';
    for (let i = 0; i < specs.length; i++) {
      const sp = specs[i] || {};
      opts += '<option value="' + _esc(_val(sp.id)) + '">' + _safeText(sp.name) + '</option>';
    }
    return _card('طلبات التحويل',
      '<div class="bau-form-stack">' +
        '<div class="bau-form-group">' +
          '<label class="bau-form-label" for="specs">التخصص المطلوب:</label>' +
          '<select class="bau-select" id="specs">' + opts + '</select>' +
        '</div>' +
        '<div class="bau-form-group bau-form-center">' +
          '<input type="button" class="bau-btn-primary" value="تخزين الطلب" onclick="doApplyForTransfer();">' +
        '</div>' +
      '</div>'
    );
  };

  window.getEqualizationForm = function () {
    return _card('طلب معادلة مواد دبلوم',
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
})();

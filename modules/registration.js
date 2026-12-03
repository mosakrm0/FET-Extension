/* ============================================================
   BAU Portal 95 — Registration Dashboard Module
   Overrides legacy reg.js renderers:
   1. window.getStudentInfoCode
   2. window.getClassificationsCode
   3. window.getRegistrationCode
   4. window.getCoursesCode
   5. window.showCourseClasses
   ============================================================ */
(function () {
  'use strict';

  if (window.__FET95_REGISTRATION_LOADED__) return;
  window.__FET95_REGISTRATION_LOADED__ = true;

  const BAU95 = window.BAU95;
  if (!BAU95) return;

  const _esc = BAU95.esc;
  const _val = BAU95.val;
  const _decodeText = BAU95.decode;
  const _card = BAU95.card;

  function _safeText(v) {
    return _esc(_decodeText(_val(v)));
  }

  const DAY_NAMES = {
    1: { short: 'ح', full: 'الأحد', ics: 'SU' },
    2: { short: 'ن', full: 'الإثنين', ics: 'MO' },
    3: { short: 'ث', full: 'الثلاثاء', ics: 'TU' },
    4: { short: 'ر', full: 'الأربعاء', ics: 'WE' },
    5: { short: 'خ', full: 'الخميس', ics: 'TH' },
    6: { short: 'س', full: 'السبت', ics: 'SA' },
    7: { short: 'ج', full: 'الجمعة', ics: 'FR' }
  };

  /* Escape a string for safe embedding inside a single-quoted JS string inside a double-quoted HTML attribute */
  function _jsAttr(str) {
    var s = _val(str)
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/"/g, '\\"')
      .replace(/\r/g, '')
      .replace(/\n/g, ' ');
    return _esc(s);
  }

  function _safeCall(fnName, fallback) {
    try {
      if (typeof window[fnName] === 'function') {
        var res = window[fnName]();
        return res == null ? fallback : res;
      }
    } catch (e) {}
    return fallback;
  }

  function _pad2(v) {
    var s = _val(v).trim();
    if (s.length === 1 && /^\d$/.test(s)) return '0' + s;
    return s || '00';
  }

  function _fmtTime(h, m) {
    return _pad2(h) + ':' + _pad2(m);
  }

  function _timeToMin(h, m) {
    return (Number(h) || 0) * 60 + (Number(m) || 0);
  }

  function _findTimeConflicts(section, regCourses, regSections) {
    const secTimes = Array.isArray(section && section.times) ? section.times : [];
    if (secTimes.length === 0 || !Array.isArray(regSections) || regSections.length === 0) return [];
    const conflicts = [];
    for (let i = 0; i < secTimes.length; i++) {
      const tA = secTimes[i] || {};
      const dayA = Number(tA.day);
      const startA = _timeToMin(tA.startHour, tA.startMinute);
      const endA = _timeToMin(tA.endHour, tA.endMinute);
      if (!dayA || endA <= startA) continue;

      for (let j = 0; j < regSections.length; j++) {
        const rs = regSections[j] || {};
        const rc = regCourses[j] || {};
        const rTimes = Array.isArray(rs.times) ? rs.times : [];
        for (let k = 0; k < rTimes.length; k++) {
          const tB = rTimes[k] || {};
          if (Number(tB.day) !== dayA) continue;
          const startB = _timeToMin(tB.startHour, tB.startMinute);
          const endB = _timeToMin(tB.endHour, tB.endMinute);
          if (endB <= startB) continue;
          if (startA < endB && startB < endA) {
            const cName = _decodeText(rc.arabicName || rc.no || ('مادة #' + (j + 1)));
            if (conflicts.indexOf(cName) === -1) conflicts.push(cName);
          }
        }
      }
    }
    return conflicts;
  }

  function _statusMeta(status) {
    var st = Number(status) || 1;
    var descArr = (typeof window.SECTION_STATUS_DESC !== 'undefined' && Array.isArray(window.SECTION_STATUS_DESC))
      ? window.SECTION_STATUS_DESC
      : ['', 'متاحة', 'ملغاة', 'مغلقة'];
    if (st === 2) {
      return { code: 2, key: 'canceled', cls: 'win95-badge-canceled', label: _val(descArr[2]) || 'ملغاة' };
    }
    if (st === 3) {
      return { code: 3, key: 'closed', cls: 'win95-badge-closed', label: _val(descArr[3]) || 'مغلقة' };
    }
    return { code: 1, key: 'ok', cls: 'win95-badge-ok', label: _val(descArr[1]) || 'متاحة' };
  }

  function _formatSectionDetails(sec) {
    var daysArr = (typeof window.DAYS !== 'undefined' && Array.isArray(window.DAYS))
      ? window.DAYS
      : ['', 'ح', 'ن', 'ث', 'ر', 'خ', 'س', 'ج'];
    var times = Array.isArray(sec && sec.times) ? sec.times : [];
    var insts = Array.isArray(sec && sec.instructors) ? sec.instructors : [];
    var rms = Array.isArray(sec && sec.rooms) ? sec.rooms : [];

    var daysList = [];
    var timesList = [];
    var instList = [];
    var roomList = [];

    for (var j = 0; j < times.length; j++) {
      var t = times[j] || {};
      var dLabel = _safeText(daysArr[t.day]);
      if (dLabel) daysList.push(dLabel);
      timesList.push(_esc(_fmtTime(t.startHour, t.startMinute) + ' - ' + _fmtTime(t.endHour, t.endMinute)));
    }
    for (var k = 0; k < insts.length; k++) {
      if (insts[k] && insts[k].arabicName) instList.push(_safeText(insts[k].arabicName));
    }
    for (var r = 0; r < rms.length; r++) {
      if (rms[r] && rms[r].arabicName) roomList.push(_safeText(rms[r].arabicName));
    }

    return {
      daysHTML: daysList.length ? daysList.join('<br>') : '—',
      timesHTML: timesList.length ? timesList.join('<br>') : '—',
      daysInline: daysList.length ? daysList.join('، ') : '—',
      timesInline: timesList.length ? timesList.join(' | ') : '—',
      instructorsHTML: instList.length ? instList.join('<br>') : '—',
      instructorsInline: instList.length ? instList.join('، ') : '—',
      roomsHTML: roomList.length ? roomList.join('<br>') : '—',
      roomsInline: roomList.length ? roomList.join('، ') : '—'
    };
  }

  function _buildTimetableHTML(regCourses, regSections) {
    if (!Array.isArray(regSections) || regSections.length === 0) return '';

    var daySlots = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] };
    var hasDay6 = false;
    var hasDay7 = false;

    for (var i = 0; i < regSections.length; i++) {
      var rc = regCourses[i] || {};
      var rs = regSections[i] || {};
      var times = Array.isArray(rs.times) ? rs.times : [];
      var rms = Array.isArray(rs.rooms) ? rs.rooms : [];

      var fallbackRooms = [];
      for (var rIdx = 0; rIdx < rms.length; rIdx++) {
        if (rms[rIdx] && rms[rIdx].arabicName) {
          var rName = _val(rms[rIdx].arabicName);
          if (fallbackRooms.indexOf(rName) === -1) fallbackRooms.push(rName);
        }
      }
      var sharedRoom = fallbackRooms.join(' / ');

      for (var j = 0; j < times.length; j++) {
        var t = times[j] || {};
        var dayIdx = Number(t.day);
        if (!daySlots[dayIdx]) continue;
        if (dayIdx === 6) hasDay6 = true;
        if (dayIdx === 7) hasDay7 = true;

        var slotRoom = (rms[j] && rms[j].arabicName) ? _val(rms[j].arabicName) : sharedRoom;
        var startMin = (Number(t.startHour) || 0) * 60 + (Number(t.startMinute) || 0);

        daySlots[dayIdx].push({
          sortKey: startMin,
          courseName: _val(rc.arabicName),
          sectionId: _val(rs.id),
          timeStr: _fmtTime(t.startHour, t.startMinute) + ' - ' + _fmtTime(t.endHour, t.endMinute),
          room: slotRoom
        });
      }
    }

    var activeDays = [1, 2, 3, 4, 5];
    if (hasDay6) activeDays.push(6);
    if (hasDay7) activeDays.push(7);

    var colsHTML = '';
    for (var d = 0; d < activeDays.length; d++) {
      var idx = activeDays[d];
      var meta = DAY_NAMES[idx] || { short: '', full: '' };
      var slots = daySlots[idx];
      slots.sort(function (a, b) { return a.sortKey - b.sortKey; });

      var slotsHTML = '';
      if (slots.length === 0) {
        slotsHTML = '<div class="bau-tt-empty">لا محاضرات</div>';
      } else {
        for (var s = 0; s < slots.length; s++) {
          var sl = slots[s];
          slotsHTML +=
            '<div class="bau-tt-slot">' +
            '<div class="bau-tt-slot-title">' + _safeText(sl.courseName) + '</div>' +
            '<div class="bau-tt-slot-meta">' +
            '<span class="bau-tt-slot-time" dir="ltr">' + _esc(sl.timeStr) + '</span>' +
            (sl.sectionId ? '<span class="bau-tt-slot-sec">شعبة ' + _safeText(sl.sectionId) + '</span>' : '') +
            '</div>' +
            (sl.room ? '<div class="bau-tt-slot-room">' + _safeText(sl.room) + '</div>' : '') +
            '</div>';
        }
      }

      colsHTML +=
        '<div class="bau-tt-day">' +
        '<div class="bau-tt-day-head"><span class="bau-tt-day-code">' + meta.short + '</span><span>' + meta.full + '</span></div>' +
        '<div class="bau-tt-slots">' + slotsHTML + '</div>' +
        '</div>';
    }

    const gridCls = 'bau-timetable' + (activeDays.length >= 6 ? ' bau-timetable-6' : '');
    return '<div class="bau-tt-section">' +
      '<div class="bau-tt-header-bar">' +
      '<div class="bau-form-section-title">الجدول الأسبوعي المباشر</div>' +
      '<div class="bau-tt-actions">' +
      '<button type="button" class="bau-btn-sm bau-print-tt-btn">طباعة الجدول</button>' +
      '<button type="button" class="bau-btn-sm bau-export-ics-btn">تصدير تقويم (.ics)</button>' +
      '</div>' +
      '</div>' +
      '<div class="' + gridCls + '">' + colsHTML + '</div>' +
      '</div>';
  }

  function _icsPad(n) {
    return String(n).padStart(2, '0');
  }

  function _exportTimetableICS() {
    const regCourses = _safeCall('getRegisteredCourses', []);
    const regSections = _safeCall('getRegisteredSections', []);
    if (!Array.isArray(regSections) || regSections.length === 0) return;

    const now = new Date();
    const baseDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const dtStamp = now.getUTCFullYear() + _icsPad(now.getUTCMonth() + 1) + _icsPad(now.getUTCDate()) + 'T' +
      _icsPad(now.getUTCHours()) + _icsPad(now.getUTCMinutes()) + _icsPad(now.getUTCSeconds()) + 'Z';

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//BAU Portal 95//Schedule Export//AR',
      'CALSCALE:GREGORIAN'
    ];

    for (let i = 0; i < regSections.length; i++) {
      const rc = regCourses[i] || {};
      const rs = regSections[i] || {};
      const times = Array.isArray(rs.times) ? rs.times : [];
      const rms = Array.isArray(rs.rooms) ? rs.rooms : [];
      const summary = _decodeText(rc.arabicName || rc.no || 'محاضرة') + (rs.id ? ' (شعبة ' + _val(rs.id) + ')' : '');

      for (let j = 0; j < times.length; j++) {
        const t = times[j] || {};
        const dayMeta = DAY_NAMES[Number(t.day)];
        if (!dayMeta || !dayMeta.ics) continue;
        const jsDayMap = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 6, 7: 5 };
        const targetDow = jsDayMap[Number(t.day)];
        const diff = (targetDow - baseDate.getDay() + 7) % 7;
        const evDate = new Date(baseDate.getTime() + diff * 86400000);
        const ymd = evDate.getFullYear() + _icsPad(evDate.getMonth() + 1) + _icsPad(evDate.getDate());
        const dtStart = ymd + 'T' + _pad2(t.startHour) + _pad2(t.startMinute) + '00';
        const dtEnd = ymd + 'T' + _pad2(t.endHour) + _pad2(t.endMinute) + '00';
        const room = _decodeText((rms[j] && rms[j].arabicName) || (rms[0] && rms[0].arabicName) || '');

        lines.push('BEGIN:VEVENT');
        lines.push('UID:bau95-' + i + '-' + j + '-' + Date.now() + '@bau.edu.jo');
        lines.push('DTSTAMP:' + dtStamp);
        lines.push('DTSTART:' + dtStart);
        lines.push('DTEND:' + dtEnd);
        lines.push('RRULE:FREQ=WEEKLY;BYDAY=' + dayMeta.ics);
        lines.push('SUMMARY:' + _icsEscape(summary));
        if (room) lines.push('LOCATION:' + _icsEscape(room));
        lines.push('END:VEVENT');
      }
    }

    lines.push('END:VCALENDAR');
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bau-schedule.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function _icsEscape(str) {
    return String(str == null ? '' : str)
      .replace(/\\/g, '\\\\')
      .replace(/\r\n|\r|\n/g, '\\n')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,');
  }

  BAU95.bindTimetableActions = function (root) {
    const scope = root || document;
    const printBtn = scope.querySelector('.bau-print-tt-btn');
    if (printBtn && !printBtn.dataset.bauBound) {
      printBtn.dataset.bauBound = '1';
      printBtn.addEventListener('click', function () {
        document.body.classList.add('bau-print-timetable-only');
        let cleaned = false;
        let mql = null;
        let mqlHandler = null;
        const cleanup = function () {
          if (cleaned) return;
          cleaned = true;
          document.body.classList.remove('bau-print-timetable-only');
          window.removeEventListener('afterprint', cleanup);
          if (mql && mqlHandler) {
            if (mql.removeEventListener) mql.removeEventListener('change', mqlHandler);
            else if (mql.removeListener) mql.removeListener(mqlHandler);
          }
        };
        window.addEventListener('afterprint', cleanup);
        if (window.matchMedia) {
          mql = window.matchMedia('print');
          mqlHandler = function (ev) { if (!ev.matches) cleanup(); };
          if (mql.addEventListener) mql.addEventListener('change', mqlHandler);
          else if (mql.addListener) mql.addListener(mqlHandler);
        }
        window.print();
        setTimeout(cleanup, 1500);
      });
    }
    const icsBtn = scope.querySelector('.bau-export-ics-btn');
    if (icsBtn && !icsBtn.dataset.bauBound) {
      icsBtn.dataset.bauBound = '1';
      icsBtn.addEventListener('click', _exportTimetableICS);
    }
  };

  /* ── 1. Student Info Ribbon (with Min & Max Hours KPI pills) ── */
  window.getStudentInfoCode = function () {
    try {
      var minH = _safeCall('getMinHours', '—');
      var maxH = _safeCall('getMaxHours', '—');
      var extraChips =
        '<span class="bau-ribbon-chip">' +
        '<span class="bau-ribbon-label">الحد الأدنى:</span>' +
        '<strong class="bau-ribbon-val">' + _safeText(minH) + ' ساعة</strong>' +
        '</span>' +
        '<span class="bau-ribbon-chip">' +
        '<span class="bau-ribbon-label">الحد الأعلى:</span>' +
        '<strong class="bau-ribbon-val">' + _safeText(maxH) + ' ساعة</strong>' +
        '</span>';
      return BAU95.renderStudentRibbon(extraChips);
    } catch (e) {
      return BAU95.errorCard('معلومات الطالب');
    }
  };

  /* ── 2. Plan Progress Dashboard (Classifications) ─────────── */
  window.getClassificationsCode = function () {
    try {
      var raw = _safeCall('getPlanClassifications', []);
      var list = Array.isArray(raw) ? raw : [];
      window.classifications = list;

      if (list.length === 0) {
        return _card('', 'معلومات الخطة', '<div class="bau-error-state"><p>لا توجد بيانات خطة متاحة للعرض حالياً</p></div>');
      }

      var cardsHTML = '';
      for (var i = 0; i < list.length; i++) {
        var c = list[i] || {};
        var cur = Number(c.currentHours) || 0;
        var max = Number(c.maxHours) || 0;
        var pct = max > 0 ? Math.min(100, Math.max(0, Math.round((cur / max) * 100))) : 0;
        var doneBadge = pct >= 100 ? ' win95-badge-ok' : '';

        cardsHTML +=
          '<div class="bau-kpi-card bau-plan-kpi">' +
          '<div class="bau-kpi-head">' +
          '<span class="bau-kpi-label">' + _safeText(c.arabicName) + '</span>' +
          '<span class="win95-badge' + doneBadge + '">' + pct + '%</span>' +
          '</div>' +
          '<div class="bau-kpi-val">' +
          '<span id="classification_' + _esc(_val(c.id)) + '">' + cur + '</span>' +
          '<span class="bau-kpi-unit"> من ' + max + ' ساعة معتمدة</span>' +
          '</div>' +
          '<div class="win95-progress" aria-label="' + pct + '%">' +
          '<div class="win95-progress-fill" style="width:' + pct + '%"></div>' +
          '</div>' +
          '</div>';
      }

      return _card('', 'معلومات الخطة', '<div class="bau-kpi-grid">' + cardsHTML + '</div>');
    } catch (e) {
      return BAU95.errorCard('معلومات الخطة');
    }
  };

  /* ── 3. Registration Dashboard (Hours Meter + Timetable + Hybrid View) ── */
  window.getRegistrationCode = function () {
    try {
      var rawCourses = _safeCall('getRegisteredCourses', []);
      var rawSections = _safeCall('getRegisteredSections', []);
      var regCourses = Array.isArray(rawCourses) ? rawCourses : [];
      var regSections = Array.isArray(rawSections) ? rawSections : [];
      var semesterName = _val(_safeCall('getSemesterName', ''));
      var minHours = Number(_safeCall('getMinHours', 0)) || 0;
      var maxHours = Number(_safeCall('getMaxHours', 0)) || 0;
      var canEdit = Boolean(window.doShowRegistration);
      var confDesc = (typeof window.CONFIRMATION_STATUS !== 'undefined' && Array.isArray(window.CONFIRMATION_STATUS))
        ? window.CONFIRMATION_STATUS
        : ['غير مثبتة', 'مثبتة'];

      var count = Math.max(regSections.length, regCourses.length);
      var regHoursCount = 0;
      var rowsHTML = '';
      var cardsHTML = '';

      for (var i = 0; i < count; i++) {
        var rc = regCourses[i] || {};
        var rs = regSections[i] || {};
        var hrs = Number(rc.creditHours) || 0;
        regHoursCount += hrs;

        var det = _formatSectionDetails(rs);
        var stMeta = _statusMeta(rs.status);
        var confIdx = Number(rs.confirmationStatus) || 0;
        var confText = _val(confDesc[confIdx]) || (confIdx === 1 ? 'مثبتة' : 'غير مثبتة');
        var confBadgeCls = confIdx === 1 ? 'win95-badge win95-badge-ok' : 'win95-badge';
        var courseIdAttr = _jsAttr(_val(rc.id));
        var searchStr = _esc((
          _decodeText(rc.arabicName) + ' ' +
          _val(rc.no) + ' ' +
          _val(rs.id) + ' ' +
          _decodeText(det.instructorsInline) + ' ' +
          _decodeText(det.roomsInline)
        ).toLowerCase());

        var removeBtnHTML = '<button type="button" class="bau-btn-sm bau-btn-danger" onclick="doRemoveCourseSection(\'' + courseIdAttr + '\')">حذف</button>';
        var removeCell = '<td data-label="إجراء" class="center" id="remove_' + i + '">' + (canEdit ? removeBtnHTML : '—') + '</td>';

        rowsHTML +=
          '<tr data-status="' + stMeta.key + '" data-search="' + searchStr + '">' +
          '<td data-label="رقم المادة" class="center">' + _safeText(rc.no) + '</td>' +
          '<td data-label="اسم المادة">' + _safeText(rc.arabicName) + '</td>' +
          '<td data-label="الساعات" class="center">' + hrs + '</td>' +
          '<td data-label="الشعبة" class="center">' + _safeText(rs.id) + '</td>' +
          '<td data-label="الأيام" class="center">' + det.daysHTML + '</td>' +
          '<td data-label="الوقت" class="center" dir="ltr">' + det.timesHTML + '</td>' +
          '<td data-label="المدرس">' + det.instructorsHTML + '</td>' +
          '<td data-label="القاعات">' + det.roomsHTML + '</td>' +
          '<td data-label="الحالة" class="center"><span class="win95-badge ' + stMeta.cls + '">' + _safeText(stMeta.label) + '</span></td>' +
          '<td data-label="حالة التسجيل" class="center"><span class="' + confBadgeCls + '">' + _safeText(confText) + '</span></td>' +
          removeCell +
          '</tr>';

        cardsHTML +=
          '<div class="bau-course-card" data-status="' + stMeta.key + '" data-search="' + searchStr + '">' +
          '<div class="bau-course-card-head">' +
          '<div class="bau-course-card-title">' + _safeText(rc.arabicName) + '</div>' +
          '<span class="win95-badge ' + stMeta.cls + '">' + _safeText(stMeta.label) + '</span>' +
          '</div>' +
          '<div class="bau-course-card-meta">' +
          '<span class="win95-badge">رقم: ' + _safeText(rc.no) + '</span>' +
          '<span class="win95-badge">' + (hrs === 1 ? '1 ساعة' : hrs + ' ساعات') + '</span>' +
          '<span class="win95-badge">شعبة ' + _safeText(rs.id) + '</span>' +
          '<span class="' + confBadgeCls + '">' + _safeText(confText) + '</span>' +
          '</div>' +
          '<div class="bau-course-card-body">' +
          '<div class="bau-card-row"><span class="bau-info-label">الأيام:</span><span>' + det.daysInline + '</span></div>' +
          '<div class="bau-card-row"><span class="bau-info-label">الوقت:</span><span dir="ltr">' + det.timesInline + '</span></div>' +
          '<div class="bau-card-row"><span class="bau-info-label">المدرس:</span><span>' + det.instructorsInline + '</span></div>' +
          '<div class="bau-card-row"><span class="bau-info-label">القاعات:</span><span>' + det.roomsInline + '</span></div>' +
          '</div>' +
          (canEdit ? '<div class="bau-course-card-foot" data-remove-idx="' + i + '">' + removeBtnHTML + '</div>' : '') +
          '</div>';
      }

      /* (a) Hours Meter Bar */
      var hoursPct = maxHours > 0
        ? Math.min(100, Math.max(0, Math.round((regHoursCount / maxHours) * 100)))
        : (regHoursCount > 0 ? 100 : 0);

      var statusText = 'ضمن الحد المسموح';
      var statusBadgeCls = 'win95-badge win95-badge-ok';
      if (maxHours > 0 && regHoursCount > maxHours) {
        statusText = 'تجاوز الحد الأعلى';
        statusBadgeCls = 'win95-badge win95-badge-closed';
      } else if (minHours > 0 && regHoursCount < minHours) {
        statusText = 'أقل من الحد الأدنى';
        statusBadgeCls = 'win95-badge win95-badge-canceled';
      }

      var hoursMeterHTML =
        '<div class="bau-hours-meter">' +
        '<div class="bau-hours-meter-top">' +
        '<div class="bau-hours-meter-stats">' +
        '<span class="bau-meter-stat">الحد الأدنى: <strong>' + minHours + '</strong></span>' +
        '<span class="bau-meter-stat bau-meter-current">المسجلة: <strong>' + regHoursCount + ' ساعة</strong></span>' +
        '<span class="bau-meter-stat">الحد الأعلى: <strong>' + maxHours + '</strong></span>' +
        '<span class="' + statusBadgeCls + '">' + statusText + '</span>' +
        '</div>' +
        (canEdit
          ? '<div class="bau-hours-meter-actions"><button type="button" class="bau-btn-primary" onclick="doConfirm();">تثبيت الجدول الدراسي</button></div>'
          : '') +
        '</div>' +
        '<div class="win95-progress" aria-label="' + hoursPct + '%">' +
        '<div class="win95-progress-fill" style="width:' + hoursPct + '%"></div>' +
        '</div>' +
        '</div>';

      /* (b) Live Weekly Visual Timetable Grid */
      var timetableHTML = _buildTimetableHTML(regCourses, regSections);

      /* (c) Hybrid Registered Courses View */
      var viewMode = BAU95.getViewMode();
      var hybridHTML = '';
      if (count > 0) {
        hybridHTML =
          '<div class="bau-hybrid-view bau-view-' + _esc(viewMode) + '">' +
          '<div class="bau-hybrid-toolbar">' +
          '<span class="bau-form-label">المواد المسجلة (' + count + ')</span>' +
          BAU95.renderViewToggle() +
          '</div>' +
          '<div class="bau-table-wrap"><table class="bau-table">' +
          '<thead><tr>' +
          '<th data-sort-col="0">رقم المادة</th>' +
          '<th data-sort-col="1">اسم المادة</th>' +
          '<th data-sort-col="2">الساعات</th>' +
          '<th data-sort-col="3">الشعبة</th>' +
          '<th data-sort-col="4">الأيام</th>' +
          '<th data-sort-col="5">الوقت</th>' +
          '<th data-sort-col="6">المدرس</th>' +
          '<th data-sort-col="7">القاعات</th>' +
          '<th data-sort-col="8">الحالة</th>' +
          '<th data-sort-col="9">حالة التسجيل</th>' +
          '<th>إجراء</th>' +
          '</tr></thead>' +
          '<tbody>' + rowsHTML + '</tbody>' +
          '</table></div>' +
          '<div class="bau-course-cards">' + cardsHTML + '</div>' +
          '</div>';
      } else {
        hybridHTML = '<div class="bau-error-state"><p>لا يوجد أي مواد مسجلة حالياً</p></div>';
      }

      var title = semesterName ? ('المواد المسجلة — ' + _safeText(semesterName)) : 'المواد المسجلة';
      return _card('', title, hoursMeterHTML + timetableHTML + hybridHTML);
    } catch (e) {
      return BAU95.errorCard('المواد المسجلة');
    }
  };

  /* ── 4. Searchable Course Catalog ─────────────────────────── */
  window.getCoursesCode = function () {
    try {
      var raw = _safeCall('getAllowedCourses', []);
      var list = Array.isArray(raw) ? raw : [];
      window.courses = list;

      var title = 'المواد المطروحة للتسجيل <span class="win95-badge">' + list.length + '</span>';

      if (list.length === 0) {
        return _card('', title, '<div class="bau-error-state"><p>لا توجد مواد مطروحة للتسجيل حالياً</p></div>');
      }

      var btnsHTML = '';
      for (var i = 0; i < list.length; i++) {
        var c = list[i] || {};
        var rawName = _val(c.arabicName);
        var hrs = Number(c.creditHours) || 0;
        var customH = Number(c.customHours) || 0;
        var remH = Number(c.remainingHours) || 0;
        var nameArg = _jsAttr(rawName);
        var searchStr = _esc((_decodeText(rawName) + ' ' + _val(c.no)).toLowerCase());
        var hrsLabel = hrs === 1 ? '1 ساعة' : (hrs + ' ساعات');

        btnsHTML +=
          '<button type="button" class="bau-course-btn bau-catalog-card" data-search="' + searchStr + '" ' +
          'onclick="showCourseClasses(' + i + ',\'' + nameArg + '\',' + hrs + ',' + customH + ',' + remH + ')">' +
          '<span class="bau-catalog-title">' + _safeText(rawName) + '</span>' +
          '<span class="bau-catalog-meta">' +
          (c.no ? '<span class="bau-catalog-no">' + _safeText(c.no) + '</span>' : '') +
          '<span class="win95-badge bau-catalog-hours">' + hrsLabel + '</span>' +
          '</span>' +
          '</button>';
      }

      var searchBar =
        '<div class="bau-table-toolbar">' +
        '<input type="text" class="bau-input bau-courses-filter" placeholder="ابحث باسم المادة...">' +
        '</div>';

      return _card('', title, searchBar + '<div class="bau-courses-grid">' + btnsHTML + '</div>');
    } catch (e) {
      return BAU95.errorCard('المواد المطروحة للتسجيل');
    }
  };

  /* ── 5. Hybrid Course Sections View ───────────────────────── */
  window.showCourseClasses = function (courseId, courseName, creditHours, customHours, remainingHours) {
    var sections = [];
    try {
      var raw = (typeof window.getCourseSections === 'function')
        ? window.getCourseSections(Number(courseId) + 1)
        : [];
      sections = Array.isArray(raw) ? raw : [];
    } catch (e) {
      sections = [];
    }

    var hrs = Number(creditHours) || 0;
    var customH = Number(customHours) || 0;
    var remH = Number(remainingHours) || 0;

    var contentHTML = '';
    if (sections.length === 0) {
      contentHTML = '<div class="bau-error-state"><p>لا يوجد شعب مطروحة من هذه المادة</p></div>';
    } else {
      const regCourses = _safeCall('getRegisteredCourses', []);
      const regSections = _safeCall('getRegisteredSections', []);
      let okCount = 0;
      let closedCount = 0;
      let canceledCount = 0;
      let rowsHTML = '';
      let cardsHTML = '';

      for (let i = 0; i < sections.length; i++) {
        const sec = sections[i] || {};
        const det = _formatSectionDetails(sec);
        const stMeta = _statusMeta(sec.status);
        const conflicts = _findTimeConflicts(sec, regCourses, regSections);
        const hasConflict = conflicts.length > 0;
        const conflictTitle = hasConflict ? ('تعارض مع: ' + conflicts.join('، ')) : '';
        const conflictBadge = hasConflict
          ? ' <span class="win95-badge win95-badge-conflict" title="' + _esc(conflictTitle) + '">تعارض وقت</span>'
          : '';

        if (stMeta.code === 1) okCount++;
        else if (stMeta.code === 3) closedCount++;
        else if (stMeta.code === 2) canceledCount++;

        var addBtn = '<button type="button" class="bau-btn-sm bau-btn-primary" onclick="doAddCourseSection(' + i + ',' + customH + ',' + remH + ')">إضافة</button>';
        var openReqBtn = stMeta.code === 3
          ? '<button type="button" class="bau-btn-sm" onclick="doOpenClassRequest(' + i + ')">طلب فتح الشعبة</button>'
          : '';
        var actionBtns = openReqBtn ? (openReqBtn + ' ' + addBtn) : addBtn;

        var searchStr = _esc((
          _val(sec.id) + ' ' +
          _decodeText(det.instructorsInline) + ' ' +
          _decodeText(det.roomsInline) + ' ' +
          det.daysInline + ' ' +
          stMeta.label
        ).toLowerCase());

        rowsHTML +=
          '<tr class="' + (hasConflict ? 'bau-row-conflict' : '') + '" data-status="' + stMeta.key + '" data-search="' + searchStr + '">' +
          '<td data-label="رقم الشعبة" class="center">' + _safeText(sec.id) + '</td>' +
          '<td data-label="الساعات" class="center">' + hrs + '</td>' +
          '<td data-label="الأيام" class="center">' + det.daysHTML + '</td>' +
          '<td data-label="الوقت" class="center" dir="ltr">' + det.timesHTML + '</td>' +
          '<td data-label="المدرس">' + det.instructorsHTML + '</td>' +
          '<td data-label="القاعات">' + det.roomsHTML + '</td>' +
          '<td data-label="الحالة" class="center"><span class="win95-badge ' + stMeta.cls + '">' + _safeText(stMeta.label) + '</span>' + conflictBadge + '</td>' +
          '<td data-label="إجراء" class="center">' + actionBtns + '</td>' +
          '</tr>';

        cardsHTML +=
          '<div class="bau-course-card' + (hasConflict ? ' bau-card-conflict' : '') + '" data-status="' + stMeta.key + '" data-search="' + searchStr + '">' +
          '<div class="bau-course-card-head">' +
          '<div class="bau-course-card-title">شعبة ' + _safeText(sec.id) + '</div>' +
          '<div><span class="win95-badge ' + stMeta.cls + '">' + _safeText(stMeta.label) + '</span>' + conflictBadge + '</div>' +
          '</div>' +
          '<div class="bau-course-card-meta">' +
          '<span class="win95-badge">' + (hrs === 1 ? '1 ساعة' : hrs + ' ساعات') + '</span>' +
          '</div>' +
          '<div class="bau-course-card-body">' +
          '<div class="bau-card-row"><span class="bau-info-label">الأيام:</span><span>' + det.daysInline + '</span></div>' +
          '<div class="bau-card-row"><span class="bau-info-label">الوقت:</span><span dir="ltr">' + det.timesInline + '</span></div>' +
          '<div class="bau-card-row"><span class="bau-info-label">المدرس:</span><span>' + det.instructorsInline + '</span></div>' +
          '<div class="bau-card-row"><span class="bau-info-label">القاعات:</span><span>' + det.roomsInline + '</span></div>' +
          '</div>' +
          '<div class="bau-course-card-foot">' + actionBtns + '</div>' +
          '</div>';
      }

      var viewMode = BAU95.getViewMode();
      contentHTML =
        '<div class="bau-hybrid-view bau-view-' + _esc(viewMode) + '">' +
        '<div class="bau-hybrid-toolbar">' +
        '<div class="bau-filter-pills" role="group" aria-label="تصفية الشعب حسب الحالة">' +
        '<button type="button" class="bau-pill active" data-filter="all">الكل (' + sections.length + ')</button>' +
        '<button type="button" class="bau-pill" data-filter="ok">متاحة (' + okCount + ')</button>' +
        '<button type="button" class="bau-pill" data-filter="closed">مغلقة (' + closedCount + ')</button>' +
        '<button type="button" class="bau-pill" data-filter="canceled">ملغاة (' + canceledCount + ')</button>' +
        '</div>' +
        BAU95.renderViewToggle() +
        '</div>' +
        '<div class="bau-table-wrap"><table class="bau-table">' +
        '<thead><tr>' +
        '<th data-sort-col="0">رقم الشعبة</th>' +
        '<th data-sort-col="1">الساعات</th>' +
        '<th data-sort-col="2">الأيام</th>' +
        '<th data-sort-col="3">الوقت</th>' +
        '<th data-sort-col="4">المدرس</th>' +
        '<th data-sort-col="5">القاعات</th>' +
        '<th data-sort-col="6">الحالة</th>' +
        '<th>إجراء</th>' +
        '</tr></thead>' +
        '<tbody>' + rowsHTML + '</tbody>' +
        '</table></div>' +
        '<div class="bau-course-cards">' + cardsHTML + '</div>' +
        '</div>';
    }

    var backBar =
      '<div class="bau-action-bar">' +
      '<button type="button" class="bau-btn-outline" onclick="showCourses()">الرجوع لقائمة المواد</button>' +
      '</div>';

    var cardHTML = _card('', _safeText(courseName) + ' <span class="win95-badge">' + (hrs === 1 ? '1 ساعة' : hrs + ' ساعات') + '</span>', backBar + contentHTML + backBar);
    if (typeof window.setContentByID === 'function') {
      window.setContentByID('classes', cardHTML);
    } else {
      var target = document.getElementById('classes');
      if (target) target.innerHTML = cardHTML;
    }
  };

  if (typeof window.doConfirm === 'function' && !window.__FET95_CONFIRM_WRAPPED__) {
    window.__FET95_CONFIRM_WRAPPED__ = true;
    const _origDoConfirm = window.doConfirm;
    window.doConfirm = function () {
      const res = _origDoConfirm.apply(this, arguments);
      const cardFeet = document.querySelectorAll('.bau-course-card-foot[data-remove-idx]');
      for (let i = 0; i < cardFeet.length; i++) {
        const idx = cardFeet[i].getAttribute('data-remove-idx');
        const cell = document.getElementById('remove_' + idx);
        if (!cell || !cell.querySelector('button, a')) {
          cardFeet[i].innerHTML = '';
          cardFeet[i].style.display = 'none';
        }
      }
      return res;
    };
  }
})();

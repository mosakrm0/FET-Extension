/* ============================================================
   BAU Portal 95 — Grades & Study Plan Dashboards
   Overrides:
   - window.getStudentSemestersCode()       (كشف العلامات)
   - window.getStudentClassificationsCode() (الخطة المفرغة)
   Depends on: window.BAU95 (from modern-ui.js)
   ============================================================ */
(function () {
  'use strict';

  if (window.__FET95_GRADES_PLAN_LOADED__) return;
  window.__FET95_GRADES_PLAN_LOADED__ = true;

  const B = window.BAU95;
  if (!B) return;

  /* ── Local Helpers ──────────────────────────────────────── */

  function _clean(v) {
    if (v == null) return '';
    return B.decode(String(v)).replace(/&nbsp;/gi, ' ').replace(/\u00A0/g, ' ').trim();
  }

  function _isRemedial(catName) {
    const t = _clean(catName).toLowerCase();
    if (!t) return false;
    return t.indexOf('استدراك') > -1 ||
      t.indexOf('تأهيلي') > -1 ||
      t.indexOf('تاهيلي') > -1 ||
      t.indexOf('تمهيدي') > -1 ||
      t.indexOf('remedial') > -1;
  }

  function _toNum(v) {
    const s = _clean(v);
    if (!s) return NaN;
    const normalized = s
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); })
      .replace(/٬/g, '')
      .replace(/٫/g, '.')
      .replace(/[^\d.\-]/g, '');
    if (!normalized || normalized === '-' || normalized === '.') return NaN;
    const n = parseFloat(normalized);
    return Number.isFinite(n) ? n : NaN;
  }

  function _fmtNum(n) {
    if (!Number.isFinite(n)) return '0';
    return Math.abs(n - Math.round(n)) < 0.001 ? String(Math.round(n)) : Number(n.toFixed(1)).toString();
  }

  function _clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function _studentRibbon() {
    if (typeof window.getMainStudentInfoCode === 'function') {
      try { return B.val(window.getMainStudentInfoCode()); } catch (e) {}
    }
    if (typeof B.renderStudentRibbon === 'function') {
      try { return B.val(B.renderStudentRibbon()); } catch (e) {}
    }
    return '';
  }

  function _shortSemester(sem) {
    const t = _clean(sem);
    if (!t) return 'فصل';
    if (t.indexOf('أول') > -1 || t.indexOf('اول') > -1 || t === '1') return 'ف1';
    if (t.indexOf('ثاني') > -1 || t.indexOf('ثانى') > -1 || t === '2') return 'ف2';
    if (t.indexOf('صيفي') > -1 || t.indexOf('صيفى') > -1 || t === '3') return 'صيفي';
    return t.length > 7 ? t.slice(0, 7) : t;
  }

  function _shortYear(yr) {
    const t = _clean(yr);
    if (!t) return '';
    const m = t.match(/(\d{4})\s*[/\-]\s*(\d{4})/);
    if (m) return m[1].slice(2) + '/' + m[2].slice(2);
    return t.length > 9 ? t.slice(0, 9) : t;
  }

  function _isDashPlaceholder(s) {
    return !s || s === '-' || s === '--' || s === '—';
  }

  function _normalizeDigits(str) {
    return _clean(str)
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 1776); });
  }

  function _semesterChronoKey(s) {
    if (!s) return null;
    const yrStr = _normalizeDigits(s.year);
    let yrNum = 0;
    const fourDigitYears = yrStr.match(/\d{4}/g);
    if (fourDigitYears && fourDigitYears.length > 0) {
      for (let i = 0; i < fourDigitYears.length; i++) {
        const n = parseInt(fourDigitYears[i], 10);
        if (n > yrNum) yrNum = n;
      }
    } else {
      const twoDigitPair = yrStr.match(/(\d{2})\s*[/\-]\s*(\d{2})/);
      if (twoDigitPair) {
        yrNum = 2000 + Math.max(parseInt(twoDigitPair[1], 10), parseInt(twoDigitPair[2], 10));
      }
    }
    if (!yrNum) return null;

    const semStr = _normalizeDigits(s.semester).toLowerCase();
    let semRank = 0;
    if (semStr.indexOf('صيفي') > -1 || semStr.indexOf('صيفى') > -1 || semStr.indexOf('summer') > -1 || semStr === '3') {
      semRank = 3;
    } else if (semStr.indexOf('ثاني') > -1 || semStr.indexOf('ثانى') > -1 || semStr.indexOf('second') > -1 || semStr === '2') {
      semRank = 2;
    } else if (semStr.indexOf('أول') > -1 || semStr.indexOf('اول') > -1 || semStr.indexOf('first') > -1 || semStr === '1') {
      semRank = 1;
    }
    return yrNum * 10 + semRank;
  }

  function _isSemestersDescending(semesters) {
    if (!Array.isArray(semesters) || semesters.length < 2) return true;

    let firstKey = null;
    let lastKey = null;
    for (let i = 0; i < semesters.length; i++) {
      const k = _semesterChronoKey(semesters[i]);
      if (k !== null) {
        if (firstKey === null) firstKey = k;
        lastKey = k;
      }
    }
    if (firstKey !== null && lastKey !== null && firstKey !== lastKey) {
      return firstKey > lastKey;
    }

    let firstAcc = NaN;
    let lastAcc = NaN;
    for (let i = 0; i < semesters.length; i++) {
      const s = semesters[i] || {};
      let acc = _toNum(s.accumulativePassHours);
      if (isNaN(acc) || acc <= 0) acc = _toNum(s.accumulativeHours);
      if (!isNaN(acc) && acc > 0) {
        if (isNaN(firstAcc)) firstAcc = acc;
        lastAcc = acc;
      }
    }
    if (!isNaN(firstAcc) && !isNaN(lastAcc) && firstAcc !== lastAcc) {
      return firstAcc > lastAcc;
    }

    return true;
  }

  /* ── Retro Win95 SVG GPA Trend Chart ────────────────────── */

  function _renderGpaTrendChart(semesters) {
    const points = [];
    const allNumericVals = [];

    for (let i = 0; i < semesters.length; i++) {
      const s = semesters[i] || {};
      const avgRaw = _clean(s.average);
      const cumRaw = _clean(s.finalAverage);
      const avgNum = _toNum(avgRaw);
      const cumNum = _toNum(cumRaw);

      if (isNaN(avgNum) && isNaN(cumNum)) continue;

      const semName = _clean(s.semester) || ('فصل ' + (i + 1));
      const yrName = _clean(s.year);
      const fullLabel = yrName ? (semName + ' (' + yrName + ')') : semName;

      if (!isNaN(avgNum)) allNumericVals.push(avgNum);
      if (!isNaN(cumNum)) allNumericVals.push(cumNum);

      points.push({
        semester: semName,
        year: yrName,
        fullLabel: fullLabel,
        shortSem: _shortSemester(semName),
        shortYear: _shortYear(yrName),
        hoursText: _clean(s.hours),
        avg: avgNum,
        avgLabel: !isNaN(avgNum) ? avgRaw : '—',
        cum: cumNum,
        cumLabel: !isNaN(cumNum) ? cumRaw : '—'
      });
    }

    if (points.length === 0) return '';

    const maxVal = allNumericVals.length > 0 ? Math.max.apply(null, allNumericVals) : 4;
    let yMax = 4.0;
    let ticks = [0, 1, 2, 3, 4];
    if (maxVal > 5.05) {
      yMax = 100;
      ticks = [0, 25, 50, 75, 100];
    } else if (maxVal > 4.05) {
      yMax = 5.0;
      ticks = [0, 1, 2, 3, 4, 5];
    }

    const padL = 44;
    const padR = 24;
    const padT = 28;
    const padB = 46;
    const plotH = 148;
    const svgH = padT + plotH + padB;
    const minSlotW = 58;
    const plotW = Math.max(600, points.length * minSlotW);
    const svgW = padL + plotW + padR;
    const slotW = plotW / points.length;
    const barW = Math.min(34, Math.max(14, Math.round(slotW * 0.46)));
    const baselineY = padT + plotH;

    function yPos(v) {
      const c = _clamp(v, 0, yMax);
      return padT + plotH - (c / yMax) * plotH;
    }

    let gridSVG = '';
    for (let t = 0; t < ticks.length; t++) {
      const tv = ticks[t];
      const y = yPos(tv);
      const isBase = tv === 0;
      gridSVG +=
        '<line class="bau-chart-grid' + (isBase ? ' bau-chart-baseline' : '') + '"' +
        ' x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (svgW - padR) + '" y2="' + y.toFixed(1) + '"' +
        ' stroke="var(--border)" stroke-width="' + (isBase ? '1.5' : '1') + '"' +
        (isBase ? '' : ' stroke-dasharray="3,3" opacity="0.55"') + ' />' +
        '<text class="bau-chart-axis" x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '"' +
        ' text-anchor="end" font-size="11" fill="var(--text-muted)">' +
        (yMax <= 5 ? tv.toFixed(1) : String(tv)) + '</text>';
    }

    let barsSVG = '';
    const cumCoords = [];

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const cx = padL + i * slotW + slotW / 2;
      const bx = cx - barW / 2;
      const tip = p.fullLabel + ' — الفصلي: ' + p.avgLabel + ' | التراكمي: ' + p.cumLabel +
        (p.hoursText ? ' | الساعات: ' + p.hoursText : '');

      let barTopY = NaN;
      if (!isNaN(p.avg)) {
        const by = yPos(p.avg);
        const bh = Math.max(2, baselineY - by);
        barTopY = by;
        barsSVG +=
          '<g class="bau-chart-bar-group">' +
          '<rect class="bau-chart-bar" x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '"' +
          ' width="' + barW + '" height="' + bh.toFixed(1) + '"' +
          ' fill="var(--accent)" stroke="var(--bevel-dark)" stroke-width="1">' +
          '<title>' + B.esc(tip) + '</title>' +
          '</rect>' +
          '<text class="bau-chart-val" x="' + cx.toFixed(1) + '" y="' + Math.max(13, by - 6).toFixed(1) + '"' +
          ' text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">' +
          B.esc(p.avgLabel) + '</text>' +
          '</g>';
      }

      if (!isNaN(p.cum)) {
        cumCoords.push({
          cx: cx,
          cy: yPos(p.cum),
          barTopY: barTopY,
          fullLabel: p.fullLabel,
          cumLabel: p.cumLabel
        });
      }

      barsSVG +=
        '<text class="bau-chart-xlabel" x="' + cx.toFixed(1) + '" y="' + (baselineY + 16).toFixed(1) + '"' +
        ' text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-secondary)">' +
        '<title>' + B.esc(p.fullLabel) + '</title>' + B.esc(p.shortSem) + '</text>';

      if (p.shortYear) {
        barsSVG +=
          '<text class="bau-chart-xlabel-yr" x="' + cx.toFixed(1) + '" y="' + (baselineY + 31).toFixed(1) + '"' +
          ' text-anchor="middle" font-size="9.5" fill="var(--text-muted)">' +
          B.esc(p.shortYear) + '</text>';
      }
    }

    let lineSVG = '';
    if (cumCoords.length >= 2) {
      const polyPts = [];
      for (let i = 0; i < cumCoords.length; i++) {
        polyPts.push(cumCoords[i].cx.toFixed(1) + ',' + cumCoords[i].cy.toFixed(1));
      }
      lineSVG +=
        '<polyline class="bau-chart-line" fill="none" stroke="var(--value-color)"' +
        ' stroke-width="2.5" stroke-linejoin="miter" points="' + polyPts.join(' ') + '" />';
    }

    for (let i = 0; i < cumCoords.length; i++) {
      const pt = cumCoords[i];
      const dotTip = 'المعدل التراكمي — ' + pt.fullLabel + ': ' + pt.cumLabel;
      lineSVG +=
        '<circle class="bau-chart-dot" cx="' + pt.cx.toFixed(1) + '" cy="' + pt.cy.toFixed(1) + '" r="4.5"' +
        ' fill="var(--win-well)" stroke="var(--value-color)" stroke-width="2.2">' +
        '<title>' + B.esc(dotTip) + '</title>' +
        '</circle>';

      const canShowCumVal = isNaN(pt.barTopY) || Math.abs(pt.cy - pt.barTopY) >= 20;
      if (canShowCumVal) {
        const labelY = (!isNaN(pt.barTopY) && pt.cy > pt.barTopY)
          ? Math.min(baselineY - 4, pt.cy + 14)
          : Math.max(13, pt.cy - 9);
        lineSVG +=
          '<text class="bau-chart-cum-val" x="' + pt.cx.toFixed(1) + '" y="' + labelY.toFixed(1) + '"' +
          ' text-anchor="middle" font-size="10" font-weight="700" fill="var(--value-color)">' +
          B.esc(pt.cumLabel) + '</text>';
      }
    }

    return '<div class="bau-card bau-chart-card">' +
      '<div class="bau-card-header bau-chart-header">' +
      '<h2>تطور المعدل الفصلي والتراكمي</h2>' +
      '<div class="bau-chart-legend">' +
      '<span class="bau-legend-item"><span class="bau-legend-swatch" style="display:inline-block;width:10px;height:10px;border:1px solid var(--bevel-dark);margin-left:5px;vertical-align:middle;background:var(--chart-bar, var(--accent))"></span>المعدل الفصلي</span>' +
      '<span class="bau-legend-item"><span class="bau-legend-swatch" style="display:inline-block;width:10px;height:10px;border:1px solid var(--bevel-dark);margin-left:5px;vertical-align:middle;background:var(--chart-line, var(--value-color))"></span>المعدل التراكمي</span>' +
      '</div>' +
      '</div>' +
      '<div class="bau-card-body">' +
      '<div class="bau-chart-scroll">' +
      '<svg class="bau-gpa-chart" viewBox="0 0 ' + svgW + ' ' + svgH + '" role="img" aria-label="تطور المعدل الفصلي والتراكمي" dir="ltr">' +
      '<rect x="' + padL + '" y="' + padT + '" width="' + plotW + '" height="' + plotH + '" fill="var(--chart-bg, var(--win-well))" stroke="var(--chart-grid, var(--border))" stroke-width="1" />' +
      gridSVG +
      barsSVG +
      lineSVG +
      '</svg>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  /* ── 1. Grades Dashboard (كشف العلامات) ─────────────────── */

  window.getStudentSemestersCode = function () {
    const ribbon = _studentRibbon();
    let semesters = [];

    try {
      const raw = typeof window.getStudentSemesters === 'function' ? window.getStudentSemesters() : null;
      semesters = Array.isArray(raw) ? raw : [];
    } catch (e) {
      return ribbon + B.errorCard('كشف العلامات', 'تعذر تحميل بيانات الفصول الدراسية حالياً.');
    }

    if (semesters.length === 0) {
      return ribbon + B.errorCard('كشف العلامات', 'لا توجد بيانات فصول دراسية متاحة للعرض حالياً.');
    }

    /* Compute KPI stats across all semesters (scan newest -> oldest) */
    const isDescending = _isSemestersDescending(semesters);
    let latestCumGpa = '—';
    let latestCumFallback = '';
    let totalPassedHours = '';
    let passedHoursFallback = '';
    let highestSemNum = -Infinity;
    let highestSemText = '—';
    let hasZeroSemGpa = false;

    for (let step = 0; step < semesters.length; step++) {
      const idx = isDescending ? step : (semesters.length - 1 - step);
      const s = semesters[idx] || {};
      if (latestCumGpa === '—') {
        const fRaw = _clean(s.finalAverage);
        const fNum = _toNum(fRaw);
        if (!isNaN(fNum) && fNum > 0) {
          latestCumGpa = fRaw;
        } else if (!latestCumFallback && !_isDashPlaceholder(fRaw)) {
          latestCumFallback = fRaw;
        }
      }
      if (!totalPassedHours) {
        const pRaw = _clean(s.accumulativePassHours);
        const pNum = _toNum(pRaw);
        if (!isNaN(pNum) && pNum > 0) {
          totalPassedHours = pRaw;
        } else if (!passedHoursFallback && !_isDashPlaceholder(pRaw)) {
          passedHoursFallback = pRaw;
        }
      }
      if (latestCumGpa !== '—' && totalPassedHours) break;
    }

    if (latestCumGpa === '—' && latestCumFallback) latestCumGpa = latestCumFallback;
    if (!totalPassedHours) totalPassedHours = passedHoursFallback || '0';

    for (let i = 0; i < semesters.length; i++) {
      const s = semesters[i] || {};
      const aRaw = _clean(s.average);
      const aNum = _toNum(aRaw);
      if (!isNaN(aNum)) {
        if (aNum > 0 && aNum > highestSemNum) {
          highestSemNum = aNum;
          highestSemText = aRaw;
        } else if (aNum === 0) {
          hasZeroSemGpa = true;
        }
      }
    }
    if (highestSemNum === -Infinity && hasZeroSemGpa) highestSemText = '0';

    /* KPI Strip */
    const kpiHTML =
      '<div class="bau-kpi-grid">' +
      '<div class="bau-kpi-card">' +
      '<span class="bau-kpi-label">المعدل التراكمي</span>' +
      '<span class="bau-kpi-val" dir="ltr">' + B.esc(latestCumGpa) + '</span>' +
      '</div>' +
      '<div class="bau-kpi-card">' +
      '<span class="bau-kpi-label">الساعات المقطوعة بنجاح</span>' +
      '<span class="bau-kpi-val" dir="ltr">' + B.esc(totalPassedHours) + '</span>' +
      '</div>' +
      '<div class="bau-kpi-card">' +
      '<span class="bau-kpi-label">عدد الفصول الدراسية</span>' +
      '<span class="bau-kpi-val" dir="ltr">' + B.esc(String(semesters.length)) + '</span>' +
      '</div>' +
      '<div class="bau-kpi-card">' +
      '<span class="bau-kpi-label">أعلى معدل فصلي</span>' +
      '<span class="bau-kpi-val" dir="ltr">' + B.esc(highestSemText) + '</span>' +
      '</div>' +
      '</div>';

    /* SVG GPA Trend Chart */
    const chartHTML = _renderGpaTrendChart(semesters);

    /* Interactive GPA What-If Calculator */
    const curGpaNum = _toNum(latestCumGpa);
    const curHrsNum = _toNum(totalPassedHours);
    const is100Scale = !isNaN(curGpaNum) && curGpaNum > 5.05;
    const calcHTML = _renderGpaCalculator(
      !isNaN(curGpaNum) ? curGpaNum : 0,
      !isNaN(curHrsNum) ? curHrsNum : 0,
      is100Scale
    );

    /* Global Controls Bar */
    const viewToggle = typeof B.renderViewToggle === 'function' ? B.renderViewToggle() : '';
    const controlsHTML =
      '<div class="bau-dash-controls">' +
      '<input type="text" class="bau-input bau-global-search" placeholder="بحث في جميع الفصول..." aria-label="بحث في جميع الفصول">' +
      '<div class="bau-dash-actions">' +
      viewToggle +
      '<button type="button" class="bau-btn-sm bau-expand-all-btn">توسيع الكل</button>' +
      '<button type="button" class="bau-btn-sm bau-collapse-all-btn">طي الكل</button>' +
      '</div>' +
      '</div>';

    /* Collapsible Semester Accordions (keep latest 2 open if >3 semesters) */
    const shouldCollapseOlder = semesters.length > 3;
    let accordionsHTML = '';

    for (let i = 0; i < semesters.length; i++) {
      const s = semesters[i] || {};
      const semName = _clean(s.semester) || ('فصل ' + (i + 1));
      const yrName = _clean(s.year);
      const titleText = yrName ? ('الفصل: ' + semName + ' — ' + yrName) : ('الفصل: ' + semName);

      const hoursVal = _clean(s.hours) || '—';
      const avgVal = _clean(s.average) || '—';
      const cumVal = _clean(s.finalAverage) || '—';
      const passAcc = _clean(s.accumulativePassHours);
      const totalAcc = _clean(s.accumulativeHours);
      const remarks = _clean(s.remarks);
      const marks = Array.isArray(s.marks) ? s.marks : [];

      const isCollapsed = shouldCollapseOlder && (isDescending ? i >= 2 : i < semesters.length - 2);

      const marksHTML = marks.length > 0 && typeof B.renderHybridMarks === 'function'
        ? B.renderHybridMarks(marks, { showSearch: false, showStatusPills: false })
        : '<div class="bau-empty-note">لا توجد مواد مسجلة في هذا الفصل.</div>';

      const remarksHTML = remarks
        ? '<div class="bau-remarks-notice"><strong>ملاحظات الفصل:</strong> ' + B.esc(remarks) + '</div>'
        : '';

      const accFooterHTML = (passAcc || totalAcc)
        ? '<div class="bau-sem-footer">' +
          (passAcc ? '<span class="bau-acc-pill">ساعات النجاح التراكمية: <strong dir="ltr">' + B.esc(passAcc) + '</strong></span>' : '') +
          (totalAcc ? '<span class="bau-acc-pill">الساعات التراكمية: <strong dir="ltr">' + B.esc(totalAcc) + '</strong></span>' : '') +
          '</div>'
        : '';

      accordionsHTML +=
        '<div class="bau-accordion' + (isCollapsed ? ' collapsed' : '') + '">' +
        '<div class="bau-accordion-head" role="button" tabindex="0" aria-expanded="' + (isCollapsed ? 'false' : 'true') + '">' +
        '<div class="bau-acc-title-wrap">' +
        '<span class="bau-accordion-chevron" aria-hidden="true">▾</span>' +
        '<span class="bau-acc-title">' + B.esc(titleText) + '</span>' +
        '</div>' +
        '<div class="bau-acc-meta">' +
        '<span class="bau-acc-pill">الساعات: <strong dir="ltr">' + B.esc(hoursVal) + '</strong></span>' +
        '<span class="bau-acc-pill">المعدل الفصلي: <strong dir="ltr">' + B.esc(avgVal) + '</strong></span>' +
        '<span class="bau-acc-pill bau-acc-pill-accent">المعدل التراكمي: <strong dir="ltr">' + B.esc(cumVal) + '</strong></span>' +
        '</div>' +
        '</div>' +
        '<div class="bau-accordion-body">' +
        remarksHTML +
        marksHTML +
        accFooterHTML +
        '</div>' +
        '</div>';
    }

    return ribbon + kpiHTML + chartHTML + calcHTML + controlsHTML + accordionsHTML;
  };

  let _gpaCalcSeq = 0;

  function _renderGpaCalculator(curGpa, curHrs, is100Scale) {
    const uid = ++_gpaCalcSeq;
    const scaleAttr = is100Scale ? '100' : '4';
    const maxGpa = is100Scale ? '100' : '4';
    const stepGpa = is100Scale ? '0.1' : '0.01';
    return '<div class="bau-accordion collapsed bau-gpa-calc" data-scale="' + scaleAttr + '">' +
      '<div class="bau-accordion-head" role="button" tabindex="0" aria-expanded="false">' +
      '<div class="bau-acc-title-wrap">' +
      '<span class="bau-accordion-chevron" aria-hidden="true">▾</span>' +
      '<span class="bau-acc-title">حاسبة المعدل التوقعي (What-If GPA)</span>' +
      '</div>' +
      '<div class="bau-acc-meta"><span class="bau-acc-pill">نظام: <strong>' + (is100Scale ? 'مئوي (100)' : 'نقاط (4.0)') + '</strong></span></div>' +
      '</div>' +
      '<div class="bau-accordion-body">' +
      '<div class="bau-gpa-calc-base">' +
      '<div class="bau-form-group"><label class="bau-form-label" for="bauCalcCurGpa_' + uid + '">المعدل التراكمي الحالي:</label><input type="number" id="bauCalcCurGpa_' + uid + '" class="bau-input bau-calc-cur-gpa" value="' + curGpa + '" min="0" max="' + maxGpa + '" step="' + stepGpa + '" dir="ltr"></div>' +
      '<div class="bau-form-group"><label class="bau-form-label" for="bauCalcCurHrs_' + uid + '">الساعات المقطوعة حالياً:</label><input type="number" id="bauCalcCurHrs_' + uid + '" class="bau-input bau-calc-cur-hrs" value="' + curHrs + '" min="0" max="300" step="1" dir="ltr"></div>' +
      '</div>' +
      '<div class="bau-gpa-calc-rows"></div>' +
      '<div class="bau-gpa-calc-actions">' +
      '<button type="button" class="bau-btn-sm bau-calc-add-row">+ إضافة مادة</button>' +
      '</div>' +
      '<div class="bau-gpa-calc-results">' +
      '<div class="bau-kpi-card"><span class="bau-kpi-label">المعدل الفصلي المتوقع</span><span class="bau-kpi-val bau-calc-sem-res" dir="ltr">—</span></div>' +
      '<div class="bau-kpi-card"><span class="bau-kpi-label">المعدل التراكمي المتوقع</span><span class="bau-kpi-val bau-calc-cum-res" dir="ltr">—</span></div>' +
      '<div class="bau-kpi-card"><span class="bau-kpi-label">التغير المتوقع</span><span class="bau-kpi-val bau-calc-delta-res" dir="ltr">—</span></div>' +
      '</div>' +
      (!is100Scale
        ? '<div class="bau-gpa-calc-note">ملاحظة: علامة (D-) بوزن 1.00 تُحتسب ضمن المعدل لتخفيف الأثر السلبي، لكنها تبقى علامة رسوب ولا تُعد من علامات النجاح.</div>'
        : '') +
      '</div>' +
      '</div>';
  }

  B.bindGpaCalc = function (root) {
    const scope = root || document;
    const calcs = scope.querySelectorAll('.bau-gpa-calc');
    for (let i = 0; i < calcs.length; i++) {
      const calc = calcs[i];
      if (calc.dataset.bauBound) continue;
      calc.dataset.bauBound = '1';

      const is100 = calc.getAttribute('data-scale') === '100';
      const rowsWrap = calc.querySelector('.bau-gpa-calc-rows');
      const curGpaEl = calc.querySelector('.bau-calc-cur-gpa');
      const curHrsEl = calc.querySelector('.bau-calc-cur-hrs');
      const semResEl = calc.querySelector('.bau-calc-sem-res');
      const cumResEl = calc.querySelector('.bau-calc-cum-res');
      const deltaResEl = calc.querySelector('.bau-calc-delta-res');
      const addBtn = calc.querySelector('.bau-calc-add-row');

      function recalc() {
        const maxGpaVal = is100 ? 100 : 4;
        const rawCurGpa = parseFloat(curGpaEl.value);
        const rawCurHrs = parseFloat(curHrsEl.value);
        const curGpa = Number.isFinite(rawCurGpa) ? _clamp(rawCurGpa, 0, maxGpaVal) : 0;
        const curHrs = Number.isFinite(rawCurHrs) ? Math.max(0, rawCurHrs) : 0;
        const rows = rowsWrap.querySelectorAll('.bau-gpa-calc-row');
        let semHrs = 0;
        let semPts = 0;
        let cumAddedHrs = 0;
        let cumPtsDelta = 0;
        for (let r = 0; r < rows.length; r++) {
          const hRaw = parseFloat(rows[r].querySelector('.bau-calc-row-hrs').value);
          const h = Number.isFinite(hRaw) ? Math.max(0, hRaw) : 0;
          const gRaw = parseFloat(rows[r].querySelector('.bau-calc-row-grade').value);
          if (h > 0 && Number.isFinite(gRaw)) {
            const g = _clamp(gRaw, 0, maxGpaVal);
            semHrs += h;
            semPts += h * g;
            const repCb = rows[r].querySelector('.bau-calc-row-rep');
            const oldEl = rows[r].querySelector('.bau-calc-row-old-grade');
            if (repCb && repCb.checked && oldEl) {
              const oldRaw = parseFloat(oldEl.value);
              const oldG = Number.isFinite(oldRaw) ? _clamp(oldRaw, 0, maxGpaVal) : 0;
              cumPtsDelta += h * (g - oldG);
            } else {
              cumAddedHrs += h;
              cumPtsDelta += h * g;
            }
          }
        }
        const semGpa = semHrs > 0 ? (semPts / semHrs) : 0;
        const totalHrs = curHrs + cumAddedHrs;
        const newCum = totalHrs > 0 ? _clamp((curGpa * curHrs + cumPtsDelta) / totalHrs, 0, maxGpaVal) : curGpa;
        const delta = newCum - curGpa;
        const dec = is100 ? 1 : 2;
        semResEl.textContent = semHrs > 0 ? semGpa.toFixed(dec) : '—';
        cumResEl.textContent = totalHrs > 0 ? newCum.toFixed(dec) : '—';
        deltaResEl.textContent = semHrs > 0 ? ((delta >= 0 ? '+' : '') + delta.toFixed(dec)) : '—';
        deltaResEl.style.color = delta > 0.001 ? 'var(--success, #007A3D)' : (delta < -0.001 ? 'var(--danger, #A80000)' : '');
      }

      function buildGradeOptions(defaultVal) {
        const opts = [
          ['4', 'A (4.00)'], ['3.75', 'A- (3.75)'], ['3.5', 'B+ (3.50)'], ['3.25', 'B (3.25)'],
          ['3', 'B- (3.00)'], ['2.75', 'C+ (2.75)'], ['2.5', 'C (2.50)'], ['2', 'C- (2.00)'],
          ['1.75', 'D+ (1.75)'], ['1.25', 'D (1.25)'], ['1', 'D- (1.00 — راسب)'], ['0', 'F (0.00 — راسب)']
        ];
        let html = '';
        for (let k = 0; k < opts.length; k++) {
          html += '<option value="' + opts[k][0] + '"' + (opts[k][0] === defaultVal ? ' selected' : '') + '>' + opts[k][1] + '</option>';
        }
        return html;
      }

      function addRow() {
        const row = document.createElement('div');
        row.className = 'bau-gpa-calc-row';
        const gradeCtrl = is100
          ? '<input type="number" class="bau-input bau-calc-row-grade" value="80" min="0" max="100" step="1" dir="ltr" aria-label="العلامة">'
          : '<select class="bau-select bau-calc-row-grade" aria-label="التقدير">' + buildGradeOptions('3.5') + '</select>';
        const oldGradeCtrl = is100
          ? '<input type="number" class="bau-input bau-calc-row-old-grade" value="45" min="0" max="100" step="1" dir="ltr" aria-label="العلامة السابقة" hidden>'
          : '<select class="bau-select bau-calc-row-old-grade" aria-label="التقدير السابق" hidden>' + buildGradeOptions('1') + '</select>';
        row.innerHTML =
          '<input type="number" class="bau-input bau-calc-row-hrs" value="3" min="1" max="6" step="1" dir="ltr" aria-label="الساعات">' +
          gradeCtrl +
          '<label class="bau-calc-rep-wrap" title="تبديل علامة مادة معادة"><input type="checkbox" class="bau-calc-row-rep"><span>معادة</span></label>' +
          oldGradeCtrl +
          '<button type="button" class="bau-btn-sm bau-btn-danger bau-calc-del-row" title="حذف">×</button>';
        const hrsEl = row.querySelector('.bau-calc-row-hrs');
        const gradeEl = row.querySelector('.bau-calc-row-grade');
        const repEl = row.querySelector('.bau-calc-row-rep');
        const oldEl = row.querySelector('.bau-calc-row-old-grade');
        hrsEl.addEventListener('input', recalc);
        gradeEl.addEventListener('input', recalc);
        gradeEl.addEventListener('change', recalc);
        oldEl.addEventListener('input', recalc);
        oldEl.addEventListener('change', recalc);
        repEl.addEventListener('change', function () {
          oldEl.hidden = !repEl.checked;
          recalc();
        });
        row.querySelector('.bau-calc-del-row').addEventListener('click', function () {
          row.remove();
          recalc();
        });
        rowsWrap.appendChild(row);
        recalc();
      }

      curGpaEl.addEventListener('input', recalc);
      curHrsEl.addEventListener('input', recalc);
      addBtn.addEventListener('click', addRow);
      addRow();
      addRow();
    }
  };

  /* ── 2. Study Plan Dashboard (الخطة المفرغة) ────────────── */

  window.getStudentClassificationsCode = function () {
    const ribbon = _studentRibbon();
    let classifications = [];

    try {
      const raw = typeof window.getStudentClassifications === 'function' ? window.getStudentClassifications() : null;
      classifications = Array.isArray(raw) ? raw : [];
    } catch (e) {
      return ribbon + B.errorCard('الخطة المفرغة', 'تعذر تحميل بيانات الخطة الدراسية حالياً.');
    }

    if (classifications.length === 0) {
      return ribbon + B.errorCard('الخطة المفرغة', 'لا توجد بيانات خطة دراسية متاحة للعرض حالياً.');
    }

    /* Compute overall degree totals (excluding remedial, capping per category) & status counts */
    let totalRequired = 0;
    let totalCompleted = 0;
    let remedialRequired = 0;
    let remedialCompleted = 0;
    const statusCounts = { all: 0, pass: 0, pending: 0, optional: 0, fail: 0 };
    const catMeta = [];

    for (let i = 0; i < classifications.length; i++) {
      const c = classifications[i] || {};
      const catName = _clean(c.arabicName) || ('تصنيف ' + (i + 1));
      const reqNum = _toNum(c.maxHours);
      const curNum = _toNum(c.currentHours);
      const isRemedial = _isRemedial(catName);
      const isCategoryCompleted = !isNaN(reqNum) && reqNum > 0 && !isNaN(curNum) && curNum >= reqNum;

      if (isRemedial) {
        if (!isNaN(reqNum) && reqNum > 0) remedialRequired += reqNum;
        if (!isNaN(curNum) && curNum > 0) remedialCompleted += curNum;
      } else {
        if (!isNaN(reqNum) && reqNum > 0) totalRequired += reqNum;
        if (!isNaN(curNum) && curNum > 0) {
          totalCompleted += !isNaN(reqNum) ? (reqNum > 0 ? Math.min(curNum, reqNum) : 0) : curNum;
        }
      }

      const marks = Array.isArray(c.marks) ? c.marks : [];
      for (let j = 0; j < marks.length; j++) {
        const m = marks[j] || {};
        statusCounts.all++;
        if (typeof B.gradeInfo === 'function') {
          const gi = B.gradeInfo(m.result, m.status) || {};
          if (gi.filterKey === 'pass') statusCounts.pass++;
          else if (gi.filterKey === 'fail') statusCounts.fail++;
          else if (isCategoryCompleted) statusCounts.optional++;
          else statusCounts.pending++;
        }
      }

      catMeta.push({
        c: c,
        catName: catName,
        reqNum: reqNum,
        curNum: curNum,
        isRemedial: isRemedial,
        isCategoryCompleted: isCategoryCompleted,
        marks: marks
      });
    }

    const remaining = Math.max(0, totalRequired - totalCompleted);
    const overallPct = totalRequired > 0
      ? _clamp(Math.round((totalCompleted / totalRequired) * 100), 0, 100)
      : 0;

    const remedialPillHTML = (remedialRequired > 0 || remedialCompleted > 0)
      ? '<span class="bau-remedial-pill">المواد الاستدراكية (خارج ساعات الخطة): <strong dir="ltr">' +
        B.esc(_fmtNum(remedialCompleted) + ' / ' + _fmtNum(remedialRequired)) + '</strong> ساعة</span>'
      : '';

    /* Degree Completion Hero Card (.bau-card > .bau-degree-hero) */
    const heroHTML =
      '<div class="bau-card">' +
      '<div class="bau-card-header"><h2>تقدم إنجاز الخطة الدراسية</h2></div>' +
      '<div class="bau-degree-hero">' +
      '<div class="bau-degree-progress-block">' +
      '<div class="bau-degree-progress-head">' +
      '<span class="bau-degree-label">نسبة إتمام المتطلبات</span>' +
      '<span class="bau-pct-badge" dir="ltr">' + overallPct + '%</span>' +
      '</div>' +
      '<div class="win95-progress win95-progress-lg" role="progressbar" aria-valuenow="' + overallPct + '" aria-valuemin="0" aria-valuemax="100">' +
      '<div class="win95-progress-fill" style="width:' + overallPct + '%"></div>' +
      '</div>' +
      remedialPillHTML +
      '</div>' +
      '<div class="bau-kpi-grid bau-kpi-grid-3">' +
      '<div class="bau-kpi-card">' +
      '<span class="bau-kpi-label">الساعات المقطوعة</span>' +
      '<span class="bau-kpi-val" dir="ltr">' + B.esc(_fmtNum(totalCompleted)) + '</span>' +
      '</div>' +
      '<div class="bau-kpi-card">' +
      '<span class="bau-kpi-label">الساعات المتبقية</span>' +
      '<span class="bau-kpi-val" dir="ltr">' + B.esc(_fmtNum(remaining)) + '</span>' +
      '</div>' +
      '<div class="bau-kpi-card">' +
      '<span class="bau-kpi-label">إجمالي ساعات الخطة</span>' +
      '<span class="bau-kpi-val" dir="ltr">' + B.esc(_fmtNum(totalRequired)) + '</span>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>';

    /* Global Controls Bar with Status Filter Pills */
    const hasCounts = statusCounts.all > 0 && typeof B.gradeInfo === 'function';
    const viewToggle = typeof B.renderViewToggle === 'function' ? B.renderViewToggle() : '';
    const controlsHTML =
      '<div class="bau-dash-controls">' +
      '<input type="text" class="bau-input bau-global-search" placeholder="بحث في جميع مواد الخطة..." aria-label="بحث في جميع مواد الخطة">' +
      '<div class="bau-filter-pills" role="group" aria-label="تصفية مواد الخطة">' +
      '<button type="button" class="bau-pill active" data-filter="all">الكل' + (hasCounts ? ' (' + statusCounts.all + ')' : '') + '</button>' +
      '<button type="button" class="bau-pill" data-filter="pass">ناجح' + (hasCounts ? ' (' + statusCounts.pass + ')' : '') + '</button>' +
      '<button type="button" class="bau-pill" data-filter="pending">متبقي' + (hasCounts ? ' (' + statusCounts.pending + ')' : '') + '</button>' +
      (statusCounts.optional > 0
        ? '<button type="button" class="bau-pill" data-filter="optional">اختياري غير مطلوب (' + statusCounts.optional + ')</button>'
        : '') +
      (statusCounts.fail > 0
        ? '<button type="button" class="bau-pill" data-filter="fail">راسب (' + statusCounts.fail + ')</button>'
        : '') +
      '</div>' +
      '<div class="bau-dash-actions">' +
      viewToggle +
      '<button type="button" class="bau-btn-sm bau-expand-all-btn">توسيع الكل</button>' +
      '<button type="button" class="bau-btn-sm bau-collapse-all-btn">طي الكل</button>' +
      '</div>' +
      '</div>';

    /* Classification Accordions */
    let accordionsHTML = '';

    for (let i = 0; i < catMeta.length; i++) {
      const item = catMeta[i];
      const c = item.c;
      const catName = item.catName;
      const reqNum = item.reqNum;
      const curNum = item.curNum;
      const reqDisplay = !isNaN(reqNum) ? _fmtNum(reqNum) : (_clean(c.maxHours) || '0');
      const curDisplay = !isNaN(curNum) ? _fmtNum(curNum) : (_clean(c.currentHours) || '0');
      const catPct = (!isNaN(reqNum) && reqNum > 0 && !isNaN(curNum))
        ? _clamp(Math.round((curNum / reqNum) * 100), 0, 100)
        : 0;

      const marks = item.marks;
      const marksHTML = marks.length > 0 && typeof B.renderHybridMarks === 'function'
        ? B.renderHybridMarks(marks, { showSearch: false, showStatusPills: false, categoryCompleted: item.isCategoryCompleted })
        : '<div class="bau-empty-note">لا توجد مواد مسجلة ضمن هذا التصنيف حالياً.</div>';

      const remedialBadgeHTML = item.isRemedial
        ? '<span class="bau-remedial-badge">خارج ساعات الخطة</span>'
        : '';

      accordionsHTML +=
        '<div class="bau-accordion">' +
        '<div class="bau-accordion-head" role="button" tabindex="0" aria-expanded="true">' +
        '<div class="bau-acc-title-wrap">' +
        '<span class="bau-accordion-chevron" aria-hidden="true">▾</span>' +
        '<span class="bau-acc-title">' + B.esc(catName) + '</span>' +
        remedialBadgeHTML +
        '</div>' +
        '<div class="bau-acc-meta">' +
        '<span class="bau-acc-pill"><strong dir="ltr">' + B.esc(curDisplay + ' / ' + reqDisplay) + '</strong> ساعة</span>' +
        '<div class="bau-acc-progress">' +
        '<div class="win95-progress win95-progress-sm" role="progressbar" aria-valuenow="' + catPct + '" aria-valuemin="0" aria-valuemax="100">' +
        '<div class="win95-progress-fill" style="width:' + catPct + '%"></div>' +
        '</div>' +
        '<span class="bau-acc-pct" dir="ltr">' + catPct + '%</span>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="bau-accordion-body">' +
        marksHTML +
        '</div>' +
        '</div>';
    }

    return ribbon + heroHTML + controlsHTML + accordionsHTML;
  };
})();

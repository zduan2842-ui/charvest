/* =========================================================
   检测数据页：报告信息 / 图表 / 20 项明细表
   ========================================================= */
(function () {
  'use strict';
  const D = window.SITE_DATA;
  const C = window.CHARVEST;
  if (!D || !C) return;

  const EN = /^en/i.test(document.documentElement.lang || '');
  const E = window.SITE_EN || {};
  const T = (zh, en) => (EN ? en : zh);

  const feed = D.feed.map((f, i) => Object.assign({}, f, EN && E.feed ? E.feed[i] : {}));
  const tests = D.tests.map((t, i) => {
    const m = Object.assign({}, t, EN && E.tests ? E.tests[i] : {});
    if (EN && m.overall) m.values = ['Pass', 'Pass', 'Pass'];
    return m;
  });

  /* ---------- 报告信息 ---------- */
  const rep = Object.assign({}, D.report, EN && E.report ? E.report : {});
  const fill = (sel, map) => {
    document.querySelectorAll(sel).forEach((el) => {
      const key = el.getAttribute('data-field');
      if (map[key] !== undefined) el.textContent = map[key];
    });
  };
  fill('[data-report]', {
    no: rep.no, lab: rep.lab, cnas: rep.cnas, client: rep.client,
    samples: rep.samples, received: rep.received, tested: rep.tested,
    issued: rep.issued, valid: rep.valid, env: rep.env,
    conclusion: rep.conclusion, note: rep.sampleNote
  });
  const stdList = document.getElementById('standard-list');
  if (stdList) {
    stdList.innerHTML = rep.standards.map((s) => '<li>' + s + '</li>').join('');
  }

  /* ---------- 明细表 ---------- */
  const tbody = document.getElementById('test-body');
  const caption = document.getElementById('test-caption');
  const tabs = [...document.querySelectorAll('[data-feed-tab]')];
  const filters = [...document.querySelectorAll('[data-group-filter]')];
  let feedIndex = 0;
  let group = T('全部', 'All');

  function renderRows() {
    if (!tbody) return;
    tbody.innerHTML = tests.map((t) => {
      const cells = t.values.map((v, i) => {
        const on = i === feedIndex ? ' class="num col-on"' : ' class="num"';
        return '<td' + on + '>' + v + '</td>';
      }).join('');
      const limit = t.limits[feedIndex];
      return '<tr data-group="' + t.group + '">'
        + '<td class="num" style="color:#83877A">' + String(t.no).padStart(2, '0') + '</td>'
        + '<td class="item">' + t.item + '</td>'
        + '<td class="num" style="color:#96998E">' + t.unit + '</td>'
        + '<td class="spec">' + limit + '</td>'
        + cells
        + '<td class="qual">' + t.verdict + '</td>'
        + '</tr>';
    }).join('');
    applyGroup();
    updateHead();
  }

  function updateHead() {
    document.querySelectorAll('[data-col-head]').forEach((th) => {
      const i = Number(th.getAttribute('data-col-head'));
      th.classList.toggle('col-on', i === feedIndex);
    });
    const th = document.querySelector('[data-limit-head]');
    if (th) th.textContent = T('技术指标 · ', 'Requirement · ') + feed[feedIndex].short;
    if (caption) {
      caption.textContent = EN
        ? 'The requirement column follows "' + feed[feedIndex].name + '"; the highlighted column is the measured value for that feedstock. All 19 tested indicators passed; row 20 is the overall verdict.'
        : '当前技术指标列对应「' + feed[feedIndex].name + '」；高亮列为该原料的实测值。全部 19 项检验指标判定合格，第 20 行为综合判定。';
    }
  }

  function applyGroup() {
    if (!tbody) return;
    [...tbody.rows].forEach((tr) => {
      tr.hidden = !(group === T('全部', 'All') || tr.getAttribute('data-group') === group);
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      feedIndex = i;
      tabs.forEach((t, j) => t.setAttribute('aria-pressed', String(i === j)));
      renderRows();
    });
    tab.setAttribute('aria-pressed', String(i === 0));
  });

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      group = btn.getAttribute('data-group-filter');
      filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      applyGroup();
    });
    btn.setAttribute('aria-pressed', String(btn.getAttribute('data-group-filter') === T('全部', 'All')));
  });

  if (tbody) renderRows();

  /* ---------- 图表 1：工业分析与碳含量 ---------- */
  const el1 = document.getElementById('chart-proximate');
  if (el1) {
    const opt = Object.assign(C.baseOption(), {
      legend: {
        top: 0, left: 0, itemWidth: 9, itemHeight: 9, itemGap: 16,
        textStyle: { color: '#96998E', fontSize: 11 }
      },
      grid: { left: 4, right: 8, top: 42, bottom: 4, containLabel: true },
      xAxis: {
        type: 'category',
        data: EN ? ['Fixed carbon FCd', 'Total organic carbon TOC', 'Ash Ad', 'Volatiles Vd'] : ['固定碳 FCd', '总有机碳 TOC', '灰分 Ad', '挥发分 Vd'],
        axisLine: { lineStyle: { color: 'rgba(236,232,223,.16)' } },
        axisTick: { show: false },
        axisLabel: { color: '#96998E', fontSize: 11, fontFamily: 'system-ui, sans-serif' }
      },
      yAxis: {
        type: 'value', name: '%', nameTextStyle: { color: '#83877A', fontSize: 10, padding: [0, 0, 0, -18] },
        splitLine: { lineStyle: { color: 'rgba(236,232,223,.07)' } },
        axisLabel: { color: '#83877A', fontSize: 10 }
      },
      tooltip: Object.assign(C.baseOption().tooltip, { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: (v) => v.toFixed(1) + ' %' }),
      series: feed.map((f) => ({
        name: f.short,
        type: 'bar',
        barMaxWidth: 26,
        itemStyle: { color: f.color, borderRadius: [2, 2, 0, 0] },
        data: [f.fc, f.toc, f.ash, f.vol]
      }))
    });
    C.mount(el1, opt);
  }

  /* ---------- 图表 2：稳定性摩尔比 ---------- */
  const el2 = document.getElementById('chart-stability');
  if (el2) {
    const opt = Object.assign(C.baseOption(), {
      legend: {
        top: 0, left: 0, itemWidth: 9, itemHeight: 9, itemGap: 16,
        textStyle: { color: '#96998E', fontSize: 11 }
      },
      grid: { left: 4, right: 12, top: 42, bottom: 4, containLabel: true },
      xAxis: {
        type: 'category', data: feed.map((f) => f.short),
        axisLine: { lineStyle: { color: 'rgba(236,232,223,.16)' } },
        axisTick: { show: false },
        axisLabel: { color: '#96998E', fontSize: 11, fontFamily: 'system-ui, sans-serif' }
      },
      yAxis: {
        type: 'value', min: 0, max: 0.5, interval: 0.1,
        splitLine: { lineStyle: { color: 'rgba(236,232,223,.07)' } },
        axisLabel: { color: '#83877A', fontSize: 10 }
      },
      tooltip: Object.assign(C.baseOption().tooltip, { trigger: 'axis', axisPointer: { type: 'shadow' } }),
      series: [
        {
          name: 'H/C', type: 'bar', barMaxWidth: 22,
          itemStyle: { color: '#D6B15F', borderRadius: [2, 2, 0, 0] },
          data: feed.map((f) => f.hc),
          markLine: {
            silent: true, symbol: 'none',
            lineStyle: { color: 'rgba(148,174,140,.55)', type: 'dashed', width: 1 },
            label: { formatter: T('稳定性判据 0.40', 'Stability limit 0.40'), color: '#94AE8C', fontSize: 10, position: 'insideEndTop' },
            data: [{ yAxis: 0.4 }]
          }
        },
        {
          name: 'O/C', type: 'bar', barMaxWidth: 22,
          itemStyle: { color: '#94AE8C', borderRadius: [2, 2, 0, 0] },
          data: feed.map((f) => f.oc)
        }
      ]
    });
    C.mount(el2, opt);
  }
})();

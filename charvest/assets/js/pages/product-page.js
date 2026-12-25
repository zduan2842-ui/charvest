/* =========================================================
   产品页：同条件对比测试（以 CB-1 = 100 为指数）
   数据：assets/js/data.js → validation
   ========================================================= */
(function () {
  'use strict';
  const D = window.SITE_DATA;
  const C = window.CHARVEST;
  if (!D || !C || !D.validation) return;

  const el = document.getElementById('chart-compare');
  if (!el) return;

  const EN = /^en/i.test(document.documentElement.lang || '');
  const E = window.SITE_EN || {};
  const T = (zh, en) => (EN ? en : zh);

  const V = D.validation;
  const names = V.index.map((r, i) => (EN && E.validation ? E.validation.index[i].name : r.name));
  const cb1 = V.index.map((r) => r.cb1);
  const cb2 = V.index.map((r) => (r.cb2 == null ? '-' : r.cb2));
  const cb3 = V.index.map((r) => (r.cb3 == null ? '-' : r.cb3));

  const C_EMBER = '#E4693C';
  const C_STRAW = '#D6B15F';
  const C_MUTED = '#5E6258';
  const GRID = 'rgba(236,232,223,.07)';
  const AXIS = 'rgba(236,232,223,.16)';

  const base = C.baseOption();
  const opt = Object.assign(base, {
    legend: {
      top: 0, left: 0, itemWidth: 9, itemHeight: 9, itemGap: 16,
      textStyle: { color: '#96998E', fontSize: 11 }
    },
    grid: { left: 6, right: 10, top: 44, bottom: 6, containLabel: true },
    tooltip: Object.assign({}, base.tooltip, {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (ps) => {
        const rows = ps.map((p) => `${p.marker}${p.seriesName}: <b>${p.value === '-' ? T('未单列', 'not reported') : p.value}</b>`);
        return ps[0].axisValue + '<br>' + rows.join('<br>');
      }
    }),
    xAxis: {
      type: 'category', data: names,
      axisLine: { lineStyle: { color: AXIS } }, axisTick: { show: false },
      axisLabel: { color: '#C6C4BA', fontSize: 12, fontFamily: 'system-ui, sans-serif' }
    },
    yAxis: {
      type: 'value', min: 0, max: 110,
      splitLine: { lineStyle: { color: GRID } },
      axisLabel: { color: '#83877A', fontSize: 10 }
    },
    series: [
      {
        name: T('CB-1 基准', 'CB-1 baseline'), type: 'bar', barWidth: 18, data: cb1,
        itemStyle: { color: C_MUTED, borderRadius: [2, 2, 0, 0] }
      },
      {
        name: 'CB-2', type: 'bar', barWidth: 18, data: cb2,
        itemStyle: { color: C_STRAW, borderRadius: [2, 2, 0, 0] },
        label: { show: true, position: 'top', color: '#ECE8DF', fontSize: 11, fontFamily: 'ui-monospace, Menlo, monospace' },
        markLine: {
          silent: true, symbol: 'none',
          lineStyle: { color: 'rgba(236,232,223,.28)', type: 'dashed', width: 1 },
          label: { formatter: 'CB-1 = 100', color: '#96998E', fontSize: 10, position: 'insideEndTop' },
          data: [{ yAxis: 100 }]
        }
      },
      {
        name: 'CB-3', type: 'bar', barWidth: 18, data: cb3,
        itemStyle: { color: C_EMBER, borderRadius: [2, 2, 0, 0] },
        label: { show: true, position: 'top', color: '#ECE8DF', fontSize: 11, fontFamily: 'ui-monospace, Menlo, monospace' }
      }
    ]
  });

  C.mount(el, opt);
})();

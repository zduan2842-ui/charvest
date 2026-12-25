/* =========================================================
   商业模式页：定价 / 收益 / 测算器 / 市场 / 竞争 / 融资
   数据：assets/js/data.js → economics / bom / market / competition / funding
   全部为模型测算，非收入预测
   ========================================================= */
(function () {
  'use strict';
  const D = window.SITE_DATA;
  const C = window.CHARVEST;
  if (!D || !C) return;

  const E = D.economics;
  const EN = /^en/i.test(document.documentElement.lang || '');
  const X = window.SITE_EN || {};
  const T = (zh, en) => (EN ? en : zh);

  // 英文页使用英文字段，数值仍取中文主数据
  const BOM = D.bom.map((b, i) => Object.assign({}, b, EN && X.bom ? X.bom[i] : {}));
  const COMP = D.competition.map((c, i) => Object.assign({}, c, EN && X.competition ? X.competition[i] : {}));
  const FUND = {
    self: D.funding.self.map((f, i) => Object.assign({}, f, EN && X.funding ? X.funding.self[i] : {})),
    ask: D.funding.ask.map((f, i) => Object.assign({}, f, EN && X.funding ? X.funding.ask[i] : {}))
  };

  const C_EMBER = '#E4693C';
  const C_STRAW = '#D6B15F';
  const C_SAGE = '#94AE8C';
  const C_MUTED = '#83877A';
  const C_TEXT = '#ECE8DF';
  const GRID = 'rgba(236,232,223,.07)';
  const AXIS = 'rgba(236,232,223,.16)';
  const nf = (v, d) => Number(v).toLocaleString(EN ? 'en-US' : 'zh-CN', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });

  const tooltip = (extra) => Object.assign({}, C.baseOption().tooltip, extra || {});

  /* ---------- 1. BOM 物料清单 ---------- */
  (function () {
    const el = document.getElementById('chart-bom');
    if (!el) return;
    const colorOf = { '炉体与热工': C_EMBER, 'Kiln & thermal': C_EMBER, '监测与传感': C_STRAW, 'Monitoring & sensing': C_STRAW, '组装与物流': C_MUTED, 'Assembly & logistics': C_MUTED };
    const rows = BOM.slice().reverse();
    const opt = Object.assign(C.baseOption(), {
      grid: { left: 6, right: 58, top: 6, bottom: 6, containLabel: true },
      xAxis: {
        type: 'value', max: 290,
        axisLine: { show: false }, axisTick: { show: false },
        axisLabel: { show: false }, splitLine: { lineStyle: { color: GRID } }
      },
      yAxis: {
        type: 'category', data: rows.map((r) => r.item),
        axisLine: { lineStyle: { color: AXIS } }, axisTick: { show: false },
        axisLabel: { color: '#C6C4BA', fontSize: 11.5, fontFamily: 'system-ui, sans-serif' }
      },
      tooltip: tooltip({
        trigger: 'item',
        formatter: (p) => `${p.name}<br><b>¥${p.value}</b>${T('　占 BOM ', ' · ')}${(p.value / E.bomRmb * 100).toFixed(0)}%${T('', ' of BOM')}`
      }),
      series: [{
        type: 'bar', barWidth: 13,
        data: rows.map((r) => ({ value: r.rmb, itemStyle: { color: colorOf[r.cat] || C_MUTED, borderRadius: [0, 3, 3, 0] } })),
        label: {
          show: true, position: 'right', color: C_TEXT, fontSize: 11,
          fontFamily: 'ui-monospace, Menlo, monospace', formatter: '¥{c}'
        }
      }]
    });
    C.mount(el, opt);
  })();

  /* ---------- 2. 售价 → 物料 → 毛利（瀑布） ---------- */
  (function () {
    const el = document.getElementById('chart-waterfall');
    if (!el) return;
    const price = E.priceRmb, bom = E.bomRmb, gross = E.grossRmb;
    const opt = Object.assign(C.baseOption(), {
      grid: { left: 6, right: 8, top: 24, bottom: 6, containLabel: true },
      xAxis: {
        type: 'category', data: EN ? ['Price', 'BOM', 'Gross profit'] : ['售价', '物料与设备', '单台毛利'],
        axisLine: { lineStyle: { color: AXIS } }, axisTick: { show: false },
        axisLabel: { color: '#C6C4BA', fontSize: 12, fontFamily: 'system-ui, sans-serif' }
      },
      yAxis: {
        type: 'value', max: 880, splitLine: { lineStyle: { color: GRID } },
        axisLabel: { color: C_MUTED, fontSize: 10, formatter: '¥{value}' }
      },
      tooltip: tooltip({ trigger: 'item' }),
      series: [
        {
          name: 'base', type: 'bar', stack: 'w', silent: true, barWidth: 46,
          itemStyle: { color: 'transparent' }, data: [0, gross, 0]
        },
        {
          name: T('金额', 'Amount'), type: 'bar', stack: 'w', barWidth: 46,
          itemStyle: { borderRadius: [3, 3, 0, 0] },
          label: {
            show: true, position: 'top', color: C_TEXT, fontSize: 13,
            fontFamily: 'ui-monospace, Menlo, monospace', formatter: '¥{c}'
          },
          data: [
            { value: price, itemStyle: { color: C_EMBER } },
            { value: bom, itemStyle: { color: C_MUTED } },
            { value: gross, itemStyle: { color: C_SAGE } }
          ]
        }
      ]
    });
    C.mount(el, opt);
  })();

  /* ---------- 3. 每户 US$66 的分配（堆叠条） ---------- */
  (function () {
    const el = document.getElementById('chart-household');
    if (!el) return;
    const total = E.priceUsdPerT * E.perTonneFeed;       // 66
    const fee = total * E.feeRate;                        // 13.2
    const lab = E.labPerHouseUsd;                         // 5
    const net = fee - lab;                                // 8.2
    const farmer = total - fee;                           // 52.8
    const opt = Object.assign(C.baseOption(), {
      grid: { left: 6, right: 8, top: 40, bottom: 4, containLabel: true },
      legend: {
        top: 0, left: 0, itemWidth: 9, itemHeight: 9, itemGap: 14,
        textStyle: { color: '#96998E', fontSize: 11 }
      },
      xAxis: {
        type: 'value', max: total, splitLine: { lineStyle: { color: GRID } },
        axisLabel: { color: C_MUTED, fontSize: 10, formatter: '${value}' }
      },
      yAxis: {
        type: 'category', data: [T('每户每季', 'Per household · per season')], axisLine: { show: false }, axisTick: { show: false },
        axisLabel: { show: false }
      },
      tooltip: tooltip({
        trigger: 'item',
        formatter: (p) => `${p.seriesName}<br><b>US$${p.value.toFixed(1)}</b>${T('　占毛碳价值 ', ' · ')}${(p.value / total * 100).toFixed(0)}%${T('', ' of gross carbon value')}`
      }),
      series: [
        { name: T('农户碳收益留存', 'Farmer keeps'), type: 'bar', stack: 'a', barWidth: 44, itemStyle: { color: C_SAGE, borderRadius: [3, 0, 0, 3] }, data: [farmer], label: { show: true, position: 'inside', color: '#12200F', fontSize: 12, fontWeight: 600, formatter: (p) => 'US$' + p.value.toFixed(1) } },
        { name: T('平台净得', 'Platform net'), type: 'bar', stack: 'a', barWidth: 44, itemStyle: { color: C_EMBER }, data: [net], label: { show: true, position: 'inside', color: '#140A05', fontSize: 11, fontWeight: 600, formatter: (p) => '$' + p.value.toFixed(1) } },
        { name: T('检测分摊', 'Lab testing share'), type: 'bar', stack: 'a', barWidth: 44, itemStyle: { color: C_STRAW }, data: [lab], label: { show: true, position: 'inside', color: '#140A05', fontSize: 11, fontWeight: 600, formatter: (p) => '$' + p.value.toFixed(1) } }
      ]
    });
    C.mount(el, opt);
  })();

  /* ---------- 4. 每 100 户批次：三方各得 ---------- */
  (function () {
    const el = document.getElementById('chart-batch');
    if (!el) return;
    const n = E.householdsPerBatch;
    const r2 = (v) => Math.round(v * 100) / 100;
    const gross = r2(n * E.grossUsd);               // 3110
    const mrv = r2(n * (E.priceUsdPerT * E.perTonneFeed * E.feeRate - E.labPerHouseUsd)); // 820
    const farmer = r2(n * (E.priceUsdPerT * E.perTonneFeed - E.priceUsdPerT * E.perTonneFeed * E.feeRate)); // 5280
    const opt = Object.assign(C.baseOption(), {
      grid: { left: 6, right: 64, top: 6, bottom: 6, containLabel: true },
      xAxis: {
        type: 'value', max: 6200, splitLine: { lineStyle: { color: GRID } },
        axisLabel: { show: false }
      },
      yAxis: {
        type: 'category',
        data: EN ? ['Platform · MRV net fee', 'Platform · kiln gross margin', 'Farmers · carbon revenue kept'] : ['平台 · MRV 净服务费', '平台 · 设备毛利', '农户 · 碳收益留存'],
        axisLine: { lineStyle: { color: AXIS } }, axisTick: { show: false },
        axisLabel: { color: '#C6C4BA', fontSize: 11.5, fontFamily: 'system-ui, sans-serif' }
      },
      tooltip: tooltip({
        trigger: 'item',
        formatter: (p) => `${p.name}<br><b>US$${nf(p.value)}</b>`
      }),
      series: [{
        type: 'bar', barWidth: 22,
        data: [
          { value: mrv, itemStyle: { color: C_STRAW } },
          { value: gross, itemStyle: { color: C_EMBER } },
          { value: farmer, itemStyle: { color: C_SAGE } }
        ],
        itemStyle: { borderRadius: [0, 3, 3, 0] },
        label: {
          show: true, position: 'right', color: C_TEXT, fontSize: 12,
          fontFamily: 'ui-monospace, Menlo, monospace', formatter: 'US${c}'
        }
      }]
    });
    C.mount(el, opt);
  })();

  /* ---------- 5. 测算器 + 累计曲线 ---------- */
  (function () {
    const slider = document.getElementById('calc-input');
    if (!slider) return;
    const out = {
      hh: document.getElementById('out-households'),
      gross: document.getElementById('out-gross-rmb'),
      mrv: document.getElementById('out-mrv'),
      co2: document.getElementById('out-co2'),
      biochar: document.getElementById('out-biochar'),
      carbon: document.getElementById('out-carbon'),
      farmer: document.getElementById('out-farmer'),
      note: document.getElementById('calc-note')
    };
    const perHh = {
      GrossRmb: E.grossRmb,
      Mrv: E.priceUsdPerT * E.perTonneFeed * E.feeRate - E.labPerHouseUsd, // 8.2
      Co2: E.perTonneFeed,
      Biochar: E.yield,
      Carbon: E.priceUsdPerT * E.perTonneFeed, // 66
      Farmer: E.priceUsdPerT * E.perTonneFeed * (1 - E.feeRate) // 52.8
    };
    const MAX = 200;
    const xs = Array.from({ length: MAX + 1 }, (_, i) => i);
    const platform = xs.map((x) => +(x * (E.grossUsd + perHh.Mrv)).toFixed(1));
    const farmers = xs.map((x) => +(x * perHh.Farmer).toFixed(1));

    const el = document.getElementById('chart-calc');
    let chart = C.mount(el, {
      grid: { left: 6, right: 12, top: 30, bottom: 24, containLabel: true },
      legend: { top: 0, left: 0, itemWidth: 9, itemHeight: 9, itemGap: 14, textStyle: { color: '#96998E', fontSize: 11 } },
      title: {
        show: false, text: '',
        textStyle: { color: C_MUTED, fontSize: 10 }
      },
      xAxis: {
        type: 'value', min: 0, max: MAX, name: T('户', 'households'), nameGap: 4,
        nameTextStyle: { color: C_MUTED, fontSize: 10, padding: [0, 0, 0, -14] },
        axisLine: { lineStyle: { color: AXIS } }, axisTick: { show: false },
        axisLabel: { color: C_MUTED, fontSize: 10 },
        splitLine: { show: false }
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: GRID } },
        axisLabel: { color: C_MUTED, fontSize: 10, formatter: '${value}' }
      },
      tooltip: tooltip({
        trigger: 'axis',
        formatter: (ps) => {
          const i = ps[0].dataIndex;
          return EN
            ? `${xs[i]} households<br>Platform cumulative gross profit <b>US$${nf(platform[i])}</b><br>Farmers' cumulative carbon revenue <b>US$${nf(farmers[i])}</b>`
            : `${xs[i]} 户<br>平台累计毛利 <b>US$${nf(platform[i])}</b><br>农户累计碳收益 <b>US$${nf(farmers[i])}</b>`;
        }
      }),
      series: [
        {
          name: T('农户累计碳收益', 'Farmers: cumulative carbon revenue'), type: 'line', smooth: true, symbol: 'none',
          lineStyle: { color: C_SAGE, width: 2 }, itemStyle: { color: C_SAGE },
          areaStyle: { color: 'rgba(148,174,140,.14)' }, data: farmers
        },
        {
          name: T('平台累计毛利（设备 + MRV）', 'Platform: cumulative gross profit (kiln + MRV)'), type: 'line', smooth: true, symbol: 'none',
          lineStyle: { color: C_EMBER, width: 2 }, itemStyle: { color: C_EMBER },
          areaStyle: { color: 'rgba(228,105,60,.12)' }, data: platform
        }
      ]
    });

    function paint() {
      const n = Number(slider.value);
      const pct = ((n - Number(slider.min)) / (Number(slider.max) - Number(slider.min))) * 100;
      slider.style.setProperty('--fill', pct + '%');

      const r2 = (v) => Math.round(v * 100) / 100;
      const fmt = (v, maxDec) => nf(v, Number.isInteger(v) ? 0 : (maxDec || 2));
      const vGross = r2(n * perHh.GrossRmb);
      const vMrv = r2(n * perHh.Mrv);
      const vCo2 = r2(n * perHh.Co2);
      const vBio = r2(n * perHh.Biochar);
      const vCarbon = r2(n * perHh.Carbon);
      const vFarmer = r2(n * perHh.Farmer);

      out.hh.textContent = String(n);
      out.gross.textContent = fmt(vGross);
      out.mrv.textContent = fmt(vMrv, 1);
      out.co2.textContent = fmt(vCo2, 2);
      out.biochar.textContent = fmt(vBio, 2);
      out.carbon.textContent = fmt(vCarbon);
      out.farmer.textContent = fmt(vFarmer, 1);

      if (out.note) {
        out.note.textContent = EN
          ? `${n} households = ${n} kilns = ${n} t of dry feedstock per season. Kiln gross profit ¥${fmt(vGross)}; `
            + `MRV net fee US$${fmt(vMrv, 1)}; biochar ${fmt(vBio, 2)} t. `
            + (n >= E.householdsPerBatch ? 'A standard MRV batch of 100 households is reached.' : `Below one standard batch (${E.householdsPerBatch} households): the lab cost per household goes up.`)
          : `${n} 户 = ${n} 台设备 = 每季 ${n} 吨干料。设备毛利 ¥${fmt(vGross)}，`
            + `MRV 净服务费 US$${fmt(vMrv, 1)}，生物炭 ${fmt(vBio, 2)} 吨。`
            + (n >= E.householdsPerBatch ? '已达到 100 户标准 MRV 批次。' : `不足一个标准批次（${E.householdsPerBatch} 户），检测成本将被放大。`);
      }

      if (chart) {
        chart.setOption({
          series: [{
            markLine: {
              silent: true, symbol: 'none',
              lineStyle: { color: 'rgba(236,232,223,.4)', type: 'dashed', width: 1 },
              label: { formatter: String(n) + T(' 户', ' households'), color: '#ECE8DF', fontSize: 10, position: 'insideEndTop' },
              data: [{ xAxis: n }]
            }
          }]
        });
      }
    }

    slider.addEventListener('input', paint);
    paint();
  })();

  /* ---------- 6. 三级规模（对数柱） ---------- */
  (function () {
    const el = document.getElementById('chart-market');
    if (!el) return;
    const M = D.market;
    const rows = EN ? [
      { name: 'TAM · straw burned', v: M.burnedMt, label: M.burnedMt + ' Mt', tip: 'About 70 million tonnes burned (World Bank estimate)' },
      { name: '1% scenario · 0.7 Mt', v: 0.7, label: '0.7 Mt', tip: '1% of burned straw → 175,000 t biochar → 0.31 Mt CO₂e' },
      { name: 'SOM · first 100 t', v: 0.0001, label: '100 t', tip: '100 households × 1 t → 25 t biochar → 44 t CO₂e' }
    ] : [
      { name: 'TAM · 被焚烧秸秆', v: M.burnedMt, label: M.burnedMt + ' Mt', tip: '约 7,000 万吨被焚烧（World Bank 估算）' },
      { name: '1% 情景 · 0.7 Mt', v: 0.7, label: '0.7 Mt', tip: '1% 被焚烧量 → 17.5 万 t 生物炭 → 31 万 t CO₂e' },
      { name: 'SOM · 首批 100 t', v: 0.0001, label: '100 t', tip: '100 户 × 1 t → 25 t 生物炭 → 44 t CO₂e' }
    ];
    const opt = Object.assign(C.baseOption(), {
      grid: { left: 6, right: 12, top: 12, bottom: 24, containLabel: true },
      xAxis: {
        type: 'category', data: rows.map((r) => r.name),
        axisLine: { lineStyle: { color: AXIS } }, axisTick: { show: false },
        axisLabel: { color: '#96998E', fontSize: 11, fontFamily: 'system-ui, sans-serif', interval: 0 }
      },
      yAxis: {
        type: 'log', logBase: 10, min: 0.00001,
        axisLabel: { show: false }, splitLine: { lineStyle: { color: GRID } }
      },
      tooltip: tooltip({
        trigger: 'item',
        formatter: (p) => `${p.name}<br><b>${rows[p.dataIndex].label}</b><br>${rows[p.dataIndex].tip}`
      }),
      series: [{
        type: 'bar', barWidth: 54,
        data: rows.map((r, i) => ({
          value: r.v,
          itemStyle: { color: i === 2 ? C_SAGE : (i === 1 ? C_STRAW : C_EMBER), borderRadius: [3, 3, 0, 0] }
        })),
        label: {
          show: true, position: 'top', color: C_TEXT, fontSize: 12,
          fontFamily: 'ui-monospace, Menlo, monospace', formatter: (p) => rows[p.dataIndex].label
        }
      }]
    });
    C.mount(el, opt);
  })();

  /* ---------- 7. 竞争价格阶梯（对数横条） ---------- */
  (function () {
    const el = document.getElementById('chart-competition');
    if (!el) return;
    const rows = COMP.slice().reverse();
    const opt = Object.assign(C.baseOption(), {
      grid: { left: 6, right: 76, top: 6, bottom: 6, containLabel: true },
      xAxis: {
        type: 'log', logBase: 10, min: 10,
        axisLabel: { color: C_MUTED, fontSize: 10, formatter: '${value}' },
        splitLine: { lineStyle: { color: GRID } }
      },
      yAxis: {
        type: 'category', data: rows.map((r) => r.name),
        axisLine: { lineStyle: { color: AXIS } }, axisTick: { show: false },
        axisLabel: { color: '#C6C4BA', fontSize: 11.5, fontFamily: 'system-ui, sans-serif' }
      },
      tooltip: tooltip({
        trigger: 'item',
        formatter: (p) => `${p.name}<br><b>${T('约 US$', '≈ US$')}${nf(p.value)}</b><br><span style="color:#96998E">${rows[p.dataIndex].note}</span>`
      }),
      series: [{
        type: 'bar', barWidth: 18,
        data: rows.map((r) => ({ value: r.price, itemStyle: { color: r.self ? C_EMBER : C_MUTED, borderRadius: [0, 3, 3, 0] } })),
        label: {
          show: true, position: 'right', color: C_TEXT, fontSize: 11.5,
          fontFamily: 'ui-monospace, Menlo, monospace',
          formatter: (p) => (p.value >= 1000 ? 'US$' + nf(p.value) : 'US$' + p.value)
        }
      }]
    });
    C.mount(el, opt);
  })();

  /* ---------- 8. 融资：自筹与用途 ---------- */
  function fundingChart(id, rows, key, prefix, color) {
    const el = document.getElementById(id);
    if (!el) return;
    const list = rows.slice().reverse();
    const max = Math.max.apply(null, list.map((r) => r[key]));
    const opt = Object.assign(C.baseOption(), {
      grid: { left: 6, right: 64, top: 6, bottom: 6, containLabel: true },
      xAxis: {
        type: 'value', max: Math.ceil(max * 1.18), splitLine: { lineStyle: { color: GRID } },
        axisLabel: { show: false }
      },
      yAxis: {
        type: 'category', data: list.map((r) => r.item),
        axisLine: { lineStyle: { color: AXIS } }, axisTick: { show: false },
        axisLabel: { color: '#C6C4BA', fontSize: 11.5, fontFamily: 'system-ui, sans-serif' }
      },
      tooltip: tooltip({
        trigger: 'item',
        formatter: (p) => `${p.name}<br><b>${prefix}${nf(p.value)}</b>`
      }),
      series: [{
        type: 'bar', barWidth: 16,
        data: list.map((r) => ({ value: r[key], itemStyle: { color: color, borderRadius: [0, 3, 3, 0], opacity: 0.92 } })),
        label: {
          show: true, position: 'right', color: C_TEXT, fontSize: 11.5,
          fontFamily: 'ui-monospace, Menlo, monospace', formatter: prefix + '{c}'
        }
      }]
    });
    C.mount(el, opt);
  }
  fundingChart('chart-fund-self', FUND.self, 'rmb', '¥', C_SAGE);
  fundingChart('chart-fund-ask', FUND.ask, 'usd', 'US$', C_EMBER);
})();

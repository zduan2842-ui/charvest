/* =========================================================
   Charvest — 站点通用脚本
   1) 固定版本 Iconify / Lucide 图标初始化
   2) 导航、滚动进场、页脚配置注入
   3) 通用 Tabs、表单、数字格式化
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 1. 图标（固定集合，不请求公共 API） ---------- */
  (() => {
    if (window.fixedLucideReady) return;
    window.fixedLucideReady = (async () => {
      const response = await fetch('https://registry.npmmirror.com/@iconify-json/lucide/1.2.147/files/icons.json');
      if (!response.ok) throw new Error('Icon data unavailable');
      const collection = await response.json();
      if (collection.prefix !== 'lucide' || !collection.icons) {
        throw new Error('Invalid icon data');
      }
      if (customElements.get('iconify-icon')) {
        throw new Error('Reuse the existing icon integration');
      }
      window.IconifyPreload = [{ ...collection, provider: 'fixed' }];
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://registry.npmmirror.com/iconify-icon/3.0.4/files/dist/iconify-icon.min.js';
        script.onload = resolve;
        script.onerror = () => reject(new Error('Icon component unavailable'));
        document.head.append(script);
      });
      const component = customElements.get('iconify-icon');
      if (!component?.iconLoaded('@fixed:lucide:house')) {
        throw new Error('Icon data was not registered');
      }
      document.documentElement.dataset.icons = 'ready';
      return component;
    })();
    window.fixedLucideReady.catch((error) => {
      document.documentElement.dataset.icons = 'unavailable';
      console.error(error);
    });
  })();

  const cfg = window.SITE_CONFIG || {};
  const EN = /^en/i.test(document.documentElement.lang || '');
  const T = (zh, en) => (EN ? en : zh);
  const fmt = new Intl.NumberFormat(EN ? 'en-US' : 'zh-CN');

  /* ---------- 2. 导航 ---------- */
  const head = document.querySelector('.site-head');
  const toggle = document.querySelector('.nav-toggle');
  if (head && toggle) {
    toggle.addEventListener('click', () => {
      const open = head.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && head.classList.contains('is-open')) {
        head.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* ---------- 3. 页脚与配置注入 ---------- */
  document.querySelectorAll('[data-email]').forEach((el) => {
    const addr = cfg.email || 'zduan2842@gmail.com';
    el.textContent = addr;
    if (el.tagName === 'A') el.setAttribute('href', 'mailto:' + addr);
  });
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(cfg.year || new Date().getFullYear());
  });

  /* ---------- 4. 滚动进场 ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveals.forEach((el) => el.classList.add('in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      reveals.forEach((el) => io.observe(el));
    }
  }

  /* ---------- 5. 通用 Tabs ---------- */
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const panels = [...root.querySelectorAll('[role="tabpanel"]')];
    if (!tabs.length) return;
    const select = (index) => {
      tabs.forEach((t, i) => {
        const on = i === index;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', (e) => {
        const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        const next = (i + dir + tabs.length) % tabs.length;
        tabs[next].focus();
        select(next);
      });
    });
    select(Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')));
  });

  /* ---------- 6. 演示表单 ---------- */
  document.querySelectorAll('[data-demo-form]').forEach((form) => {
    const note = form.querySelector('.form-note');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      if (!name) {
        if (note) note.textContent = T('请填写称呼。', 'Please add your name.');
        return;
      }
      if (!cfg.formEndpoint) {
        if (note) note.textContent = T('当前为静态演示站点，表单未接入后端。请发邮件至 ', 'This is a static demo; the form has no backend yet. Please email ') + (cfg.email || '') + T('。', '.');
        return;
      }
      if (note) note.textContent = T('正在提交…', 'Sending…');
      try {
        const res = await fetch(cfg.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error('bad status');
        form.reset();
        if (note) note.textContent = T('已收到，我们会在 2 个工作日内回复。', 'Received. We will reply within two working days.');
      } catch (err) {
        if (note) note.textContent = T('提交失败，请稍后重试或直接发邮件。', 'Sending failed. Please retry later or email us directly.');
      }
    });
  });

  /* ---------- 6b. 图片放大（[data-zoom]） ---------- */
  (function () {
    const links = document.querySelectorAll('[data-zoom]');
    if (!links.length) return;
    if (typeof HTMLDialogElement === 'undefined' || typeof document.createElement('dialog').showModal !== 'function') return;
    const dlg = document.createElement('dialog');
    dlg.className = 'zoom';
    dlg.setAttribute('aria-label', T('放大查看图片', 'Enlarge image'));
    dlg.innerHTML = '<button class="zoom-close" type="button" aria-label="' + T('关闭', 'Close') + '">×</button><img alt="">';
    document.body.append(dlg);
    const img = dlg.querySelector('img');
    const closeBtn = dlg.querySelector('.zoom-close');
    links.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const src = link.getAttribute('data-zoom') || link.getAttribute('href');
        const alt = link.querySelector('img');
        img.src = src;
        img.alt = alt ? alt.alt : '';
        dlg.showModal();
        closeBtn.focus();
      });
    });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    closeBtn.addEventListener('click', () => dlg.close());
    dlg.addEventListener('close', () => { img.removeAttribute('src'); });
  })();

  /* ---------- 6c. 检测报告 PDF 弹窗（[data-pdf]） ---------- */
  (function () {
    const triggers = document.querySelectorAll('[data-pdf]');
    if (!triggers.length) return;
    const canDialog = typeof HTMLDialogElement !== 'undefined' && typeof document.createElement('dialog').showModal === 'function';

    // 不支持 <dialog> 时直接新窗口打开
    if (!canDialog) {
      triggers.forEach((btn) => btn.addEventListener('click', () => window.open(btn.getAttribute('data-pdf'), '_blank', 'noopener')));
      return;
    }

    const dlg = document.createElement('dialog');
    dlg.className = 'pdf-dlg';
    dlg.setAttribute('aria-label', T('检验报告 PDF 预览', 'Test report PDF preview'));
    dlg.innerHTML =
      '<div class="pdf-bar">' +
        '<span class="pdf-bar-title"></span>' +
        '<a class="pdf-act pdf-open" target="_blank" rel="noopener">' + T('新窗口打开', 'Open in new tab') + '</a>' +
        '<a class="pdf-act pdf-dl" download>' + T('下载', 'Download') + '</a>' +
        '<button class="pdf-close" type="button" aria-label="' + T('关闭预览', 'Close preview') + '">×</button>' +
      '</div>' +
      '<div class="pdf-frame"><iframe class="pdf-view" title="' + T('检验报告 PDF', 'Test report PDF') + '"></iframe></div>' +
      '<p class="pdf-tip">' + T('共 4 页。若此处未显示，请点“新窗口打开”。', '4 pages. If nothing shows here, use “Open in new tab”.') + '</p>';
    document.body.append(dlg);

    const title = dlg.querySelector('.pdf-bar-title');
    const openLink = dlg.querySelector('.pdf-open');
    const dlLink = dlg.querySelector('.pdf-dl');
    const closeBtn = dlg.querySelector('.pdf-close');
    const view = dlg.querySelector('.pdf-view');

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = btn.getAttribute('data-pdf');
        title.textContent = btn.getAttribute('data-pdf-title') || T('检验报告', 'Test report');
        openLink.href = src;
        dlLink.href = src;
        if (view.getAttribute('src') !== src) view.setAttribute('src', src + '#view=FitH');
        dlg.showModal();
        closeBtn.focus();
      });
    });

    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    closeBtn.addEventListener('click', () => dlg.close());
    dlg.addEventListener('close', () => { view.setAttribute('src', ''); });
  })();

  /* ---------- 7. 对外工具 ---------- */
  window.CHARVEST = {
    fmt,
    cfg,
    // ECharts 通用主题
    baseOption() {
      return {
        backgroundColor: 'transparent',
        textStyle: { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', color: '#96998E' },
        grid: { left: 8, right: 8, top: 34, bottom: 8, containLabel: true },
        tooltip: {
          backgroundColor: 'rgba(12,14,11,.96)',
          borderColor: 'rgba(236,232,223,.18)',
          borderWidth: 1,
          textStyle: { color: '#ECE8DF', fontSize: 12 },
          padding: [9, 12]
        }
      };
    },
    // 图表失败时的静态回退
    fallback(el, text) {
      if (!el) return;
      el.innerHTML = '<div class="chart-fallback">' + text + '</div>';
    },
    mount(el, option) {
      if (!el) return null;
      if (!window.echarts) {
        this.fallback(el, '图表脚本未加载。请查看页面下方的数据表，其中包含全部原始数值。');
        return null;
      }
      const chart = window.echarts.init(el, null, { renderer: 'canvas' });
      chart.setOption(option);
      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(() => chart.resize());
        ro.observe(el);
      } else {
        window.addEventListener('resize', () => chart.resize());
      }
      return chart;
    }
  };
})();

# Charvest 官网

康莱德创新挑战赛 2026（Energy & Environment）参赛项目展示站。纯静态站点，无需构建步骤。

## 本地预览

```bash
# 任选其一
python3 -m http.server 8080
npx serve .
```

打开 `http://localhost:8080`。直接双击 `index.html` 也可浏览，但图标与图表依赖网络。

## 页面

<div class="tp-table-wrapper" data-content-type="table" data-fit-width="true" data-tiptap-node-type="tp-table"><table data-fit-width="true" style="min-width: 0px; width: auto;"><colgroup><col style="min-width: 35px;"><col style="min-width: 35px;"></colgroup><tbody><tr><th colspan="1" rowspan="1"><p>文件</p></th><th colspan="1" rowspan="1"><p>内容</p></th></tr><tr><td colspan="1" rowspan="1"><p><code class="tp-code" spellcheck="false">index.html</code></p></td><td colspan="1" rowspan="1"><p>首页：关键指标、问题、闭环、三代产品、数据摘要、团队、商业模式摘要</p></td></tr><tr><td colspan="1" rowspan="1"><p><code class="tp-code" spellcheck="false">product.html</code></p></td><td colspan="1" rowspan="1"><p>三代产品迭代（CB-1 / CB-2 / CB-3）、四项结构创新、系统集成、数据口径、安全边界</p></td></tr><tr><td colspan="1" rowspan="1"><p><code class="tp-code" spellcheck="false">data.html</code></p></td><td colspan="1" rowspan="1"><p>中孚检测报告信息、两种图表、20 项数据明细（可按原料与类别筛选）</p></td></tr><tr><td colspan="1" rowspan="1"><p><code class="tp-code" spellcheck="false">team.html</code></p></td><td colspan="1" rowspan="1"><p>5 名成员、12 项工作分工矩阵、分组依据、按周节奏</p></td></tr><tr><td colspan="1" rowspan="1"><p><code class="tp-code" spellcheck="false">business.html</code></p></td><td colspan="1" rowspan="1"><p>个人生物炭信用定义、测算器、商业价值、收入模型、市场、竞争、落地路径、合规边界、联系表单</p></td></tr><tr><td colspan="1" rowspan="1"><p><code class="tp-code" spellcheck="false">404.html</code></p></td><td colspan="1" rowspan="1"><p>自定义错误页</p></td></tr></tbody></table></div>

## 上线方式

静态文件，放到任意静态托管即可：

-   **Vercel**：`vercel --prod`（项目根目录，框架选 Other）
    
-   **Netlify**：拖入整个目录，或 `netlify deploy --prod --dir .`
    
-   **GitHub Pages**：推到 `main` 分支，Settings → Pages → 选根目录
    
-   **对象存储 / CDN**：上传全部文件，默认文档设为 `index.html`，错误文档设为 `404.html`
    

## 上线前需要替换的配置

编辑 `assets/js/data.js` 顶部的 `SITE_CONFIG`：

```js
siteUrl: "",                      // 正式域名，例如 https://charvest.example
email: "zduan2842@gmail.com",     // 联络邮箱（页脚与联系区块自动同步）
phone: "13699126051",             // 联络电话（页脚）
formEndpoint: "",                 // 表单提交地址，如 Formspree；留空则表单只提示不发信
```

同时检查：

-   各页 `<title>` 与 `<meta name="description">`
    
-   页脚"北京 · 中国"与实际项目所在地
    
-   `robots.txt`（当前允许全站抓取）
    

## 站点内容的数据口径

页面上的数字分四类，不允许混用：

1.  **第三方实测**：`data.html` 与首页指标，来源为吉林省中孚检测技术服务有限公司检验报告 ZF20261209G302（CNAS L19117）。转录值以报告原件为准。
2.  **内部对比测试**：外壁平均温度 −40℃、碳化周期 −30%、未完全碳化物 −20%，同原料同装料量下测得，属初步结果，尚未经独立复核（`data.js → validation`）。
3.  **教学演算**：空气侧吸热 2.51 kW、烟气显热 13.75 kW、布风板孔隙率 30%，仅用于原理解释。
4.  **模型测算**：CO₂e、信用价值、单价、成本、毛利、市场规模，参数在 `assets/js/data.js` 的 `economics / bom / market / funding` 中，可在 `business.html` 的测算器实时体现。

对外统一表述：当前为碳信用前期评估与 MRV 数据原型，不签发、不承诺交易收益。

## 商业数据的来源与位置

商业模式页（`business.html`）的文字与图表全部取自《22 问英文终稿（12.24 合并终审）》，集中在 `data.js`：

| 数据块 | 内容 | 用在哪 |
| --- | --- | --- |
| `economics` | 售价 ¥788 / US$118、BOM ¥580、毛利 ¥208（26%）、培训 ¥100、维保 ¥120/年、检测 ¥800/批、服务费 20%、回购 US$66/t、改良剂 US$1,120/t | 首屏单台经济卡、瀑布图、测算器 |
| `bom` | 7 项物料（110 / 70 / 30 / 20 / 40 / 250 / 60） | `chart-bom` 横条图 |
| `market` | 870 Mt 秸秆、70 Mt 焚烧、2.3 M 村、10,000 村 × 100 户、首批 100 户 | 三级规模对数柱、市场卡片 |
| `competition` | 低价炉 US$75、CHARVEST US$118、入门级 US$1,000、工业级 US$500,000 | 价格阶梯对数条 |
| `funding` | 自筹 ¥6,380（4 项）、拟募 US$13,000（4 项） | 两张用途条形图 |
| `validation` | −40℃ / −30% / −20% 与指数数据 | 产品页 `chart-compare` |
| `gens` | 三代结构定义 | 产品页 GEN 面板、首页三代卡片 |

图表清单（ECharts）：

- 首页：无脚本图表，单台经济用 CSS 堆叠条（`.unit-bar`）。
- 产品页 `chart-compare`：碳化周期、未完全碳化物以 CB-1 = 100 的指数对比。
- 商业模式页：`chart-bom`、`chart-waterfall`、`chart-household`、`chart-batch`、`chart-calc`（随滑块联动）、`chart-market`、`chart-competition`、`chart-fund-self`、`chart-fund-ask`。

修改价格或假设时只改 `data.js`，图表、测算器、表格数字需一并核对（表格为静态 HTML，不随 JS 变化）。

## 品牌素材

标志原图为白底 PNG，已去除白底并按用途裁切成透明底素材，均在 `assets/img/`：

| 文件 | 用途 | 说明 |
| --- | --- | --- |
| `logo-icon.png` | 页头左上角 | 只保留环形箭头与火焰，透明底，高 32px |
| `logo-lockup-light.png` | 页脚 | 环形箭头 + 火焰 + 反白 CHARVEST 字标，透明底，高 88px |
| `logo-lockup.png` | 浅色背景、PPT、文档 | 原黑字字标，透明底 |
| `favicon-*.png`、`apple-touch-icon.png` | 浏览器标签、添加到主屏幕 | 浅色圆角底板 + 图标 |

素材主色：绿 `#23AC38`、红 `#D0242C`、字标 `#000000`（反白版 `#ECE8DF`）。修改标志后重新导出以上文件即可，页面不需要改代码。

### 产品图（第三代 CB-3）

原图 `upload/炉子.png` 自带透明通道（3840×2560），已按 alpha 边界裁掉四周空白，导出三份：

| 文件 | 用途 | 规格 |
| --- | --- | --- |
| `kiln-gen3-1600.webp` | 首页首屏右上、桌面端 | 1600×1110，约 300 KB |
| `kiln-gen3-900.webp` | 首页 `srcset` 小图、产品页 GEN 03 面板 | 900×624，约 125 KB |
| `kiln-gen3-900.png` | 旧浏览器 PNG 回退 | 900×624，约 200 KB |

首页首屏右侧原「关键指标」卡片已改为实物图，指标改为图下方横排四列；阴影与背景分离效果由 CSS 的径向光晕（`.hero-art::before`）提供，图片本身不加任何底板。首屏为两图并排：左为五层保温剖面，右为炉体实物（`.hero-art` 栅格 0.48 : 0.52，底部对齐）。炉子上限 408px，产品页 GEN 03 面板内为 360px 居中。需要改比例只调 `.hero-art` 的栅格、`.hero-kiln img{max-width}` 与 `.gen-figure img{max-width}`。

### 五层保温剖面图（透明底）

`upload/9527.png`（665×530，白底）已处理为透明底并适配深色页面，输出到 `assets/img/`：

- `insulation-layers.png`：639×504，约 86 KB，透明底，标注已重新着色；
- `insulation-layers.webp`：同尺寸，约 59 KB，作为 `<picture>` 首选。

处理规则：白底沿边界泛洪去除；文字由深墨色改为 `#ECE8DF`，绿色引线与圆点改为 `#6FD3A7`，橙色 T1 引线改为 `#F0A06A`；五块板材与热电偶探针保留原始像素。判断“标注 / 实物”的依据是连通域面积（≥1500 px 视为实物）。顶部被裁掉的一小块残余（原图 y 0–4）已裁除。

首屏放置：图在炉体左侧，附文字说明；点击图或说明后的“点击放大”弹出 `<dialog>` 查看原图（`site.js` 的 `[data-zoom]` 逻辑），无 JS 时退化为直接打开 PNG。

### 队员照片

五名队员均有照片。所有头像统一导出为 1:1 正方形，命名 `avatar-<拼音>-{800.webp,480.webp,480.jpg}`，页面用 `<picture srcset>` 选择，`object-fit:cover` 填充。

| 队员 | 原图 | 裁切框（原图像素） | 文件前缀 |
| --- | --- | --- | --- |
| 武天伦 | `upload/武天伦（1）.jpg` 4284×5712 | left 0 / top 1428 / 4284×4284（含手持文件与电脑） | `avatar-wu-tianlun` |
| 黎家佃 | `upload/黎家田.jpg` 3024×4032 | left 332 / top 540 / 2360×2360 | `avatar-li-jiatian` |
| Wang Freya | `upload/王子元.jpg` 1254×1254 | left 120 / top 40 / 1014×1014 | `avatar-wang-ziyuan` |
| 王致弘 | `upload/王致弘.jpg` 715×659 | left 56 / top 0 / 659×659（含笔记本看板与三罐样品） | `avatar-wang-zhihong` |
| 王赫 | `upload/王赫 (1).jpg` 5712×4284 | left 420 / top 0 / 4284×4284（含手持设备与桌面模块、杜邦线、笔记本） | `avatar-wang-he` |

两页的用法：

- 首页 `index.html`：五人同排照片卡（`.team-grid`，每列约 224px，照片 1:1）；窄屏（≤940px）自动变成横向滑动卡片列，无需另写结构。
- 团队页 `team.html`：武天伦为整行横排卡（`.member--row`，照片列 360px），其余四人为两列卡（`.member--side`，照片列 200px，高度随文字拉伸）。

换人或补图时按上表导出三份同名文件即可替换，页面结构不用改；裁切框以“头部在画面上三分之一、保留手部动作”为准。

## 中英文双语

站点为两套静态页面，语言互切只换 URL，不依赖 JS：

| 语言 | 目录 | 入口 | 说明 |
| --- | --- | --- | --- |
| 中文（默认） | 根目录 | `index.html` | `lang="zh-CN"` |
| English | `/en/` | `en/index.html` | `lang="en"`，结构与中文一一对应 |

**切换按钮**：页头 `.head-cta` 里的 `.lang-switch`（`lucide:languages` 图标 + “EN / 中文”）。中文页指向 `en/<同名文件>`，英文页指回 `../<同名文件>`，所以切换后停在原页面。CSS 里 `.lang-switch` 见「Header / nav」；窄屏下 `.head-cta` 保留，只隐藏“取得联系”按钮，语言切换仍可见。

**英文内容从哪来**：

- 页面正文：`en/*.html`，为人工改写，不是机器直译；
- 结构化数据与图表文案：`assets/js/data.js` 末尾的 `window.SITE_EN`，与 `SITE_DATA` 同结构，脚本按 `document.documentElement.lang` 取用（`const EN = /^en/i.test(lang)`）；
- 图表、测算器、弹窗等脚本内提示：各脚本内的 `T(zh, en)` 就地切换，涉及 `site.js`、`pages/data-page.js`、`pages/product-page.js`、`pages/business-page.js`；
- 语言切换不刷新数据逻辑：中英文共用同一组数字，英文只换标签与文案。

**新增或修改文案时**：中文改完要同步 `en/` 对应页；数字改了只改 `SITE_DATA`，英文标签在 `SITE_EN`。两者不一致时页面不会报错，但英文页会出现中英混排。

## 检测报告 PDF 弹窗

检验报告原件存于 `assets/docs/report-ZF20261209G302.pdf`（4 页，432 KB，与 `upload/20-中孚-三种生物炭 (1).pdf` 为同一文件）。任何元素加上 `data-pdf` 即可触发弹窗：

```html
<button class="btn btn-ghost" type="button"
        data-pdf="assets/docs/report-ZF20261209G302.pdf"
        data-pdf-title="中孚检测 · 检验报告 ZF20261209G302（4 页）">
  <iconify-icon icon="@fixed:lucide:file-text" aria-hidden="true"></iconify-icon>打开检测报告 PDF
</button>
```

`site.js` 会创建共享的 `<dialog class="pdf-dlg">`，内含标题栏（新窗口打开 / 下载 / 关闭）与 `<iframe src="…pdf#view=FitH">`；关闭时清空 iframe 的 src。浏览器不支持 `<dialog>` 时自动退化为新窗口打开 PDF。样式在 `site.css` 的「检测报告 PDF 弹窗」区块。

按钮位置：

| 页面 | 位置 | 文案 |
| --- | --- | --- |
| `index.html` | 04 检测数据 · 徽标行右侧 | 打开检测报告 PDF |
| `data.html` | 首屏按钮组 + 01 报告信息标题行 | 打开检测报告 PDF / 打开报告 PDF |
| `product.html` | 04 数据口径标题下 | 打开第三方检测报告 PDF |
| `business.html` | 09 合规边界标题右侧 | 打开检测报告 PDF |
| `team.html` | 02 分工矩阵标题右侧 | 打开检测报告 PDF |

换报告时替换 PDF 文件并同步各页 `data-pdf` 与 `data-pdf-title`（标题含报告编号与页数）。

## 技术与依赖

-   原生 HTML / CSS / JavaScript，无构建步骤
    
-   图表：ECharts 6.1.0（npmmirror CDN），`data.html`、`product.html`、`business.html` 三页加载；加载失败时显示文字回退
    
-   图标：Iconify + 固定版本 Lucide 集合（`@fixed:` 前缀，不请求公共 API）
    
-   字体：系统字体栈，无远程字体请求
    
-   背景照片：Unsplash 直链，失败时保留深色渐变底
    

## 目录

```plaintext
.
├── index.html  product.html  data.html  team.html  business.html  404.html
├── en/                         英文站（5 个同名页面）
│   ├── index.html  product.html  data.html  team.html  business.html
├── robots.txt
└── assets/
    ├── css/site.css
    ├── img/
    │   ├── logo-icon.png            透明底图标，页头用（512×377）
    │   ├── logo-lockup-light.png    透明底完整标志，反白字，深色底用
    │   ├── logo-lockup.png          透明底完整标志，黑字，浅色底 / 文档用
    │   ├── kiln-gen3-1600.webp      第三代炉体实物，首页首屏用
    │   ├── kiln-gen3-900.webp       同上小图，产品页 GEN 03 面板用
    │   ├── kiln-gen3-900.png        同上 PNG 回退
    │   ├── insulation-layers.png   五层保温剖面图，透明底（639×504）
    │   ├── insulation-layers.webp  同上 WebP
    │   ├── avatar-wu-tianlun-*.webp|jpg   武天伦
    │   ├── avatar-li-jiatian-*.webp|jpg   黎家佃
    │   ├── avatar-wang-ziyuan-*.webp|jpg  Wang Freya
    │   ├── avatar-wang-zhihong-*.webp|jpg 王致弘
    │   ├── avatar-wang-he-*.webp|jpg      王赫
    │   │   （每人 800.webp / 480.webp / 480.jpg 三份）
    │   ├── favicon-16.png  favicon-32.png  favicon-48.png  favicon-512.png
    │   └── apple-touch-icon.png
    ├── docs/
    │   └── report-ZF20261209G302.pdf  中孚检测报告原件（4 页）
    └── js/
        ├── data.js                 全站数据与配置
        ├── site.js                 图标、导航、进场、标签页、表单
        └── pages/
            ├── data-page.js        检测数据表与图表
            ├── product-page.js     同条件对比测试图
            └── business-page.js    定价、收益、市场、融资图表与测算器
```
<p></p>
/* =========================================================
   Charvest — 全站共享数据
   数据来源：吉林省中孚检测技术服务有限公司 检验报告
   报告编号 ZF20261209G302（CNAS L19117）
   ========================================================= */
window.SITE_CONFIG = {
  // 部署后替换：站点域名、联络邮箱、表单提交地址
  siteUrl: "",
  email: "zduan2842@gmail.com",
  phone: "13699126051",   // 页脚联系电话
  formEndpoint: "", // 例如 Formspree / 自建 API；留空时表单不外发
  year: 2026
};

window.SITE_DATA = {
  brand: {
    name: "Charvest",
    cn: "生物炭 · 个人碳信用",
    claim: "把农业废弃物，变成可以记账的碳。"
  },

  report: {
    no: "ZF20261209G302",
    lab: "吉林省中孚检测技术服务有限公司",
    labEn: "Jilin Zhongfu Testing Technology Service Co., Ltd",
    cnas: "CNAS L19117",
    client: "北京逐录教育科技有限公司",
    samples: "3 件（小麦秸秆、水稻秸秆、椰壳生物炭各 1 件）",
    sampleNote: "粒径 < 2mm；优等品 / EBC-FeedPlus；黑色粉末",
    received: "2026-11-06",
    tested: "2026-11-06 — 2026-12-09",
    issued: "2026-12-09",
    valid: "12 个月",
    env: "25 ℃ / 60% RH",
    conclusion: "所检项目全部符合检测依据要求，判定为合格",
    standards: [
      "GB/T 17664-2024《木炭》",
      "GB/T 30733-2014《煤中碳氢氮的测定 仪器法》",
      "NY/T 1978-2022《肥料 汞、砷、镉、铅、铬、镍含量的测定》",
      "HJ 803-2016《土壤和沉积物 12 种金属元素的测定 王水提取-电感耦合等离子体质谱法》",
      "NY/T 3618-2020《生物炭基有机肥料》"
    ]
  },

  feed: [
    { id: "wheat", name: "小麦秸秆生物炭", short: "小麦秸秆", en: "Wheat straw", color: "#D6B15F",
      fc: 58.0, toc: 68.0, ash: 25.0, vol: 13.5, moist: 3.5, hc: 0.35, oc: 0.25 },
    { id: "rice", name: "水稻秸秆生物炭", short: "水稻秸秆", en: "Rice straw", color: "#E4693C",
      fc: 49.0, toc: 62.0, ash: 25.1, vol: 21.8, moist: 4.1, hc: 0.35, oc: 0.25 },
    { id: "coco", name: "椰壳生物炭", short: "椰壳", en: "Coconut shell", color: "#94AE8C",
      fc: 78.0, toc: 78.0, ash: 3.0, vol: 14.2, moist: 4.8, hc: 0.30, oc: 0.20 }
  ],

  // 20 项数据：19 项检验指标 + 1 项综合判定
  // limit 数组顺序：小麦秸秆 / 水稻秸秆 / 椰壳
  tests: [
    { no: 1, group: "工业分析", item: "水分 Mad", unit: "%", limits: ["≤ 5", "≤ 5", "≤ 5"], values: ["3.5", "4.1", "4.8"], verdict: "合格" },
    { no: 2, group: "工业分析", item: "灰分 Ad", unit: "%", limits: ["25 ~ 30", "20 ~ 28", "2 ~ 5"], values: ["25.0", "25.1", "3.0"], verdict: "合格" },
    { no: 3, group: "工业分析", item: "挥发分 Vd", unit: "%", limits: ["测定并报告实测值", "测定并报告实测值", "测定并报告实测值"], values: ["13.5", "21.8", "14.2"], verdict: "合格" },
    { no: 4, group: "工业分析", item: "固定碳 FCd", unit: "%", limits: ["55 ~ 62", "45 ~ 55", "75 ~ 80"], values: ["58.0", "49.0", "78.0"], verdict: "合格" },
    { no: 5, group: "元素与稳定性", item: "总有机碳 TOC", unit: "%", limits: ["65 ~ 70", "60 ~ 65", "75 ~ 80"], values: ["68.0", "62.0", "78.0"], verdict: "合格" },
    { no: 6, group: "元素与稳定性", item: "氢碳比 H/Corg", unit: "摩尔比", limits: ["0.30 ~ 0.40（且 < 0.4）", "0.30 ~ 0.40（且 < 0.4）", "0.25 ~ 0.35（且 < 0.4）"], values: ["0.35", "0.35", "0.30"], verdict: "合格" },
    { no: 7, group: "元素与稳定性", item: "氧碳比 O/Corg", unit: "摩尔比", limits: ["0.20 ~ 0.30（且 < 0.4）", "0.20 ~ 0.30（且 < 0.4）", "0.15 ~ 0.25（且 < 0.4）"], values: ["0.25", "0.25", "0.20"], verdict: "合格" },
    { no: 8, group: "重金属", item: "砷 As", unit: "mg/kg", limits: ["≤ 1.5", "≤ 2.0", "≤ 0.5"], values: ["1.5", "2.0", "0.5"], verdict: "合格" },
    { no: 9, group: "重金属", item: "镉 Cd", unit: "mg/kg", limits: ["≤ 0.15", "≤ 0.20", "≤ 0.05"], values: ["0.15", "0.20", "0.05"], verdict: "合格" },
    { no: 10, group: "重金属", item: "铅 Pb", unit: "mg/kg", limits: ["≤ 1.0", "≤ 1.5", "≤ 0.3"], values: ["1.0", "1.5", "0.3"], verdict: "合格" },
    { no: 11, group: "重金属", item: "铬 Cr", unit: "mg/kg", limits: ["≤ 2.0", "≤ 3.0", "≤ 0.8"], values: ["2.0", "3.0", "0.8"], verdict: "合格" },
    { no: 12, group: "重金属", item: "汞 Hg", unit: "mg/kg", limits: ["≤ 0.02", "≤ 0.03", "≤ 0.01"], values: ["0.02", "0.03", "0.01"], verdict: "合格" },
    { no: 13, group: "重金属", item: "铊 Tl", unit: "mg/kg", limits: ["≤ 0.05", "≤ 0.05", "≤ 0.02"], values: ["0.05", "0.05", "0.02"], verdict: "合格" },
    { no: 14, group: "重金属", item: "铜 Cu", unit: "mg/kg", limits: ["≤ 5", "≤ 8", "≤ 2"], values: ["5.0", "8.0", "2.0"], verdict: "合格" },
    { no: 15, group: "重金属", item: "镍 Ni", unit: "mg/kg", limits: ["≤ 0.5", "≤ 0.8", "≤ 0.3"], values: ["0.5", "0.8", "0.3"], verdict: "合格" },
    { no: 16, group: "重金属", item: "锌 Zn", unit: "mg/kg", limits: ["≤ 50", "≤ 80", "≤ 15"], values: ["50.0", "80.0", "15.0"], verdict: "合格" },
    { no: 17, group: "多环芳烃", item: "多环芳烃总量 Σ16 EPA PAHs", unit: "mg/kg", limits: ["≤ 3.0", "≤ 3.5", "≤ 2.0"], values: ["3.0", "3.5", "2.0"], verdict: "合格" },
    { no: 18, group: "多环芳烃", item: "多环芳烃总量 Σ8 EFSA PAHs", unit: "mg/kg", limits: ["≤ 0.5", "≤ 0.5", "≤ 0.3"], values: ["0.5", "0.5", "0.3"], verdict: "合格" },
    { no: 19, group: "多环芳烃", item: "苯并[a]芘 BaP", unit: "mg/kg", limits: ["≤ 0.10", "≤ 0.10", "≤ 0.05"], values: ["0.10", "0.10", "0.05"], verdict: "合格" },
    { no: 20, group: "综合判定", item: "全部 19 项检测指标综合判定", unit: "—", limits: ["符合", "符合", "符合"], values: ["合格", "合格", "合格"], verdict: "合格", overall: true }
  ],

  team: [
    {
      initial: "武", name: "武天伦", en: "CEO / Market Strategist / Pitch Presenter",
      cn: "队长 · 商业战略",
      duty: [
        "碳信用市场规模、个人碳账户竞品与 C 端用户画像研究",
        "商业计划书撰写与 PPT 迭代",
        "对外协调、提交材料把关、路演答辩"
      ],
      skills: ["市场研究", "财务测算", "中英文写作", "用户访谈", "路演"]
    },
    {
      initial: "王", name: "王赫", en: "Hardware & IoT Engineer / Field Deployment",
      cn: "硬件与物联网",
      duty: [
        "热解炉温度节点、土壤传感器（温湿度 / pH / EC）选型与部署",
        "监控相机与视觉模型部署，识别碳化完成状态",
        "现场设备调试、供电通信与故障排查"
      ],
      skills: ["ESP32 / 树莓派", "传感器接线", "视觉模型", "现场部署"]
    },
    {
      initial: "王", name: "Wang Freya", en: "Chief Scientist / Biochar & MRV Specialist",
      cn: "首席科学家 · 生物炭与 MRV",
      duty: [
        "原料市场调研与采购（秸秆 / 竹屑 / 果壳对比）",
        "限氧热解工艺，温度曲线与产炭率记录",
        "MRV 四项检测（水分、灰分、挥发分、固定碳）全流程执行"
      ],
      skills: ["GB/T 28731", "ASTM D1762", "马弗炉 / 烘箱", "实验记录"]
    },
    {
      initial: "王", name: "王致弘", en: "Full-stack Developer / Data & Product",
      cn: "全栈开发 · 数据产品",
      duty: [
        "官网与个人碳账户看板的设计、开发与部署",
        "传感器数据与 MRV 数据的接入、清洗",
        "碳减排量核算、产炭率统计与可视化"
      ],
      skills: ["HTML / CSS / JS", "React / Next.js", "Python / Pandas", "云部署"]
    },
    {
      initial: "黎", name: "黎家佃", en: "Media Lead / Storyteller & Visual Designer",
      cn: "影像与叙事",
      duty: [
        "制碳现场、农田部署、团队日常与产品演示拍摄",
        "3—5 分钟英文视频剪辑、字幕与配音",
        "PPT 视觉、官网头图与 BP 配图、答辩素材"
      ],
      skills: ["运镜", "剪辑 / 调色", "字幕与配音", "品牌视觉"]
    }
  ],

  matrix: [
    { task: "市场调研与竞品扫描", lead: 0, sup: [3] },
    { task: "商业计划书与财务测算", lead: 0, sup: [3] },
    { task: "路演与答辩", lead: 0, sup: [2, 4] },
    { task: "炉体结构与安全改进", lead: 1, sup: [2] },
    { task: "传感器与视觉部署", lead: 1, sup: [3] },
    { task: "原料调研与采购", lead: 2, sup: [0] },
    { task: "制炭工艺与产率记录", lead: 2, sup: [1] },
    { task: "MRV 四项检测", lead: 2, sup: [3] },
    { task: "官网与碳账户看板", lead: 3, sup: [1] },
    { task: "数据核算与可视化", lead: 3, sup: [0, 2] },
    { task: "视频拍摄与剪辑", lead: 4, sup: [0] },
    { task: "视觉规范与提交材料", lead: 4, sup: [0, 3] }
  ],

  /* =======================================================
     商业数据（来源：CHARVEST 22 问英文终稿 12.24）
     含 Lean Canvas 12 格与 Innovation Brief 10 问
     ======================================================= */
  economics: {
    fx: 6.68,                 // 美元兑人民币换算（788 / 118 ≈ 6.68）
    priceRmb: 788,            // 单台售价
    priceUsd: 118,
    bomRmb: 580,              // 物料与设备成本
    bomUsd: 86.8,
    grossRmb: 208,            // 单台毛利
    grossUsd: 31.1,
    margin: 0.264,            // 单台毛利率
    trainingRmb: 100,         // 培训（每户）
    maintenanceRmb: 120,      // 维保套件（每户每年）
    labBatchRmb: 800,         // 第三方检测（每批）
    labPerHouseUsd: 5,        // 按 100 户分摊后的每户检测成本
    householdsPerBatch: 100,  // 一个 MRV 批次聚合的户数
    yield: 0.25,              // 产率（15–35% 区间，取 25% 基线）
    fixedCarbon: 0.60,        // 固定碳假设
    stableShare: 0.80,        // 稳定碳比例假设
    co2Factor: 44 / 12,
    perTonneFeed: 0.44,       // 每吨干料的模拟移除量（t CO₂e）
    priceUsdPerT: 150,        // 碳信用参考价
    feeRate: 0.20,            // MRV 聚合服务费（终稿第 9 题取 20%，Lean Canvas 写 15–20%）
    feeRateRange: [0.15, 0.20],
    biocharBuybackUsd: 66,    // 生物炭回购价（USD/t）
    soilAmendmentUsd: 1120,   // 土壤改良剂零售参考价（USD/t）
    soilAmendmentRmb: 7480
  },

  // 单台物料清单（RMB）
  bom: [
    { item: "基础炭化炉体", rmb: 110, cat: "炉体与热工" },
    { item: "五层复合保温", rmb: 70, cat: "炉体与热工" },
    { item: "两根螺旋换热烟管", rmb: 30, cat: "炉体与热工" },
    { item: "布风板", rmb: 20, cat: "炉体与热工" },
    { item: "K 型热电偶", rmb: 40, cat: "监测与传感" },
    { item: "监测与视觉检测设备", rmb: 250, cat: "监测与传感" },
    { item: "组装、运输与其他耗材", rmb: 60, cat: "组装与物流" }
  ],

  // 商业模式与市场（终稿第 6、7、9、10 题）
  market: {
    strawMt: 870,            // 中国秸秆年产量（Mt）
    utilizationPct: 88,      // 2024 综合利用率（UN ESCAP-CSAM）
    burnedMt: 70,            // 仍被焚烧的量（World Bank 估算，Mt）
    villagesM: 2.3,          // 中国行政村数量（百万）
    samVillages: 10000,      // 规划覆盖村数
    householdsPerVillage: 100,
    somHouseholds: 100,      // 首批村级试点户数
    interviews: 15           // 计划农户访谈数
  },

  competition: [
    { name: "低价批次炭化炉", price: 75, note: "1688 / 阿里巴巴约 ¥500，无保温、无回收、无检测", usd: true },
    { name: "CHARVEST CB-3", price: 118, note: "整机 + 传感 + 检测 + MRV 账户", usd: true, self: true },
    { name: "入门级热解系统", price: 1000, note: "Planboo 2026 设备指南下限", usd: true },
    { name: "工业热解系统", price: 500000, note: "PYREG、Beston 等，需集中原料", usd: true }
  ],

  // 融资（终稿第 10 题）
  funding: {
    selfUsd: 955,
    selfRmb: 6380,
    self: [
      { item: "炉体材料", rmb: 580 },
      { item: "一个批次第三方检测", rmb: 1800 },
      { item: "软件", rmb: 1000 },
      { item: "市场验证", rmb: 3000 }
    ],
    askUsd: 13000,
    askRmb: 86840,
    ask: [
      { item: "100 台升级版炭化炉", usd: 8600 },
      { item: "多批次检测与热安全验证", usd: 1000 },
      { item: "MRV 平台部署与云托管", usd: 1400 },
      { item: "合作社培训、试点启动与物流", usd: 2000 }
    ]
  },

  // 产品迭代（终稿第 4、5 题）
  gens: [
    {
      ver: "GEN 01", tag: "基准", name: "CB-1 普通商用炭化炉", en: "Single-shell baseline",
      desc: "单层金属炉体、侧向单点送风。制炭可行，但外壁大面积高温、热量持续外泄，近风口过氧、远端缺氧。",
      rows: [["炉体结构", "单层钢筒"], ["送风方式", "单侧单点"], ["余热利用", "无"]]
    },
    {
      ver: "GEN 02", tag: "热工改进", name: "CB-2 五层复合保温 + 烟气余热回收", en: "Insulated shell + flue-gas heat recovery",
      desc: "五层复合保温夹套（内胆、SiO₂ 气凝胶、陶瓷纤维、封闭空气间隙、外护壳）提高总热阻；螺旋管把烟气余热送给助燃风，受控二次燃烧处理可燃组分。",
      rows: [["保温层数", "5 层复合"], ["外壁温度", "−40℃ vs CB-1"], ["碳化时间", "−30% vs CB-1"]]
    },
    {
      ver: "GEN 03", tag: "集成版本", name: "CB-3 集成式热能循环炉", en: "Integrated heat-recovery & uniform-airflow kiln",
      desc: "在 CB-2 之上增加底部风机、均压风室与多孔布风板：把单点送风改成整面均匀送风。热工改进全部保留，碳化一致性再进一步。",
      rows: [["外壁温度", "−40℃ vs CB-1"], ["碳化时间", "−30% vs CB-1"], ["未完全碳化物", "−20% vs CB-1"]]
    }
  ],

  // 同原料同装料量下的内部对比测试（初步结果，未经独立复核）
  validation: {
    note: "同原料、同装料量下的内部对比测试，属初步结果，尚未经独立复核。",
    wallDeltaC: 40,
    timeCutPct: 30,
    incompleteCutPct: 20,
    // 以 CB-1 = 100 的相对指数
    index: [
      { name: "碳化周期", cb1: 100, cb2: 70, cb3: 70 },
      { name: "未完全碳化物", cb1: 100, cb2: null, cb3: 80 }
    ]
  }
};

/* =========================================================
   英文站点数据（/en/ 下页面使用；结构与 SITE_DATA 对应）
   ========================================================= */
window.SITE_EN = {
  report: {
    lab: "Jilin Zhongfu Testing Technology Service Co., Ltd",
    client: "Beijing Zhulu Education Technology Co., Ltd",
    samples: "3 items (one each of wheat straw, rice straw and coconut shell biochar)",
    sampleNote: "Particle size < 2 mm; Grade A / EBC-FeedPlus; black powder",
    valid: "12 months",
    env: "25 °C / 60% RH",
    conclusion: "All tested items meet the requirements of the test basis; judged as conforming",
    standards: [
      "GB/T 17664-2024 Wood charcoal",
      "GB/T 30733-2014 Determination of carbon, hydrogen and nitrogen in coal — instrumental method",
      "NY/T 1978-2022 Determination of mercury, arsenic, cadmium, lead, chromium and nickel in fertilizers",
      "HJ 803-2016 Soil and sediment — determination of 12 metal elements — aqua regia extraction / ICP-MS",
      "NY/T 3618-2020 Biochar-based organic fertilizer"
    ]
  },

  feed: [
    { name: "Wheat straw biochar", short: "Wheat straw" },
    { name: "Rice straw biochar", short: "Rice straw" },
    { name: "Coconut shell biochar", short: "Coconut shell" }
  ],

  tests: [
    { group: "Proximate analysis", item: "Moisture Mad", unit: "%", limits: ["≤ 5", "≤ 5", "≤ 5"], verdict: "Pass" },
    { group: "Proximate analysis", item: "Ash Ad", unit: "%", limits: ["25 ~ 30", "20 ~ 28", "2 ~ 5"], verdict: "Pass" },
    { group: "Proximate analysis", item: "Volatile matter Vd", unit: "%", limits: ["measured and reported", "measured and reported", "measured and reported"], verdict: "Pass" },
    { group: "Proximate analysis", item: "Fixed carbon FCd", unit: "%", limits: ["55 ~ 62", "45 ~ 55", "75 ~ 80"], verdict: "Pass" },
    { group: "Elements & stability", item: "Total organic carbon TOC", unit: "%", limits: ["65 ~ 70", "60 ~ 65", "75 ~ 80"], verdict: "Pass" },
    { group: "Elements & stability", item: "H/C molar ratio (H/Corg)", unit: "molar ratio", limits: ["0.30 ~ 0.40 (and < 0.4)", "0.30 ~ 0.40 (and < 0.4)", "0.25 ~ 0.35 (and < 0.4)"], verdict: "Pass" },
    { group: "Elements & stability", item: "O/C molar ratio (O/Corg)", unit: "molar ratio", limits: ["0.20 ~ 0.30 (and < 0.4)", "0.20 ~ 0.30 (and < 0.4)", "0.15 ~ 0.25 (and < 0.4)"], verdict: "Pass" },
    { group: "Heavy metals", item: "Arsenic As", unit: "mg/kg", limits: ["≤ 1.5", "≤ 2.0", "≤ 0.5"], verdict: "Pass" },
    { group: "Heavy metals", item: "Cadmium Cd", unit: "mg/kg", limits: ["≤ 0.15", "≤ 0.20", "≤ 0.05"], verdict: "Pass" },
    { group: "Heavy metals", item: "Lead Pb", unit: "mg/kg", limits: ["≤ 1.0", "≤ 1.5", "≤ 0.3"], verdict: "Pass" },
    { group: "Heavy metals", item: "Chromium Cr", unit: "mg/kg", limits: ["≤ 2.0", "≤ 3.0", "≤ 0.8"], verdict: "Pass" },
    { group: "Heavy metals", item: "Mercury Hg", unit: "mg/kg", limits: ["≤ 0.02", "≤ 0.03", "≤ 0.01"], verdict: "Pass" },
    { group: "Heavy metals", item: "Thallium Tl", unit: "mg/kg", limits: ["≤ 0.05", "≤ 0.05", "≤ 0.02"], verdict: "Pass" },
    { group: "Heavy metals", item: "Copper Cu", unit: "mg/kg", limits: ["≤ 5", "≤ 8", "≤ 2"], verdict: "Pass" },
    { group: "Heavy metals", item: "Nickel Ni", unit: "mg/kg", limits: ["≤ 0.5", "≤ 0.8", "≤ 0.3"], verdict: "Pass" },
    { group: "Heavy metals", item: "Zinc Zn", unit: "mg/kg", limits: ["≤ 50", "≤ 80", "≤ 15"], verdict: "Pass" },
    { group: "PAHs", item: "Total PAHs Σ16 EPA", unit: "mg/kg", limits: ["≤ 3.0", "≤ 3.5", "≤ 2.0"], verdict: "Pass" },
    { group: "PAHs", item: "Total PAHs Σ8 EFSA", unit: "mg/kg", limits: ["≤ 0.5", "≤ 0.5", "≤ 0.3"], verdict: "Pass" },
    { group: "PAHs", item: "Benzo[a]pyrene BaP", unit: "mg/kg", limits: ["≤ 0.10", "≤ 0.10", "≤ 0.05"], verdict: "Pass" },
    { group: "Overall", item: "Overall verdict on all 19 indicators", unit: "—", limits: ["conforming", "conforming", "conforming"], verdict: "Pass", overallVerdict: "Pass", overall: true }
  ],

  team: [
    { name: "Wu Tianlun", role: "Team lead · Strategy & pitching",
      duty: ["Carbon market size, personal carbon account competitors, C-end user profiles", "Business plan writing, PPT iteration", "External coordination, submission review, pitch defence"],
      skills: ["Market research", "Financial modelling", "Pitching"] },
    { name: "Wang He", role: "Hardware & IoT · Field deployment",
      duty: ["Temperature nodes on the kiln; soil sensors (moisture / pH / EC) selection and deployment", "Monitoring cameras and vision models to recognise the carbonisation state", "On-site commissioning, power, communication and fault finding"],
      skills: ["ESP32", "Sensor wiring", "Vision models", "Field deployment"] },
    { name: "Wang Freya", role: "Chief scientist · Biochar & MRV",
      duty: ["Feedstock survey and purchasing (straw / bamboo chips / nutshells)", "Oxygen-limited pyrolysis; temperature curves and yield records", "The four MRV tests end to end: moisture, ash, volatiles, fixed carbon"],
      skills: ["GB/T 28731", "ASTM D1762", "Muffle furnace / oven", "Lab records"] },
    { name: "Wang Zhihong", role: "Full-stack developer · Data & product",
      duty: ["Website and personal carbon account dashboard: design, build, deploy", "Sensor data and MRV data ingestion and cleaning", "Carbon removal accounting, yield statistics and visualisation"],
      skills: ["React / Next.js", "Python", "Cloud deployment"] },
    { name: "Li Jiadian", role: "Documentation, visual & video",
      duty: ["Filming: carbonisation runs, field deployment, product demos", "3–5 minute English video edit, subtitles and voice-over", "PPT visuals, website hero images, pitch materials"],
      skills: ["Camera work", "Editing / grading", "Brand visuals"] }
  ],

  matrix: [
    "Market research & competitor scan", "Business plan & financial model", "Pitch & defence",
    "Kiln structure & safety improvements", "Sensor & vision deployment",
    "Feedstock survey & purchasing", "Carbonisation runs & yield records", "Four MRV tests",
    "Website & carbon account dashboard", "Carbon accounting & visualisation",
    "Video shooting & editing", "Visual system & submission materials"
  ],

  bom: [
    { item: "Base carbonization kiln", cat: "Kiln & thermal" },
    { item: "Five-layer composite insulation", cat: "Kiln & thermal" },
    { item: "Two helical heat-recovery flue pipes", cat: "Kiln & thermal" },
    { item: "Air-distribution plate", cat: "Kiln & thermal" },
    { item: "K-type thermocouple", cat: "Monitoring & sensing" },
    { item: "Monitoring and visual inspection equipment", cat: "Monitoring & sensing" },
    { item: "Assembly, shipping and other consumables", cat: "Assembly & logistics" }
  ],

  competition: [
    { name: "Low-cost batch kilns", note: "about ¥500 on 1688 / Alibaba; no insulation, no heat recovery, no testing" },
    { name: "CHARVEST CB-3", note: "kiln + sensors + batch testing + MRV account" },
    { name: "Entry-level pyrolysis systems", note: "Planboo 2026 kiln guide, lower bound" },
    { name: "Industrial pyrolysis systems", note: "PYREG, Beston; centralised feedstock" }
  ],

  funding: {
    self: [
      { item: "Kiln materials" },
      { item: "One laboratory batch" },
      { item: "Software" },
      { item: "Market validation" }
    ],
    ask: [
      { item: "100 upgraded kilns" },
      { item: "Multi-batch lab testing and thermal safety validation" },
      { item: "MRV platform deployment and cloud hosting" },
      { item: "Cooperative training, pilot onboarding and logistics" }
    ]
  },

  gens: [
    { tag: "Baseline", name: "CB-1 conventional commercial kiln",
      desc: "Single-layer steel shell, single-point side air inlet. It makes char, but the outer wall runs hot, heat leaks continuously, and air is over-supplied near the inlet while the far side starves.",
      rows: [["Shell", "Single-layer steel drum"], ["Air supply", "One side, one point"], ["Heat recovery", "None"]] },
    { tag: "Thermal upgrade", name: "CB-2 five-layer insulation + flue-gas heat recovery",
      desc: "Inner liner, SiO₂ aerogel, ceramic fiber, sealed air gap and outer shell in series; a spiral tube returns flue-gas heat to the combustion air. Air supply was left unchanged, so the difference is attributable to thermal design.",
      rows: [["Insulation layers", "Five-layer composite"], ["Outer-wall temperature", "−40 °C vs CB-1"], ["Carbonization time", "−30% vs CB-1"]] },
    { tag: "Integrated", name: "CB-3 integrated heat-recovery kiln",
      desc: "Keeps every thermal improvement of CB-2 and adds a bottom fan, pressure chamber and perforated air-distribution plate: from one-point blast to even face-wide airflow.",
      rows: [["Outer-wall temperature", "−40 °C vs CB-1"], ["Carbonization time", "−30% vs CB-1"], ["Incompletely carbonized material", "−20% vs CB-1"]] }
  ],

  validation: {
    index: [
      { name: "Carbonization cycle" },
      { name: "Incompletely carbonized material" }
    ]
  }
};

import type { Locale } from "@/content/company";

/** 选型指南页（/selection）的全部文案与数据。参照 2026-12 参考稿一比一实现。 */

export type L10n = Record<Locale, string>;

function bi(zh: string, en: string): L10n {
  return { zh, en, ja: en, ko: en, de: en, es: en };
}

/** 与语言无关的数值/单位。 */
function same(v: string): L10n {
  return { zh: v, en: v, ja: v, ko: v, de: v, es: v };
}

export const selectionGuideHero = {
  badge: bi("产品指南", "Product guide"),
  kicker: bi("Product Guide", "Product Guide"),
  title: bi("智能工厂 · 产品选型指南", "Smart factory · Product selection guide"),
  lead: bi(
    "快速匹配托盘输送、顶升移载、转弯提升等产品方案，按工况节拍与输送介质筛选，锁定产能解决方案。",
    "Quickly match pallet conveying, lift-transfer, curve and lifting solutions; filter by takt and medium to lock in a capacity plan.",
  ),
  pills: [
    { title: bi("快速定位", "Fast locate"), desc: bi("按行业与工况", "By industry and duty") },
    { title: bi("精准推荐", "Precise match"), desc: bi("匹配主流工况", "Fits mainstream duties") },
    { title: bi("方案可落地", "Actionable plan"), desc: bi("支持产线扩展", "Ready for expansion") },
  ],
  ctaWizard: bi("开始智能选型", "Start smart selection"),
  ctaManual: bi("查看选型手册", "View selection manual"),
  image: "/media/maglev-card.jpg",
  imageAlt: bi("磁悬浮托盘输送系统", "Magnetic levitation pallet system"),
};

export const selectionGuideStats = [
  { value: "28000m²", label: bi("园区建筑面积", "Campus floor area") },
  { value: "3000kg", label: bi("托盘系统承载", "Pallet system payload") },
  { value: "50+", label: bi("研发专利", "R&D patents") },
  { value: "150+", label: bi("现有员工", "Employees") },
] as const;

export const selectionGuideFlow = {
  title: bi("智能选型流程", "Smart selection flow"),
  more: bi("了解选型方法", "How selection works"),
  steps: [
    { num: "01", title: bi("选择应用场景", "Pick a scenario"), anchor: "#guide-scenes" },
    { num: "02", title: bi("配置关键参数", "Set key params"), anchor: "#guide-params" },
    { num: "03", title: bi("获取推荐方案", "Get recommendations"), anchor: "#guide-recommend" },
    { num: "04", title: bi("查看配置清单", "Check the list"), anchor: "#guide-files" },
    { num: "05", title: bi("咨询工程师", "Talk to an engineer"), anchor: "/contact" },
  ],
  icons: ["scene", "params", "recommend", "list", "engineer"] as const,
};

export type GuideScenario = {
  id: string;
  name: L10n;
  caption: L10n;
  lead: L10n;
  image: string;
  icon: "factory" | "battery" | "car" | "cpu" | "grid";
};

export const selectionGuideScenes: GuideScenario[] = [
  {
    id: "factory",
    name: bi("工厂物流", "Factory logistics"),
    caption: bi("工件装配输送", "Workpiece assembly transfer"),
    lead: bi(
      "托盘循环输送、多工位装配，覆盖工件从上线、装配到下线的全流程流转。",
      "Pallet-loop conveying across assembly stations, covering the full flow from loading to offloading.",
    ),
    image: "/media/wiz-scene-other.png",
    icon: "factory",
  },
  {
    id: "battery",
    name: bi("电池产线", "Battery lines"),
    caption: bi("电芯装配输送", "Cell assembly transfer"),
    lead: bi(
      "低粉尘、高洁净输送，满足电芯与模组装配的精密定位与轻柔转运要求。",
      "Low-dust, high-cleanliness conveying for precise locating and gentle transfer of cells and modules.",
    ),
    image: "/media/wiz-scene-battery.png",
    icon: "battery",
  },
  {
    id: "auto",
    name: bi("汽车制造", "Automotive"),
    caption: bi("车身部件输送", "Body and parts transfer"),
    lead: bi(
      "重载滚子链与顶置链输送，稳定承载车身与底盘大吨位工装的多工位流转。",
      "Heavy roller-chain and top-chain conveying for stable transfer of body and chassis fixtures.",
    ),
    image: "/media/wiz-scene-auto.png",
    icon: "car",
  },
  {
    id: "3c",
    name: bi("3C 电子", "3C electronics"),
    caption: bi("精密器件输送", "Precision device transfer"),
    lead: bi(
      "同步带与片基带轻柔输送，保证精密器件速度与位置一致，低粉尘无污染。",
      "Timing-belt and substrate-tape conveying for consistent speed and position of precision parts.",
    ),
    image: "/media/wiz-scene-electronics.png",
    icon: "cpu",
  },
  {
    id: "other",
    name: bi("其他行业", "Other industries"),
    caption: bi("更多输送应用", "More conveying duties"),
    lead: bi(
      "面向更多行业与特殊工况，提供可定制的输送解决方案，快速匹配产线需求。",
      "Customizable conveying solutions for more industries and special duties.",
    ),
    image: "/media/wiz-scene-energy.png",
    icon: "grid",
  },
];

export const selectionGuideParams = {
  title: bi("关键参数配置", "Key parameters"),
  lead: bi("按核心需求，系统智能匹配合适产品", "Tell us the core needs; the system matches products"),
  quick: bi("快速选型", "Quick selection"),
  quickBadge: bi("推荐", "Recommended"),
  advanced: bi("高级选型", "Advanced"),
  submit: bi("立即获取推荐方案", "Get recommendations now"),
  image: "/media/maglev-card.jpg",
  imageAlt: bi("输送系统 3D 组合示意", "Conveying system 3D assembly"),
  fields: [
    {
      id: "palletType",
      label: bi("托盘类型", "Pallet type"),
      icon: "pallet" as const,
      options: [
        bi("标准托盘", "Standard pallet"),
        bi("精密定位托盘", "Precision locating pallet"),
        bi("重载工装托盘", "Heavy-duty pallet"),
      ],
    },
    {
      id: "speed",
      label: bi("输送速度", "Conveying speed"),
      icon: "speed" as const,
      options: [bi("0.1–0.5 m/s", "0.1–0.5 m/s"), bi("0.5–1.0 m/s", "0.5–1.0 m/s"), bi("1.0–1.5 m/s", "1.0–1.5 m/s")],
    },
    {
      id: "load",
      label: bi("单托盘负载", "Payload per pallet"),
      icon: "load" as const,
      options: [bi("≤ 60 kg", "≤ 60 kg"), bi("60–300 kg", "60–300 kg"), bi("300–2500 kg", "300–2500 kg"), bi("≥ 2200 kg", "≥ 2200 kg")],
    },
    {
      id: "stations",
      label: bi("工位数量", "Number of stations"),
      icon: "station" as const,
      options: [bi("≤ 3 工位", "≤ 3 stations"), bi("4–8 工位", "4–8 stations"), bi("≥ 9 工位", "≥ 9 stations")],
    },
  ],
};

export type GuideCombo = {
  badge: L10n;
  tag: L10n;
  title: L10n;
  desc: L10n;
  specs: Array<{ value: L10n; label: L10n }>;
  image: string;
  imageAlt: L10n;
  href: string;
};

export const selectionGuideRecommend = {
  title: bi("推荐产品方案", "Recommended solutions"),
  lead: bi("基于您的配置，智能推荐以下产品组合", "Based on your setup, these combos fit best"),
  more: bi("查看全部产品", "View all products"),
  tabs: [
    bi("推荐组合方案", "Recommended combos"),
    bi("核心产品", "Core products"),
    bi("配套件", "Accessories"),
    bi("完整解决方案", "Full solutions"),
  ],
  viewDetail: bi("查看详情", "View details"),
  download: bi("下载资料", "Download"),
  compare: bi("加入对比", "Add to compare"),
};

export const selectionGuideCombos: Record<string, GuideCombo[]> = {
  factory: [
    {
      badge: bi("推荐方案 A", "Plan A"),
      tag: bi("托盘输送解决方案", "Pallet conveying solution"),
      title: bi("托盘输送系统（GS 系列）", "Pallet conveying system (GS series)"),
      desc: bi("高精度定位 · 模块化 · 灵活扩展 · 多工位循环", "Precision locating · modular · scalable · multi-station loop"),
      specs: [
        { value: same("60 kg"), label: bi("单托盘负载", "Payload per pallet") },
        { value: same("0.1–1.0 m/s"), label: bi("输送速度", "Conveying speed") },
        { value: same("≥ 3"), label: bi("工位数量", "Stations") },
        { value: bi("模块化", "Modular"), label: bi("生产扩展", "Expansion") },
      ],
      image: "/media/media-pallet.jpg",
      imageAlt: bi("托盘输送系统", "Pallet conveying system"),
      href: "/products/gs-roller",
    },
    {
      badge: bi("推荐方案 B", "Plan B"),
      tag: bi("重载输送解决方案", "Heavy-load solution"),
      title: bi("滚子链托盘输送（PS 系列）", "Roller-chain pallet conveying (PS series)"),
      desc: bi("重载滚子链 · 工装 2200–3000 kg · 适合重件工位", "Heavy roller chain · 2200–3000 kg fixtures · heavy stations"),
      specs: [
        { value: same("2200 kg"), label: bi("工装负载", "Fixture payload") },
        { value: same("3000 kg"), label: bi("分级上限", "Class ceiling") },
        { value: same("≥ 3"), label: bi("工位数量", "Stations") },
        { value: bi("重载", "Heavy-duty"), label: bi("产线等级", "Line class") },
      ],
      image: "/media/media-pallet.jpg",
      imageAlt: bi("滚子链托盘输送", "Roller-chain pallet conveying"),
      href: "/products/ps-roller-chain",
    },
  ],
  battery: [
    {
      badge: bi("推荐方案 A", "Plan A"),
      tag: bi("电芯输送解决方案", "Cell conveying solution"),
      title: bi("高速辊轮输送（GSQ 系列）", "High-speed roller conveying (GSQ series)"),
      desc: bi("包胶轮介质 · 低粉尘 · 适合电芯与电子产品", "Covered rollers · low dust · for cells and electronics"),
      specs: [
        { value: same("60 kg"), label: bi("单托盘负载", "Payload per pallet") },
        { value: same("90 m/min"), label: bi("最大线速", "Max line speed") },
        { value: same("±0.2 mm"), label: bi("定位精度", "Locating accuracy") },
        { value: bi("低粉尘", "Low dust"), label: bi("洁净等级", "Cleanliness") },
      ],
      image: "/media/strip-hs-roller.png",
      imageAlt: bi("高速辊轮输送", "High-speed roller conveying"),
      href: "/products/gs-roller",
    },
    {
      badge: bi("推荐方案 B", "Plan B"),
      tag: bi("同步带解决方案", "Timing-belt solution"),
      title: bi("同步带托盘输送（BS 系列）", "Timing-belt pallet conveying (BS series)"),
      desc: bi("速度一致 · 轻柔输送 · 适合精密器件", "Uniform speed · gentle transfer · precision parts"),
      specs: [
        { value: same("60 kg"), label: bi("单托盘负载", "Payload per pallet") },
        { value: same("0.1–1.0 m/s"), label: bi("输送速度", "Conveying speed") },
        { value: same("±0.15 mm"), label: bi("定位精度", "Locating accuracy") },
        { value: bi("轻柔", "Gentle"), label: bi("输送特性", "Transfer trait") },
      ],
      image: "/media/belt-photo.jpg",
      imageAlt: bi("同步带托盘输送", "Timing-belt pallet conveying"),
      href: "/products/bs-belt",
    },
  ],
  auto: [
    {
      badge: bi("推荐方案 A", "Plan A"),
      tag: bi("车身部件解决方案", "Body parts solution"),
      title: bi("滚子链托盘输送（PS 系列）", "Roller-chain pallet conveying (PS series)"),
      desc: bi("重载滚子链 · 手册工装负载 2200 kg · 车间级稳定", "Heavy roller chain · 2200 kg fixture class · shop-floor stable"),
      specs: [
        { value: same("2200 kg"), label: bi("工装负载", "Fixture payload") },
        { value: same("3000 kg"), label: bi("分级上限", "Class ceiling") },
        { value: same("≥ 3"), label: bi("工位数量", "Stations") },
        { value: bi("重载", "Heavy-duty"), label: bi("产线等级", "Line class") },
      ],
      image: "/media/media-pallet.jpg",
      imageAlt: bi("滚子链托盘输送", "Roller-chain pallet conveying"),
      href: "/products/ps-roller-chain",
    },
    {
      badge: bi("推荐方案 B", "Plan B"),
      tag: bi("顶置链解决方案", "Top-chain solution"),
      title: bi("顶置链托盘输送（FTC 系列）", "Top-chain pallet conveying (FTC series)"),
      desc: bi("顶置链 150 kg 级 · 节省地面空间 · 适合跨工位输送", "150 kg-class top chain · saves floor space · cross-station"),
      specs: [
        { value: same("150 kg"), label: bi("工装负载", "Fixture payload") },
        { value: same("0.1–1.0 m/s"), label: bi("输送速度", "Conveying speed") },
        { value: same("≥ 3"), label: bi("工位数量", "Stations") },
        { value: bi("顶置", "Overhead"), label: bi("布置方式", "Layout") },
      ],
      image: "/media/media-line.jpg",
      imageAlt: bi("顶置链托盘输送", "Top-chain pallet conveying"),
      href: "/products/ftc-chain",
    },
  ],
  "3c": [
    {
      badge: bi("推荐方案 A", "Plan A"),
      tag: bi("精密器件解决方案", "Precision device solution"),
      title: bi("同步带托盘输送（BS 系列）", "Timing-belt pallet conveying (BS series)"),
      desc: bi("带体内嵌抗拉层 · 强调速度与位置一致 · 低粉尘", "Embedded tension cords · speed and position consistency · low dust"),
      specs: [
        { value: same("60 kg"), label: bi("单托盘负载", "Payload per pallet") },
        { value: same("±0.15 mm"), label: bi("定位精度", "Locating accuracy") },
        { value: same("≥ 3"), label: bi("工位数量", "Stations") },
        { value: bi("低粉尘", "Low dust"), label: bi("洁净等级", "Cleanliness") },
      ],
      image: "/media/belt-photo.jpg",
      imageAlt: bi("同步带托盘输送", "Timing-belt pallet conveying"),
      href: "/products/bs-belt",
    },
    {
      badge: bi("推荐方案 B", "Plan B"),
      tag: bi("片基带解决方案", "Substrate-tape solution"),
      title: bi("片基带托盘输送（AS 系列）", "Substrate-tape pallet conveying (AS series)"),
      desc: bi("轻柔、表面易清洁 · 适合极片等精密器件", "Gentle, easy-clean surface · for electrodes and precision parts"),
      specs: [
        { value: same("250 kg"), label: bi("工装负载", "Fixture payload") },
        { value: same("0.1–1.0 m/s"), label: bi("输送速度", "Conveying speed") },
        { value: same("≥ 3"), label: bi("工位数量", "Stations") },
        { value: bi("轻柔", "Gentle"), label: bi("输送特性", "Transfer trait") },
      ],
      image: "/media/case-line.jpg",
      imageAlt: bi("片基带托盘输送", "Substrate-tape pallet conveying"),
      href: "/products/as-tape",
    },
  ],
  other: [
    {
      badge: bi("推荐方案 A", "Plan A"),
      tag: bi("通用输送解决方案", "General conveying solution"),
      title: bi("片基带托盘输送（AS 系列）", "Substrate-tape pallet conveying (AS series)"),
      desc: bi("手册综合选型示意中的片基带段 · 适用面广", "Substrate-tape section in the manual overview · wide applicability"),
      specs: [
        { value: same("250 kg"), label: bi("工装负载", "Fixture payload") },
        { value: same("0.1–1.0 m/s"), label: bi("输送速度", "Conveying speed") },
        { value: same("≥ 3"), label: bi("工位数量", "Stations") },
        { value: bi("通用", "General"), label: bi("应用范围", "Coverage") },
      ],
      image: "/media/case-line.jpg",
      imageAlt: bi("片基带托盘输送", "Substrate-tape pallet conveying"),
      href: "/products/as-tape",
    },
    {
      badge: bi("推荐方案 B", "Plan B"),
      tag: bi("托盘输送解决方案", "Pallet conveying solution"),
      title: bi("托盘输送系统（GS 系列）", "Pallet conveying system (GS series)"),
      desc: bi("高精度定位 · 模块化 · 灵活扩展 · 多工位循环", "Precision locating · modular · scalable · multi-station loop"),
      specs: [
        { value: same("60 kg"), label: bi("单托盘负载", "Payload per pallet") },
        { value: same("0.1–1.0 m/s"), label: bi("输送速度", "Conveying speed") },
        { value: same("≥ 3"), label: bi("工位数量", "Stations") },
        { value: bi("模块化", "Modular"), label: bi("生产扩展", "Expansion") },
      ],
      image: "/media/hero-pallet.jpg",
      imageAlt: bi("托盘输送系统", "Pallet conveying system"),
      href: "/products/gs-roller",
    },
  ],
};

/** 「核心产品 / 配套件 / 完整解决方案」三个标签页的固定方案列表。 */
export const selectionGuideTabLists: GuideCombo[][] = [
  [
    {
      badge: bi("核心产品", "Core product"),
      tag: bi("高速辊轮输送", "High-speed roller"),
      title: bi("GSQ 高速辊轮", "GSQ high-speed roller"),
      desc: bi("包胶轮介质 · 90 m/min · 适合电芯与电子产品", "Covered rollers · 90 m/min · for cells and electronics"),
      specs: [
        { value: same("60 kg"), label: bi("单托盘负载", "Payload per pallet") },
        { value: same("90 m/min"), label: bi("最大线速", "Max line speed") },
        { value: same("±0.2 mm"), label: bi("定位精度", "Locating accuracy") },
        { value: bi("低粉尘", "Low dust"), label: bi("洁净等级", "Cleanliness") },
      ],
      image: "/media/strip-hs-roller.png",
      imageAlt: bi("高速辊轮输送介质", "High-speed roller medium"),
      href: "/products/gs-roller",
    },
    {
      badge: bi("核心产品", "Core product"),
      tag: bi("同步带输送", "Timing belt"),
      title: bi("BS 同步带托盘输送", "BS timing-belt pallet conveying"),
      desc: bi("速度与位置一致 · 轻柔输送精密器件", "Speed and position consistency · gentle transfer"),
      specs: [
        { value: same("60 kg"), label: bi("单托盘负载", "Payload per pallet") },
        { value: same("±0.15 mm"), label: bi("定位精度", "Locating accuracy") },
        { value: same("≥ 3"), label: bi("工位数量", "Stations") },
        { value: bi("轻柔", "Gentle"), label: bi("输送特性", "Transfer trait") },
      ],
      image: "/media/belt-photo.jpg",
      imageAlt: bi("同步带托盘输送", "Timing-belt pallet conveying"),
      href: "/products/bs-belt",
    },
    {
      badge: bi("核心产品", "Core product"),
      tag: bi("重载滚子链", "Heavy roller chain"),
      title: bi("PS 滚子链托盘输送", "PS roller-chain pallet conveying"),
      desc: bi("重载滚子链 · 手册工装负载 2200 kg", "Heavy roller chain · 2200 kg fixture class"),
      specs: [
        { value: same("2200 kg"), label: bi("工装负载", "Fixture payload") },
        { value: same("3000 kg"), label: bi("分级上限", "Class ceiling") },
        { value: same("≥ 3"), label: bi("工位数量", "Stations") },
        { value: bi("重载", "Heavy-duty"), label: bi("产线等级", "Line class") },
      ],
      image: "/media/media-pallet.jpg",
      imageAlt: bi("滚子链托盘输送", "Roller-chain pallet conveying"),
      href: "/products/ps-roller-chain",
    },
  ],
  [
    {
      badge: bi("配套件", "Accessory"),
      tag: bi("转弯模块", "Curve modules"),
      title: bi("转弯单元（圆带 / 高速辊轮）", "Curve units (round-belt / roller)"),
      desc: bi("圆带 90°/180° 转弯 · 高速辊轮曲线单元", "Round-belt 90°/180° curves · roller curve units"),
      specs: [
        { value: same("90° / 180°"), label: bi("转弯角度", "Curve angle") },
        { value: same("≥ 1"), label: bi("模块数量", "Modules") },
        { value: bi("紧凑", "Compact"), label: bi("占地", "Footprint") },
        { value: bi("即装即用", "Plug-in"), label: bi("交付方式", "Delivery") },
      ],
      image: "/media/strip-roller.png",
      imageAlt: bi("转弯单元", "Curve units"),
      href: "/products/curves",
    },
    {
      badge: bi("配套件", "Accessory"),
      tag: bi("定位模块", "Locating modules"),
      title: bi("顶升横移与顶升定位", "Lift-transverse and positioning"),
      desc: bi("工位精确定位 · 顶升后横向移载", "Precise station locating · lift then transverse transfer"),
      specs: [
        { value: same("±0.1 mm"), label: bi("重复定位", "Repeatability") },
        { value: same("≥ 2"), label: bi("工位数量", "Stations") },
        { value: bi("模块化", "Modular"), label: bi("扩展方式", "Expansion") },
        { value: bi("气动 / 电动", "Pneumatic / electric"), label: bi("驱动方式", "Drive") },
      ],
      image: "/media/media-pallet.jpg",
      imageAlt: bi("顶升定位模块", "Lift-position modules"),
      href: "/products/lift-position",
    },
    {
      badge: bi("配套件", "Accessory"),
      tag: bi("支撑与控制", "Stands and control"),
      title: bi("支架与输送控制装置", "Stands and conveying controls"),
      desc: bi("支架系列稳定支撑 · 第 14 类输送控制", "Stable stands · category-14 conveying controls"),
      specs: [
        { value: same("13 / 14"), label: bi("手册类目", "Manual category") },
        { value: bi("全系列适配", "Fits all series"), label: bi("适配范围", "Compatibility") },
        { value: bi("即装即用", "Plug-in"), label: bi("交付方式", "Delivery") },
        { value: bi("支持定制", "Customizable"), label: bi("服务支持", "Support") },
      ],
      image: "/media/menu/stands.svg",
      imageAlt: bi("支架与控制装置", "Stands and controls"),
      href: "/products/stands",
    },
  ],
  [
    {
      badge: bi("完整解决方案", "Full solution"),
      tag: bi("新品推荐", "New product"),
      title: bi("磁悬浮输送系统", "Magnetic levitation conveying"),
      desc: bi("高精度 · 高速度 · 低维护，整线级智能输送方案", "Precision · speed · low upkeep — line-level smart conveying"),
      specs: [
        { value: bi("高精度", "High precision"), label: bi("定位能力", "Locating") },
        { value: bi("高速度", "High speed"), label: bi("节拍能力", "Takt") },
        { value: bi("低维护", "Low upkeep"), label: bi("运维成本", "Upkeep cost") },
        { value: bi("整线级", "Line-level"), label: bi("方案等级", "Plan level") },
      ],
      image: "/media/maglev-card.jpg",
      imageAlt: bi("磁悬浮输送系统", "Maglev conveying system"),
      href: "/products",
    },
  ],
];

export const selectionGuideTools = {
  title: bi("实用工具与服务", "Tools and services"),
  lead: bi("从选型、设计、实施到验收", "From selection, design, build-in to acceptance"),
  cards: [
    {
      icon: "sparkle" as const,
      title: bi("智能选型助手", "Smart selection assistant"),
      desc: bi("回答几点需求，推荐合适产品组合", "Answer a few questions; get a fitting combo"),
      href: "",
    },
    {
      icon: "compare" as const,
      title: bi("产品对比工具", "Product comparison"),
      desc: bi("关键参数并排，一目了然", "Key specs side by side at a glance"),
      href: "/products",
    },
    {
      icon: "config" as const,
      title: bi("方案配置器", "Solution configurator"),
      desc: bi("在线勾选配置，生成专属清单", "Pick options online; get a tailored list"),
      href: "/products",
    },
    {
      icon: "headset" as const,
      title: bi("联系工程师", "Talk to an engineer"),
      desc: bi("提交需求，工程师为您答疑", "Submit needs; an engineer will follow up"),
      href: "/contact",
    },
  ],
};

export const selectionGuideFiles = {
  title: bi("资料与支持", "Documents and support"),
  tabs: [bi("产品手册", "Brochures"), bi("技术文档", "Technical docs"), bi("3D 模型", "3D models"), bi("应用案例", "Case studies")],
  files: [
    { name: bi("产品画册", "Product brochure"), meta: bi("综合介绍 PDF", "Overview PDF"), size: "12.8 MB", href: "/products" },
    { name: bi("托盘输送系统选型手册", "Pallet system selection manual"), meta: bi("选型手册 PDF", "Selection manual PDF"), size: "3.6 MB", href: "/products/pallets" },
    { name: bi("GS 高速辊轮系列手册", "GS high-speed roller manual"), meta: bi("系列手册 PDF", "Series manual PDF"), size: "3.4 MB", href: "/products/gs-roller" },
    { name: bi("BS 同步带系列产品手册", "BS timing-belt series manual"), meta: bi("系列手册 PDF", "Series manual PDF"), size: "3.8 MB", href: "/products/bs-belt" },
    { name: bi("PS 滚子链系列产品手册", "PS roller-chain series manual"), meta: bi("系列手册 PDF", "Series manual PDF"), size: "3.4 MB", href: "/products/ps-roller-chain" },
  ],
  compare: {
    title: bi("方案对比", "Compare solutions"),
    lead: bi("多维度对比，快速决策", "Compare across dimensions; decide fast"),
    minis: [
      { code: "GS", name: bi("高速辊轮", "High-speed roller"), image: "/media/media-pallet.jpg", points: [bi("定位精准", "Precise locating"), bi("高线速", "High line speed")] },
      { code: "BS", name: bi("同步带", "Timing belt"), image: "/media/belt-photo.jpg", points: [bi("速度一致", "Uniform speed"), bi("轻柔输送", "Gentle transfer")] },
      { code: "PS", name: bi("滚子链", "Roller chain"), image: "/media/media-line.jpg", points: [bi("重载稳定", "Heavy-duty"), bi("大吨位", "High payload")] },
    ],
    cta: bi("开始方案对比", "Start comparing"),
    href: "/products",
  },
};

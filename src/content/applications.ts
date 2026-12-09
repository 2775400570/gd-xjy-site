import { expandCopy } from "@/content/productI18n";

// 行业应用数据。图片复用产品 strip 图，正式上线后替换为各行业现场照。
// icon 字段为字符串名称，组件内映射到 lucide-react 图标，避免数据层依赖 React。

const applicationSeed = [
  {
    slug: "automotive-parts",
    name: { zh: "汽车零配件", en: "Automotive parts" },
    caption: {
      zh: "车身、零部件智能输送",
      en: "Body and parts transfer",
      ja: "車体・部品の知能搬送",
      ko: "차체·부품 지능 이송",
      de: "Karosserie- und Teileförderung",
      es: "Transferencia de carrocería y piezas",
    },
    summary: {
      zh: "装配节拍下的托盘循环与重载滚子链。",
      en: "Pallet loops and heavy roller chain for assembly takt.",
    },
    related: ["ps2", "hs60", "wfts"],
    image: "/media/workshop.png",
    icon: "car",
    imageAlt: { zh: "汽车零配件产线托盘输送", en: "Automotive parts pallet line" },
  },
  {
    slug: "new-energy",
    name: { zh: "新能源", en: "New energy" },
    caption: {
      zh: "电芯 / 模组全流程输送",
      en: "Cell and module line transfer",
      ja: "セル／モジュール全工程搬送",
      ko: "셀·모듈 전공정 이송",
      de: "Zell- und Modul-Förderung",
      es: "Transferencia de celdas y módulos",
    },
    summary: {
      zh: "电池产线物流，覆盖电芯、模组与 PACK 的托盘输送。",
      en: "Battery-line logistics for cells, modules, and PACK pallets.",
    },
    related: ["gsq", "ftc40", "ps2", "as1"],
    image: "/media/hero-maglev.jpg",
    icon: "battery",
    imageAlt: { zh: "新能源电池产线同步带输送", en: "New energy battery timing-belt line" },
  },
  {
    slug: "automation",
    name: { zh: "自动化设备", en: "Automation equipment" },
    caption: {
      zh: "产线集成与柔性输送",
      en: "Line integration and flexible transfer",
      ja: "ライン統合と柔軟搬送",
      ko: "라인 통합과 유연 이송",
      de: "Linienintegration und flexibler Transfer",
      es: "Integración de línea y transferencia flexible",
    },
    summary: {
      zh: "模块化顶升、转弯、定位，缩短产线设计时间。",
      en: "Modular lift, curve, and positioning units that shorten line design.",
    },
    related: ["hs60", "dw30", "zt60", "yzw90"],
    image: "/media/product-highspeed.jpg",
    icon: "cog",
    imageAlt: { zh: "自动化设备高速辊轮模块", en: "Automation high-speed roller module" },
  },
  {
    slug: "electronics-3c",
    name: { zh: "3C 电子", en: "3C electronics" },
    caption: {
      zh: "精密装配与物流输送",
      en: "Precision assembly and logistics",
      ja: "精密組立と物流搬送",
      ko: "정밀 조립과 물류 이송",
      de: "Präzisionsmontage und Logistik",
      es: "Montaje de precisión y logística",
    },
    summary: {
      zh: "低粉尘、高精度辊轮与同步带，适合精密工件。",
      en: "Low-dust, precise roller and timing-belt lines for delicate parts.",
    },
    related: ["gsq", "bs2", "tpg"],
    image: "/media/media-pallet.jpg",
    icon: "cpu",
    imageAlt: { zh: "3C 电子精密滚筒输送", en: "3C electronics precision roller line" },
  },
];

export const applications = applicationSeed.map((item) => ({
  ...item,
  icon: item.icon as "car" | "battery" | "cog" | "cpu",
  name: expandCopy(item.name.zh, item.name.en),
  summary: expandCopy(item.summary.zh, item.summary.en),
  imageAlt: expandCopy(item.imageAlt.zh, item.imageAlt.en),
}));

export function findApplication(slug: string) {
  return applications.find((item) => item.slug === slug);
}

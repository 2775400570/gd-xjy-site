import { expandCopy, expandMultiline } from "@/content/productI18n";

/** 首页产品体系折叠条。照片裁自公司介绍核心产品页与选型手册车间照。 */
const productStripSeed = [
  {
    href: "/products",
    image: "/media/hero-maglev.jpg",
    title: { zh: "磁悬浮输送系统", en: "Magnetic levitation system" },
    rail: { zh: "磁悬浮\n输送系统", en: "Maglev\ntransfer" },
    tagline: { zh: "高精度 · 高速度 · 低维护", en: "Precision · speed · low upkeep" },
    alt: { zh: "磁悬浮托盘输送线近景", en: "Magnetic levitation pallet line" },
  },
  {
    href: "/products/gs-roller",
    image: "/media/strip-hs-roller.png",
    title: { zh: "高速辊轮输送系统", en: "High-speed roller system" },
    rail: { zh: "高速辊轮\n输送系统", en: "High-speed\nroller" },
    tagline: { zh: "90 m/min · 60 kg · ±0.2 mm", en: "90 m/min · 60 kg · ±0.2 mm" },
    alt: { zh: "高速辊轮输送模块", en: "High-speed roller module" },
  },
  {
    href: "/products/pallets",
    image: "/media/strip-pallet.png",
    title: { zh: "托盘输送系统", en: "Pallet transfer system" },
    rail: { zh: "托盘\n输送系统", en: "Pallet\ntransfer" },
    tagline: { zh: "工位定位 · 介质可打滑", en: "Station locate · slip under pallet" },
    alt: { zh: "车间托盘输送线", en: "Shop-floor pallet line" },
  },
  {
    href: "/products/ftc-chain",
    image: "/media/strip-ftc.png",
    title: { zh: "顶置链输送系统", en: "Top-chain transfer system" },
    rail: { zh: "顶置链\n输送系统", en: "Top chain\ntransfer" },
    tagline: { zh: "低粉尘 · 洁净输送", en: "Low dust · clean transfer" },
    alt: { zh: "顶置链线体", en: "Top-mounted chain line" },
  },
  {
    href: "/products/ps-roller-chain",
    image: "/media/strip-roller.png",
    title: { zh: "滚筒输送系统", en: "Roller conveyor system" },
    rail: { zh: "滚筒\n输送系统", en: "Roller\nconveyor" },
    tagline: { zh: "重载 · 工装 2200–3000 kg", en: "Heavy duty · 2200–3000 kg fixture" },
    alt: { zh: "滚筒输送线", en: "Roller conveyor line" },
  },
  {
    href: "/products/as-tape",
    image: "/media/strip-tape.png",
    title: { zh: "片基带输送系统", en: "Substrate-tape system" },
    rail: { zh: "片基带\n输送系统", en: "Tape\nconveyor" },
    tagline: { zh: "轻柔 · 表面易清洁", en: "Gentle · easy to wipe" },
    alt: { zh: "片基带输送线", en: "Substrate-tape conveyor" },
  },
  {
    href: "/products/bs-belt",
    image: "/media/strip-belt.png",
    title: { zh: "同步带输送系统", en: "Timing-belt transfer system" },
    rail: { zh: "同步带\n输送系统", en: "Timing belt\ntransfer" },
    tagline: { zh: "速度一致 · 精定位", en: "Even speed · positioning" },
    alt: { zh: "同步带循环线", en: "Timing-belt loop" },
  },
] as const;

export const productStrip = productStripSeed.map((item) => ({
  ...item,
  title: expandCopy(item.title.zh, item.title.en),
  rail: expandMultiline(item.rail.zh, item.rail.en),
  tagline: expandCopy(item.tagline.zh, item.tagline.en),
  alt: expandCopy(item.alt.zh, item.alt.en),
}));

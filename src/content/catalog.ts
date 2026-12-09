import type { Locale } from "@/content/company";
import { expandCopy } from "@/content/productI18n";

export type MediaCode = "GS" | "BS" | "AS" | "FTC" | "PS";

export type Localized = Partial<Record<Locale, string>> & { zh: string; en: string };

function fill(value: { zh: string; en: string }): Localized {
  return expandCopy(value.zh, value.en);
}

export type Category = {
  id: string;
  number: string;
  name: Localized;
};

export type Series = {
  id: string;
  code: string;
  categoryId: string;
  name: Localized;
  summary: Localized;
  brochure?: {
    speed?: string;
    payload?: string;
    accuracy?: string;
    sourceNote: Localized;
  };
  /** 手册工装负载上限，单位 kg。与宣传册单托盘负载不是同一列。 */
  selectionLoadKg?: number;
  media: MediaCode[];
  image: string;
  imageAlt: Localized;
  manualPage?: number;
};

const categorySeed: Category[] = [
  { id: "pallets", number: "01", name: { zh: "托盘", en: "Pallets" } },
  { id: "gs-roller", number: "02", name: { zh: "高速辊轮输送机", en: "High-speed roller conveyors" } },
  { id: "bs-belt", number: "03", name: { zh: "同步带托盘输送机", en: "Timing-belt pallet conveyors" } },
  { id: "as-tape", number: "04", name: { zh: "片基带托盘输送机", en: "Substrate-tape pallet conveyors" } },
  { id: "ftc-chain", number: "05", name: { zh: "顶置链托盘输送机", en: "Top-mounted chain conveyors" } },
  { id: "ps-roller-chain", number: "06", name: { zh: "滚子链托盘输送机", en: "Roller-chain pallet conveyors" } },
  { id: "curves", number: "07", name: { zh: "转弯单元", en: "Curve units" } },
  { id: "lift-transverse", number: "08", name: { zh: "顶升横移", en: "Lift and transverse units" } },
  { id: "lift-position", number: "09", name: { zh: "顶升定位", en: "Lift and positioning units" } },
  { id: "rotate", number: "10", name: { zh: "旋转", en: "Rotate units" } },
  { id: "elevators", number: "11", name: { zh: "提升机", en: "Elevators" } },
  { id: "conveyors", number: "12", name: { zh: "输送机", en: "Conveyors" } },
  { id: "stands", number: "13", name: { zh: "支架", en: "Support stands" } },
  { id: "controls", number: "14", name: { zh: "输送控制装置", en: "Conveying control devices" } },
];

export const categories: Category[] = categorySeed.map((item) => ({
  ...item,
  name: fill(item.name),
}));

const brochureNote: Localized = {
  zh: "参数来自 2026 年公司介绍核心产品页，单位按原文保留。",
  en: "Figures from the 2026 company profile core-product pages.",
};

const selectionNote: Localized = {
  zh: "工装负载来自选型手册分级表，含工装与治具。",
  en: "Fixture load from the selection manual, including tooling.",
};

const seriesSeed: Series[] = [
  {
    id: "tpg",
    code: "TPG",
    categoryId: "pallets",
    name: { zh: "TPG 托盘", en: "TPG pallet" },
    summary: { zh: "工装托盘，侧边或底部可装金属感应片。", en: "Workpiece pallet with metal sensing plates." },
    image: "/media/hero-line.png",
    imageAlt: { zh: "产线托盘与工装", en: "Pallets on a production line" },
    media: ["GS", "BS", "AS", "FTC", "PS"],
  },
  {
    id: "tpa",
    code: "TPA",
    categoryId: "pallets",
    name: { zh: "TPA 托盘", en: "TPA pallet" },
    summary: { zh: "托盘系列，材料与摩擦条需与输送介质匹配。", en: "Pallet series; match material to the conveying medium." },
    image: "/media/hero-line.png",
    imageAlt: { zh: "托盘工装特写", en: "Close-up of pallet tooling" },
    media: ["GS", "BS", "AS", "FTC", "PS"],
  },
  {
    id: "gsq",
    code: "GSQ",
    categoryId: "gs-roller",
    name: { zh: "GSQ 高速辊轮", en: "GSQ high-speed roller" },
    summary: { zh: "包胶轮介质，适合电芯与电子产品。", en: "Covered rollers for cells and electronics." },
    brochure: { speed: "90 m/min", payload: "25 kg / 60 kg", accuracy: "±0.2 mm", sourceNote: brochureNote },
    selectionLoadKg: 60,
    media: ["GS"],
    image: "/media/media-guide.png",
    imageAlt: { zh: "高速辊轮输送介质", en: "High-speed roller conveying medium" },
  },
  {
    id: "gsz",
    code: "GSZ",
    categoryId: "gs-roller",
    name: { zh: "GSZ 高速辊轮", en: "GSZ high-speed roller" },
    summary: { zh: "高速辊轮系列变体。", en: "Variant in the high-speed roller family." },
    selectionLoadKg: 60,
    media: ["GS"],
    image: "/media/media-guide.png",
    imageAlt: { zh: "高速辊轮模块", en: "High-speed roller module" },
  },
  {
    id: "gsc",
    code: "GSC",
    categoryId: "gs-roller",
    name: { zh: "GSC 高速辊轮", en: "GSC high-speed roller" },
    summary: { zh: "高速辊轮系列变体。", en: "Variant in the high-speed roller family." },
    selectionLoadKg: 60,
    media: ["GS"],
    image: "/media/media-guide.png",
    imageAlt: { zh: "高速辊轮线体", en: "High-speed roller line" },
  },
  {
    id: "bs2",
    code: "BS2",
    categoryId: "bs-belt",
    name: { zh: "BS2 同步带输送机", en: "BS2 timing-belt conveyor" },
    summary: { zh: "带体内嵌抗拉层，强调速度与位置一致。", en: "Belt with tensile layer for consistent speed and position." },
    brochure: { speed: "21 m/min", payload: "20 kg", accuracy: "60 kg/m accumulation", sourceNote: brochureNote },
    selectionLoadKg: 60,
    media: ["BS"],
    image: "/media/media-guide.png",
    imageAlt: { zh: "同步带输送机", en: "Timing-belt conveyor" },
  },
  {
    id: "bs2m",
    code: "BS2/M",
    categoryId: "bs-belt",
    name: { zh: "BS2/M 同步带输送机", en: "BS2/M timing-belt conveyor" },
    summary: { zh: "手册综合选型示意中的同步带段。", en: "Timing-belt section shown in the selection overview." },
    selectionLoadKg: 60,
    media: ["BS"],
    image: "/media/layout.png",
    imageAlt: { zh: "同步带与托盘组合", en: "Timing belt with pallets" },
  },
  {
    id: "as1",
    code: "AS1",
    categoryId: "as-tape",
    name: { zh: "AS1 片基带输送机", en: "AS1 substrate-tape conveyor" },
    summary: { zh: "轻柔、表面易清洁，适合极片。", en: "Gentle, easy to wipe, suited to electrode foils." },
    brochure: { speed: "21 m/min", payload: "50 kg 以下", accuracy: "250 kg accumulation", sourceNote: brochureNote },
    selectionLoadKg: 250,
    media: ["AS"],
    image: "/media/media-guide.png",
    imageAlt: { zh: "片基带输送介质", en: "Substrate-tape conveying medium" },
  },
  {
    id: "ftc40",
    code: "FTC40",
    categoryId: "ftc-chain",
    name: { zh: "FTC40 顶置链输送机", en: "FTC40 top-mounted chain conveyor" },
    summary: {
      zh: "宣传册写粉尘释放量较传统线降低 80% 以上，洁净度万级以上。",
      en: "Brochure: dust release down more than 80% vs conventional lines; class 10,000 cleanliness.",
    },
    brochure: { speed: "21 m/min", payload: "25 kg pallet / 200 kg accumulation", sourceNote: brochureNote },
    selectionLoadKg: 150,
    media: ["FTC"],
    image: "/media/media-guide.png",
    imageAlt: { zh: "顶置链输送介质", en: "Top-mounted chain medium" },
  },
  {
    id: "ps2",
    code: "PS2",
    categoryId: "ps-roller-chain",
    name: { zh: "PS2 滚子链输送机", en: "PS2 roller-chain conveyor" },
    summary: { zh: "重载滚子链，手册工装负载 2200 kg。", en: "Heavy roller chain; 2200 kg fixture class in the manual." },
    brochure: { speed: "21 m/min", payload: "2200 kg accumulation (section)", sourceNote: brochureNote },
    selectionLoadKg: 2200,
    media: ["PS"],
    image: "/media/media-guide.png",
    imageAlt: { zh: "滚子链输送介质", en: "Roller-chain conveying medium" },
  },
  {
    id: "ps2u",
    code: "PS2U",
    categoryId: "ps-roller-chain",
    name: { zh: "PS2U 滚子链", en: "PS2U roller chain" },
    summary: { zh: "PS2 系列变体。", en: "PS2 family variant." },
    selectionLoadKg: 2200,
    media: ["PS"],
    image: "/media/media-guide.png",
    imageAlt: { zh: "滚子链模块", en: "Roller-chain module" },
  },
  {
    id: "ps2l",
    code: "PS2L",
    categoryId: "ps-roller-chain",
    name: { zh: "PS2L 滚子链", en: "PS2L roller chain" },
    summary: { zh: "PS2 系列变体。", en: "PS2 family variant." },
    selectionLoadKg: 2200,
    media: ["PS"],
    image: "/media/media-guide.png",
    imageAlt: { zh: "滚子链模块", en: "Roller-chain module" },
  },
  {
    id: "ps2h",
    code: "PS2H",
    categoryId: "ps-roller-chain",
    name: { zh: "PS2H 滚子链", en: "PS2H roller chain" },
    summary: { zh: "PS2 系列变体。", en: "PS2 family variant." },
    selectionLoadKg: 2200,
    media: ["PS"],
    image: "/media/media-guide.png",
    imageAlt: { zh: "滚子链模块", en: "Roller-chain module" },
  },
  {
    id: "ps3",
    code: "PS3",
    categoryId: "ps-roller-chain",
    name: { zh: "PS3 滚子链输送机", en: "PS3 roller-chain conveyor" },
    summary: { zh: "手册工装负载分级 3000 kg。", en: "3000 kg fixture class in the selection manual." },
    selectionLoadKg: 3000,
    media: ["PS"],
    image: "/media/media-guide.png",
    imageAlt: { zh: "重载滚子链", en: "Heavy-duty roller chain" },
  },
  {
    id: "yzw90",
    code: "YZW90",
    categoryId: "curves",
    name: { zh: "YZW90 圆带转弯", en: "YZW90 round-belt curve" },
    summary: { zh: "圆皮带 90° 转弯。", en: "90° round-belt curve." },
    media: ["BS", "GS"],
    image: "/media/layout.png",
    imageAlt: { zh: "圆带转弯单元", en: "Round-belt curve unit" },
  },
  {
    id: "yzw180",
    code: "YZW180",
    categoryId: "curves",
    name: { zh: "YZW180 圆带转弯", en: "YZW180 round-belt curve" },
    summary: { zh: "圆皮带 180° 转弯。", en: "180° round-belt curve." },
    media: ["BS", "GS"],
    image: "/media/layout.png",
    imageAlt: { zh: "圆带转弯", en: "Round-belt curve" },
  },
  {
    id: "qzw90",
    code: "QZW90",
    categoryId: "curves",
    name: { zh: "QZW90 转弯", en: "QZW90 curve" },
    summary: { zh: "转弯单元。", en: "Curve unit." },
    media: ["GS"],
    image: "/media/layout.png",
    imageAlt: { zh: "转弯单元", en: "Curve unit" },
  },
  {
    id: "yfzw90",
    code: "YFZW90",
    categoryId: "curves",
    name: { zh: "YFZW90 转弯", en: "YFZW90 curve" },
    summary: { zh: "转弯单元。", en: "Curve unit." },
    media: ["GS"],
    image: "/media/layout.png",
    imageAlt: { zh: "转弯单元", en: "Curve unit" },
  },
  {
    id: "gzw90",
    code: "GZW90",
    categoryId: "curves",
    name: { zh: "GZW90 高速辊轮转弯", en: "GZW90 high-speed roller curve" },
    summary: { zh: "高速辊轮曲线单元。", en: "High-speed roller curve." },
    media: ["GS"],
    image: "/media/layout.png",
    imageAlt: { zh: "高速辊轮转弯", en: "High-speed roller curve" },
  },
  {
    id: "hs30",
    code: "HS30",
    categoryId: "lift-transverse",
    name: { zh: "HS30 顶升横移", en: "HS30 lift and transverse" },
    summary: { zh: "顶升后横向移载。", en: "Lift then transfer sideways." },
    media: ["GS", "BS", "AS"],
    image: "/media/layout.png",
    imageAlt: { zh: "顶升横移单元", en: "Lift and transverse unit" },
  },
  {
    id: "hs60",
    code: "HS60",
    categoryId: "lift-transverse",
    name: { zh: "HS60 顶升横移", en: "HS60 lift and transverse" },
    summary: { zh: "手册综合示意中的顶升横移工位。", en: "Lift-and-transverse station in the overview drawing." },
    media: ["GS", "BS", "AS"],
    image: "/media/layout.png",
    imageAlt: { zh: "HS60 顶升横移", en: "HS60 lift and transverse" },
  },
  {
    id: "hs200",
    code: "HS200",
    categoryId: "lift-transverse",
    name: { zh: "HS200 顶升横移", en: "HS200 lift and transverse" },
    summary: { zh: "更大规格顶升横移。", en: "Larger lift-and-transverse unit." },
    media: ["PS"],
    image: "/media/layout.png",
    imageAlt: { zh: "HS200 顶升横移", en: "HS200 lift and transverse" },
  },
  {
    id: "dw30",
    code: "DW30",
    categoryId: "lift-position",
    name: { zh: "DW30 顶升定位", en: "DW30 lift and positioning" },
    summary: { zh: "工位精确定位。", en: "Station positioning." },
    media: ["GS", "BS"],
    image: "/media/layout.png",
    imageAlt: { zh: "顶升定位单元", en: "Lift and positioning unit" },
  },
  {
    id: "dw60",
    code: "DW60",
    categoryId: "lift-position",
    name: { zh: "DW60 顶升定位", en: "DW60 lift and positioning" },
    summary: { zh: "更大规格顶升定位。", en: "Larger lift-and-positioning unit." },
    media: ["BS", "AS"],
    image: "/media/layout.png",
    imageAlt: { zh: "DW60 顶升定位", en: "DW60 lift and positioning" },
  },
  {
    id: "zt60",
    code: "ZT60",
    categoryId: "rotate",
    name: { zh: "ZT60 转台", en: "ZT60 rotate unit" },
    summary: { zh: "托盘旋转。", en: "Pallet rotation." },
    media: ["GS", "BS"],
    image: "/media/layout.png",
    imageAlt: { zh: "旋转单元", en: "Rotate unit" },
  },
  {
    id: "zt200",
    code: "ZT200",
    categoryId: "rotate",
    name: { zh: "ZT200 转台", en: "ZT200 rotate unit" },
    summary: { zh: "更大规格转台。", en: "Larger rotate unit." },
    media: ["PS"],
    image: "/media/layout.png",
    imageAlt: { zh: "ZT200 转台", en: "ZT200 rotate unit" },
  },
  {
    id: "wfts",
    code: "WFTS",
    categoryId: "elevators",
    name: { zh: "WFTS 提升机", en: "WFTS elevator" },
    summary: { zh: "低空 / 高空连续或往复提升，系列页待补手册尺寸。", en: "Low- or high-level continuous or reciprocating lift." },
    media: ["GS", "BS", "PS"],
    image: "/media/hero-line.png",
    imageAlt: { zh: "提升机与线体", en: "Elevator with conveyor" },
  },
  {
    id: "glq",
    code: "GLQ",
    categoryId: "conveyors",
    name: { zh: "GLQ 输送机", en: "GLQ conveyor" },
    summary: { zh: "手册第 12 类输送机。", en: "Category 12 conveyor in the manual." },
    media: ["GS"],
    image: "/media/hero-line.png",
    imageAlt: { zh: "输送机线体", en: "Conveyor line" },
  },
  {
    id: "zt1",
    code: "ZT1",
    categoryId: "stands",
    name: { zh: "ZT1 支架", en: "ZT1 support stand" },
    summary: { zh: "与旋转系列 ZT 前缀不同，此处为支架。", en: "Support stand; not the ZT rotate family." },
    media: ["GS", "BS", "AS", "FTC", "PS"],
    image: "/media/catalog-index.png",
    imageAlt: { zh: "线体支架", en: "Support stand" },
  },
  {
    id: "zt2",
    code: "ZT2",
    categoryId: "stands",
    name: { zh: "ZT2 支架", en: "ZT2 support stand" },
    summary: { zh: "支架系列。", en: "Support-stand family." },
    media: ["GS", "BS", "AS", "FTC", "PS"],
    image: "/media/catalog-index.png",
    imageAlt: { zh: "线体支架", en: "Support stand" },
  },
  {
    id: "zt3",
    code: "ZT3",
    categoryId: "stands",
    name: { zh: "ZT3 支架", en: "ZT3 support stand" },
    summary: { zh: "支架系列。", en: "Support-stand family." },
    media: ["GS", "BS", "AS", "FTC", "PS"],
    image: "/media/catalog-index.png",
    imageAlt: { zh: "线体支架", en: "Support stand" },
  },
  {
    id: "zt4",
    code: "ZT4",
    categoryId: "stands",
    name: { zh: "ZT4 支架", en: "ZT4 support stand" },
    summary: { zh: "支架系列。", en: "Support-stand family." },
    media: ["GS", "BS", "AS", "FTC", "PS"],
    image: "/media/catalog-index.png",
    imageAlt: { zh: "线体支架", en: "Support stand" },
  },
  {
    id: "controls",
    code: "CTRL",
    categoryId: "controls",
    name: { zh: "输送控制装置", en: "Conveying control devices" },
    summary: { zh: "手册第 14 类，条目录入中。", en: "Category 14; item list still being transcribed." },
    media: ["GS", "BS", "AS", "FTC", "PS"],
    image: "/media/catalog-index.png",
    imageAlt: { zh: "输送控制装置", en: "Conveying control devices" },
  },
];

export const series: Series[] = seriesSeed.map((item) => ({
  ...item,
  name: fill(item.name),
  summary: fill(item.summary),
  imageAlt: fill(item.imageAlt),
  brochure: item.brochure
    ? { ...item.brochure, sourceNote: fill(item.brochure.sourceNote) }
    : undefined,
}));

export const mediaTypes: Array<{
  code: MediaCode;
  name: Localized;
  loadKg: number;
  note: Localized;
}> = [
  { code: "GS", name: { zh: "高速辊轮", en: "High-speed roller" }, loadKg: 60, note: selectionNote },
  { code: "BS", name: { zh: "同步带", en: "Timing belt" }, loadKg: 60, note: selectionNote },
  { code: "AS", name: { zh: "片基带", en: "Substrate tape" }, loadKg: 250, note: selectionNote },
  { code: "FTC", name: { zh: "顶置链 FTC40", en: "Top chain FTC40" }, loadKg: 150, note: selectionNote },
  { code: "PS", name: { zh: "滚子链 PS2", en: "Roller chain PS2" }, loadKg: 2200, note: selectionNote },
].map((item) => ({
  ...item,
  code: item.code as MediaCode,
  name: fill(item.name),
  note: fill(item.note),
}));

export function seriesByCategory(categoryId: string) {
  return series.filter((item) => item.categoryId === categoryId);
}

export function findCategory(id: string) {
  return categories.find((item) => item.id === id);
}

export function findSeries(categoryId: string, seriesId: string) {
  return series.find((item) => item.categoryId === categoryId && item.id === seriesId);
}

export function searchCatalog(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return series;
  return series.filter((item) =>
    [item.code, item.id, ...Object.values(item.name), ...Object.values(item.summary)]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
}

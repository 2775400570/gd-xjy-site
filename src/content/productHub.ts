import { applications } from "@/content/applications";
import { categories, series, type Series } from "@/content/catalog";
import type { Locale } from "@/content/company";

/** 产品中心 Tab，对应效果图分组，系列数按选型手册实有条目统计。 */

export type HubTabId = "all" | "lines" | "pallets" | "locate" | "lift" | "control" | "kit";

export const hubTabs: {
  id: HubTabId;
  categoryIds: readonly string[] | null;
  title: Record<Locale, string>;
}[] = [
  {
    id: "all",
    categoryIds: null,
    title: {
      zh: "全部产品",
      en: "All products",
      ja: "全製品",
      ko: "전체 제품",
      de: "Alle Produkte",
      es: "Todos los productos",
    },
  },
  {
    id: "lines",
    categoryIds: ["pallets", "gs-roller", "bs-belt", "as-tape", "ftc-chain", "ps-roller-chain", "conveyors"],
    title: {
      zh: "输送系统",
      en: "Transfer systems",
      ja: "搬送システム",
      ko: "이송 시스템",
      de: "Fördersysteme",
      es: "Sistemas de transferencia",
    },
  },
  {
    id: "pallets",
    categoryIds: ["pallets"],
    title: {
      zh: "托盘系统",
      en: "Pallet systems",
      ja: "パレットシステム",
      ko: "팔레트 시스템",
      de: "Palettensysteme",
      es: "Sistemas de palets",
    },
  },
  {
    id: "locate",
    categoryIds: ["lift-transverse", "lift-position", "curves"],
    title: {
      zh: "定位与转运",
      en: "Locate and transfer",
      ja: "位置決めと移載",
      ko: "위치 결정과 이재",
      de: "Positionieren und umsetzen",
      es: "Posicionado y transferencia",
    },
  },
  {
    id: "lift",
    categoryIds: ["elevators", "rotate"],
    title: {
      zh: "提升与旋转",
      en: "Lift and rotate",
      ja: "昇降と回転",
      ko: "리프트와 회전",
      de: "Heben und drehen",
      es: "Elevación y giro",
    },
  },
  {
    id: "control",
    categoryIds: ["controls"],
    title: {
      zh: "控制与软件",
      en: "Controls and software",
      ja: "制御とソフトウェア",
      ko: "제어와 소프트웨어",
      de: "Steuerung und Software",
      es: "Control y software",
    },
  },
  {
    id: "kit",
    categoryIds: ["stands"],
    title: {
      zh: "配套设备",
      en: "Accessories",
      ja: "周辺機器",
      ko: "주변 설비",
      de: "Zubehör",
      es: "Accesorios",
    },
  },
];

export const hubThumbs: Record<string, string> = {
  pallets: "/media/menu/pallet.svg",
  "gs-roller": "/media/menu/roller.svg",
  "bs-belt": "/media/menu/belt.svg",
  "as-tape": "/media/menu/tape.svg",
  "ftc-chain": "/media/menu/chain.svg",
  "ps-roller-chain": "/media/menu/roller-chain.svg",
  curves: "/media/menu/curve.svg",
  "lift-transverse": "/media/menu/lift.svg",
  "lift-position": "/media/menu/lift.svg",
  rotate: "/media/menu/rotate.svg",
  elevators: "/media/menu/lift.svg",
  conveyors: "/media/menu/belt.svg",
  stands: "/media/menu/stands.svg",
  controls: "/media/menu/controls.svg",
};

export type HubTag = "hot" | "new" | "fast" | "heavy" | "precise" | "modular";

export const hubTagLabels: Record<HubTag, Record<Locale, string>> = {
  hot: { zh: "热门", en: "Popular", ja: "人気", ko: "인기", de: "Beliebt", es: "Popular" },
  new: { zh: "新品", en: "New", ja: "新製品", ko: "신제품", de: "Neu", es: "Nuevo" },
  fast: { zh: "高速", en: "High speed", ja: "高速", ko: "고속", de: "Schnell", es: "Alta velocidad" },
  heavy: { zh: "重载", en: "Heavy duty", ja: "重負荷", ko: "중하중", de: "Schwerlast", es: "Carga pesada" },
  precise: { zh: "精密", en: "Precise", ja: "精密", ko: "정밀", de: "Präzise", es: "Precisión" },
  modular: { zh: "模块化", en: "Modular", ja: "モジュール", ko: "모듈형", de: "Modular", es: "Modular" },
};

const hotIds = new Set(["gsq", "bs2", "ps2", "tpg"]);
const newIds = new Set(["ftc40", "as1"]);

export function hubThumb(item: Series) {
  return hubThumbs[item.categoryId] ?? "/media/menu/belt.svg";
}

export function parseSpeed(item: Series): number | null {
  const raw = item.brochure?.speed;
  if (!raw) return null;
  const match = raw.match(/([\d.]+)\s*m\s*\/\s*min/i);
  return match ? Number(match[1]) : null;
}

export function hubTagsFor(item: Series): HubTag[] {
  const tags: HubTag[] = ["modular"];
  if (hotIds.has(item.id)) tags.push("hot");
  if (newIds.has(item.id)) tags.push("new");
  const speed = parseSpeed(item);
  if (speed !== null && speed >= 60) tags.push("fast");
  if (item.categoryId === "gs-roller") tags.push("fast");
  if ((item.selectionLoadKg ?? 0) >= 1500) tags.push("heavy");
  if (item.brochure?.accuracy?.includes("±")) tags.push("precise");
  return [...new Set(tags)];
}

export function hubBadge(item: Series): "new" | "hot" | null {
  if (newIds.has(item.id)) return "new";
  if (hotIds.has(item.id)) return "hot";
  return null;
}

export function tabCount(id: HubTabId) {
  const tab = hubTabs.find((entry) => entry.id === id);
  if (!tab || !tab.categoryIds) return series.length;
  return series.filter((item) => tab.categoryIds!.includes(item.categoryId)).length;
}

export function categoryCount(categoryId: string) {
  return series.filter((item) => item.categoryId === categoryId).length;
}

export const hubIndustries = applications.map((item) => ({
  slug: item.slug,
  name: item.name,
  related: item.related,
}));

export const hubStats = {
  series: categories.length,
  models: series.length,
  industries: applications.length,
  loadKg: 3000,
};

export const PAGE_SIZE = 6;
export const COMPARE_MAX = 4;

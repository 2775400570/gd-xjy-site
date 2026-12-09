import { categories, type Localized } from "@/content/catalog";
import type { Locale } from "@/content/company";

/** 产品中心下拉：左侧分组对应选型手册 01–14 类。 */

export type MenuTile = {
  href: string;
  number: string;
  name: Localized;
  image: string;
};

export type MenuGroup = {
  id: string;
  href: string;
  icon: "line" | "pallet" | "locate" | "lift" | "control" | "kit" | "grid" | "curve";
  title: Record<Locale, string>;
  lead: Record<Locale, string>;
  tiles: MenuTile[];
};

function cat(id: string, image: string): MenuTile {
  const item = categories.find((entry) => entry.id === id);
  if (!item) {
    return {
      href: "/products",
      number: "00",
      name: { zh: id, en: id, ja: id, ko: id, de: id, es: id },
      image,
    };
  }
  return {
    href: `/products/${item.id}`,
    number: item.number,
    name: item.name,
    image,
  };
}

export const productMenuGroups: MenuGroup[] = [
  {
    id: "lines",
    href: "/products",
    icon: "line",
    title: {
      zh: "输送系统",
      en: "Transfer systems",
      ja: "搬送システム",
      ko: "이송 시스템",
      de: "Fördersysteme",
      es: "Sistemas de transferencia",
    },
    lead: {
      zh: "覆盖托盘、线体、顶升、转弯等全系列输送系统",
      en: "Pallets, line bodies, lifts and curves across the catalog",
      ja: "パレット、ライン、昇降、カーブまで全系列",
      ko: "팔레트, 라인, 리프트, 커브 전 시리즈",
      de: "Paletten, Linienkörper, Hub und Kurven im Katalog",
      es: "Palets, líneas, elevación y curvas del catálogo",
    },
    tiles: [
      cat("pallets", "/media/menu/pallet.svg"),
      cat("gs-roller", "/media/menu/roller.svg"),
      cat("bs-belt", "/media/menu/belt.svg"),
      cat("as-tape", "/media/menu/tape.svg"),
      cat("ftc-chain", "/media/menu/chain.svg"),
      cat("ps-roller-chain", "/media/menu/roller-chain.svg"),
    ],
  },
  {
    id: "pallets",
    href: "/products/pallets",
    icon: "pallet",
    title: {
      zh: "托盘系统",
      en: "Pallet systems",
      ja: "パレットシステム",
      ko: "팔레트 시스템",
      de: "Palettensysteme",
      es: "Sistemas de palets",
    },
    lead: {
      zh: "工装托盘需与介质、摩擦条材料匹配",
      en: "Match pallet, friction strip and conveying medium",
      ja: "パレットは媒体と摩擦ストリップに合わせます",
      ko: "팔레트는 매체·마찰 스트립과 맞춰야 합니다",
      de: "Palette, Reibleiste und Medium abstimmen",
      es: "Combine palet, tira de fricción y medio",
    },
    tiles: [
      cat("pallets", "/media/menu/pallet.svg"),
      cat("gs-roller", "/media/menu/roller.svg"),
      cat("bs-belt", "/media/menu/belt.svg"),
      cat("stands", "/media/menu/stands.svg"),
    ],
  },
  {
    id: "locate",
    href: "/products/lift-position",
    icon: "locate",
    title: {
      zh: "定位与转运",
      en: "Locate and transfer",
      ja: "位置決めと移載",
      ko: "위치 결정과 이재",
      de: "Positionieren und umsetzen",
      es: "Posicionado y transferencia",
    },
    lead: {
      zh: "顶升横移、顶升定位与转弯单元",
      en: "Lift-transverse, positioning and curve units",
      ja: "昇降横移、位置決め、カーブユニット",
      ko: "리프트 횡이재, 위치 결정, 커브 유닛",
      de: "Hub-Quer, Positionierung und Kurven",
      es: "Elevación transversal, posicionado y curvas",
    },
    tiles: [
      cat("lift-transverse", "/media/menu/lift.svg"),
      cat("lift-position", "/media/menu/pallet.svg"),
      cat("curves", "/media/menu/curve.svg"),
    ],
  },
  {
    id: "lift",
    href: "/products/elevators",
    icon: "lift",
    title: {
      zh: "提升与旋转",
      en: "Lift and rotate",
      ja: "昇降と回転",
      ko: "리프트와 회전",
      de: "Heben und drehen",
      es: "Elevación y giro",
    },
    lead: {
      zh: "跨层提升与托盘换向",
      en: "Level change and pallet reorientation",
      ja: "階層搬送とパレット換向",
      ko: "층간 리프트와 팔레트 방향 전환",
      de: "Ebenenwechsel und Palettenwendung",
      es: "Cambio de nivel y reorientación del palet",
    },
    tiles: [
      cat("elevators", "/media/menu/lift.svg"),
      cat("rotate", "/media/menu/rotate.svg"),
      cat("lift-transverse", "/media/menu/lift.svg"),
    ],
  },
  {
    id: "control",
    href: "/products/controls",
    icon: "control",
    title: {
      zh: "控制与软件",
      en: "Controls and software",
      ja: "制御とソフトウェア",
      ko: "제어와 소프트웨어",
      de: "Steuerung und Software",
      es: "Control y software",
    },
    lead: {
      zh: "手册第 14 类输送控制装置",
      en: "Catalog 14 conveying control devices",
      ja: "マニュアル第14類の搬送制御",
      ko: "매뉴얼 14류 이송 제어 장치",
      de: "Katalog 14 Fördersteuerung",
      es: "Catálogo 14 dispositivos de control",
    },
    tiles: [cat("controls", "/media/menu/controls.svg"), cat("lift-position", "/media/menu/pallet.svg")],
  },
  {
    id: "kit",
    href: "/products/stands",
    icon: "kit",
    title: {
      zh: "配套设备",
      en: "Accessories",
      ja: "周辺機器",
      ko: "주변 설비",
      de: "Zubehör",
      es: "Accesorios",
    },
    lead: {
      zh: "支架与第 12 类输送机",
      en: "Support stands and category 12 conveyors",
      ja: "スタンドと第12類コンベヤ",
      ko: "브래킷과 12류 컨베이어",
      de: "Ständer und Kategorie-12-Förderer",
      es: "Soportes y transportadores categoría 12",
    },
    tiles: [cat("stands", "/media/menu/stands.svg"), cat("conveyors", "/media/menu/belt.svg")],
  },
  {
    id: "all",
    href: "/products",
    icon: "grid",
    title: {
      zh: "产品系列总览",
      en: "Full catalog",
      ja: "製品シリーズ一覧",
      ko: "제품 시리즈 전체",
      de: "Gesamtkatalog",
      es: "Catálogo completo",
    },
    lead: {
      zh: "按选型手册 01–14 类浏览全部系列",
      en: "Browse all series in catalog order 01–14",
      ja: "選定マニュアル01–14類の全シリーズ",
      ko: "선정 매뉴얼 01–14류 전체 시리즈",
      de: "Alle Baureihen in Katalogordnung 01–14",
      es: "Todas las series en orden de catálogo 01–14",
    },
    tiles: [
      cat("pallets", "/media/menu/pallet.svg"),
      cat("gs-roller", "/media/menu/roller.svg"),
      cat("bs-belt", "/media/menu/belt.svg"),
      cat("as-tape", "/media/menu/tape.svg"),
      cat("ftc-chain", "/media/menu/chain.svg"),
      cat("ps-roller-chain", "/media/menu/roller-chain.svg"),
    ],
  },
];

export const productMenuFeatured = {
  href: "/products",
  image: "/media/menu/maglev.svg",
  badge: { zh: "NEW", en: "NEW", ja: "NEW", ko: "NEW", de: "NEW", es: "NEW" },
  kicker: {
    zh: "新品推荐",
    en: "New product",
    ja: "新製品",
    ko: "신제품 추천",
    de: "Neuheit",
    es: "Novedad",
  },
  title: {
    zh: "磁悬浮输送系统",
    en: "Magnetic levitation system",
    ja: "磁気浮上搬送システム",
    ko: "자기부상 이송 시스템",
    de: "Magnetschwebe-Fördersystem",
    es: "Sistema de levitación magnética",
  },
  tagline: {
    zh: "高精度 · 高速度 · 低维护",
    en: "Precision · speed · low upkeep",
    ja: "高精度 · 高速 · 低保守",
    ko: "고정밀 · 고속 · 저유지",
    de: "Präzise · schnell · wartungsarm",
    es: "Precisión · velocidad · bajo mantenimiento",
  },
  alt: {
    zh: "磁悬浮托盘输送线",
    en: "Magnetic levitation pallet line",
    ja: "磁気浮上パレットライン",
    ko: "자기부상 팔레트 라인",
    de: "Magnetschwebe-Palettenlinie",
    es: "Línea de palets de levitación magnética",
  },
};

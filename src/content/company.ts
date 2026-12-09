/** 公司事实。数字来自 2026-11 公司介绍 PDF 第 3 页，面积采用宣传册 28000㎡。 */

export const company = {
  legalName: {
    zh: "广东新纪元工业自动化有限公司",
    en: "Guangdong New Era Industrial Automation Co., Ltd.",
    ja: "広東新紀元工業自動化有限公司",
    ko: "광동 신기원 공업자동화 유한공사",
    de: "Guangdong New Era Industrial Automation Co., Ltd.",
    es: "Guangdong New Era Industrial Automation Co., Ltd.",
  },
  shortName: {
    zh: "新纪元",
    en: "XIN JI YUAN",
    ja: "新紀元",
    ko: "신기원",
    de: "XIN JI YUAN",
    es: "XIN JI YUAN",
  },
  foundedYear: 2021,
  registeredCapitalWan: 750,
  /** 园区建筑面积，平方米。来源：2026 年公司介绍。旧站曾写 15000，上线前需确认。 */
  campusSqm: 28000,
  employees: 150,
  rdSharePercent: 45,
  patents: 50,
  ip: {
    invention: 6,
    design: 10,
    utility: 10,
    software: 8,
    pending: 20,
  },
  phone: "+86-769-22230221",
  mobile: "13580875198",
  email: "liangjun@dg-xjy.com",
  siteUrl: "https://www.gd-xjy.com",
  address: {
    zh: "中国广东省东莞市万江区滘联社区厚德路29号华蔚科技园5栋",
    en: "Building 5, Huawei Science Park, 29 Houde Road, Jiaolian, Wanjiang, Dongguan, Guangdong, China",
    ja: "中国広東省東莞市万江区滘聯社区厚徳路29号華蔚科技園5棟",
    ko: "중국 광둥성 둥관시 완장구 자오롄 후더로 29 화웨이과학원 5동",
    de: "Gebäude 5, Huawei Science Park, 29 Houde Road, Jiaolian, Wanjiang, Dongguan, Guangdong, China",
    es: "Edificio 5, Huawei Science Park, 29 Houde Road, Jiaolian, Wanjiang, Dongguan, Guangdong, China",
  },
  mission: {
    zh: "让制造更稳定、更精准、更高效、更智能",
    en: "Make manufacturing more stable, precise, efficient, and intelligent",
    ja: "製造をより安定し、精密で、効率的で、スマートに",
    ko: "제조를 더 안정적이고 정밀하고 효율적이고 스마트하게",
    de: "Fertigung stabiler, präziser, effizienter und intelligenter machen",
    es: "Hacer la fabricación más estable, precisa, eficiente e inteligente",
  },
  vision: {
    zh: "做行业领先智能制造方案提供商",
    en: "Be a leading provider of intelligent manufacturing solutions",
    ja: "業界をリードするスマート製造ソリューション提供者へ",
    ko: "업계를 선도하는 스마트 제조 솔루션 제공자가 된다",
    de: "Führender Anbieter intelligenter Fertigungslösungen sein",
    es: "Ser un proveedor líder de soluciones de fabricación inteligente",
  },
  values: {
    zh: ["修己", "达人", "奋斗", "创新"],
    en: ["Cultivate self", "Empower others", "Strive", "Innovate"],
    ja: ["修己", "達人", "奮闘", "革新"],
    ko: ["수기", "달인", "분투", "혁신"],
    de: ["Selbst kultivieren", "Andere stärken", "Streben", "Innovieren"],
    es: ["Cultivarse", "Potenciar a otros", "Esforzarse", "Innovar"],
  },
  dataNote: {
    zh: "数据来自 2026 年公司介绍",
    en: "Figures from the 2026 company profile",
    ja: "数値は 2026 年会社案内による",
    ko: "수치는 2026년 회사소개 기준",
    de: "Zahlen aus dem Firmenprofil 2026",
    es: "Cifras del perfil corporativo 2026",
  },
} as const;

export type Locale = "zh" | "en" | "ja" | "ko" | "de" | "es";

/** 有该语种就用该语种；没有则英文，再没有则中文。 */
export function loc(
  value: Partial<Record<Locale, string>> & { zh: string },
  locale: Locale,
): string {
  const hit = value[locale];
  if (hit) return hit;
  return value.en || value.zh;
}

export function locList(
  value: Partial<Record<Locale, readonly string[]>> & { zh: readonly string[] },
  locale: Locale,
): readonly string[] {
  const hit = value[locale];
  if (hit) return hit;
  return value.en || value.zh;
}

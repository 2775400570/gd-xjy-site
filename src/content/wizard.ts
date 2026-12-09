import type { Locale } from "@/content/company";

/** 向导选项 ID 白名单。场景文案可演示，推荐只映射到手册已有介质与系列。 */
export const wizardScenes = [
  { id: "battery", icon: "battery", title: { zh: "动力电池", en: "Power battery" }, desc: { zh: "电芯 / 模组 / 电池包产线", en: "Cell / module / pack lines" } },
  { id: "electronics", icon: "phone", title: { zh: "3C 电子", en: "3C electronics" }, desc: { zh: "手机 / 笔电 / 消费电子", en: "Phones / notebooks / consumer" } },
  { id: "auto", icon: "car", title: { zh: "汽车制造", en: "Automotive" }, desc: { zh: "零部件 / 整车 / 装配线", en: "Parts / vehicle / assembly" } },
  { id: "energy", icon: "sun", title: { zh: "新能源", en: "New energy" }, desc: { zh: "光伏 / 储能 / 氢能", en: "PV / storage / hydrogen" } },
  { id: "semiconductor", icon: "cpu", title: { zh: "半导体", en: "Semiconductor" }, desc: { zh: "晶圆 / 封测 / 设备搬运", en: "Wafer / OSAT / tool move" } },
  { id: "food", icon: "flask", title: { zh: "食品医药", en: "Food & pharma" }, desc: { zh: "食品加工 / 制药 / 包装", en: "Food / pharma / packing" } },
  { id: "appliance", icon: "home", title: { zh: "家电制造", en: "Appliances" }, desc: { zh: "白电 / 黑电 / 小家电", en: "White / brown / small" } },
  { id: "other", icon: "dots", title: { zh: "其他行业", en: "Other" }, desc: { zh: "更多定制场景", en: "More custom scenes" } },
] as const;

export const wizardProcesses = [
  { id: "inbound", icon: "inbox", title: { zh: "来料输送", en: "Inbound" } },
  { id: "transfer", icon: "shuffle", title: { zh: "工序间转运", en: "Inter-process" } },
  { id: "buffer", icon: "layers", title: { zh: "缓存与分拣", en: "Buffer & sort" } },
  { id: "assemble", icon: "wrench", title: { zh: "装配 / 加工", en: "Assemble" } },
  { id: "outbound", icon: "package", title: { zh: "成品流转", en: "Finished goods" } },
  { id: "warehouse", icon: "warehouse", title: { zh: "智能仓储", en: "Warehouse" } },
] as const;

export const wizardLoads = [60, 150, 250, 2200, 3000] as const;

export type WizardSceneId = (typeof wizardScenes)[number]["id"];
export type WizardProcessId = (typeof wizardProcesses)[number]["id"];
export type WizardLoadKg = (typeof wizardLoads)[number];

export const wizardSceneIds = wizardScenes.map((item) => item.id) as [WizardSceneId, ...WizardSceneId[]];
export const wizardProcessIds = wizardProcesses.map((item) => item.id) as [
  WizardProcessId,
  ...WizardProcessId[],
];

export type WizardDraft = {
  scenes: WizardSceneId[];
  processes: WizardProcessId[];
  processNote: string;
  loadKg: WizardLoadKg | null;
  note: string;
};

export const emptyWizardDraft: WizardDraft = {
  scenes: [],
  processes: [],
  processNote: "",
  loadKg: null,
  note: "",
};

const SCENE_SET = new Set<string>(wizardSceneIds);
const PROCESS_SET = new Set<string>(wizardProcessIds);
const LOAD_SET = new Set<number>(wizardLoads);

export function isSceneId(value: string): value is WizardSceneId {
  return SCENE_SET.has(value);
}

export function isProcessId(value: string): value is WizardProcessId {
  return PROCESS_SET.has(value);
}

export function isLoadKg(value: number): value is WizardLoadKg {
  return LOAD_SET.has(value);
}

/** 把备注收成纯文本：去掉控制符与尖括号，最长 200 字。输入中不 trim，避免空格被吃掉。 */
export function sanitizeNote(raw: string) {
  return raw.replace(/[\u0000-\u001F\u007F<>]/g, "").slice(0, 200);
}

export function toggleId<T extends string>(list: T[], id: T, max: number): T[] {
  if (list.includes(id)) return list.filter((item) => item !== id);
  if (list.length >= max) return list;
  return [...list, id];
}

export function sceneLabel(id: WizardSceneId, locale: Locale) {
  const item = wizardScenes.find((entry) => entry.id === id);
  if (!item) return id;
  return locale === "zh" ? item.title.zh : item.title.en;
}

export function processLabel(id: WizardProcessId, locale: Locale) {
  const item = wizardProcesses.find((entry) => entry.id === id);
  if (!item) return id;
  return locale === "zh" ? item.title.zh : item.title.en;
}

/** 推荐只落到手册介质：GS / BS / AS / FTC / PS。 */
export function recommendMedia(draft: WizardDraft): Array<"GS" | "BS" | "AS" | "FTC" | "PS"> {
  const media = new Set<"GS" | "BS" | "AS" | "FTC" | "PS">();
  if (draft.loadKg === 60) {
    media.add("GS");
    media.add("BS");
  } else if (draft.loadKg === 150) {
    media.add("FTC");
  } else if (draft.loadKg === 250) {
    media.add("AS");
  } else if (draft.loadKg === 2200 || draft.loadKg === 3000) {
    media.add("PS");
  }
  for (const scene of draft.scenes) {
    if (scene === "battery" || scene === "electronics" || scene === "semiconductor") media.add("GS");
    if (scene === "electronics" || scene === "appliance") media.add("BS");
    if (scene === "food" || scene === "semiconductor") media.add("FTC");
    if (scene === "food") media.add("AS");
    if (scene === "auto" || scene === "energy") media.add("PS");
  }
  if (media.size === 0) {
    media.add("GS");
    media.add("BS");
  }
  return [...media];
}

export function recommendSeriesIds(draft: WizardDraft) {
  const media = recommendMedia(draft);
  const picks: string[] = [];
  if (media.includes("GS")) picks.push("gsq");
  if (media.includes("BS")) picks.push("bs2");
  if (media.includes("AS")) picks.push("as1");
  if (media.includes("FTC")) picks.push("ftc40");
  if (media.includes("PS")) picks.push(draft.loadKg === 3000 ? "ps3" : "ps2");
  if (draft.processes.includes("assemble") || draft.processes.includes("transfer")) picks.push("dw30");
  return [...new Set(picks)].slice(0, 4);
}

export function composeInquiryMessage(draft: WizardDraft, locale: Locale) {
  const lang = locale === "zh" ? "zh" : "en";
  const scenes = draft.scenes.map((id) => sceneLabel(id, lang)).join("、");
  const processes = draft.processes.map((id) => processLabel(id, lang)).join("、");
  const load = draft.loadKg ? `${draft.loadKg} kg` : lang === "zh" ? "未选" : "not set";
  const note = sanitizeNote(draft.note).trim() || (lang === "zh" ? "无" : "none");
  const processNote = sanitizeNote(draft.processNote).trim() || (lang === "zh" ? "无" : "none");
  if (lang === "zh") {
    return `【选型向导】场景：${scenes || "未选"}。环节：${processes || "未选"}。环节补充：${processNote}。工装负载：${load}。备注：${note}`;
  }
  return `Wizard: scenes ${scenes || "none"}; processes ${processes || "none"}; process notes ${processNote}; fixture load ${load}. Note: ${note}`;
}

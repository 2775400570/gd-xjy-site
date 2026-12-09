import type { Locale } from "@/content/company";

/** 右上角语言菜单。中文为默认，其余为外贸常见语种。 */
export const languages: { id: Locale; native: string; html: string; og: string }[] = [
  { id: "zh", native: "中文", html: "zh-CN", og: "zh_CN" },
  { id: "en", native: "English", html: "en", og: "en_US" },
  { id: "ja", native: "日本語", html: "ja", og: "ja_JP" },
  { id: "ko", native: "한국어", html: "ko", og: "ko_KR" },
  { id: "de", native: "Deutsch", html: "de", og: "de_DE" },
  { id: "es", native: "Español", html: "es", og: "es_ES" },
];

export function languageMeta(locale: Locale) {
  return languages.find((item) => item.id === locale) ?? languages[0];
}

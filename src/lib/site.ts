import { routing } from "@/i18n/routing";

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";
}

// 与 next-intl 的 localePrefix: "as-needed" 保持一致：
// 默认语言不带前缀，其他语言加 /<locale>。
export function localizedPath(locale: string, path: string) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === routing.defaultLocale) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

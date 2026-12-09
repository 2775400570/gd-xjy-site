import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["zh", "en", "ja", "ko", "de", "es"],
  defaultLocale: "zh",
  // 默认语言（中文）不出现在 URL 里，其他语言才带前缀：/ vs /en/products
  localePrefix: "as-needed",
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];

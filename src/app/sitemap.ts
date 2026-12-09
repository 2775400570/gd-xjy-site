import type { MetadataRoute } from "next";
import { applications } from "@/content/applications";
import { categories, series } from "@/content/catalog";
import { news } from "@/content/news";
import { languages } from "@/i18n/languages";
import { routing } from "@/i18n/routing";
import { localizedPath, siteUrl } from "@/lib/site";

const lastModified = new Date("2026-12-04");

function urls(path: string): MetadataRoute.Sitemap {
  const languagesMap: Record<string, string> = {
    "x-default": `${siteUrl()}${localizedPath("zh", path)}`,
  };
  for (const item of languages) {
    languagesMap[item.html] = `${siteUrl()}${localizedPath(item.id, path)}`;
  }
  return routing.locales.map((locale) => ({
    url: `${siteUrl()}${localizedPath(locale, path)}`,
    lastModified,
    alternates: { languages: languagesMap },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/products", "/selection", "/applications", "/about", "/service", "/news", "/contact", "/search", "/privacy"];
  const categoryPaths = categories.map((item) => `/products/${item.id}`);
  const seriesPaths = series.map((item) => `/products/${item.categoryId}/${item.id}`);
  const appPaths = applications.map((item) => `/applications/${item.slug}`);
  const newsPaths = news.map((item) => `/news/${item.slug}`);
  return [...staticPaths, ...categoryPaths, ...seriesPaths, ...appPaths, ...newsPaths].flatMap(urls);
}

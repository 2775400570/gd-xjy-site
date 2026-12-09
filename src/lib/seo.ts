import type { Metadata } from "next";
import { company, loc } from "@/content/company";
import { languages, languageMeta } from "@/i18n/languages";
import { localizedPath, siteUrl } from "@/lib/site";
import type { AppLocale } from "@/i18n/routing";

export function pageMetadata(
  locale: AppLocale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = `${siteUrl()}${localizedPath(locale, path)}`;
  const languagesMap: Record<string, string> = {
    "x-default": `${siteUrl()}${localizedPath("zh", path)}`,
  };
  for (const item of languages) {
    languagesMap[item.html] = `${siteUrl()}${localizedPath(item.id, path)}`;
  }
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languagesMap,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: loc(company.legalName, locale),
      locale: languageMeta(locale).og,
      type: "website",
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.legalName.zh,
    alternateName: company.legalName.en,
    url: company.siteUrl,
    telephone: company.phone,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "厚德路29号华蔚科技园5栋",
      addressLocality: "东莞市万江区",
      addressRegion: "广东省",
      addressCountry: "CN",
    },
  };
}

import { getTranslations, setRequestLocale } from "next-intl/server";
import { HomePage } from "@/components/home/HomePage";
import { company, loc } from "@/content/company";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: loc(company.legalName, locale),
    url: siteUrl(),
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl()}/search?q={query}`,
      "query-input": "required name=query",
    },
  }).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      <HomePage locale={locale} />
    </>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata(locale, "/", t("homeTitle"), t("homeDesc"));
}

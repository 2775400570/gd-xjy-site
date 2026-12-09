import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { loc } from "@/content/company";
import { languageMeta } from "@/i18n/languages";
import { findNews, news } from "@/content/news";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const resolved = await params;
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const item = findNews(resolved.slug);
  if (!item) notFound();
  const t = await getTranslations("news");
  const n = await getTranslations("nav");
  const c = await getTranslations("common");
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${t("demo")} · ${loc(item.title, locale)}`,
    description: loc(item.excerpt, locale),
    inLanguage: languageMeta(locale).html,
  }).replace(/</g, "\\u003c");

  return (
    <main>
      <Breadcrumbs
        locale={locale}
        items={[
          { href: "/", label: c("home") },
          { href: "/news", label: n("news") },
          { label: loc(item.title, locale) },
        ]}
      />
      <Container className="py-12">
        <p className="text-sm text-brand">{t("demo")}</p>
        <h1 className="mt-2 max-w-[20ch] text-3xl font-semibold md:text-5xl">{loc(item.title, locale)}</h1>
        <p className="mt-6 max-w-[42ch] leading-7">{loc(item.body, locale)}</p>
        <p className="mt-6 text-sm text-ink/60">{t("demoNote")}</p>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
    </main>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const locale = await resolveLocale(params);
  const item = findNews((await params).slug);
  if (!item) return {};
  return pageMetadata(locale, `/news/${item.slug}`, loc(item.title, locale), loc(item.excerpt, locale));
}

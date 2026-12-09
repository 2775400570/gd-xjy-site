import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { loc } from "@/content/company";
import { news } from "@/content/news";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("news");
  const n = await getTranslations("nav");
  const c = await getTranslations("common");

  return (
    <main>
      <Breadcrumbs locale={locale} items={[{ href: "/", label: c("home") }, { label: n("news") }]} />
      <Container className="py-12">
        <h1 className="text-3xl font-semibold md:text-5xl">{t("h1")}</h1>
        <p className="mt-3 text-sm text-ink/60">{t("demoNote")}</p>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {news.map((item) => (
            <li key={item.slug} className="border border-line p-5">
              <p className="text-xs text-brand">{t("demo")}</p>
              <Link href={`/news/${item.slug}`} className="mt-2 block text-xl hover:text-brand">
                {loc(item.title, locale)}
              </Link>
              <p className="mt-2 text-sm leading-6">{loc(item.excerpt, locale)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata(locale, "/news", t("newsTitle"), t("newsTitle"));
}

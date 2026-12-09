import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { SearchPanel } from "@/components/search/SearchPanel";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export default async function SearchPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("search");
  const n = await getTranslations("nav");
  const c = await getTranslations("common");

  return (
    <main>
      <Breadcrumbs locale={locale} items={[{ href: "/", label: c("home") }, { label: n("search") }]} />
      <Container className="py-12">
        <h1 className="text-3xl font-semibold md:text-5xl">{t("h1")}</h1>
        <div className="mt-8">
          <SearchPanel locale={locale} />
        </div>
      </Container>
    </main>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata(locale, "/search", t("searchTitle"), t("searchTitle"));
}

import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SeriesFilters } from "@/components/catalog/SeriesFilters";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { loc } from "@/content/company";
import { categories, seriesByCategory } from "@/content/catalog";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.id }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { category: categoryId } = await params;
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const category = categories.find((item) => item.id === categoryId);
  if (!category) notFound();
  const t = await getTranslations("products");
  const n = await getTranslations("nav");
  const c = await getTranslations("common");
  const items = seriesByCategory(category.id);

  return (
    <main>
      <Breadcrumbs
        locale={locale}
        items={[
          { href: "/", label: c("home") },
          { href: "/products", label: n("products") },
          { label: loc(category.name, locale) },
        ]}
      />
      <Container className="py-12">
        <p className="tabular text-brand">{category.number}</p>
        <h1 className="mt-2 text-3xl font-semibold md:text-5xl">{loc(category.name, locale)}</h1>
        <p className="mt-4">{t("seriesIn")}</p>
        <SeriesFilters items={items} locale={locale} />
      </Container>
    </main>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const locale = await resolveLocale(params);
  const { category: categoryId } = await params;
  const category = categories.find((item) => item.id === categoryId);
  if (!category) return {};
  return pageMetadata(locale, `/products/${category.id}`, loc(category.name, locale), category.name.en);
}

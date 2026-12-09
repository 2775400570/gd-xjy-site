import { notFound } from "next/navigation";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { loc } from "@/content/company";
import { findCategory, findSeries, series } from "@/content/catalog";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return series.map((item) => ({
    category: item.categoryId,
    series: item.id,
  }));
}

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ locale: string; category: string; series: string }>;
}) {
  const resolved = await params;
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const category = findCategory(resolved.category);
  const item = findSeries(resolved.category, resolved.series);
  if (!category || !item) notFound();
  const t = await getTranslations("products");
  const n = await getTranslations("nav");
  const c = await getTranslations("common");
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    name: loc(item.name, locale),
    sku: item.code,
    brand: "XIN JI YUAN",
    description: loc(item.summary, locale),
    image: item.image,
  }).replace(/</g, "\\u003c");

  return (
    <main>
      <Breadcrumbs
        locale={locale}
        items={[
          { href: "/", label: c("home") },
          { href: "/products", label: n("products") },
          { href: `/products/${category.id}`, label: loc(category.name, locale) },
          { label: item.code },
        ]}
      />
      <Container className="grid gap-10 py-12 lg:grid-cols-2">
        <div className="relative min-h-[280px]">
          <Image src={item.image} alt={loc(item.imageAlt, locale)} fill className="object-cover" sizes="50vw" />
        </div>
        <div>
          <h1 className="text-3xl font-semibold md:text-5xl">
            {item.code} {loc(item.name, locale)}
          </h1>
          <p className="mt-4 max-w-[40ch] leading-7">{loc(item.summary, locale)}</p>
          {item.selectionLoadKg ? (
            <p className="mt-4 tabular">
              {t("selectionLoad")}: {item.selectionLoadKg} kg
            </p>
          ) : null}
          {item.brochure ? (
            <div className="mt-6">
              <p className="font-medium">{t("brochure")}</p>
              <p className="mt-2 text-sm text-ink/60">{c("swipe")}</p>
              <div className="mt-2 overflow-x-auto">
                <table className="min-w-[480px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-line">
                      <th scope="col" className="py-2 pr-4">
                        {t("speed")}
                      </th>
                      <th scope="col" className="py-2 pr-4">
                        {t("payload")}
                      </th>
                      <th scope="col" className="py-2">
                        {t("accuracy")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-2 pr-4 tabular">{item.brochure.speed ?? "—"}</td>
                      <td className="py-2 pr-4 tabular">{item.brochure.payload ?? "—"}</td>
                      <td className="py-2 tabular">{item.brochure.accuracy ?? "—"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-ink/60">{loc(item.brochure.sourceNote, locale)}</p>
            </div>
          ) : null}
          <p className="mt-6 text-sm text-ink/70">{t("pendingDims")}</p>
        </div>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
    </main>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string; series: string }>;
}) {
  const locale = await resolveLocale(params);
  const resolved = await params;
  const item = findSeries(resolved.category, resolved.series);
  if (!item) return {};
  return pageMetadata(locale, `/products/${item.categoryId}/${item.id}`, `${item.code} ${loc(item.name, locale)}`, loc(item.summary, locale));
}

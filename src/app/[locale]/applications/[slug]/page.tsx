import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { loc } from "@/content/company";
import { applications, findApplication } from "@/content/applications";
import { series } from "@/content/catalog";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return applications.map((item) => ({ slug: item.slug }));
}

export default async function ApplicationPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const resolved = await params;
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const item = findApplication(resolved.slug);
  if (!item) notFound();
  const relatedIds: readonly string[] = item.related;
  const related = series.filter((entry) => relatedIds.includes(entry.id));
  const t = await getTranslations("nav");
  const c = await getTranslations("common");

  return (
    <main>
      <Breadcrumbs
        locale={locale}
        items={[
          { href: "/", label: c("home") },
          { href: "/applications", label: t("applications") },
          { label: loc(item.name, locale) },
        ]}
      />
      <Container className="py-12">
        <h1 className="text-3xl font-semibold md:text-5xl">{loc(item.name, locale)}</h1>
        <p className="mt-4 max-w-[40ch] leading-7">{loc(item.summary, locale)}</p>
        <ul className="mt-8 space-y-2">
          {related.map((entry) => (
            <li key={entry.id}>
              <Link href={`/products/${entry.categoryId}/${entry.id}`} className="hover:text-brand">
                {entry.code} {loc(entry.name, locale)}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const locale = await resolveLocale(params);
  const item = findApplication((await params).slug);
  if (!item) return {};
  return pageMetadata(locale, `/applications/${item.slug}`, loc(item.name, locale), loc(item.summary, locale));
}

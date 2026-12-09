import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { loc } from "@/content/company";
import { applications } from "@/content/applications";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export default async function ApplicationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  const c = await getTranslations("common");
  return (
    <main>
      <Breadcrumbs locale={locale} items={[{ href: "/", label: c("home") }, { label: t("applications") }]} />
      <Container className="py-12">
        <h1 className="text-3xl font-semibold md:text-5xl">{t("applications")}</h1>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {applications.map((item) => (
            <li key={item.slug} className="border border-line p-6">
              <Link href={`/applications/${item.slug}`} className="text-2xl hover:text-brand">
                {loc(item.name, locale)}
              </Link>
              <p className="mt-3 max-w-[36ch] leading-7">{loc(item.summary, locale)}</p>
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
  return pageMetadata(locale, "/applications", t("applicationsTitle"), t("applicationsTitle"));
}

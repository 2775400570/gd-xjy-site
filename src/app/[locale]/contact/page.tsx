import { getTranslations, setRequestLocale } from "next-intl/server";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { company, loc } from "@/content/company";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const n = await getTranslations("nav");
  const c = await getTranslations("common");

  return (
    <main>
      <Breadcrumbs locale={locale} items={[{ href: "/", label: c("home") }, { label: n("contact") }]} />
      <Container className="grid gap-12 py-12 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl font-semibold md:text-5xl">{t("h1")}</h1>
          <address className="mt-6 max-w-[36ch] not-italic leading-7">
            <p>{loc(company.address, locale)}</p>
            <p className="mt-3">
              <a href={`tel:${company.phone}`}>{company.phone}</a>
            </p>
            <p>
              <a href={`tel:${company.mobile}`}>{company.mobile}</a>
            </p>
            <p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          </address>
        </div>
        <InquiryForm locale={locale} />
      </Container>
    </main>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata(locale, "/contact", t("contactTitle"), t("contactTitle"));
}

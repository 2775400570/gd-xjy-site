import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export default async function ServicePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("service");
  const s = await getTranslations("serviceItems");
  const n = await getTranslations("nav");
  const c = await getTranslations("common");

  return (
    <main>
      <Breadcrumbs locale={locale} items={[{ href: "/", label: c("home") }, { label: n("service") }]} />
      <Container className="py-12">
        <h1 className="text-3xl font-semibold md:text-5xl">{t("h1")}</h1>
        <ul className="mt-8 max-w-[46ch] space-y-4 leading-7">
          <li>{s("remote")}</li>
          <li>{s("onsite")}</li>
          <li>{s("spare")}</li>
          <li>{t("train")}</li>
        </ul>
      </Container>
    </main>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const meta = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata(locale, "/service", meta("serviceTitle"), meta("serviceTitle"));
}

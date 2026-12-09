import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProductHub } from "@/components/catalog/ProductHub";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const n = await getTranslations("nav");
  const c = await getTranslations("common");

  return (
    <main>
      <Breadcrumbs
        locale={locale}
        items={[
          { href: "/", label: c("home") },
          { label: n("products") },
        ]}
      />
      <Container className="py-8 md:py-10">
        <ProductHub locale={locale} />
      </Container>
    </main>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata(locale, "/products", t("productsTitle"), t("productsDesc"));
}

import { getTranslations } from "next-intl/server";
import { BrandMark } from "@/components/brand/BrandMark";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { company, loc, type Locale } from "@/content/company";
import { categories } from "@/content/catalog";

export async function SiteFooter({ locale }: { locale: Locale }) {
  const t = await getTranslations("nav");
  const f = await getTranslations("footer");

  return (
    <footer className="border-t border-line bg-white">
      <Container className="grid gap-10 py-14 md:grid-cols-4">
        <div>
          <BrandMark />
          <p className="mt-4 max-w-[36ch] text-sm leading-7 text-ink/80">{loc(company.address, locale)}</p>
        </div>
        <div>
          <p className="mb-3 font-medium">{t("products")}</p>
          <ul className="space-y-1 text-sm">
            {categories.slice(0, 6).map((category) => (
              <li key={category.id}>
                <Link href={`/products/${category.id}`} className="hover:text-brand">
                  {loc(category.name, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-1 text-sm">
          <p className="mb-3 font-medium">{loc(company.shortName, locale)}</p>
          <p>
            <Link href="/about">{t("about")}</Link>
          </p>
          <p>
            <Link href="/service">{t("service")}</Link>
          </p>
          <p>
            <Link href="/news">{t("news")}</Link>
          </p>
          <p>
            <Link href="/privacy">{locale === "zh" ? "隐私说明" : "Privacy"}</Link>
          </p>
        </div>
        <div className="text-sm leading-7">
          <p>
            <a href={`tel:${company.phone}`}>{company.phone}</a>
          </p>
          <p>
            <a href={`tel:${company.mobile}`}>{company.mobile}</a>
          </p>
          <p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <p className="mt-4 text-ink/60">{f("wechat")}</p>
          <Link href="/contact" className="mt-4 inline-flex min-h-11 items-center bg-accent px-4 text-white">
            {t("cta")}
          </Link>
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-line py-4 text-xs text-ink/60 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} {loc(company.legalName, locale)}</p>
        <p>{f("data")}</p>
      </Container>
    </footer>
  );
}

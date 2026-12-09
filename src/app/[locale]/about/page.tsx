import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { company, loc, locList } from "@/content/company";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const n = await getTranslations("nav");
  const c = await getTranslations("common");

  return (
    <main>
      <Breadcrumbs locale={locale} items={[{ href: "/", label: c("home") }, { label: n("about") }]} />
      <Container className="py-12">
        <h1 className="text-3xl font-semibold md:text-5xl">{t("h1")}</h1>
        <p className="mt-4 max-w-[40ch] leading-7">
          {locale === "zh"
            ? "广东新纪元工业自动化有限公司成立于 2021 年，总部及工厂位于广东省东莞市万江区滘联华蔚工业园。"
            : "Guangdong New Era Industrial Automation Co., Ltd. was founded in 2021 in Wanjiang, Dongguan."}
        </p>
        <p className="mt-4 max-w-[40ch] leading-7">{t("quality")}</p>
        <h2 className="mt-12 text-2xl font-semibold">{t("ip")}</h2>
        <ul className="mt-4 tabular leading-8">
          <li>{locale === "zh" ? "授权发明" : "Invention"} {company.ip.invention}</li>
          <li>{locale === "zh" ? "授权外观" : "Design"} {company.ip.design}</li>
          <li>{locale === "zh" ? "授权实用新型" : "Utility model"} {company.ip.utility}</li>
          <li>{locale === "zh" ? "软件著作权" : "Software copyright"} {company.ip.software}</li>
          <li>{locale === "zh" ? "受理专利" : "Filings"} {company.ip.pending}</li>
        </ul>
        <h2 className="mt-12 text-2xl font-semibold">{t("culture")}</h2>
        <p className="mt-4">
          {t("mission")}：{loc(company.mission, locale)}
        </p>
        <p className="mt-2">
          {t("vision")}：{loc(company.vision, locale)}
        </p>
        <p className="mt-2">
          {t("values")}：{locList(company.values, locale).join(" · ")}
        </p>
      </Container>
    </main>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata(locale, "/about", t("aboutTitle"), t("aboutTitle"));
}

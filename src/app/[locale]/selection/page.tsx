import { getTranslations } from "next-intl/server";
import { SelectionGuide } from "@/components/selection/SelectionGuide";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export default async function SelectionPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  return <SelectionGuide locale={locale} />;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata(locale, "/selection", t("selectionTitle"), t("selectionDesc"));
}

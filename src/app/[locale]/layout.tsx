import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { company, loc } from "@/content/company";
import { languageMeta } from "@/i18n/languages";
import { routing } from "@/i18n/routing";
import { resolveLocale } from "@/lib/locale";
import { organizationJsonLd } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import "@/styles/globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: loc(company.legalName, locale),
      template: `%s`,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const messages = await getMessages();
  const json = JSON.stringify(organizationJsonLd()).replace(/</g, "\\u003c");

  return (
    <html lang={languageMeta(locale).html}>
      <body className="font-sans">
        <NextIntlClientProvider messages={messages}>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
          <SiteHeader locale={locale} />
          {children}
          <SiteFooter locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

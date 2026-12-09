import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { HomeStats } from "@/components/home/HomeStats";
import { MediaMarquee } from "@/components/motion/MediaMarquee";
import { StatValue } from "@/components/motion/StatValue";
import { Link } from "@/i18n/navigation";
import { IndustryApplications } from "@/components/home/IndustryApplications";
import { ProductSystemStrip } from "@/components/home/ProductSystemStrip";
import { applications } from "@/content/applications";
import { heroSlides } from "@/content/heroSlides";
import { mediaTypes } from "@/content/catalog";
import { company, loc, type Locale } from "@/content/company";
import { news } from "@/content/news";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { FeaturedCase } from "@/components/home/FeaturedCase";

export async function HomePage({ locale }: { locale: Locale }) {
  const t = await getTranslations("home");
  const n = await getTranslations("news");

  // 首页新闻：第一篇为左侧大图卡，其余为右侧横向小卡。
  const featured = news[0];
  const sideNews = news.slice(1);

  return (
    <main>
      {/* 轮播与数据卡同层：卡贴轮播底边，translateY(50%) 让上半压图、下半落到浅色区。 */}
      <div className="home-hero-stack">
        <HeroCarousel
          prevLabel={t("prevSlide")}
          nextLabel={t("nextSlide")}
          slides={heroSlides.map((item) => ({
            id: item.id,
            image: item.image,
            title: loc(item.title, locale),
            lead: loc(item.lead, locale),
            alt: loc(item.alt, locale),
            primaryHref: item.hrefPrimary,
            primaryLabel: item.id === "campus" ? t("ctaButton") : t("viewProducts"),
            secondaryHref: item.hrefSecondary,
            secondaryLabel: item.id === "campus" ? t("learnMore") : t("selectByLoad"),
          }))}
        />
        <div className="home-stats-overlay">
          <Container>
            <HomeStats
              locale={locale}
              areaLabel={t("statArea")}
              loadLabel={t("statLoad")}
              patentLabel={t("statIp")}
              peopleLabel={t("statPeople")}
            />
          </Container>
        </div>
      </div>
      <section id="product-system" className="home-band relative overflow-visible pb-16 md:pb-20">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="home-eyebrow">{t("systemEyebrow")}</p>
              <h2 className="home-h2 mt-2">{t("systemTitle")}</h2>
              <p className="mt-3 max-w-[40ch] text-sm leading-7 text-ink/70 md:text-base">{t("systemLead")}</p>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-11 items-center gap-1 text-sm text-brand transition-transform duration-150 ease-out hover:text-brand-ink"
            >
              {t("systemAll")}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
          <div className="mt-8 md:mt-10">
            <ProductSystemStrip locale={locale} learnMore={t("details")} nextLabel={t("nextSlide")} />
          </div>
        </Container>
      </section>
      <MediaMarquee />

      {/* 如何选择输送介质：左侧标题、引导文与选型按钮；中部负载横向条；右侧产品图。 */}
      <section className="bg-white py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="home-h2">{t("mediaTitle")}</h2>
            <span className="mt-3 block h-0.5 w-16 bg-brand" aria-hidden="true" />
            <p className="mt-5 max-w-[34ch] leading-7 text-ink/75">{t("mediaLead")}</p>
            <Link
              href="/selection"
              className="mt-7 inline-flex min-h-11 items-center gap-2 bg-brand px-5 text-sm font-medium text-white transition-transform duration-150 ease-out hover:bg-brand-ink active:scale-[0.97]"
            >
              {t("selectionGuide")}
              <ArrowRight size={18} strokeWidth={2} />
            </Link>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.18em] text-ink/55">{t("loadAxis")}</p>
            <ol className="mt-5 space-y-4">
              {mediaTypes.map((media) => (
                <li key={media.code} className="flex items-center gap-4">
                  <span className="w-10 tabular text-sm font-semibold text-brand">{media.code}</span>
                  <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-line">
                    <span
                      className="block h-full rounded-full bg-brand"
                      style={{ width: `${Math.min(100, (media.loadKg / 2200) * 100)}%` }}
                    />
                  </span>
                  <span className="w-16 tabular text-sm text-ink">{media.loadKg} kg</span>
                </li>
              ))}
              <li className="flex items-center gap-4 pt-1">
                <span className="w-10 tabular text-sm font-semibold text-brand">PS3</span>
                <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-line">
                  <span className="block h-full w-full rounded-full bg-brand" />
                </span>
                <span className="w-16 tabular text-sm text-ink">3000 kg</span>
              </li>
            </ol>
          </div>

          <div className="relative min-h-[260px] overflow-hidden rounded-2xl bg-[#eef4fb] lg:col-span-3">
            <Image
              src="/media/media-guide.png"
              alt={locale === "zh" ? "五种输送介质对照" : "Five conveying media"}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 25vw, 100vw"
            />
          </div>
        </Container>
      </section>

      <IndustryApplications
        eyebrow={t("industriesEyebrow")}
        title={t("industriesTitle")}
        prevLabel={t("industriesPrev")}
        nextLabel={t("industriesNext")}
        items={applications.map((item) => ({
          slug: item.slug,
          href: `/applications/${item.slug}`,
          image: item.image,
          alt: loc(item.imageAlt, locale),
          name: loc(item.name, locale),
          caption: loc(item.caption, locale),
          icon: item.icon,
        }))}
      />

      {/* 选择理由 + 典型案例同处一条浅蓝波纹底带，和上方行业应用色带自然衔接。 */}
      <div className="why-case-band relative overflow-hidden">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1440 820"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <filter id="wc-soft" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>
          {/* 上白下蓝的柔和波面 */}
          <path
            fill="#ffffff"
            filter="url(#wc-soft)"
            d="M0 -60 H1440 V300 C1120 390 820 330 520 400 C320 445 150 470 0 450 Z"
          />
          {/* 沿波面流动的浅蓝缎带 */}
          <path
            fill="#cfe0f7"
            opacity="0.55"
            filter="url(#wc-soft)"
            d="M0 470 C300 440 620 420 900 380 C1120 350 1300 320 1440 330 L1440 400 C1240 400 1080 430 880 470 C600 525 300 520 0 560 Z"
          />
          {/* 右下再次泛白的波纹 */}
          <path
            fill="#ffffff"
            opacity="0.8"
            filter="url(#wc-soft)"
            d="M620 820 C860 690 1140 640 1440 520 L1440 820 Z"
          />
        </svg>

        <WhyChooseUs
          eyebrow={t("reasonEyebrow")}
          title={t("reasonTitle")}
          lead={t("reasonLead")}
          cta={t("reasonCta")}
          items={[0, 1, 2, 3].map((index) => ({
            title: t(`reasonItem${index + 1}Title`),
            desc: t(`reasonItem${index + 1}Desc`),
          }))}
        />

        <FeaturedCase
          title={t("caseTitle")}
          lead={t("caseLead")}
          more={t("caseMore")}
          image="/media/case-line.jpg"
          imageAlt={locale === "zh" ? "新能源电池产线智能输送实景" : "Battery line smart conveying"}
          caseTags={t("caseTags").split("、")}
          caseTitle={t("caseItemTitle")}
          caseDesc={t("caseItemDesc")}
          metrics={[0, 1, 2].map((index) => ({
            value: t(`caseMetric${index + 1}Value`),
            label: t(`caseMetric${index + 1}Label`),
          }))}
        />
      </div>

      <section className="bg-white py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="relative min-h-[260px]">
            <Image
              src="/media/hero-facade.jpg"
              alt={locale === "zh" ? "广东新纪元总部及工厂外景" : "XIN JI YUAN headquarters and plant"}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <div>
            <h2 className="home-h2">{t("aboutTitle")}</h2>
            <p className="mt-4 max-w-[36ch] leading-7">{t("aboutBody")}</p>
            <ul className="mt-8 grid grid-cols-2 gap-6">
              <li>
                <StatValue value={company.campusSqm} />
                <p className="text-sm">{t("statArea")}</p>
                <p className="text-xs text-ink/50">{loc(company.dataNote, locale)}</p>
              </li>
              <li>
                <StatValue value={company.employees} suffix="+" />
                <p className="text-sm">{t("statPeople")}</p>
                <p className="text-xs text-ink/50">{loc(company.dataNote, locale)}</p>
              </li>
              <li>
                <StatValue value={company.rdSharePercent} suffix="%" />
                <p className="text-sm">{t("statRd")}</p>
                <p className="text-xs text-ink/50">{loc(company.dataNote, locale)}</p>
              </li>
              <li>
                <StatValue value={company.patents} suffix="+" />
                <p className="text-sm">{t("statIp")}</p>
                <p className="text-xs text-ink/50">{loc(company.dataNote, locale)}</p>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      {/* 新闻资讯：左侧大图特色卡 + 右侧两张横向小卡。 */}
      <section className="bg-[#eef4fb] py-16 md:py-20">
        <Container>
          <div className="flex items-end justify-between">
            <div>
              <p className="home-eyebrow">{t("newsEyebrow")}</p>
              <h2 className="home-h2 mt-2">{t("newsTitle")}</h2>
            </div>
            <Link
              href="/news"
              className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-brand transition-transform duration-150 ease-out hover:text-brand-ink"
            >
              {t("newsMore")}
              <ArrowRight size={16} strokeWidth={2} />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {/* 左侧大图特色卡 */}
            <Link
              href={`/news/${featured.slug}`}
              className="news-featured group relative block min-h-[320px] overflow-hidden rounded-2xl bg-brand-ink md:min-h-[420px]"
            >
              <Image
                src={featured.image}
                alt={loc(featured.imageAlt, locale)}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span className="news-featured-shade" aria-hidden="true" />
              <span className="news-featured-tag">{loc(featured.tag, locale)}</span>
              <span className="news-featured-play" aria-hidden="true">
                <PlayCircle size={44} strokeWidth={1.6} />
              </span>
              <span className="news-featured-body">
                <span className="news-featured-title">{loc(featured.title, locale)}</span>
                <span className="news-featured-excerpt">{loc(featured.excerpt, locale)}</span>
                <span className="news-featured-more">
                  <span className="tabular text-xs text-white/70">{featured.date}</span>
                  <ArrowRight size={18} strokeWidth={2} />
                </span>
              </span>
            </Link>

            {/* 右侧两张横向小卡 */}
            <ul className="grid gap-4">
              {sideNews.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/news/${item.slug}`}
                    className="news-side group grid grid-cols-[120px_1fr] gap-4 rounded-2xl bg-white p-4 transition-colors duration-150 hover:border-brand md:grid-cols-[160px_1fr] md:p-5"
                  >
                    <span className="news-side-thumb relative block aspect-square overflow-hidden rounded-xl bg-line">
                      <Image
                        src={item.image}
                        alt={loc(item.imageAlt, locale)}
                        fill
                        sizes="(min-width: 768px) 160px, 120px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </span>
                    <span className="flex min-w-0 flex-col justify-between py-1">
                      <span>
                        <span className="inline-flex items-center gap-2">
                          <span className="rounded bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-brand">
                            {loc(item.tag, locale)}
                          </span>
                          <span className="text-[11px] text-ink/50">{n("demo")}</span>
                        </span>
                        <span className="mt-2 block text-base font-semibold leading-snug text-ink md:text-lg">
                          {loc(item.title, locale)}
                        </span>
                        <span className="mt-2 line-clamp-2 text-sm leading-6 text-ink/70">
                          {loc(item.excerpt, locale)}
                        </span>
                      </span>
                      <span className="mt-2 flex items-center justify-between">
                        <span className="tabular text-xs text-ink/50">{item.date}</span>
                        <ArrowRight size={16} strokeWidth={2} className="text-brand" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-brand-ink py-16 text-white">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">{t("ctaTitle")}</h2>
            <p className="mt-3 max-w-[36ch] leading-7 text-white/80">{t("ctaBody")}</p>
          </div>
          <Link href="/contact" className="inline-flex min-h-11 items-center bg-accent px-5">
            {t("ctaButton")}
          </Link>
        </Container>
      </section>
    </main>
  );
}

"use client";

// 客户端：巨型菜单、移动抽屉、Esc 与焦点。

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown, Menu, Plus, Search, X } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { Container } from "@/components/layout/Container";
import { CtaMenu } from "@/components/layout/CtaMenu";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ProductMegaMenu } from "@/components/layout/ProductMegaMenu";
import { SelectionWizard } from "@/components/wizard/SelectionWizard";
import { Link, usePathname } from "@/i18n/navigation";
import { company, loc, type Locale } from "@/content/company";
import { productMenuGroups } from "@/content/productMenu";

const links = [
  { href: "/products" as const, key: "products" },
  { href: "/selection" as const, key: "selection" },
  { href: "/applications" as const, key: "applications" },
  { href: "/about" as const, key: "about" },
  { href: "/service" as const, key: "service" },
  { href: "/news" as const, key: "news" },
  { href: "/contact" as const, key: "contact" },
];

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [wizard, setWizard] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>(0);
  const megaId = useId();

  function openMega() {
    window.clearTimeout(closeTimer.current);
    setMega(true);
  }

  function scheduleCloseMega(event?: MouseEvent<HTMLElement>) {
    const next = event?.relatedTarget;
    // 指针离开文档（截图、切窗口）时 relatedTarget 为空，菜单应保持打开。
    if (!(next instanceof Node)) return;
    if (megaRef.current?.contains(next) || shellRef.current?.contains(next)) return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(false), 280);
  }

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMega(false);
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(closeTimer.current);
  }, []);

  return (
    <>
    <header className="relative sticky top-0 z-50 overflow-visible border-b border-line/80 bg-white">
      {/* 顶部条层级高于下方主导航行（z-20），否则语言下拉菜单会被「获取选型建议」按钮盖住。 */}
      <div className="relative z-[60] hidden border-b border-line bg-white text-sm md:block">
        <Container className="flex items-center justify-between py-1.5">
          <p>
            <a className="hover:text-brand" href={`tel:${company.phone}`}>
              {company.phone}
            </a>
            <span className="mx-2 text-line">|</span>
            <a className="hover:text-brand" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </p>
          <LanguageSwitcher locale={locale} label={t("language")} />
        </Container>
      </div>
      <Container className="relative z-20 flex items-center justify-between gap-3 py-4 md:gap-4">
        <Link href="/" aria-label={loc(company.shortName, locale)}>
          <BrandMark />
        </Link>
        <nav className="hidden items-center gap-5 text-[17px] lg:flex xl:gap-8 xl:text-xl" aria-label="Primary">
          <div
            className="relative"
            ref={megaRef}
            onMouseEnter={openMega}
            onMouseLeave={(event) => scheduleCloseMega(event)}
          >
            <button
              type="button"
              className="product-mega-trigger py-2 transition-colors hover:text-brand"
              aria-expanded={mega}
              aria-controls={megaId}
              onClick={openMega}
            >
              {t("products")}
              <ChevronDown size={16} className="product-mega-trigger-chevron" />
            </button>
          </div>
          {links.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex items-center py-2 transition-colors hover:text-brand"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="md:hidden">
            <LanguageSwitcher locale={locale} label={t("language")} />
          </div>
          {/* 极窄屏（<360px）收进抽屉菜单里的搜索入口，给 logo 和语言按钮腾出空间。 */}
          <Link
            href="/search"
            className="inline-flex min-h-11 min-w-11 items-center justify-center max-[359px]:hidden"
            aria-label={t("search")}
          >
            <Search size={20} />
          </Link>
          <CtaMenu label={t("cta")} onOpenWizard={() => setWizard(true)} />
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? t("close") : t("menu")}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>
      {mega ? (
        <div
          id={megaId}
          ref={shellRef}
          className="product-mega-shell hidden lg:block"
          onMouseEnter={openMega}
          onMouseLeave={(event) => scheduleCloseMega(event)}
        >
          <div className="product-mega-wrap">
            <ProductMegaMenu locale={locale} onNavigate={() => setMega(false)} />
            {/* 面板右上角悬浮关闭按钮，骑在面板角上、避开新品推荐卡片的 NEW 徽标 */}
            <button
              type="button"
              className="product-mega-close"
              aria-label={t("close")}
              onClick={() => setMega(false)}
            >
              <X size={18} />
            </button>
          </div>
        </div>
      ) : null}
      {open ? (
        <div className="border-t border-line bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {/* 产品中心：手风琴折叠，+ 号展开分组列表，避免平铺占满屏幕。 */}
            <button
              type="button"
              className="flex min-h-11 w-full items-center justify-between py-2 text-left"
              aria-expanded={productsOpen}
              onClick={() => setProductsOpen((value) => !value)}
            >
              {t("products")}
              <Plus
                size={18}
                className={"shrink-0 text-ink/60 transition-transform duration-200 " + (productsOpen ? "rotate-45" : "")}
                aria-hidden
              />
            </button>
            <div
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: productsOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div className="my-1 ml-1 flex flex-col border-l border-line pl-4">
                  {productMenuGroups.map((group) => (
                    <Link key={group.id} href={group.href} className="min-h-11 py-2 text-[15px] text-ink/75">
                      {loc(group.title, locale)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {links.slice(1).map((item) => (
              <Link key={item.href} href={item.href} className="min-h-11 py-2">
                {t(item.key)}
              </Link>
            ))}
            <Link href="/search" className="min-h-11 py-2">
              {t("search")}
            </Link>
            <button
              type="button"
              className="min-h-11 bg-accent px-4 py-3 text-center text-white"
              onClick={() => {
                setOpen(false);
                setWizard(true);
              }}
            >
              {t("ctaMenu.wizardTitle")}
            </button>
            <Link href="/contact" className="min-h-11 border border-line px-4 py-3 text-center">
              {t("cta")}
            </Link>
          </Container>
        </div>
      ) : null}
    </header>
    {mega ? (
      <button
        type="button"
        className="product-mega-dim hidden lg:block"
        aria-label={t("close")}
        onClick={() => setMega(false)}
      />
    ) : null}
    {wizard ? <SelectionWizard locale={locale} onClose={() => setWizard(false)} /> : null}
    </>
  );
}

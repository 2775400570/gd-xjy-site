"use client";

// 客户端：左侧分组悬停切换，中间内容按方向滑入；产品过多时分页展示。

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ProductMenuIcon } from "@/components/layout/ProductMenuIcons";
import { loc, type Locale } from "@/content/company";
import { productMenuFeatured, productMenuGroups } from "@/content/productMenu";

/** 中间产品网格为 3 列 × 2 行，每页 6 个；超过则出现翻页条。 */
const MEGA_PAGE_SIZE = 6;

export function ProductMegaMenu({
  locale,
  onNavigate,
}: {
  locale: Locale;
  onNavigate: () => void;
}) {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const [page, setPage] = useState(0);
  const group = productMenuGroups[active] ?? productMenuGroups[0];

  const totalPages = Math.max(1, Math.ceil(group.tiles.length / MEGA_PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const pageTiles = group.tiles.slice(
    safePage * MEGA_PAGE_SIZE,
    safePage * MEGA_PAGE_SIZE + MEGA_PAGE_SIZE,
  );

  function select(index: number) {
    if (index === active) return;
    setDir(index > active ? 1 : -1);
    setActive(index);
    setPage(0);
  }

  function goTo(next: number) {
    if (next < 0 || next >= totalPages || next === safePage) return;
    setDir(next > safePage ? 1 : -1);
    setPage(next);
  }

  const prevLabel = locale === "zh" ? "上一页" : "Previous page";
  const nextLabel = locale === "zh" ? "下一页" : "Next page";

  return (
    <div className="product-mega">
      <nav className="product-mega-nav" aria-label={loc(productMenuGroups[0].title, locale)}>
        {productMenuGroups.map((item, index) => {
          const current = index === active;
          return (
            <button
              key={item.id}
              type="button"
              data-active={current ? "true" : "false"}
              className="product-mega-nav-item"
              aria-current={current ? "true" : undefined}
              onMouseEnter={() => select(index)}
              onFocus={() => select(index)}
              onClick={() => select(index)}
            >
              <span className="product-mega-nav-icon">
                <ProductMenuIcon name={item.icon} />
              </span>
              <span className="product-mega-nav-label">{loc(item.title, locale)}</span>
              <ChevronRight size={16} className="product-mega-nav-chevron" />
            </button>
          );
        })}
      </nav>

      <div className="product-mega-main">
        <div
          key={group.id}
          className="product-mega-pane"
          style={{ ["--mega-dir" as string]: String(dir) }}
        >
          <Link href={group.href} className="product-mega-heading" onClick={onNavigate}>
            <h3 className="product-mega-title">{loc(group.title, locale)}</h3>
            <p className="product-mega-lead">{loc(group.lead, locale)}</p>
          </Link>
          {/* key 含页码：翻页时重放卡片错峰动画 */}
          <ul
            key={`${group.id}-${safePage}`}
            className="product-mega-tiles"
            style={{ ["--mega-dir" as string]: String(dir) }}
          >
            {pageTiles.map((tile, index) => (
              <li key={tile.href + tile.number} style={{ ["--tile-i" as string]: String(index) }}>
                <Link href={tile.href} className="product-mega-tile" onClick={onNavigate}>
                  <span className="product-mega-thumb">
                    {/* SVG 线稿用 img，避免 next/image 对矢量图做栅格优化 */}
                    <img src={tile.image} alt="" />
                  </span>
                  <span className="product-mega-tile-name">
                    <span className="product-mega-num">{tile.number}</span>
                    {loc(tile.name, locale)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {totalPages > 1 && (
            <div className="product-mega-pager" role="navigation" aria-label={prevLabel + " / " + nextLabel}>
              <button
                type="button"
                className="product-mega-page-btn"
                aria-label={prevLabel}
                disabled={safePage === 0}
                onClick={() => goTo(safePage - 1)}
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  className={index === safePage ? "product-mega-dot is-current" : "product-mega-dot"}
                  aria-label={locale === "zh" ? `第 ${index + 1} 页，共 ${totalPages} 页` : `Page ${index + 1} of ${totalPages}`}
                  aria-current={index === safePage ? "true" : undefined}
                  onClick={() => goTo(index)}
                />
              ))}
              <button
                type="button"
                className="product-mega-page-btn"
                aria-label={nextLabel}
                disabled={safePage === totalPages - 1}
                onClick={() => goTo(safePage + 1)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      <Link href={productMenuFeatured.href} className="product-mega-featured" onClick={onNavigate}>
        <span className="product-mega-featured-kicker">
          {loc(productMenuFeatured.kicker, locale)}
          <span className="product-mega-badge">{loc(productMenuFeatured.badge, locale)}</span>
        </span>
        <span className="product-mega-featured-visual">
          <img src={productMenuFeatured.image} alt={loc(productMenuFeatured.alt, locale)} />
        </span>
        <span className="product-mega-featured-copy">
          <span className="product-mega-featured-title">{loc(productMenuFeatured.title, locale)}</span>
          <span className="product-mega-featured-tag">{loc(productMenuFeatured.tagline, locale)}</span>
        </span>
        <span className="product-mega-featured-go" aria-hidden>
          <ChevronRight size={18} />
        </span>
      </Link>
    </div>
  );
}

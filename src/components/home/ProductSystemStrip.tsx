"use client";

// 客户端：桌面悬停展开当前条，触屏点选后再进入详情。

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowUpDown,
  ChevronRight,
  Cylinder,
  GitFork,
  Layers,
  Link2,
  Magnet,
  StretchHorizontal,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { loc, type Locale } from "@/content/company";
import { productStrip } from "@/content/productStrip";

const ICONS = [Magnet, Layers, GitFork, ArrowUpDown, Link2, StretchHorizontal, Cylinder] as const;
const WINDOW = 5;

export function ProductSystemStrip({
  locale,
  learnMore,
  nextLabel,
}: {
  locale: Locale;
  learnMore: string;
  nextLabel: string;
}) {
  const total = productStrip.length;
  const [offset, setOffset] = useState(0);
  const [active, setActive] = useState(0);

  const visible = useMemo(
    () =>
      Array.from({ length: Math.min(WINDOW, total) }, (_, index) => {
        const source = (offset + index) % total;
        return { source, item: productStrip[source], Icon: ICONS[source] };
      }),
    [offset, total],
  );

  const goNext = () => {
    const next = (offset + 1) % total;
    setOffset(next);
    setActive(next);
  };

  return (
    <div className="product-system">
      <div className="product-system-stage">
      <div
        className="product-system-row"
        onMouseLeave={() => setActive(offset)}
      >
        {visible.map(({ source, item, Icon }) => {
          const open = active === source;
          return (
            <Link
              key={item.href}
              href={item.href}
              data-open={open ? "true" : "false"}
              className="product-system-panel"
              onMouseEnter={() => setActive(source)}
              onFocus={() => setActive(source)}
              onClick={(event) => {
                if (
                  event.nativeEvent instanceof PointerEvent &&
                  event.nativeEvent.pointerType === "touch" &&
                  active !== source
                ) {
                  event.preventDefault();
                  setActive(source);
                }
              }}
            >
              <Image
                src={item.image}
                alt={loc(item.alt, locale)}
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
              <span className="product-system-shade" />
              <span className="product-system-glow" aria-hidden />
              <span className="product-system-copy">
                <span className="product-system-title">{loc(item.title, locale)}</span>
                <span className="product-system-tagline">{loc(item.tagline, locale)}</span>
                <span className="product-system-cta">
                  {learnMore}
                  <span aria-hidden> →</span>
                </span>
              </span>
              <span className="product-system-rail">
                <Icon size={28} strokeWidth={1.5} />
                <span>{loc(item.rail, locale)}</span>
              </span>
            </Link>
          );
        })}
      </div>

      <button type="button" className="product-system-next" aria-label={nextLabel} onClick={goNext}>
        <ChevronRight size={22} />
      </button>
      </div>

      <div className="product-system-dots">
        {productStrip.map((item, index) => (
          <button
            key={item.href}
            type="button"
            aria-label={loc(item.title, locale)}
            aria-current={index === active}
            className={index === active ? "is-current" : undefined}
            onClick={() => {
              setOffset(index);
              setActive(index);
            }}
          />
        ))}
      </div>
    </div>
  );
}

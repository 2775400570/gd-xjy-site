"use client";

// 客户端：行业卡分页与左右按钮。桌面一次四张，窄屏一次一张或两张。

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Battery, Car, ChevronLeft, ChevronRight, Cog, Cpu } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/Container";
import { ArrowIcon } from "@/components/brand/ArrowIcon";

const ICONS = {
  car: Car,
  battery: Battery,
  cog: Cog,
  cpu: Cpu,
} as const;

export type IndustryCardView = {
  slug: string;
  href: string;
  image: string;
  alt: string;
  name: string;
  caption: string;
  icon: keyof typeof ICONS;
};

export function IndustryApplications({
  eyebrow,
  title,
  prevLabel,
  nextLabel,
  items,
}: {
  eyebrow: string;
  title: string;
  prevLabel: string;
  nextLabel: string;
  items: IndustryCardView[];
}) {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(4);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const tablet = window.matchMedia("(min-width: 768px)");
    const sync = () => setPageSize(desktop.matches ? 4 : tablet.matches ? 2 : 1);
    sync();
    desktop.addEventListener("change", sync);
    tablet.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      tablet.removeEventListener("change", sync);
    };
  }, []);

  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);

  useEffect(() => {
    setPage(0);
  }, [pageSize]);

  const go = useCallback(
    (next: number) => {
      setPage(((next % pageCount) + pageCount) % pageCount);
    },
    [pageCount],
  );

  const visible = items.slice(safePage * pageSize, safePage * pageSize + pageSize);

  return (
    <section className="industry-band pt-12 pb-7 md:pt-14">
      <Container>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="home-eyebrow flex items-center gap-2.5">
              <span className="h-[3px] w-9 rounded-full bg-accent" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="home-h2 mt-2">{title}</h2>
          </div>
          <div className="flex shrink-0 gap-3">
            <button
              type="button"
              aria-label={prevLabel}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink shadow-[0_6px_18px_rgba(30,60,140,0.08)] transition-[border-color,color,transform] duration-150 ease-out hover:border-brand hover:text-brand active:scale-[0.97]"
              onClick={() => go(safePage - 1)}
            >
              <ChevronLeft size={20} strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label={nextLabel}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink shadow-[0_6px_18px_rgba(30,60,140,0.08)] transition-[border-color,color,transform] duration-150 ease-out hover:border-brand hover:text-brand active:scale-[0.97]"
              onClick={() => go(safePage + 1)}
            >
              <ChevronRight size={20} strokeWidth={2} />
            </button>
          </div>
        </div>

        <ul className="industry-grid mt-7">
          {visible.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li key={item.slug}>
                <Link href={item.href} className="industry-card group">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 768px) 44vw, 90vw"
                    className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                  />
                  <span className="industry-card-shade" aria-hidden />
                  <span className="industry-card-bar">
                    <span className="industry-card-icon">
                      <Icon size={19} strokeWidth={1.8} />
                    </span>
                    <span className="industry-card-copy">
                      <span className="industry-card-label">{item.name}</span>
                      <span className="industry-card-caption">{item.caption}</span>
                    </span>
                    <ArrowIcon size={24} className="industry-card-arrow" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

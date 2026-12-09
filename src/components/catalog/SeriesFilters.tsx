"use client";

// 客户端：按手册工装负载即时筛选，不请求服务器。

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Series } from "@/content/catalog";
import { loc, type Locale } from "@/content/company";

const buckets = [60, 150, 250, 2200, 3000];

export function SeriesFilters({ items, locale }: { items: Series[]; locale: Locale }) {
  const t = useTranslations("products");
  const [load, setLoad] = useState<number | "all">("all");

  const filtered = useMemo(() => {
    if (load === "all") return items;
    return items.filter((item) => item.selectionLoadKg === load);
  }, [items, load]);

  return (
    <div>
      <fieldset className="mt-6">
        <legend className="text-sm">{t("filterLoad")}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            className={`min-h-11 border px-3 ${load === "all" ? "border-brand text-brand" : "border-line"}`}
            onClick={() => setLoad("all")}
          >
            {t("all")}
          </button>
          {buckets.map((bucket) => (
            <button
              key={bucket}
              type="button"
              className={`min-h-11 border px-3 tabular ${load === bucket ? "border-brand text-brand" : "border-line"}`}
              onClick={() => setLoad(bucket)}
            >
              {bucket} kg
            </button>
          ))}
        </div>
      </fieldset>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {filtered.map((item) => (
          <li key={item.id} className="border border-line bg-white p-5">
            <Link href={`/products/${item.categoryId}/${item.id}`} className="text-lg hover:text-brand">
              {item.code} {loc(item.name, locale)}
            </Link>
            <p className="mt-2 text-sm leading-6 text-ink/70">{loc(item.summary, locale)}</p>
            {item.selectionLoadKg ? (
              <p className="mt-2 tabular text-sm">
                {t("selectionLoad")}: {item.selectionLoadKg} kg
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

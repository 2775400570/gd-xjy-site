"use client";

// 客户端：对静态目录做即时过滤，不发请求。

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { searchCatalog } from "@/content/catalog";
import { loc, type Locale } from "@/content/company";

export function SearchPanel({ locale }: { locale: Locale }) {
  const t = useTranslations("search");
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchCatalog(query), [query]);

  return (
    <div>
      <label className="grid max-w-xl gap-2">
        <span className="sr-only">{t("placeholder")}</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("placeholder")}
          className="min-h-11 border border-line bg-white px-3"
        />
      </label>
      {results.length === 0 ? (
        <p className="mt-8">{t("empty")}</p>
      ) : (
        <ul className="mt-8 grid gap-3">
          {results.map((item) => (
            <li key={item.id}>
              <Link href={`/products/${item.categoryId}/${item.id}`} className="hover:text-brand">
                {item.code} {loc(item.name, locale)}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

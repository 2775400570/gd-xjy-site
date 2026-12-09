"use client";

// 客户端：Tab、筛选、搜索、分页、预览与对比都在浏览器完成，不请求服务器。

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  ChevronLeft,
  ChevronRight,
  GitCompare,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SelectionWizard } from "@/components/wizard/SelectionWizard";
import { categories, series, type Series } from "@/content/catalog";
import { loc, type Locale } from "@/content/company";
import {
  COMPARE_MAX,
  PAGE_SIZE,
  categoryCount,
  hubBadge,
  hubIndustries,
  hubStats,
  hubTagLabels,
  hubTabs,
  hubTagsFor,
  hubThumb,
  parseSpeed,
  tabCount,
  type HubTabId,
  type HubTag,
} from "@/content/productHub";

const TAGS: HubTag[] = ["hot", "new", "fast", "heavy", "precise", "modular"];

function seriesTitle(item: Series, locale: Locale) {
  const name = loc(item.name, locale);
  return name.startsWith(item.code) ? name : `${item.code} ${name}`;
}

export function ProductHub({ locale }: { locale: Locale }) {
  const t = useTranslations("products");
  const [tab, setTab] = useState<HubTabId>("all");
  const [types, setTypes] = useState<string[]>([]);
  const [loadMax, setLoadMax] = useState(3000);
  const [speedMax, setSpeedMax] = useState(120);
  const [industries, setIndustries] = useState<string[]>([]);
  const [tag, setTag] = useState<HubTag | null>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [compare, setCompare] = useState<Series[]>([]);
  const [preview, setPreview] = useState<Series | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const [wizard, setWizard] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const tabIds = hubTabs.find((item) => item.id === tab)?.categoryIds ?? null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return series.filter((item) => {
      if (tabIds && !tabIds.includes(item.categoryId)) return false;
      if (types.length && !types.includes(item.categoryId)) return false;
      if (item.selectionLoadKg != null && item.selectionLoadKg > loadMax) return false;
      const speed = parseSpeed(item);
      if (speed != null && speed > speedMax) return false;
      if (industries.length) {
        const hit = industries.some((slug) =>
          hubIndustries.find((entry) => entry.slug === slug)?.related.includes(item.id),
        );
        if (!hit) return false;
      }
      if (tag && !hubTagsFor(item).includes(tag)) return false;
      if (q) {
        const blob = [item.code, item.id, loc(item.name, locale), loc(item.summary, locale)]
          .join(" ")
          .toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }, [tabIds, types, loadMax, speedMax, industries, tag, query, locale]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pages);
  const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [tab, types, loadMax, speedMax, industries, tag, query]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPreview(null);
        setCompareOpen(false);
        setFiltersOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!preview && !compareOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [preview, compareOpen]);

  function toggleType(id: string) {
    setTypes((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  function toggleIndustry(slug: string) {
    setIndustries((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
  }

  function toggleCompare(item: Series) {
    setCompare((current) => {
      if (current.some((entry) => entry.id === item.id)) {
        return current.filter((entry) => entry.id !== item.id);
      }
      if (current.length >= COMPARE_MAX) return current;
      return [...current, item];
    });
  }

  function clearFilters() {
    setTypes([]);
    setLoadMax(3000);
    setSpeedMax(120);
    setIndustries([]);
    setTag(null);
    setQuery("");
    setTab("all");
  }

  const inCompare = (id: string) => compare.some((item) => item.id === id);

  return (
    <div className="product-hub">
      <section className="product-hub-hero">
        <div className="product-hub-hero-copy">
          <h1>{t("h1")}</h1>
          <p className="product-hub-lead">{t("hubLead")}</p>
          <ul className="product-hub-stats">
            <li>
              <strong className="tabular">{hubStats.series}+</strong>
              <span>{t("statSeries")}</span>
            </li>
            <li>
              <strong className="tabular">{hubStats.models}+</strong>
              <span>{t("statModels")}</span>
            </li>
            <li>
              <strong className="tabular">{hubStats.industries}</strong>
              <span>{t("statIndustries")}</span>
            </li>
            <li>
              <strong className="tabular">{hubStats.loadKg} kg</strong>
              <span>{t("statLoad")}</span>
            </li>
          </ul>
        </div>
        <div className="product-hub-hero-visual">
          <img src="/media/menu/maglev.svg" alt="" />
        </div>
      </section>

      <nav className="product-hub-tabs" aria-label={t("h1")}>
        {hubTabs.map((item) => {
          const count = tabCount(item.id);
          return (
            <button
              key={item.id}
              type="button"
              data-active={tab === item.id ? "true" : "false"}
              onClick={() => setTab(item.id)}
            >
              <span>{loc(item.title, locale)}</span>
              <em>
                {item.id === "all" ? `${count}${locale === "zh" ? "款" : ""}` : `${count}${locale === "zh" ? "系列" : ""}`}
              </em>
            </button>
          );
        })}
      </nav>

      <div className="product-hub-layout">
        <aside className={`product-hub-filters${filtersOpen ? " is-open" : ""}`} aria-label={t("filter")}>
          <div className="product-hub-filters-head">
            <h2>{t("filter")}</h2>
            <button type="button" className="product-hub-text-btn" onClick={clearFilters}>
              {t("clear")}
            </button>
          </div>
          <fieldset>
            <legend>{t("type")}</legend>
            {categories.map((category) => (
              <label key={category.id} className="product-hub-check">
                <input
                  type="checkbox"
                  checked={types.includes(category.id)}
                  onChange={() => toggleType(category.id)}
                />
                <span>
                  {loc(category.name, locale)}
                  <i>({categoryCount(category.id)})</i>
                </span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>{t("loadRange")}</legend>
            <input
              type="range"
              min={0}
              max={3000}
              step={50}
              value={loadMax}
              onChange={(event) => setLoadMax(Number(event.target.value))}
            />
            <p className="tabular">0 — {loadMax} kg</p>
          </fieldset>
          <fieldset>
            <legend>{t("speedRange")}</legend>
            <input
              type="range"
              min={0}
              max={120}
              step={1}
              value={speedMax}
              onChange={(event) => setSpeedMax(Number(event.target.value))}
            />
            <p className="tabular">0 — {speedMax} m/min</p>
          </fieldset>
          <fieldset>
            <legend>{t("industry")}</legend>
            {hubIndustries.map((item) => (
              <label key={item.slug} className="product-hub-check">
                <input
                  type="checkbox"
                  checked={industries.includes(item.slug)}
                  onChange={() => toggleIndustry(item.slug)}
                />
                <span>{loc(item.name, locale)}</span>
              </label>
            ))}
          </fieldset>
        </aside>

        <div className="product-hub-main">
          <div className="product-hub-toolbar">
            <button
              type="button"
              className="product-hub-filter-toggle lg:hidden"
              onClick={() => setFiltersOpen((value) => !value)}
            >
              <SlidersHorizontal size={16} />
              {t("filter")}
            </button>
            <label className="product-hub-search">
              <Search size={16} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("searchPh")}
              />
            </label>
          </div>
          <div className="product-hub-chips" role="list">
            {TAGS.map((item) => (
              <button
                key={item}
                type="button"
                role="listitem"
                data-active={tag === item ? "true" : "false"}
                onClick={() => setTag((current) => (current === item ? null : item))}
              >
                {loc(hubTagLabels[item], locale)}
              </button>
            ))}
          </div>

          {slice.length === 0 ? (
            <p className="product-hub-empty">{t("empty")}</p>
          ) : (
            <ul className="product-hub-grid">
              {slice.map((item) => {
                const badge = hubBadge(item);
                const compared = inCompare(item.id);
                return (
                  <li key={item.id}>
                    <article className="product-hub-card">
                      {badge ? (
                        <span className={`product-hub-badge is-${badge}`}>
                          {loc(hubTagLabels[badge], locale)}
                        </span>
                      ) : null}
                      <button
                        type="button"
                        className="product-hub-card-visual"
                        onClick={() => setPreview(item)}
                      >
                        <img src={hubThumb(item)} alt="" />
                      </button>
                      <h3>
                        <button type="button" onClick={() => setPreview(item)}>
                          {seriesTitle(item, locale)}
                        </button>
                      </h3>
                      <p>{loc(item.summary, locale)}</p>
                      <dl>
                        {item.brochure?.speed ? (
                          <>
                            <dt>{t("speed")}</dt>
                            <dd className="tabular">{item.brochure.speed}</dd>
                          </>
                        ) : null}
                        {item.selectionLoadKg ? (
                          <>
                            <dt>{t("selectionLoad")}</dt>
                            <dd className="tabular">{item.selectionLoadKg} kg</dd>
                          </>
                        ) : null}
                        {item.brochure?.accuracy ? (
                          <>
                            <dt>{t("accuracy")}</dt>
                            <dd>{item.brochure.accuracy}</dd>
                          </>
                        ) : null}
                      </dl>
                      <div className="product-hub-card-actions">
                        <Link href={`/products/${item.categoryId}/${item.id}`}>{t("detail")}</Link>
                        <button
                          type="button"
                          data-on={compared ? "true" : "false"}
                          onClick={() => toggleCompare(item)}
                          disabled={!compared && compare.length >= COMPARE_MAX}
                        >
                          <GitCompare size={14} />
                          {compared ? t("compared") : t("compare")}
                        </button>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="product-hub-pager">
            <p>{t("result", { count: filtered.length })}</p>
            <div>
              <button type="button" disabled={safePage <= 1} onClick={() => setPage((value) => value - 1)}>
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: pages }, (_, index) => index + 1).map((item) => (
                <button
                  key={item}
                  type="button"
                  data-active={item === safePage ? "true" : "false"}
                  onClick={() => setPage(item)}
                >
                  {item}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage >= pages}
                onClick={() => setPage((value) => value + 1)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <p>{t("perPage")}</p>
          </div>
        </div>
      </div>

      <section className="product-hub-cta">
        <div>
          <h2>{t("ctaTitle")}</h2>
          <ol>
            <li>
              <strong>1</strong>
              <span>
                {t("step1")}
                <em>{t("wizardHint")}</em>
              </span>
            </li>
            <li>
              <strong>2</strong>
              <span>
                {t("step2")}
                <em>{t("wizardHint2")}</em>
              </span>
            </li>
            <li>
              <strong>3</strong>
              <span>
                {t("step3")}
                <em>{t("wizardHint3")}</em>
              </span>
            </li>
          </ol>
        </div>
        <button type="button" className="product-hub-cta-btn" onClick={() => setWizard(true)}>
          {t("ctaStart")}
        </button>
      </section>

      <nav className="product-hub-tools" aria-label={t("tools")}>
        <Link href="/selection">{t("toolSelect")}</Link>
        <Link href="/applications">{t("toolCases")}</Link>
        <Link href="/contact">{t("toolContact")}</Link>
      </nav>

      {compare.length > 0 ? (
        <div className="product-hub-compare-bar">
          <p>
            {t("compareTitle")} · {compare.length}/{COMPARE_MAX}
          </p>
          <ul>
            {compare.map((item) => (
              <li key={item.id}>
                {item.code}
                <button type="button" aria-label={t("remove")} onClick={() => toggleCompare(item)}>
                  <X size={12} />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setCompareOpen(true)}>
            {t("compareOpen")}
          </button>
        </div>
      ) : null}

      {preview ? (
        <div className="product-hub-modal" role="dialog" aria-modal="true" aria-label={t("preview")}>
          <button type="button" className="product-hub-modal-dim" aria-label={t("preview")} onClick={() => setPreview(null)} />
          <div className="product-hub-modal-card">
            <button type="button" className="product-hub-modal-x" onClick={() => setPreview(null)}>
              <X size={18} />
            </button>
            <div className="product-hub-modal-visual">
              <img src={hubThumb(preview)} alt="" />
            </div>
            <div>
              <p className="tabular text-brand">{preview.code}</p>
              <h2>{loc(preview.name, locale)}</h2>
              <p>{loc(preview.summary, locale)}</p>
              <dl className="product-hub-modal-dl">
                {preview.brochure?.speed ? (
                  <>
                    <dt>{t("speed")}</dt>
                    <dd>{preview.brochure.speed}</dd>
                  </>
                ) : null}
                {preview.selectionLoadKg ? (
                  <>
                    <dt>{t("selectionLoad")}</dt>
                    <dd>{preview.selectionLoadKg} kg</dd>
                  </>
                ) : null}
                {preview.brochure?.payload ? (
                  <>
                    <dt>{t("payload")}</dt>
                    <dd>{preview.brochure.payload}</dd>
                  </>
                ) : null}
                {preview.brochure?.accuracy ? (
                  <>
                    <dt>{t("accuracy")}</dt>
                    <dd>{preview.brochure.accuracy}</dd>
                  </>
                ) : null}
              </dl>
              <p className="product-hub-note">{t("pendingDims")}</p>
              <div className="product-hub-card-actions">
                <Link href={`/products/${preview.categoryId}/${preview.id}`} onClick={() => setPreview(null)}>
                  {t("detail")}
                </Link>
                <button type="button" onClick={() => toggleCompare(preview)}>
                  {inCompare(preview.id) ? t("compared") : t("compare")}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {compareOpen ? (
        <div className="product-hub-modal" role="dialog" aria-modal="true" aria-label={t("compareTitle")}>
          <button type="button" className="product-hub-modal-dim" onClick={() => setCompareOpen(false)} />
          <div className="product-hub-compare-card">
            <header>
              <h2>{t("compareTitle")}</h2>
              <p>{t("compareMax")}</p>
              <button type="button" onClick={() => setCompareOpen(false)}>
                <X size={18} />
              </button>
            </header>
            {compare.length < 2 ? (
              <p className="product-hub-empty">{t("compareEmpty")}</p>
            ) : (
              <div className="product-hub-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>{t("param")}</th>
                      {compare.map((item) => (
                        <th key={item.id}>
                          {item.code}
                          <button type="button" onClick={() => toggleCompare(item)}>
                            <X size={12} />
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>{t("h1")}</th>
                      {compare.map((item) => (
                        <td key={item.id}>{loc(item.name, locale)}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>{t("speed")}</th>
                      {compare.map((item) => (
                        <td key={item.id}>{item.brochure?.speed ?? "—"}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>{t("payload")}</th>
                      {compare.map((item) => (
                        <td key={item.id}>{item.brochure?.payload ?? "—"}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>{t("selectionLoad")}</th>
                      {compare.map((item) => (
                        <td key={item.id}>{item.selectionLoadKg ? `${item.selectionLoadKg} kg` : "—"}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>{t("accuracy")}</th>
                      {compare.map((item) => (
                        <td key={item.id}>{item.brochure?.accuracy ?? "—"}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      ) : null}

      {wizard ? <SelectionWizard locale={locale} onClose={() => setWizard(false)} /> : null}
    </div>
  );
}

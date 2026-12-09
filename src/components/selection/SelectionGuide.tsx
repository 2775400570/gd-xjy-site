"use client";

// 选型指南页：参照 2026-12 参考稿一比一实现。
// 交互：场景卡选择联动推荐方案、参数下拉、方案标签页 + 左右翻页、智能选型助手弹窗。

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  BatteryCharging,
  Car,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Cpu,
  Download,
  Factory,
  FileText,
  Gauge,
  Headphones,
  LayoutGrid,
  Layers,
  ListOrdered,
  MessageSquareText,
  MousePointerClick,
  Play,
  Scale,
  SlidersHorizontal,
  Sparkles,
  Weight,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/Container";
import { HomeStats } from "@/components/home/HomeStats";
import { ArrowIcon } from "@/components/brand/ArrowIcon";
import { SelectionWizard } from "@/components/wizard/SelectionWizard";
import { loc, type Locale } from "@/content/company";
import {
  selectionGuideCombos,
  selectionGuideFiles,
  selectionGuideFlow,
  selectionGuideHero,
  selectionGuideParams,
  selectionGuideRecommend,
  selectionGuideScenes,
  selectionGuideStats,
  selectionGuideTabLists,
  selectionGuideTools,
  type GuideCombo,
} from "@/content/selectionGuide";

const SCENE_ICONS = {
  factory: Factory,
  battery: BatteryCharging,
  car: Car,
  cpu: Cpu,
  grid: LayoutGrid,
} as const;

const STEP_ICONS = [MousePointerClick, SlidersHorizontal, Layers, ClipboardList, MessageSquareText] as const;

const FIELD_ICONS = { pallet: Layers, speed: Gauge, load: Weight, station: ListOrdered } as const;

const TOOL_ICONS = { sparkle: Sparkles, compare: Scale, config: SlidersHorizontal, headset: Headphones } as const;

export function SelectionGuide({ locale }: { locale: Locale }) {
  const [wizardOpen, setWizardOpen] = useState(false);
  const [scene, setScene] = useState("factory");
  const [sceneIndex, setSceneIndex] = useState(0);
  const [sceneDir, setSceneDir] = useState(1);
  const [sceneTick, setSceneTick] = useState(0);
  const [sceneReduce, setSceneReduce] = useState(false);
  const [params, setParams] = useState<Record<string, number>>({ palletType: 0, speed: 1, load: 0, stations: 0 });
  const [tab, setTab] = useState(0);
  const [comboIndex, setComboIndex] = useState(0);
  const [fileTab, setFileTab] = useState(0);

  const sceneCount = selectionGuideScenes.length;
  const sceneSlide = selectionGuideScenes[sceneIndex] ?? selectionGuideScenes[0];
  const SceneSlideIcon = SCENE_ICONS[sceneSlide.icon];

  // 减少动效偏好
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setSceneReduce(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  // 场景全屏轮播：自动播放；每次切换（含手动）后重置 6.2s 计时，同首页
  useEffect(() => {
    if (sceneReduce) return;
    const id = window.setInterval(() => goScene(sceneIndex + 1, 1), 6200);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneIndex, sceneReduce]);

  function goScene(next: number, direction: number) {
    setSceneDir(direction);
    setSceneIndex(((next % sceneCount) + sceneCount) % sceneCount);
    setSceneTick((value) => value + 1);
  }

  // 标签页 0 跟随场景联动，其余三个为固定列表
  const combos = useMemo<GuideCombo[]>(
    () => (tab === 0 ? (selectionGuideCombos[scene] ?? []) : (selectionGuideTabLists[tab - 1] ?? [])),
    [tab, scene],
  );
  const combo = combos[Math.min(comboIndex, Math.max(combos.length - 1, 0))];

  function pickScene(id: string) {
    setScene(id);
    setSceneIndex(selectionGuideScenes.findIndex((s) => s.id === id));
    setSceneTick((value) => value + 1);
    setTab(0);
    setComboIndex(0);
  }

  function pickTab(index: number) {
    setTab(index);
    setComboIndex(0);
  }

  function stepTarget(anchor: string) {
    if (anchor.startsWith("/")) return anchor;
    const el = document.querySelector(anchor);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="bg-[#f4f6fb] pb-8">
      {/* 轮播与数据卡同层（同首页）：卡贴轮播底边，translateY(50%) 上半压图、下半悬出。 */}
      <div className="home-hero-stack">
      {/* ===== 顶部：全屏满宽大图轮播（参照首页 Hero 形式） ===== */}
      <section
        id="guide-scenes"
        className="relative isolate h-[68dvh] min-h-[520px] w-full overflow-hidden bg-[#0b1220] text-white scroll-mt-24 md:h-[74dvh] md:min-h-[600px] lg:h-[80dvh]"
        aria-roledescription="carousel"
        aria-label={loc(sceneSlide.name, locale)}
      >
        {selectionGuideScenes.map((item, i) => {
          const active = i === sceneIndex;
          return (
            <div
              key={item.id}
              className="absolute inset-0"
              aria-hidden={!active}
              style={{
                zIndex: active ? 2 : 1,
                opacity: active ? 1 : 0,
                transform: active ? "translate3d(0,0,0)" : `translate3d(${sceneDir > 0 ? -6 : 6}%,0,0)`,
                transition: "opacity 780ms cubic-bezier(0.22,1,0.36,1), transform 780ms cubic-bezier(0.22,1,0.36,1)",
                pointerEvents: active ? "auto" : "none",
              }}
            >
              <div className={active && !sceneReduce ? "hero-kenburns absolute inset-0 overflow-hidden" : "absolute inset-0 overflow-hidden"}>
                <Image
                  src={item.image}
                  alt={loc(item.name, locale)}
                  fill
                  priority={i === 0}
                  className="object-cover object-center"
                  sizes="100vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/15" />
              {active && !sceneReduce ? (
                <div className="hero-scan pointer-events-none absolute inset-y-0 left-0 w-1/3" />
              ) : null}
            </div>
          );
        })}

        <div className="relative z-10 mx-auto flex h-full w-full max-w-content flex-col justify-end px-5 pb-28 sm:px-6 md:justify-center md:px-8 md:pb-28 lg:px-10 xl:px-16">
          <p className="tabular text-xs tracking-[0.32em] text-white/65 sm:text-sm">
            0{sceneIndex + 1} — 0{sceneCount}
          </p>
          <div key={sceneSlide.id + "-" + sceneTick} className={sceneReduce ? "" : "hero-copy-in"}>
            <h1 className="mt-3 flex items-center gap-3 text-[1.75rem] font-semibold leading-[1.15] sm:text-4xl md:mt-5 md:text-5xl lg:text-6xl">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/50 bg-white/10 text-white md:h-12 md:w-12">
                <SceneSlideIcon size={22} strokeWidth={1.8} />
              </span>
              {loc(sceneSlide.name, locale)}
            </h1>
            <p className="mt-3 max-w-[46ch] text-sm leading-7 text-white/85 sm:text-base md:mt-4">
              {loc(sceneSlide.lead, locale)}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  pickScene(sceneSlide.id);
                  stepTarget("#guide-recommend");
                }}
                className="inline-flex min-h-11 items-center justify-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 px-6 text-white transition-transform duration-150 ease-out active:scale-[0.97]"
              >
                <Sparkles size={16} aria-hidden />
                {loc(selectionGuideParams.submit, locale)}
              </button>
              <button
                type="button"
                onClick={() => setWizardOpen(true)}
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-white/70 px-6 text-white transition-colors hover:bg-white/10"
              >
                <Play size={15} aria-hidden />
                {loc(selectionGuideHero.ctaWizard, locale)}
              </button>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3 sm:mt-10 md:gap-6">
            <div className="flex flex-1 gap-2 md:max-w-sm">
              {selectionGuideScenes.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  className="relative h-11 min-w-0 flex-1"
                  aria-label={loc(item.name, locale)}
                  aria-current={i === sceneIndex}
                  onClick={() => goScene(i, i > sceneIndex ? 1 : -1)}
                >
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/35" />
                  <span
                    key={`${item.id}-${sceneTick}-${i === sceneIndex ? "on" : "off"}`}
                    className="absolute inset-x-0 top-1/2 h-0.5 origin-left -translate-y-1/2 bg-white"
                    style={{
                      transform: i === sceneIndex ? undefined : "scaleX(0)",
                      animation:
                        i === sceneIndex && !sceneReduce ? `heroProgress 6200ms linear forwards` : "none",
                    }}
                  />
                </button>
              ))}
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center border border-white/50 transition-transform duration-150 ease-out hover:bg-white/10 active:scale-[0.97]"
                aria-label={locale === "zh" ? "上一个场景" : "Previous scene"}
                onClick={() => goScene(sceneIndex - 1, -1)}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center border border-white/50 transition-transform duration-150 ease-out hover:bg-white/10 active:scale-[0.97]"
                aria-label={locale === "zh" ? "下一个场景" : "Next scene"}
                onClick={() => goScene(sceneIndex + 1, 1)}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

        {/* 数据卡：复用首页 HomeStats（同尺寸/同字号/同计数动画），叠在轮播底边。 */}
        <div className="home-stats-overlay">
          <Container>
            <HomeStats
              locale={locale}
              areaLabel={loc(selectionGuideStats[0].label, locale)}
              loadLabel={loc(selectionGuideStats[1].label, locale)}
              patentLabel={loc(selectionGuideStats[2].label, locale)}
              peopleLabel={loc(selectionGuideStats[3].label, locale)}
            />
          </Container>
        </div>
      </div>

      <Container>
        {/* ===== 智能选型流程 ===== */}
        <section className="home-band">
          <div className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-ink md:text-2xl">
              <span className="h-5 w-1 rounded-full bg-gradient-to-b from-sky-500 to-blue-600" aria-hidden />
              {loc(selectionGuideFlow.title, locale)}
            </h2>
            <button
              type="button"
              onClick={() => stepTarget("#guide-scenes")}
              className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
            >
              {loc(selectionGuideFlow.more, locale)}
              <ArrowIcon />
            </button>
          </div>
          <div className="mt-6 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-50/40 p-4 md:p-6">
            <ol className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 lg:grid-cols-5">
              {selectionGuideFlow.steps.map((step, index) => {
                const Icon = STEP_ICONS[index];
                const first = index === 0;
                const inner = (
                  <>
                    <span
                      className={
                        first
                          ? "grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-sky-900/30"
                          : "grid h-12 w-12 place-items-center rounded-xl border border-line bg-white text-brand transition-colors group-hover:border-brand"
                      }
                    >
                      <Icon size={22} aria-hidden />
                    </span>
                    <span className={first ? "mt-2 block text-xs font-semibold tabular text-brand" : "mt-2 block text-xs font-semibold tabular text-brand/70"}>
                      {step.num}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold leading-5 text-ink md:text-[15px]">
                      {loc(step.title, locale)}
                    </span>
                  </>
                );
                const cardCls =
                  "group flex h-full flex-col items-center rounded-xl px-3 py-4 text-center shadow-[0_2px_8px_rgba(30,94,255,0.06)] transition-colors " +
                  (first
                    ? "border border-brand/45 bg-white ring-1 ring-brand/30"
                    : "border border-line bg-white hover:border-brand/50");
                return (
                  <li key={step.num} className="relative flex items-stretch gap-1.5">
                    {step.anchor.startsWith("/") ? (
                      <Link href={step.anchor as "/contact"} className={cardCls}>
                        {inner}
                      </Link>
                    ) : (
                      <button type="button" onClick={() => stepTarget(step.anchor)} className={cardCls + " w-full cursor-pointer"}>
                        {inner}
                      </button>
                    )}
                    {index < selectionGuideFlow.steps.length - 1 && (
                      <ChevronRight size={16} aria-hidden className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-brand/50 lg:block" />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ===== 关键参数配置：白色大卡容器 ===== */}
        <section id="guide-params" className="scroll-mt-24 pt-14">
          <div className="rounded-2xl border border-line/70 bg-white p-5 shadow-[0_2px_8px_rgba(30,94,255,0.06)] md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-ink md:text-2xl">
                <span className="h-5 w-1 rounded-full bg-gradient-to-b from-sky-500 to-blue-600" aria-hidden />
                {loc(selectionGuideParams.title, locale)}
              </h2>
              <div className="flex items-center gap-2">
                <span className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-4 text-sm font-semibold text-white">
                  {loc(selectionGuideParams.quick, locale)}
                  <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[11px]">
                    {loc(selectionGuideParams.quickBadge, locale)}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setWizardOpen(true)}
                  className="inline-flex min-h-9 items-center rounded-full border border-line px-4 text-sm font-medium text-ink/80 transition-colors hover:border-brand hover:text-brand"
                >
                  {loc(selectionGuideParams.advanced, locale)}
                </button>
              </div>
            </div>
            <p className="mt-1.5 text-sm text-ink/55">{loc(selectionGuideParams.lead, locale)}</p>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
              <form
                className="grid gap-4 sm:grid-cols-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  stepTarget("#guide-recommend");
                }}
              >
                {selectionGuideParams.fields.map((field) => {
                  const Icon = FIELD_ICONS[field.icon];
                  return (
                    <label key={field.id} className="block">
                      <span className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-ink">
                        <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand/10 text-brand">
                          <Icon size={15} aria-hidden />
                        </span>
                        {loc(field.label, locale)}
                      </span>
                      <span className="relative block">
                        <select
                          className="min-h-11 w-full appearance-none rounded-xl border border-line bg-white px-3.5 pr-9 text-[15px] text-ink outline-none transition-colors focus:border-brand"
                          value={params[field.id] ?? 0}
                          onChange={(event) =>
                            setParams((prev) => ({ ...prev, [field.id]: Number(event.target.value) }))
                          }
                        >
                          {field.options.map((option, index) => (
                            <option key={option.en} value={index}>
                              {loc(option, locale)}
                            </option>
                          ))}
                        </select>
                        <ChevronRight
                          size={16}
                          aria-hidden
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-ink/40"
                        />
                      </span>
                    </label>
                  );
                })}
                <div className="flex justify-center sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-10 text-[15px] font-semibold text-white shadow-lg shadow-sky-900/30 transition-transform active:scale-[0.98]"
                  >
                    <Sparkles size={16} aria-hidden />
                    {loc(selectionGuideParams.submit, locale)}
                  </button>
                </div>
              </form>
              <div className="relative min-h-[180px] overflow-hidden rounded-2xl border border-line/70 bg-gradient-to-br from-sky-50 to-blue-100 lg:min-h-0">
                <Image
                  src={selectionGuideParams.image}
                  alt={loc(selectionGuideParams.imageAlt, locale)}
                  fill
                  className="rounded-xl object-contain p-2"
                  sizes="(min-width: 1024px) 30vw, 100vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===== 推荐产品方案 ===== */}
        <section id="guide-recommend" className="scroll-mt-24 pt-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-ink md:text-2xl">
              <span className="h-5 w-1 rounded-full bg-gradient-to-b from-sky-500 to-blue-600" aria-hidden />
              {loc(selectionGuideRecommend.title, locale)}
            </h2>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
            >
              {loc(selectionGuideRecommend.more, locale)}
              <ArrowIcon />
            </Link>
          </div>
          <p className="mt-1.5 text-sm text-ink/55">{loc(selectionGuideRecommend.lead, locale)}</p>

          <div className="mt-5 flex flex-wrap items-center gap-2" role="tablist">
            {selectionGuideRecommend.tabs.map((item, index) => (
              <button
                key={item.en}
                type="button"
                role="tab"
                aria-selected={tab === index}
                onClick={() => pickTab(index)}
                className={
                  "inline-flex min-h-9 items-center rounded-full px-4 text-sm font-medium transition-colors " +
                  (tab === index
                    ? "bg-brand text-white shadow-sm shadow-brand/40"
                    : "border border-line bg-white text-ink/75 hover:border-brand hover:text-brand")
                }
              >
                {loc(item, locale)}
              </button>
            ))}
          </div>

          <div className="relative mt-5">
            {combo ? (
              <article
                key={tab + "-" + scene + "-" + comboIndex}
                className="grid overflow-hidden rounded-3xl border border-line/70 bg-white shadow-[0_20px_50px_-24px_rgba(22,48,86,0.4)] md:grid-cols-[0.9fr_1.1fr]"
              >
                <div className="relative min-h-[200px] bg-gradient-to-br from-slate-100 to-slate-200 md:min-h-[300px]">
                  <Image
                    src={combo.image}
                    alt={loc(combo.imageAlt, locale)}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 45vw, 100vw"
                  />
                </div>
                <div className="flex flex-col p-6 md:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-md bg-gradient-to-r from-sky-500 to-blue-600 px-2.5 py-1 text-xs font-semibold text-white">
                      {loc(combo.badge, locale)}
                    </span>
                    <span className="inline-flex items-center rounded-md border border-brand/30 bg-brand/5 px-2.5 py-1 text-xs font-medium text-brand">
                      {loc(combo.tag, locale)}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold tracking-tight text-ink md:text-2xl">
                    {loc(combo.title, locale)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-ink/60">{loc(combo.desc, locale)}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
                    {combo.specs.map((spec) => (
                      <div key={spec.label.en} className="border-l-2 border-brand/25 pl-3">
                        <dt className="order-2 text-xs leading-4 text-ink/55">{loc(spec.label, locale)}</dt>
                        <dd className="text-[17px] font-bold tabular leading-tight text-brand">
                          {loc(spec.value, locale)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <Link
                      href={combo.href}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-transform active:scale-[0.97]"
                    >
                      {loc(selectionGuideRecommend.viewDetail, locale)}
                      <ArrowIcon />
                    </Link>
                    <Link
                      href={combo.href}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-medium text-ink/80 transition-colors hover:border-brand hover:text-brand"
                    >
                      <Download size={15} aria-hidden />
                      {loc(selectionGuideRecommend.download, locale)}
                    </Link>
                    <Link
                      href="/products"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-medium text-ink/80 transition-colors hover:border-brand hover:text-brand"
                    >
                      <Scale size={15} aria-hidden />
                      {loc(selectionGuideRecommend.compare, locale)}
                    </Link>
                  </div>
                </div>
              </article>
            ) : null}

            {combos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label={locale === "zh" ? "上一个方案" : "Previous solution"}
                  onClick={() => setComboIndex((index) => (index - 1 + combos.length) % combos.length)}
                  className="absolute -left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-ink shadow-md transition-colors hover:border-brand hover:text-brand md:grid"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label={locale === "zh" ? "下一个方案" : "Next solution"}
                  onClick={() => setComboIndex((index) => (index + 1) % combos.length)}
                  className="absolute -right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-ink shadow-md transition-colors hover:border-brand hover:text-brand md:grid"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>
        </section>

        {/* ===== 实用工具与服务 ===== */}
        <section className="pt-14">
          <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-ink md:text-2xl">
            <span className="h-5 w-1 rounded-full bg-gradient-to-b from-sky-500 to-blue-600" aria-hidden />
            {loc(selectionGuideTools.title, locale)}
          </h2>
          <p className="mt-1.5 text-sm text-ink/55">{loc(selectionGuideTools.lead, locale)}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {selectionGuideTools.cards.map((card) => {
              const Icon = TOOL_ICONS[card.icon];
              const tone =
                card.icon === "sparkle"
                  ? { icon: "bg-[#eaf2ff] text-blue-600", title: "text-blue-700" }
                  : card.icon === "compare"
                    ? { icon: "bg-[#e8f7ee] text-emerald-600", title: "text-emerald-700" }
                    : card.icon === "config"
                      ? { icon: "bg-[#f0ebff] text-violet-600", title: "text-violet-700" }
                      : { icon: "bg-[#fff4e8] text-orange-600", title: "text-orange-700" };
              const inner = (
                <>
                  <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-xl " + tone.icon}>
                    <Icon size={20} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={"block text-[15px] font-bold " + tone.title}>{loc(card.title, locale)}</span>
                    <span className="mt-0.5 block text-[13px] leading-5 text-ink/55">{loc(card.desc, locale)}</span>
                  </span>
                </>
              );
              const cls =
                "group flex h-full items-center gap-3 rounded-2xl border border-line/70 bg-white p-4 transition-all hover:-translate-y-1 hover:shadow-[0_16px_34px_-18px_rgba(30,79,179,0.5)]";
              return (
                <li key={card.title.en}>
                  {card.href ? (
                    <Link href={card.href} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <button type="button" onClick={() => setWizardOpen(true)} className={cls + " w-full text-left"}>
                      {inner}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* ===== 资料与支持 ===== */}
        <section id="guide-files" className="scroll-mt-24 pb-6 pt-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-ink md:text-2xl">
              <span className="h-5 w-1 rounded-full bg-gradient-to-b from-sky-500 to-blue-600" aria-hidden />
              {loc(selectionGuideFiles.title, locale)}
            </h2>
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={loc(selectionGuideFiles.title, locale)}>
              {selectionGuideFiles.tabs.map((item, index) => (
                <button
                  key={item.en}
                  type="button"
                  role="tab"
                  aria-selected={fileTab === index}
                  onClick={() => setFileTab(index)}
                  className={
                    "inline-flex min-h-9 items-center rounded-full px-4 text-sm font-medium transition-colors " +
                    (fileTab === index
                      ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sm shadow-brand/40"
                      : "border border-line bg-white text-ink/75 hover:border-brand hover:text-brand")
                  }
                >
                  {loc(item, locale)}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <ul className="divide-y divide-line/70 overflow-hidden rounded-2xl border border-line/70 bg-white shadow-[0_2px_8px_rgba(30,94,255,0.06)]">
              {selectionGuideFiles.files.map((file) => (
                <li key={file.name.en}>
                  <Link
                    href={file.href}
                    className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-sky-50/60"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-red-50 text-red-500">
                      <FileText size={17} aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block truncate text-[15px] font-semibold text-ink">
                        {loc(file.name, locale)}
                      </span>
                      <span className="block text-xs text-ink/50">
                        {loc(file.meta, locale)} · {file.size}
                      </span>
                    </span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-brand transition-colors group-hover:text-brand hover:border-brand hover:text-brand">
                      <Download size={15} aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="relative overflow-hidden rounded-2xl border border-line/70 bg-white p-5 shadow-[0_2px_8px_rgba(30,94,255,0.06)]">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white">
                  <Scale size={17} aria-hidden />
                </span>
                <div>
                  <p className="text-[15px] font-bold text-ink">{loc(selectionGuideFiles.compare.title, locale)}</p>
                  <p className="text-xs text-ink/55">{loc(selectionGuideFiles.compare.lead, locale)}</p>
                </div>
              </div>
              <ul className="mt-4 grid grid-cols-3 gap-2.5">
                {selectionGuideFiles.compare.minis.map((mini) => (
                  <li
                    key={mini.code}
                    className="overflow-hidden rounded-xl border border-line/70 bg-gradient-to-b from-sky-50/70 to-white text-center"
                  >
                    <span className="block bg-gradient-to-r from-sky-500 to-blue-600 py-1.5 text-[12px] font-bold text-white">
                      {mini.code} {loc(mini.name, locale)}
                    </span>
                    <ul className="space-y-1.5 px-2.5 py-2.5 text-left">
                      {mini.points.map((pt) => (
                        <li key={pt.en} className="flex items-center gap-1.5 text-[11px] text-ink/75">
                          <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0 text-emerald-500" aria-hidden>
                            <circle cx="6" cy="6" r="6" fill="currentColor" opacity="0.15" />
                            <path d="M3.5 6.2 5.2 8 8.5 4.4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {loc(pt, locale)}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <Link
                href={selectionGuideFiles.compare.href}
                className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-5 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
              >
                {loc(selectionGuideFiles.compare.cta, locale)}
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>
      </Container>

      {wizardOpen ? <SelectionWizard locale={locale} onClose={() => setWizardOpen(false)} /> : null}
    </div>
  );
}

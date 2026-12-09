"use client";

// 客户端：沉浸式选型向导。步骤状态、焦点圈与滚动锁定；推荐只读手册白名单。

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { ArrowRight, Check, MessageCircleQuestion, RotateCcw, X } from "lucide-react";
import { series } from "@/content/catalog";
import { loc, type Locale } from "@/content/company";
import {
  emptyWizardDraft,
  isLoadKg,
  isProcessId,
  isSceneId,
  recommendSeriesIds,
  sanitizeNote,
  toggleId,
  wizardLoads,
  wizardProcesses,
  wizardScenes,
  type WizardDraft,
} from "@/content/wizard";
import { writeWizardDraft } from "@/lib/wizard";
import { Link } from "@/i18n/navigation";
import { WizardChat } from "@/components/wizard/WizardChat";
import { WizardCheckIcon, WizardFactoryArt, WizardIcon } from "@/components/wizard/WizardIcons";

type Step = 1 | 2 | 3 | 4;

const STEP_META: Array<{ label: string; hint: string }> = [
  { label: "stepScene", hint: "stepSceneHint" },
  { label: "stepNeed", hint: "stepNeedHint" },
  { label: "stepParam", hint: "stepParamHint" },
  { label: "stepResult", hint: "stepResultHint" },
];

function focusables(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), textarea, input, select")].filter(
    (el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true",
  );
}

export function SelectionWizard({ locale, onClose }: { locale: Locale; onClose: () => void }) {
  const t = useTranslations("wizard");
  const titleId = useId();
  const dialog = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<Step>(1);
  const [draft, setDraft] = useState<WizardDraft>(emptyWizardDraft);
  const [hint, setHint] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialog.current) return;
      const nodes = focusables(dialog.current);
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const lang: Locale = locale === "zh" ? "zh" : "en";
  const picks = series.filter((item) => recommendSeriesIds(draft).includes(item.id));

  function next() {
    if (step === 1 && draft.scenes.length === 0) {
      setHint(t("needScene"));
      return;
    }
    if (step === 3 && draft.loadKg == null) {
      setHint(t("needLoad"));
      return;
    }
    setHint("");
    setStep((value) => (value === 4 ? 4 : ((value + 1) as Step)));
  }

  function restart() {
    setDraft(emptyWizardDraft);
    setHint("");
    setStep(1);
  }

  const node = (
    <div
      className="wizard-root"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <span className="wizard-backdrop" aria-hidden />
      <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} className="wizard-shell">
        {/* 左侧品牌面板 */}
        <aside className="wiz-brand">
          <p className="wiz-brand-kicker">
            <span className="wiz-brand-star" aria-hidden>
              ✦
            </span>
            {t("title")}
          </p>
          <h2 id={titleId} className="wiz-brand-h">
            {t("lead")}
          </h2>
          <div className="wiz-brand-art">
            <WizardFactoryArt />
          </div>
          <ul className="wiz-brand-points">
            {(["leftB1", "leftB2", "leftB3", "leftB4"] as const).map((key) => (
              <li key={key}>
                <span className="wiz-brand-check" aria-hidden>
                  <WizardCheckIcon />
                </span>
                <div>
                  <strong>{t(key)}</strong>
                  <span>{t(`${key}d`)}</span>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        {/* 右侧步骤区 */}
        <section className="wiz-main">
          <button type="button" className="wizard-close" onClick={onClose} aria-label={t("close")}>
            <X size={18} />
          </button>

          <ol className="wiz-progress">
            {STEP_META.map((meta, index) => {
              const n = (index + 1) as Step;
              return (
                <li key={meta.label} data-active={step === n ? "true" : "false"} data-done={step > n ? "true" : "false"}>
                  <span>{n}</span>
                  <div>
                    <strong>{t(meta.label)}</strong>
                    <em>{t(meta.hint)}</em>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="wiz-body" key={step}>
            {step === 1 ? (
              <>
                <header className="wiz-step-head">
                  <h3>{t("sceneTitle")}</h3>
                  <p>{t("sceneDesc")}</p>
                </header>
                <div className="wiz-scenes">
                  {wizardScenes.map((item) => {
                    const on = draft.scenes.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className="wiz-scene"
                        aria-pressed={on}
                        onClick={() => {
                          if (!isSceneId(item.id)) return;
                          setDraft((d) => ({ ...d, scenes: toggleId(d.scenes, item.id, 8) }));
                        }}
                      >
                        <span className="wiz-scene-img">
                          <Image
                            src={`/media/wiz-scene-${item.id}.png`}
                            alt={item.title[lang]}
                            fill
                            sizes="(max-width: 640px) 45vw, 220px"
                            className="object-cover"
                          />
                          <span className="wiz-scene-check" aria-hidden>
                            <Check size={13} strokeWidth={3} />
                          </span>
                        </span>
                        <strong>{item.title[lang]}</strong>
                        <span className="wiz-scene-desc">{item.desc[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : null}

            {step === 2 ? (
              <>
                <header className="wiz-step-head">
                  <h3>{t("needTitle")}</h3>
                  <p>{t("needHint")}</p>
                </header>
                <div className="wizard-pills">
                  {wizardProcesses.map((item) => {
                    const on = draft.processes.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className="wizard-pill"
                        aria-pressed={on}
                        onClick={() => {
                          if (!isProcessId(item.id)) return;
                          setDraft((d) => ({ ...d, processes: toggleId(d.processes, item.id, 6) }));
                        }}
                      >
                        <span className="wizard-pill-ico" aria-hidden>
                          <WizardIcon name={item.icon} />
                        </span>
                        {item.title[lang]}
                      </button>
                    );
                  })}
                </div>
                <label className="wizard-note">
                  {t("processNote")}
                  <textarea
                    rows={3}
                    maxLength={200}
                    value={draft.processNote}
                    placeholder={t("processNotePh")}
                    onChange={(event) => setDraft((d) => ({ ...d, processNote: sanitizeNote(event.target.value) }))}
                  />
                </label>
              </>
            ) : null}

            {step === 3 ? (
              <div className="wizard-params">
                <header className="wiz-step-head">
                  <h3>{t("paramTitle")}</h3>
                  <p>{t("loadHint")}</p>
                </header>
                <div className="wizard-pills">
                  {wizardLoads.map((kg) => (
                    <button
                      key={kg}
                      type="button"
                      className="wizard-pill"
                      aria-pressed={draft.loadKg === kg}
                      onClick={() => setDraft((d) => ({ ...d, loadKg: isLoadKg(kg) ? kg : d.loadKg }))}
                    >
                      {kg} kg
                    </button>
                  ))}
                </div>
                <label className="wizard-note">
                  {t("note")}
                  <textarea
                    rows={4}
                    maxLength={200}
                    value={draft.note}
                    placeholder={t("notePh")}
                    onChange={(event) => setDraft((d) => ({ ...d, note: sanitizeNote(event.target.value) }))}
                  />
                </label>
              </div>
            ) : null}

            {step === 4 ? (
              <div className="wizard-result">
                <header className="wiz-step-head">
                  <h3>{t("resultKicker")}</h3>
                  <p>{t("resultDesc")}</p>
                </header>
                <div className="wiz-picks">
                  {picks.map((item, index) => (
                    <article key={item.id} className={index === 0 ? "wiz-pick is-primary" : "wiz-pick"}>
                      <div className="wiz-pick-img">
                        <Image
                          src={item.image}
                          alt={loc(item.imageAlt, locale)}
                          fill
                          sizes="(max-width: 900px) 90vw, 320px"
                          className="object-cover"
                        />
                      </div>
                      <div className="wiz-pick-body">
                        {index === 0 ? <span className="wiz-pick-badge">{t("recommended")}</span> : null}
                        <h4>
                          {(() => {
                            const name = loc(item.name, locale);
                            return name.startsWith(item.code) ? name : `${item.code} ${name}`;
                          })()}
                        </h4>
                        <p>{loc(item.summary, locale)}</p>
                        {item.brochure ? (
                          <dl className="wiz-pick-specs">
                            {item.brochure.speed ? (
                              <div>
                                <dt>{t("specSpeed")}</dt>
                                <dd>{item.brochure.speed}</dd>
                              </div>
                            ) : null}
                            {item.brochure.payload ? (
                              <div>
                                <dt>{t("specPayload")}</dt>
                                <dd>{item.brochure.payload}</dd>
                              </div>
                            ) : null}
                            {item.brochure.accuracy ? (
                              <div>
                                <dt>{t("specAccuracy")}</dt>
                                <dd>{item.brochure.accuracy}</dd>
                              </div>
                            ) : null}
                          </dl>
                        ) : null}
                        <Link href={`/products/${item.categoryId}/${item.id}`} className="wiz-pick-link" onClick={onClose}>
                          {t("viewSeries")} <ArrowRight size={14} />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="wiz-result-cta">
                  <Link
                    href="/contact"
                    className="wizard-contact"
                    onClick={() => {
                      writeWizardDraft(draft);
                      onClose();
                    }}
                  >
                    {t("contact")} <ArrowRight size={16} />
                  </Link>
                  <button type="button" className="wizard-back" onClick={restart}>
                    <RotateCcw size={14} /> {t("restart")}
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          {hint ? <p className="wizard-alert">{hint}</p> : null}

          <footer className="wizard-foot">
            <button
              type="button"
              className="wiz-chatlink"
              aria-expanded={chatOpen}
              onClick={() => setChatOpen((value) => !value)}
            >
              <MessageCircleQuestion size={16} strokeWidth={1.9} />
              {t("tryChat")} <strong>{t("chatWord")}</strong>
            </button>
            <div className="wizard-nav">
              <button
                type="button"
                className="wizard-back"
                disabled={step === 1}
                onClick={() => setStep((n) => (n === 1 ? 1 : ((n - 1) as Step)))}
              >
                {t("prev")}
              </button>
              {step < 4 ? (
                <button type="button" className="wizard-next" onClick={next}>
                  {t("next")} <ArrowRight size={16} />
                </button>
              ) : null}
            </div>
          </footer>
        </section>

        {chatOpen ? (
          <div className="wiz-chat-dock">
            <button
              type="button"
              className="wiz-chat-close"
              onClick={() => setChatOpen(false)}
              aria-label={t("close")}
            >
              <X size={16} />
            </button>
            <WizardChat draft={draft} />
          </div>
        ) : null}
      </div>
    </div>
  );

  if (!mounted) return null;
  return createPortal(node, document.body);
}

"use client";

import { engineerCard } from "@/content/engineer";
import { loc } from "@/lib/loc";
import {
  ClipboardList,
  Clock3,
  Handshake,
  Headset,
  ListChecks,
  Puzzle,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";

type Props = {
  onClose: () => void;
};

const SERVICES = [
  { title: "s1Title", desc: "s1Desc", Icon: Puzzle },
  { title: "s2Title", desc: "s2Desc", Icon: Clock3 },
  { title: "s3Title", desc: "s3Desc", Icon: ClipboardList },
  { title: "s4Title", desc: "s4Desc", Icon: ListChecks },
  { title: "s5Title", desc: "s5Desc", Icon: Headset },
  { title: "s6Title", desc: "s6Desc", Icon: Handshake },
] as const;

export function EngineerPanel({ onClose }: Props) {
  const t = useTranslations("nav.engineerPanel");
  const locale = useLocale();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [view, setView] = useState<"card" | "wechat">("card");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  async function copyMobile() {
    try {
      await navigator.clipboard.writeText(engineerCard.mobile);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="eng-root" role="presentation">
      <button type="button" className="eng-backdrop" aria-label={t("close")} onClick={onClose} />
      <div
        className="eng-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className="eng-hero">
          <p id={titleId} className="eng-hero-title">
            {t("title")}
          </p>
          <button
            ref={closeRef}
            type="button"
            className="eng-close"
            onClick={onClose}
            aria-label={t("close")}
          >
            <span aria-hidden>×</span>
          </button>
        </header>

        {view === "card" ? (
          <div className="eng-body">
            <section className="eng-profile" aria-label={loc(engineerCard.name, locale)}>
              <div className="eng-avatar-wrap">
                {/* 演示头像，非正式员工照片 */}
                <img
                  src={engineerCard.photo}
                  alt=""
                  width={72}
                  height={72}
                  className="eng-avatar"
                />
              </div>
              <div className="eng-profile-copy">
                <div className="eng-name-row">
                  <h2 className="eng-name">{loc(engineerCard.name, locale)}</h2>
                  <p className="eng-role">{loc(engineerCard.role, locale)}</p>
                  <span className="eng-online">
                    <i />
                    {t("online")}
                  </span>
                </div>
                <ul className="eng-stats">
                  <li>{t("statYears")}</li>
                  <li>{t("statProjects")}</li>
                  <li>{t("statSpeed")}</li>
                </ul>
                {engineerCard.demo ? <p className="eng-demo">{t("demo")}</p> : null}
              </div>
            </section>

            <ul className="eng-services">
              {SERVICES.map(({ title, desc, Icon }) => (
                <li key={title}>
                  <Icon className="eng-service-icon" strokeWidth={1.75} aria-hidden />
                  <p className="eng-service-title">{t(title)}</p>
                  <p className="eng-service-desc">{t(desc)}</p>
                </li>
              ))}
            </ul>

            <div className="eng-actions">
              <a className="eng-chat" href={`tel:${engineerCard.phone}`}>
                <ChatBubble />
                {t("chat")}
              </a>
              <button type="button" className="eng-wechat" onClick={() => setView("wechat")}>
                <WeChatMark />
                {t("wechat")}
              </button>
            </div>
          </div>
        ) : (
          <div className="eng-body eng-wechat-view">
            <h2 className="eng-wechat-heading">{t("wechatTitle")}</h2>
            <div className="eng-qr" aria-hidden>
              <WeChatMark />
            </div>
            <p className="eng-wechat-note">{t("wechatPending")}</p>
            <p className="eng-wechat-num">{engineerCard.mobile}</p>
            <div className="eng-actions">
              <button type="button" className="eng-chat" onClick={copyMobile}>
                {copied ? t("copied") : t("copyMobile")}
              </button>
              <button type="button" className="eng-wechat" onClick={() => setView("card")}>
                {t("back")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ChatBubble() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden>
      <path
        d="M5 17.5 4 21l3.8-1.3A8.5 8.5 0 1 0 5 17.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="12" r="1" fill="currentColor" />
      <circle cx="12.5" cy="12" r="1" fill="currentColor" />
      <circle cx="16" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

function WeChatMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M9.4 8.2c.4 0 .7-.3.7-.7s-.3-.7-.7-.7-.7.3-.7.7.3.7.7.7Zm4.7 0c.4 0 .7-.3.7-.7s-.3-.7-.7-.7-.7.3-.7.7.3.7.7.7ZM8.2 4C4.5 4 1.5 6.7 1.5 10c0 1.9 1 3.6 2.6 4.7L3.5 17l2.6-1.1c.7.2 1.4.3 2.1.3.2 0 .4 0 .6 0A5.4 5.4 0 0 1 8.4 14c0-3.3 3.2-6 7.1-6 .1 0 .3 0 .4 0C15.2 5.6 12 4 8.2 4Zm13.3 10.6c0-2.8-2.7-5.1-6.1-5.1s-6.1 2.3-6.1 5.1 2.7 5.1 6.1 5.1c.6 0 1.2-.1 1.8-.2l2.2.9-.6-1.9c1.6-1 2.7-2.5 2.7-4Zm-8-1.1c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.3.6-.6.6Zm3.8 0c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.3.6-.6.6Z" />
    </svg>
  );
}

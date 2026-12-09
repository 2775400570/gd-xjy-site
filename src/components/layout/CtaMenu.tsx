"use client";

// 客户端：页头「获取选型建议」按钮的悬停/点击展开面板。

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronRight, Layers, MessageCircleMore, SlidersHorizontal } from "lucide-react";
import { Link } from "@/i18n/navigation";

type IconProps = { size?: number; strokeWidth?: number; className?: string };

/** 按钮上的「发光星」：四角星 + 放射光芒 + 小光点，对应参考图按钮右侧图标。 */
function SparkBurst({ size = 17, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 7.4 13.35 10.65 16.6 12 13.35 13.35 12 16.6 10.65 13.35 7.4 12 10.65 10.65Z"
        fill="currentColor"
      />
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 2.4v2.3M12 19.3v2.3M2.4 12h2.3M19.3 12h2.3" />
        <path d="m5.2 5.2 1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7" />
      </g>
      <circle cx="20.6" cy="8.2" r="1.05" fill="currentColor" />
      <circle cx="3.8" cy="16.4" r="0.95" fill="currentColor" />
    </svg>
  );
}

/** 首条的实心四角星 + 小星 + 光点，对应参考图「智能选型」的蓝色星标。 */
function FourStar({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M11.6 3.4 13.9 9.1 19.6 11.4 13.9 13.7 11.6 19.4 9.3 13.7 3.6 11.4 9.3 9.1Z"
        fill="currentColor"
      />
      <path d="M18.6 3.2 19.5 5.5 21.8 6.4 19.5 7.3 18.6 9.6 17.7 7.3 15.4 6.4 17.7 5.5Z" fill="currentColor" />
      <circle cx="5.2" cy="18.6" r="1.5" fill="currentColor" />
    </svg>
  );
}

const ITEMS = [
  {
    action: "wizard" as const,
    href: "/selection",
    titleKey: "wizardTitle",
    descKey: "wizardDesc",
    Icon: FourStar,
    featured: true,
    arrow: true,
  },
  {
    action: "link" as const,
    href: "/contact",
    titleKey: "aiTitle",
    descKey: "aiDesc",
    Icon: SlidersHorizontal,
    featured: false,
    arrow: true,
  },
  {
    action: "link" as const,
    href: "/selection#layouts",
    titleKey: "toolsTitle",
    descKey: "toolsDesc",
    Icon: Layers,
    featured: false,
    arrow: false,
  },
  {
    action: "link" as const,
    href: "/contact",
    titleKey: "engineerTitle",
    descKey: "engineerDesc",
    Icon: MessageCircleMore,
    featured: false,
    arrow: false,
  },
];

export function CtaMenu({
  label,
  onOpenWizard,
}: {
  label: string;
  onOpenWizard: () => void;
}) {
  const t = useTranslations("nav.ctaMenu");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const show = () => {
    cancelClose();
    setOpen(true);
  };

  // 离开时留一点缓冲，避免鼠标穿过按钮与面板之间的空隙时闪断。
  const hideLater = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 160);
  };

  useEffect(() => () => cancelClose(), []);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  /** 按下时在落点生成一圈扩散光晕，动画结束自动清理。 */
  const spawnRipple = (event: React.MouseEvent<HTMLButtonElement>) => {
    const host = event.currentTarget;
    const rect = host.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "cta-ripple";
    dot.style.left = `${event.clientX - rect.left}px`;
    dot.style.top = `${event.clientY - rect.top}px`;
    host.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove(), { once: true });
    // 兜底：动画被「减少动效」设置关掉时也要把节点清掉。
    setTimeout(() => dot.remove(), 900);
  };

  return (
    <div className="relative" ref={box} onMouseEnter={show} onMouseLeave={hideLater}>
      <button
        ref={button}
        type="button"
        className="cta-button hidden min-h-11 items-center gap-2 bg-accent px-5 text-sm text-white md:inline-flex"
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="true"
        onMouseDown={spawnRipple}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="cta-button-label">{label}</span>
        <SparkBurst size={17} className="cta-button-spark" />
      </button>

      {open ? (
        <div
          id={panelId}
          className="cta-panel absolute right-0 top-full z-50 mt-1.5 w-[348px]"
          onMouseEnter={show}
          onMouseLeave={hideLater}
        >
          <span className="cta-panel-arrow" aria-hidden />
          <ul>
            {ITEMS.map((item, index) => {
              const body = (
                <>
                  <span className="cta-panel-icon" aria-hidden>
                    <item.Icon size={item.featured ? 24 : 21} strokeWidth={1.9} />
                  </span>
                  <span className="cta-panel-copy">
                    <span className="cta-panel-title">{t(item.titleKey)}</span>
                    <span className="cta-panel-desc">{t(item.descKey)}</span>
                  </span>
                  {item.arrow ? (
                    <ChevronRight size={18} strokeWidth={2.2} className="cta-panel-arrow-icon" aria-hidden />
                  ) : null}
                </>
              );
              return (
                <li key={item.titleKey} style={{ animationDelay: `${40 + index * 45}ms` }}>
                  {item.action === "wizard" ? (
                    <button
                      type="button"
                      className="cta-panel-item is-featured"
                      onClick={() => {
                        setOpen(false);
                        onOpenWizard();
                      }}
                    >
                      {body}
                    </button>
                  ) : (
                    <Link href={item.href} className="cta-panel-item" onClick={() => setOpen(false)}>
                      {body}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

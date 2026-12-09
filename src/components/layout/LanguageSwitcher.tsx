"use client";

// 客户端：语言菜单的展开、点外部关闭与 Esc。

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { languages } from "@/i18n/languages";
import type { Locale } from "@/content/company";

export function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const listId = useId();
  const pathname = usePathname();
  const current = languages.find((item) => item.id === locale) ?? languages[0];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="relative" ref={box}>
      <button
        type="button"
        className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap text-sm text-brand"
        aria-expanded={open}
        aria-controls={listId}
        aria-haspopup="listbox"
        aria-label={label}
        onClick={() => setOpen((value) => !value)}
      >
        <Globe size={15} strokeWidth={1.75} />
        {current.native}
        <ChevronDown size={14} className={open ? "rotate-180" : undefined} />
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          className="absolute right-0 z-50 mt-1 min-w-[10.5rem] border border-line bg-white py-1 shadow-[0_12px_32px_rgba(41,66,156,0.12)]"
        >
          {languages.map((item) => (
            <li key={item.id} role="option" aria-selected={item.id === locale}>
              <Link
                href={pathname}
                locale={item.id}
                className={
                  item.id === locale
                    ? "flex items-center justify-between gap-3 px-3 py-2 text-sm text-brand"
                    : "flex items-center justify-between gap-3 px-3 py-2 text-sm text-ink/80 hover:bg-canvas hover:text-ink"
                }
                onClick={() => setOpen(false)}
              >
                {item.native}
                {item.id === locale ? <Check size={14} /> : null}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

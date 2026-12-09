"use client";

// 客户端：进入视口后计数。减少动效时直接显示终值。

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

export function StatValue({
  value,
  suffix = "",
  className = "tabular text-4xl font-semibold text-brand-ink",
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? value : 0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduce) {
      setShown(value);
      return;
    }
    const node = ref.current;
    if (!node) return;

    let started = false;
    const startCount = () => {
      if (started) return;
      started = true;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 600);
        setShown(Math.round(value * t));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    // 不支持 IO 的环境（老内嵌浏览器）直接显示终值，避免一直停在 0。
    if (typeof IntersectionObserver === "undefined") {
      startCount();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        startCount();
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(node);

    // 兜底：IO 因缓存/时序问题未触发时，挂载 2.5 秒后手动检查位置。
    const fallback = setTimeout(() => {
      if (started) return;
      const rect = node.getBoundingClientRect();
      if (rect.top < innerHeight && rect.bottom > 0) startCount();
    }, 2500);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, [reduce, value]);

  return (
    <span ref={ref} className={className}>
      {shown}
      {suffix}
    </span>
  );
}

"use client";

// 客户端：三张全幅轮播。切页用位移+透明度；当前图缓慢推近。触屏可横滑。

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

export type HeroSlideView = {
  id: string;
  image: string;
  title: string;
  lead: string;
  alt: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
};

const INTERVAL = 6200;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function HeroCarousel({
  slides,
  prevLabel,
  nextLabel,
}: {
  slides: HeroSlideView[];
  prevLabel: string;
  nextLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [reduce, setReduce] = useState(false);
  const [tick, setTick] = useState(0);
  const startX = useRef<number | null>(null);

  const go = useCallback(
    (next: number, direction: number) => {
      setDir(direction);
      setIndex((next + slides.length) % slides.length);
      setTick((value) => value + 1);
    },
    [slides.length],
  );

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => go(index + 1, 1), INTERVAL);
    return () => window.clearInterval(id);
  }, [go, index, reduce]);

  const slide = slides[index];
  const duration = reduce ? "0ms" : "780ms";

  return (
    <section
      className="relative isolate h-[68dvh] min-h-[520px] w-full overflow-hidden bg-[#0b1220] text-white md:h-[74dvh] md:min-h-[600px] lg:h-[80dvh]"
      aria-roledescription="carousel"
      aria-label={slide.title}
      onPointerDown={(event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        startX.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (startX.current == null) return;
        const dx = event.clientX - startX.current;
        startX.current = null;
        if (dx > 56) go(index - 1, -1);
        if (dx < -56) go(index + 1, 1);
      }}
    >
      {slides.map((item, i) => {
        const active = i === index;
        return (
          <div
            key={item.id}
            className="absolute inset-0"
            aria-hidden={!active}
            style={{
              zIndex: active ? 2 : 1,
              opacity: active ? 1 : 0,
              transform: active
                ? "translate3d(0,0,0)"
                : `translate3d(${dir > 0 ? -6 : 6}%,0,0)`,
              transition: `opacity ${duration} ${EASE}, transform ${duration} ${EASE}`,
              pointerEvents: active ? "auto" : "none",
            }}
          >
            <div
              className={
                active && !reduce
                  ? "hero-kenburns absolute inset-0 overflow-hidden"
                  : "absolute inset-0 overflow-hidden"
              }
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                priority={i === 0}
                className="object-cover object-center"
                sizes="100vw"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/15" />
            {active && !reduce ? (
              <div className="hero-scan pointer-events-none absolute inset-y-0 left-0 w-1/3" />
            ) : null}
          </div>
        );
      })}

      <div className="relative z-10 mx-auto flex h-full max-w-content flex-col justify-end px-5 pb-28 sm:px-6 md:justify-center md:px-8 md:pb-24 lg:px-10 xl:px-12">
        <p className="tabular text-xs tracking-[0.32em] text-white/65 sm:text-sm">
          0{index + 1} — 0{slides.length}
        </p>
        <div
          key={`${slide.id}-${tick}`}
          className={reduce ? "" : "hero-copy-in"}
        >
          <h1 className="mt-3 max-w-[16ch] text-[1.75rem] font-semibold leading-[1.15] sm:text-4xl md:mt-5 md:text-5xl lg:text-6xl">
            {slide.title}
          </h1>
          <p className="mt-4 max-w-[38ch] text-sm leading-7 text-white/85 sm:text-base md:mt-5">
            {slide.lead}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <Link
              href={slide.primaryHref}
              className="inline-flex min-h-11 items-center justify-center bg-accent px-5 text-white transition-transform duration-150 ease-out active:scale-[0.97]"
              onPointerDown={(event) => event.stopPropagation()}
            >
              {slide.primaryLabel}
            </Link>
            <Link
              href={slide.secondaryHref}
              className="inline-flex min-h-11 items-center justify-center border border-white/70 px-5 text-white transition-transform duration-150 ease-out active:scale-[0.97]"
              onPointerDown={(event) => event.stopPropagation()}
            >
              {slide.secondaryLabel}
            </Link>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3 sm:mt-12 md:mt-16 md:gap-6">
          <div className="flex flex-1 gap-2 md:max-w-sm">
            {slides.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className="relative h-11 min-w-0 flex-1"
                aria-label={item.title}
                aria-current={i === index}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => go(i, i > index ? 1 : -1)}
              >
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/35" />
                <span
                  key={`${item.id}-${tick}-${i === index ? "on" : "off"}`}
                  className="absolute inset-x-0 top-1/2 h-0.5 origin-left -translate-y-1/2 bg-white"
                  style={{
                    transform: i === index ? undefined : "scaleX(0)",
                    animation:
                      i === index && !reduce ? `heroProgress ${INTERVAL}ms linear forwards` : "none",
                  }}
                />
              </button>
            ))}
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center border border-white/50 transition-transform duration-150 ease-out hover:bg-white/10 active:scale-[0.97]"
              aria-label={prevLabel}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => go(index - 1, -1)}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center border border-white/50 transition-transform duration-150 ease-out hover:bg-white/10 active:scale-[0.97]"
              aria-label={nextLabel}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => go(index + 1, 1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

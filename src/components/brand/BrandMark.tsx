export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-2 sm:gap-2.5 ${className ?? ""}`}>
      <svg className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" viewBox="0 0 28 28" aria-hidden="true">
        <path fill="#ED2226" d="M3 4h7l5 10H8z" />
        <path fill="#29429C" d="M12 4h13L16 24H3z" />
      </svg>
      {/* 窄屏页头空间有限，禁止折行，否则英文名会被挤成竖排。 */}
      <span className="whitespace-nowrap leading-tight">
        <span className="block text-base font-semibold tracking-wide sm:text-lg">新纪元</span>
        <span className="block text-[10px] tracking-[0.12em] text-brand sm:text-xs sm:tracking-[0.18em]">
          XIN JI YUAN
        </span>
      </span>
    </span>
  );
}

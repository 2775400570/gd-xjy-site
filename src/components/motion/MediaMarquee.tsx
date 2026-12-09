export function MediaMarquee() {
  const items = ["GS", "BS", "AS", "FTC40", "PS2", "NE"];
  const row = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-line bg-white">
      <div className="flex min-w-max animate-[marquee_28s_linear_infinite] gap-10 py-2 text-sm tracking-[0.2em] text-brand">
        {row.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[marquee_28s_linear_infinite\\] { animation: none; }
        }
      `}</style>
    </div>
  );
}

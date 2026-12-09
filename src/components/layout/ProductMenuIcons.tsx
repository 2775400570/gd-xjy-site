/** 产品中心下拉左侧图标，描边风格贴近效果图。 */

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ProductMenuIcon({
  name,
  size = 20,
}: {
  name: "line" | "pallet" | "locate" | "lift" | "control" | "kit" | "grid" | "curve";
  size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      {name === "line" ? (
        <>
          <path d="M3 10h7l2 3h9" {...stroke} />
          <rect x="3" y="13" width="18" height="5" rx="1.2" {...stroke} />
          <path d="M7 10V8h4v2" {...stroke} />
          <circle cx="7" cy="20" r="1.2" {...stroke} />
          <circle cx="17" cy="20" r="1.2" {...stroke} />
        </>
      ) : null}
      {name === "pallet" ? (
        <>
          <path d="M5 8h14v4H5zM4 12h16v3H4z" {...stroke} />
          <path d="M7 15v3M12 15v3M17 15v3" {...stroke} />
        </>
      ) : null}
      {name === "locate" ? (
        <>
          <rect x="4" y="7" width="7" height="10" rx="1.2" {...stroke} />
          <rect x="13" y="7" width="7" height="10" rx="1.2" {...stroke} />
          <path d="M11 12h2M9.5 10.5 11 12l-1.5 1.5M14.5 10.5 13 12l1.5 1.5" {...stroke} />
        </>
      ) : null}
      {name === "lift" ? (
        <>
          <path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4" {...stroke} />
        </>
      ) : null}
      {name === "control" ? (
        <>
          <rect x="4" y="5" width="16" height="14" rx="2" {...stroke} />
          <path d="M8 9h8M8 12h5M8 15h6" {...stroke} />
        </>
      ) : null}
      {name === "kit" ? (
        <>
          <circle cx="12" cy="12" r="3" {...stroke} />
          <path d="M12 3.8v2.4M12 17.8v2.4M3.8 12h2.4M17.8 12h2.4" {...stroke} />
        </>
      ) : null}
      {name === "curve" ? (
        <>
          <path d="M5 6h8a6 6 0 0 1 6 6v6" {...stroke} />
          <path d="M5 11h7a3.5 3.5 0 0 1 3.5 3.5V18" {...stroke} />
        </>
      ) : null}
      {name === "grid" ? (
        <>
          <rect x="4" y="4" width="7" height="7" rx="1.2" {...stroke} />
          <rect x="13" y="4" width="7" height="7" rx="1.2" {...stroke} />
          <rect x="4" y="13" width="7" height="7" rx="1.2" {...stroke} />
          <rect x="13" y="13" width="7" height="7" rx="1.2" {...stroke} />
        </>
      ) : null}
    </svg>
  );
}

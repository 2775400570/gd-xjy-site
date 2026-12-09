// 统一的扁平右箭头（→）：线身 + 小箭头头部，与参考图一致，用于首页各板块。
export function ArrowIcon({
  size = 20,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.7)}
      viewBox="0 0 20 14"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M1 7h17" />
      <path d="M12.5 1.5 18.5 7l-6 5.5" />
    </svg>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-content px-5 md:px-8 lg:px-10 xl:px-16 ${className}`}>{children}</div>;
}

import { Link } from "@/i18n/navigation";
import type { Locale } from "@/content/company";

export type Crumb = { href?: string; label: string };

export function Breadcrumbs({ items }: { locale: Locale; items: Crumb[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="border-b border-line bg-white">
      <ol className="mx-auto flex max-w-content flex-wrap gap-2 px-5 py-3 text-sm md:px-8 lg:px-10 xl:px-12">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? <span className="text-line">/</span> : null}
            {item.href ? (
              <Link href={item.href} className="hover:text-brand">
                {item.label}
              </Link>
            ) : (
              <span>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </nav>
  );
}

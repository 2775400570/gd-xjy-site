import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/Container";
import { ArrowIcon } from "@/components/brand/ArrowIcon";

// 典型案例：左 50% 产线实景 + 播放按钮，右侧项目标签/标题/描述 + 三个量化指标 + 箭头圆钮。
export function FeaturedCase({
  title,
  lead,
  more,
  image,
  imageAlt,
  caseTags,
  caseTitle,
  caseDesc,
  metrics,
}: {
  title: string;
  lead: string;
  more: string;
  image: string;
  imageAlt: string;
  caseTags: string[];
  caseTitle: string;
  caseDesc: string;
  metrics: Array<{ value: string; label: string }>;
}) {
  return (
    <section className="relative pt-3 pb-8 md:pt-3">
      <Container>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="home-h2 home-h2-sm flex items-center gap-3">
              <span className="h-[22px] w-[6px] flex-none -skew-x-12 rounded-[2px] bg-accent" aria-hidden="true" />
              {title}
            </h2>
            <p className="mt-2 text-base leading-[1.6] text-ink/65">{lead}</p>
          </div>
          <Link
            href="/applications"
            className="mb-1 inline-flex min-h-11 flex-none items-center gap-1.5 text-sm font-medium text-brand transition-colors duration-150 ease-out hover:text-brand-ink"
          >
            {more}
            <ArrowIcon size={18} />
          </Link>
        </div>

        <div className="case-card mt-6 grid overflow-hidden rounded-2xl bg-white lg:grid-cols-2">
          {/* 左侧产线图 + 播放按钮 */}
          <div className="group relative aspect-[16/10] overflow-hidden lg:aspect-auto">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
            />
            <span className="case-play" aria-hidden="true">
              <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" aria-hidden="true">
                <path d="M15 8.3a1 1 0 0 1 0 1.4L2.2 17.3A1 1 0 0 1 .6 16.5V1.5a1 1 0 0 1 1.6-.8L15 8.3Z" />
              </svg>
            </span>
          </div>

          {/* 右侧项目内容 */}
          <div className="flex flex-col justify-center p-6 md:p-7">
            <span className="flex flex-wrap gap-2">
              {caseTags.map((tag) => (
                <span key={tag} className="case-tag">
                  {tag}
                </span>
              ))}
            </span>
            <h3 className="mt-3 text-[22px] font-bold leading-snug text-[#0A1633]">{caseTitle}</h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-ink/65">{caseDesc}</p>

            <div className="mt-6 flex items-center justify-between gap-6">
              <ul className="case-metrics">
                {metrics.map((metric) => (
                  <li key={metric.label}>
                    <span className="tabular block text-[26px] font-bold leading-none text-[#1E4FB3]">
                      {metric.value}
                    </span>
                    <span className="mt-1.5 block text-[13px] text-ink/55">{metric.label}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/applications"
                aria-label={more}
                className="grid h-11 w-11 flex-none place-items-center rounded-full border border-line bg-white text-ink transition-[border-color,color,transform] duration-150 ease-out hover:border-brand hover:text-brand active:scale-[0.97]"
              >
                <ArrowIcon size={20} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

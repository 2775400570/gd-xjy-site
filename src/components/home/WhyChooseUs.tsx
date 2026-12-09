import { Gauge, Layers, Leaf, Share2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/Container";
import { ArrowIcon } from "@/components/brand/ArrowIcon";

// 选择理由：模块化设计 / 高可靠性 / 智能协同 / 节能可持续（桌面一行四项，中间竖线分隔）。
const REASONS = [
  { key: "1", Icon: Layers },
  { key: "2", Icon: Gauge },
  { key: "3", Icon: Share2 },
  { key: "4", Icon: Leaf },
] as const;

export function WhyChooseUs({
  eyebrow,
  title,
  lead,
  cta,
  items,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  cta: string;
  items: Array<{ title: string; desc: string }>;
}) {
  return (
    <section className="relative pt-12 pb-10 md:pt-14">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] lg:gap-14">
        <div>
          <p className="home-eyebrow flex items-center gap-2.5">
            <span className="h-[3px] w-9 flex-none rounded-full bg-accent" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 className="home-h2 mt-3">{title}</h2>
          <p className="mt-4 max-w-[21em] text-base leading-[1.6] text-ink/65">{lead}</p>
          <Link
            href="/about"
            className="mt-8 inline-flex h-10 items-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-accent/90 active:scale-[0.97]"
          >
            {cta}
            <ArrowIcon size={20} />
          </Link>
        </div>

        <ul className="why-grid grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:pt-6 lg:pr-14">
          {REASONS.map((reason, index) => {
            const Icon = reason.Icon;
            const item = items[index] ?? { title: "", desc: "" };
            return (
              <li key={reason.key} className="why-item relative flex flex-col items-center px-3 text-center">
                <span className="why-icon" aria-hidden="true">
                  <Icon size={38} strokeWidth={2} />
                </span>
                <span className="mt-5 text-[17px] font-bold leading-snug text-[#15254E]">{item.title}</span>
                <span className="mt-1 text-sm leading-[1.5] text-ink/60">{item.desc}</span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

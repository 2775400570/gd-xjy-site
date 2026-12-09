/** 首页数据条。面积/专利/人数来自 2026 年公司介绍；3000 kg 为选型手册 PS3 工装负载。 */
import { Award, Building2, Layers, Users } from "lucide-react";
import { StatValue } from "@/components/motion/StatValue";
import { company, loc, type Locale } from "@/content/company";

const numberClass = "tabular text-[1.65rem] font-semibold leading-none text-brand md:text-[1.85rem]";

export function HomeStats({
  locale,
  areaLabel,
  loadLabel,
  patentLabel,
  peopleLabel,
}: {
  locale: Locale;
  areaLabel: string;
  loadLabel: string;
  patentLabel: string;
  peopleLabel: string;
}) {
  const items = [
    { Icon: Building2, value: company.campusSqm, suffix: "㎡", label: areaLabel },
    { Icon: Layers, value: 3000, suffix: " kg", label: loadLabel },
    { Icon: Award, value: company.patents, suffix: "+", label: patentLabel },
    { Icon: Users, value: company.employees, suffix: "+", label: peopleLabel },
  ] as const;

  return (
    <div className="home-stats-card rounded-2xl bg-white px-4 py-5 shadow-[0_16px_40px_rgba(41,66,156,0.08)] sm:px-6 md:px-8 md:py-6">
      <ul className="grid w-full grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {items.map((item, index) => (
          <li
            key={item.label}
            className="flex flex-col items-center gap-3 px-3 py-3 md:gap-4 md:px-4"
          >
            <item.Icon className="h-8 w-8 shrink-0 text-brand" strokeWidth={1.5} />
            <div className="text-center">
              <p>
                <StatValue value={item.value} suffix={item.suffix} className={numberClass} />
              </p>
              <p className="mt-1 text-xs text-ink/55 md:text-sm">{item.label}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="sr-only">{loc(company.dataNote, locale)}</p>
    </div>
  );
}

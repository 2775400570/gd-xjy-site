// 新闻数据。首期为演示稿，所有条目 demo:true，界面显示「演示」。
// image 字段用于首页大图卡与列表缩略图；date 为演示日期，待正式稿上线后改为真实发布日。
// tag 为卡片左上角分类标签，例如「技术」「研发」「里程碑」，对应英文版本。

export type NewsItem = {
  slug: string;
  demo: true;
  /** 卡片左上角分类标签，中英双语。 */
  tag: { zh: string; en: string };
  /** 演示日期，格式 YYYY-MM-DD。正式稿上线后替换为真实发布日。 */
  date: string;
  /** 首页大图卡与列表缩略图共用同一张图，路径写在 /media/ 下。 */
  image: string;
  imageAlt: { zh: string; en: string };
  title: { zh: string; en: string };
  excerpt: { zh: string; en: string };
  body: { zh: string; en: string };
};

export const news: NewsItem[] = [
  {
    slug: "high-speed-roller-line",
    demo: true,
    tag: { zh: "技术", en: "Tech" },
    date: "2026-01-15",
    image: "/media/hero-line.png",
    imageAlt: {
      zh: "高速滚轮物流线近景",
      en: "High-speed roller logistics line",
    },
    title: {
      zh: "高速滚轮物流线完成研发",
      en: "High-speed roller logistics line completed R&D",
    },
    excerpt: {
      zh: "公司介绍所列里程碑。具体年份待对照宣传册版式后补录。",
      en: "A milestone listed in the company profile. The calendar year is pending layout verification.",
    },
    body: {
      zh: "宣传册发展历程列出「第一条高速滚轮物流线研发成功」。本篇为演示整理，不写未核对的年月日。高速线对外卖点：最大速度 90 m/min，单托盘 25 kg / 60 kg，重复定位 ±0.2 mm，包胶轮、模块独立驱动。",
      en: "The profile lists a completed high-speed roller logistics line. This demo article does not invent a date. Public figures: 90 m/min, 25/60 kg pallet, ±0.2 mm repeatability.",
    },
  },
  {
    slug: "magnetic-drive-with-media",
    demo: true,
    tag: { zh: "研发", en: "R&D" },
    date: "2026-01-10",
    image: "/media/media-guide.png",
    imageAlt: {
      zh: "多种输送介质综合示意",
      en: "Multiple conveying media overview",
    },
    title: {
      zh: "多种输送介质结合磁驱物流输送线",
      en: "Magnetic-drive line combined with multiple media",
    },
    excerpt: {
      zh: "整理自公司介绍历程条目，演示稿。",
      en: "Drawn from the profile timeline. Demo copy.",
    },
    body: {
      zh: "宣传册写明多种输送介质结合磁驱物流输送线研发成功。磁悬浮输送线卖点：150 m/min、单托盘 25 kg、重复定位 ±0.02 mm，电磁直驱与无刷电机双动力混合驱动。介质选择仍按手册：介质、摩擦条、托盘材料匹配，并看接触长度。",
      en: "The profile records a magnetic-drive logistics line combined with multiple media. Maglev line figures: 150 m/min, 25 kg pallet, ±0.02 mm. Medium selection still follows the manual: match materials and contact length.",
    },
  },
  {
    slug: "lab-and-ip",
    demo: true,
    tag: { zh: "里程碑", en: "Milestone" },
    date: "2026-01-05",
    image: "/media/media-gs.jpg",
    imageAlt: {
      zh: "省级实验室与专利概览",
      en: "Provincial lab and IP snapshot",
    },
    title: {
      zh: "省级实验室与知识产权概览",
      en: "Provincial lab and intellectual-property snapshot",
    },
    excerpt: {
      zh: "使用公司介绍中的专利件数，演示整理。",
      en: "Uses patent counts from the company profile. Demo copy.",
    },
    body: {
      zh: "宣传册列出省级实验室正式成立，以及授权发明 6 件、授权外观 10 件、授权实用新型 10 件、软件著作权 8 件、受理专利 20 件。质量管理体系基于 ISO 9001。本篇不编造证书编号。",
      en: "The profile lists a provincial laboratory and IP counts: 6 invention patents, 10 design patents, 10 utility models, 8 software copyrights, 20 filings. The quality system is based on ISO 9001. No certificate numbers are invented here.",
    },
  },
];

export function findNews(slug: string) {
  return news.find((item) => item.slug === slug);
}

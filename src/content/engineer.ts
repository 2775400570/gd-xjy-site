import { company } from "@/content/company";

/** 专属工程师窗口。名片为演示占位，姓名与头像待公司提供后替换。 */
export const engineerCard = {
  demo: true,
  name: {
    zh: "张工",
    en: "Engineer Zhang",
    ja: "張エンジニア",
    ko: "장 엔지니어",
    de: "Ing. Zhang",
    es: "Ing. Zhang",
  },
  role: {
    zh: "高级应用工程师",
    en: "Senior application engineer",
    ja: "上級アプリケーションエンジニア",
    ko: "시니어 응용 엔지니어",
    de: "Senior Application Engineer",
    es: "Ingeniero de aplicación sénior",
  },
  photo: "/media/engineer-demo.svg",
  phone: company.phone,
  mobile: company.mobile,
  email: company.email,
} as const;

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F4F6F8",
        ink: "#1E1E1E",
        line: "#D8E0ED",
        brand: "#3762A6",
        "brand-ink": "#29429C",
        accent: "#ED2226",
      },
      fontFamily: {
        sans: [
          "var(--font-noto)",
          "Source Han Sans SC",
          "Noto Sans SC",
          "PingFang SC",
          "Microsoft YaHei",
          "sans-serif",
        ],
      },
      maxWidth: {
        content: "100rem",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#58CC02",
          greenDark: "#46A302",
          blue: "#1CB0F6",
          blueDark: "#1899D6",
          yellow: "#FFC800",
          yellowDark: "#E5A500",
          orange: "#FF9600",
          orangeDark: "#E08300",
          purple: "#CE82FF",
          purpleDark: "#A55FE0",
          coral: "#FF4B4B",
          coralDark: "#EA2B2B",
        },
      },
      borderRadius: {
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
    },
  },
  plugins: [],
};
export default config;

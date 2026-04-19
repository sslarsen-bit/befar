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
        befar: {
          50: '#eff8ff',
          100: '#dbeefe',
          200: '#bee0fd',
          300: '#91ccfc',
          400: '#5daff8',
          500: '#378ff4',
          600: '#2171e9',
          700: '#195bd6',
          800: '#1a4aad',
          900: '#1b4189',
          950: '#152953',
        },
      },
    },
  },
  plugins: [],
};

export default config;

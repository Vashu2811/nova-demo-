import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // Allow inline styles for dynamic values (SVG animations, calculated widths)
      "react/style-prop-object": "warn",
      // Allow deprecated Tailwind class names (supporting both v3 and v4)
      "tailwindcss/classnames-order": "off",
    },
  },
]);

export default eslintConfig;

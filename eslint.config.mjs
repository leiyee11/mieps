import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTypescript,
  {
    ignores: [
      ".next/**",
      "dist/**",
      ".vinext/**",
      ".wrangler/**",
      "node_modules/**",
      "next-env.d.ts",
      "public/maplibre-gl-worker.js",
    ],
  },
];

export default config;

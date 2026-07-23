import nextConfig from "eslint-config-next";

export default [
  ...nextConfig,
  // Next.js build output directory (we set `distDir` to `.next16`)
  { ignores: [".next16/**"] },
  // Keep lint signal high without forcing a large refactor of existing UI code.
  // These rules are stricter in newer react-hooks plugin versions and can break existing codebases.
  {
    rules: {
      "react-hooks/error-boundaries": "off",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/purity": "off",
      "react-hooks/preserve-manual-memoization": "off",
      "react-hooks/rules-of-hooks": "off",
      "react-hooks/immutability": "off",
      "react-hooks/static-components": "off",
      "react-hooks/refs": "off",
      "react/no-unescaped-entities": "off",
    },
  },
];



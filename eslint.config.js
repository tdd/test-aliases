import upfrontESLint from "@doctolib/upfront-dev/eslint.config.js";

export default [
  ...upfrontESLint,
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
        project: ["tsconfig.json", "packages/*/tsconfig.json"],
      },
    },
  },
];

// Vite+ runs only the linter (Oxlint), the formatter (Oxfmt) and the type check here.
// The site itself is still built by Next.js.
import { defineConfig } from "vite-plus";

const ignorePatterns = [
  ".next/**",
  "out/**",
  "build/**",
  "public/**",
  "supabase/**",
  "next-env.d.ts",
];

export default defineConfig({
  lint: {
    ignorePatterns,
    plugins: ["eslint", "typescript", "unicorn", "oxc", "react", "nextjs", "jsx-a11y", "import"],
    categories: { correctness: "error" },
    rules: {
      // Sections that pause on hover or focus, and roles like "status" on a <p>, are fine.
      "jsx-a11y/no-noninteractive-element-interactions": "off",
      "jsx-a11y/prefer-tag-over-role": "off",
    },
    options: { typeAware: true, typeCheck: true },
  },
  fmt: {
    ignorePatterns: [...ignorePatterns, "pnpm-lock.yaml", "**/*.md"],
  },
});

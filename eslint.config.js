// @ts-check
import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import astro from 'eslint-plugin-astro'
import reactHooks from 'eslint-plugin-react-hooks'

export default [
  { ignores: ['dist/**', '.astro/**', 'node_modules/**', '.cache/**', 'shots/**', 'public/**', 'test-results/**', 'playwright-report/**', 'design/**', '.claude/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['scripts/**/*.{ts,mjs}', '*.config.{js,ts,mjs}'],
    languageOptions: { globals: { process: 'readonly', console: 'readonly', Buffer: 'readonly', fetch: 'readonly', URL: 'readonly', performance: 'readonly' } },
  },
  {
    // Arrival notifications service (Node / Vercel functions, Web APIs)
    files: ['arrival/**/*.{js,cjs}', 'airport/**/*.js', 'api/**/*.js'],
    languageOptions: { globals: { process: 'readonly', console: 'readonly', Buffer: 'readonly', fetch: 'readonly', URL: 'readonly', Request: 'readonly', Response: 'readonly', TextEncoder: 'readonly', btoa: 'readonly', AbortSignal: 'readonly', setTimeout: 'readonly', structuredClone: 'readonly', globalThis: 'readonly' } },
  },
  {
    // Arrival test scenarios: shared by Node and the dashboard page (CommonJS or a browser global)
    files: ['arrival/**/*.cjs'],
    languageOptions: { globals: { module: 'writable', self: 'readonly' } },
  },
  {
    files: ['scripts/**/*.mjs', 'scripts/**/*.ts'],
    languageOptions: { globals: { window: 'readonly', document: 'readonly', getComputedStyle: 'readonly', innerHeight: 'readonly', HTMLElement: 'readonly', HTMLImageElement: 'readonly', HTMLIFrameElement: 'readonly', HTMLTableElement: 'readonly', HTMLAnchorElement: 'readonly', HTMLLinkElement: 'readonly', HTMLDetailsElement: 'readonly', NodeFilter: 'readonly', Element: 'readonly' } },
  },
]

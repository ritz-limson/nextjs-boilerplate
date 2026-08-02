import { fileURLToPath } from 'url'
import path from 'path'
import { defineConfig } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import tsParser from '@typescript-eslint/parser'
import globals from 'globals'
import prettier from 'eslint-config-prettier'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const eslintConfig = defineConfig([
  {
    ignores: [
      'node_modules/',
      '.next/',
      'public/',
      'dist/',
      'build/',
      'out/',
      'coverage/',
      '*.log',
      '.cache/',
      '*.test-d.ts',
    ],
  },

  ...nextVitals,
  ...nextTs,

  /** Next.js (TS/TSX) */
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: __dirname,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      react: { version: 'detect' },
      next: { rootDir: ['./src/'] },
    },
    rules: {
      'react/prop-types': 'off',
    },
  },

  /** Next.js (JS/JSX) */
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      react: { version: 'detect' },
    },
  },

  prettier,
])

export default eslintConfig

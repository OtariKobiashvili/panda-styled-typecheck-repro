import { defineConfig } from '@pandacss/dev'

const make = (prefix: string, count: number, value: string) =>
  Object.fromEntries(Array.from({ length: count }, (_, i) => [prefix + i, { value }]))

export default defineConfig({
  include: ['./src/**/*.tsx'],
  jsxFramework: 'react',
  outdir: 'styled-system',
  presets: ['@pandacss/preset-base'],
  strictTokens: true,
  theme: {
    tokens: {
      colors: make('c', 150, '#000'),
      sizes: make('s', 60, '1px'),
      spacing: make('p', 60, '1px'),
    },
  },
})

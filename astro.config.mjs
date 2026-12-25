// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://mwasue.netlify.app',
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
})

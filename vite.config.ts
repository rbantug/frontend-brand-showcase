import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import type {} from 'vite-ssg'
import { products } from './src/data/products.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  ssgOptions: {
    dirStyle: 'nested',
    includedRoutes(paths) {
      return [
        ...new Set([
          ...paths.filter((path) => !path.includes(':') && !path.includes('*')),
          ...products.map((product) => `/creations/${product.slug}`),
        ]),
      ]
    },
  },
})

import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import type { Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import type {} from 'vite-ssg'
import { createRobotsTxt, createSitemapXml } from './src/data/seoFiles.ts'
import { productSlugs } from './src/data/productSlugs.ts'

// Resolve the same VITE_SITE_URL used by SEO-02 in Node scope (not import.meta.env).
const env = loadEnv(process.env.MODE ?? 'production', process.cwd(), 'VITE_')
const configuredSiteUrl = env.VITE_SITE_URL || process.env.VITE_SITE_URL

/**
 * Write sitemap.xml and robots.txt into the final build output.
 * vite-ssg runs a client build and a separate SSR build, so output is guarded
 * to a single write from the client pass into the configured outDir root.
 */
function seoFilesPlugin(siteUrl?: string): Plugin {
  let outDir: string | undefined
  let isSsrPass = false
  let generated = false

  return {
    name: 'cacao-atelier-seo-files',
    apply: 'build',
    configResolved(config) {
      isSsrPass = Boolean(config.build.ssr)
      if (!isSsrPass) {
        outDir = resolve(config.root, config.build.outDir)
      }
    },
    closeBundle() {
      if (isSsrPass || generated || !outDir) return
      generated = true
      mkdirSync(outDir, { recursive: true })
      writeFileSync(resolve(outDir, 'sitemap.xml'), createSitemapXml(siteUrl), 'utf8')
      writeFileSync(resolve(outDir, 'robots.txt'), createRobotsTxt(siteUrl), 'utf8')
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools(), seoFilesPlugin(configuredSiteUrl)],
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
          ...productSlugs.map((slug) => `/creations/${slug}`),
          // Prerender the shared 404 view; scripts/copy-404.mjs promotes
          // dist/404/index.html to the root dist/404.html that
          // Cloudflare Pages serves with HTTP 404 for unknown paths.
          '/404',
        ]),
      ]
    },
  },
})

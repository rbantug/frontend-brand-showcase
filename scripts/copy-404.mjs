import { copyFileSync, existsSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const prerendered = resolve('dist/404/index.html')
const notFound = resolve('dist/404.html')

if (!existsSync(prerendered)) {
  console.error(`copy-404: expected prerendered ${prerendered}, but it does not exist`)
  process.exit(1)
}

copyFileSync(prerendered, notFound)
rmSync(resolve('dist/404'), { recursive: true, force: true })
console.log('copy-404: dist/404/index.html -> dist/404.html')

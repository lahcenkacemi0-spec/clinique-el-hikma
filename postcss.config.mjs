import { createRequire } from 'module'

const require = createRequire(import.meta.url)
const lightningcssPath = require.resolve('lightningcss')
require.cache[lightningcssPath] = { exports: require('lightningcss-wasm') }
const tailwindcss = (await import('@tailwindcss/postcss')).default

/** @type {import('postcss-load-config').Config} */
const config = { plugins: [tailwindcss()] }

export default config

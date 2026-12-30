import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build -- --mode single` makes one self-contained HTML file for sharing.
export default defineConfig(({ mode }) => ({
  base: './', // works on GitHub Pages, where the site lives in a subfolder
  plugins: [react(), tailwindcss(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: mode === 'single' ? { outDir: 'dist-single', assetsInlineLimit: 1e8 } : {},
  server: { port: 5173, open: true },
}))

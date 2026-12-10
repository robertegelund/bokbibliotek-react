import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' gir relative stier, slik at siden fungerer under
// https://robertegelund.github.io/knauslibrary/ (samme som "homepage" ga med Create React App).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
  },
})

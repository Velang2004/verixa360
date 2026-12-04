import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// SINGLEFILE=1 produces a portable single-file HTML demo (used by `npm run build:demo`).
export default defineConfig({
  port :  3005,
  plugins: [react(), ...(process.env.SINGLEFILE ? [viteSingleFile()] : [])],
})

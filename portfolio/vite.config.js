import fs from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  // Resume buttons appear once public/resume.pdf exists
  define: { __HAS_RESUME__: fs.existsSync('public/resume.pdf') }
})

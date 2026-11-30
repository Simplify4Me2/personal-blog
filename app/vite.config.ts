import react from '@vitejs/plugin-react'
import { configDefaults, defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  base: '/personal-blog/',
  plugins: [react()],
  test: {
    exclude: [...configDefaults.exclude, 'node_modules', 'dist', 'dist-ssr'],
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts']
  }
})

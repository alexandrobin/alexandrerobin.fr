import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readCatalog } from './catalog.ts'

export default defineConfig({
  plugins: [react()],
  define: { __CATALOG__: JSON.stringify(readCatalog()) },
})

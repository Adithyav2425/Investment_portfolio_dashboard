import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// import { DevTools } from '@vitejs/devtools'   // ← if you see a line like this

export default defineConfig({
  plugins: [react()],   // remove any DevTools plugin from this list
})
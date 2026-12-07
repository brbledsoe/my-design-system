import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      input: [
        fileURLToPath(new URL('./index.html', import.meta.url)),
        fileURLToPath(new URL('./layout.html', import.meta.url)),
        fileURLToPath(new URL('./sandbox.html', import.meta.url)),
        fileURLToPath(new URL('./box.html', import.meta.url)),
        fileURLToPath(new URL('./notification-preferences.html', import.meta.url)),
      ],
    },
  },
})

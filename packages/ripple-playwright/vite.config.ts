import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import vitePlugins from '../ripple-ui-core/src/vite.plugins.ts'

export default defineConfig({
  plugins: [vue(), ...vitePlugins],
  publicDir: fileURLToPath(new URL('./playwright/public', import.meta.url)),
  resolve: {
    alias: {
      vue: 'vue/dist/vue.esm-bundler.js'
    }
  },
  server: {
    host: '127.0.0.1',
    port: 3101,
    strictPort: true
  }
})

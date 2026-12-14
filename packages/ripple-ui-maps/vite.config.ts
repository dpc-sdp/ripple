import type { PluginOption } from 'vite'
import { defineConfig } from 'vite'
import path from 'path'
import vue from '@vitejs/plugin-vue'
import vitePlugins from './src/vite.plugins.ts'

// https://vitejs.dev/config/
// https://vitejs.dev/guide/build.html#library-mode
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      vue: 'vue/dist/vue.esm-bundler.js'
    }
  },
  plugins: [vue(), ...(vitePlugins as unknown as PluginOption[])],
  build: {
    emptyOutDir: false,
    lib: {
      entry: path.resolve(import.meta.dirname, 'src/index.ts'),
      name: 'rpl',
      formats: ['es'],
      fileName: (f) => `rpl-lib.${f}.js`
    },
    sourcemap: false,
    // Reduce bloat from legacy polyfills.
    target: 'esnext',
    // Leave minification for now whilst we are non prod
    minify: false,
    rolldownOptions: {
      external: ['vue'],
      output: {
        codeSplitting: false,
        globals: {
          vue: 'Vue'
        }
      }
    }
  },
  server: {
    fs: {
      allow: ['../../']
    }
  }
})

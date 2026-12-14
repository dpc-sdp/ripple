import { defineConfig } from 'vite'
import path from 'path'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
// https://vitejs.dev/guide/build.html#library-mode
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src')
    }
  },
  plugins: [
    vue({
      features: {
        customElement: true
      }
    })
  ],
  build: {
    emptyOutDir: false,
    outDir: 'dist/web-components',
    lib: {
      entry: path.resolve(import.meta.dirname, 'src/web-components.ts'),
      name: 'rpl',
      fileName: (f) => `rpl-wc.${f}.js`
    },
    sourcemap: false,
    target: 'esnext',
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
  }
})

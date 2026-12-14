import { defineConfig } from 'vite'
import path from 'path'

// https://vitejs.dev/config/
// https://vitejs.dev/guide/build.html#library-mode
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src')
    }
  },
  build: {
    emptyOutDir: false,
    cssCodeSplit: true,
    lib: {
      entry: path.resolve(import.meta.dirname, 'src/styles/global.css'),
      fileName: (f) => `delete.${f}.js`,
      formats: ['es']
    },
    rolldownOptions: {
      output: {
        assetFileNames: (assetInfo) =>
          assetInfo.names[0] === 'style.css'
            ? 'global.css'
            : (assetInfo.names[0] ?? '[name][extname]')
      }
    }
  }
})

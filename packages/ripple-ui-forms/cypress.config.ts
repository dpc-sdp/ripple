import { defineConfig } from 'cypress'
import path from 'node:path'
import viteConfig from './vite.config'

export default defineConfig({
  defaultBrowser: 'chrome',
  component: {
    devServer: {
      framework: 'vue',
      bundler: 'vite',
      viteConfig: {
        ...viteConfig,
        publicDir: path.resolve(import.meta.dirname, '../ripple-ui-core/public')
      }
    },
    supportFile: './cypress/support/component.ts'
  }
})

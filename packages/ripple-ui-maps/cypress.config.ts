import { defineConfig } from 'cypress'

export default defineConfig({
  defaultBrowser: 'chrome',
  component: {
    devServer: {
      framework: 'vue',
      bundler: 'vite'
    }
  }
})

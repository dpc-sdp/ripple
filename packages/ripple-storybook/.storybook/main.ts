import type { StorybookConfig } from '@storybook/vue3-vite'
import svgLoader from 'vite-svg-loader'
import viteYamlLoader from '@modyfi/vite-plugin-yaml'
import { mergeConfig } from 'vite'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname =
  typeof __dirname !== 'undefined'
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url))

const vitePlugins = [
  viteYamlLoader(),
  svgLoader({
    defaultImport: 'raw',
    svgoConfig: {
      multipass: true,
      plugins: [
        {
          name: 'preset-default',
          params: {
            overrides: {}
          }
        },
        {
          name: 'removeAttrs',
          params: {
            attrs: '(fill|stroke)'
          }
        },
        {
          name: 'removeAttributesBySelector',
          params: {
            selector: '[style*=fill:#]',
            attributes: 'style'
          }
        }
      ]
    }
  })
]

const config: StorybookConfig = {
  stories: ['./../../ripple-ui*/!(node_modules)/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-vitest'],
  typescript: {
    docgenSpecifier: 'typescript'
  },
  framework: {
    name: '@storybook/vue3-vite',
    options: { docgen: 'vue-component-meta' }
  },
  staticDirs: ['./public'],
  previewHead: (head) => `
    ${head}
    <script src="${
      process.env.STATIC_BASE_PATH ? process.env.STATIC_BASE_PATH : '/'
    }js/iframeResizer.js"></script>
  `,
  async viteFinal(config) {
    if (process.env.STATIC_BASE_PATH) {
      config.base = process.env.STATIC_BASE_PATH
    }

    // customize the Vite config here
    if (config.plugins) {
      config.plugins.push(...vitePlugins)
    }

    return mergeConfig(config, {
      resolve: {
        alias: {
          'ripple-storybook/utils': path.resolve(dirname, '../utils/index.ts'),
          '~/storybook': path.resolve(dirname, './')
        }
      }
    })
  }
}
export default config

import { globalIgnores } from 'eslint/config'
import pluginVue from 'eslint-plugin-vue'
import { withVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginCypress from 'eslint-plugin-cypress'
import prettierConfig from '@vue/eslint-config-prettier'

export default withVueTs(
  globalIgnores(['**/dist/**', '**/node_modules/**']),
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  {
    ...pluginCypress.configs.recommended,
    files: [
      '**/__tests__/*.spec.{js,ts,jsx,tsx}',
      'cypress/integration/**.spec.{js,ts,jsx,tsx}'
    ]
  },
  prettierConfig
)

import { createConfigForNuxt } from '@nuxt/eslint-config/flat'
import legacyConfig from './index.js'

const rules = legacyConfig.overrides
  .filter((override) => override.rules)
  .map(({ files, rules }) => ({
    files: files.map((file) => `**/${file}`),
    rules
  }))

export default createConfigForNuxt(
  { features: { typescript: true } },
  ...rules
)

import ripple from '@dpc-sdp/eslint-config-ripple/flat'
import { globalIgnores } from 'eslint/config'

export default [
  globalIgnores([
    '**/node_modules/',
    '**/dist/',
    '**/docs/',
    '**/storybook-static/',
    '**/.output/',
    '**/.nuxt/',
    '**/*.spec.ts',
    '**/.*'
  ]),
  ...(await ripple)
]

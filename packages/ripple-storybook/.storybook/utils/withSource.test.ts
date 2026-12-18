import { describe, expect, it } from 'vitest'
import { templateSourceCode } from './withSource'

describe('templateSourceCode', () => {
  it('includes changed component props and excludes story-only args and defaults', () => {
    expect(
      templateSourceCode(
        '<Example v-bind="args" />',
        { label: 'Hello', count: 2, disabled: false, provider: 'example' },
        { label: String, count: { default: 1 }, disabled: { default: false } }
      )
    ).toBe('<Example  label="Hello" :count="2" />')
  })

  it('supports array props and undefined values', () => {
    expect(
      templateSourceCode(
        '<Example v-bind="args" />',
        { label: 'Hello', count: undefined },
        ['label', 'count']
      )
    ).toBe('<Example  label="Hello" />')
  })
})

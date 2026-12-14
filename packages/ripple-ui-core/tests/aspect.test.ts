import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

describe('aspect ratio utility generation', () => {
  const directory = mkdtempSync(join(tmpdir(), 'ripple-aspect-'))
  const ratios = [
    ['square', '1'],
    ['full', '4/3'],
    ['wide', '16/9'],
    ['ultrawide', '21/9'],
    ['panorama', '3'],
    ['portrait', '3/4']
  ]
  const breakpoints = [
    ['s', '576px'],
    ['m', '768px'],
    ['l', '992px'],
    ['xl', '1200px']
  ]

  beforeAll(() => {
    mkdirSync(join(directory, 'src/styles/generated'), { recursive: true })
    execFileSync(
      process.execPath,
      [
        fileURLToPath(new URL('../src/tokens/utils/aspect.ts', import.meta.url))
      ],
      { cwd: directory }
    )
  })

  afterAll(() => {
    rmSync(directory, { recursive: true, force: true })
  })

  it('generates all base and responsive aspect ratios in breakpoint order', () => {
    const css = readFileSync(
      join(directory, 'src/styles/generated/_aspect.css'),
      'utf8'
    )
    const rules = (suffix = '') =>
      ratios
        .map(
          ([name, ratio]) =>
            `.rpl-u-aspect-${name}${suffix} { aspect-ratio: ${ratio}; }`
        )
        .join('')
    const expected =
      rules() +
      breakpoints
        .map(([size]) => `@media (--rpl-bp-${size}) { ${rules(`-${size}`)} }`)
        .join('')
    const normalize = (value: string) =>
      value.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s/g, '')

    expect(normalize(css)).toBe(normalize(expected))
  })

  it('uses the css breakpoint widths', () => {
    const css = readFileSync(
      new URL('../src/styles/_breakpoints.css', import.meta.url),
      'utf8'
    )

    for (const [size, width] of breakpoints) {
      expect(css).toContain(
        `@custom-media --rpl-bp-${size} (min-width: ${width});`
      )
    }
  })
})

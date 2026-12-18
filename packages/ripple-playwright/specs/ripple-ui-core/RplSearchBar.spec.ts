import { test, expect } from '@playwright/test'
import type { Default } from './RplSearchBar.story'
import { mockSuggestions } from './fixtures/search-bar'

const baseProps = {
  suggestions: mockSuggestions,
  id: 'search-bar'
}

test.describe(() => {
  test('opens', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplSearchBar/Default',
      baseProps
    )

    await expect(component.locator('#search-bar__menu')).not.toBeAttached()
    await component.locator('#search-bar').click()
    await expect(component.locator('#search-bar__menu')).toBeAttached()
  })

  test('suggestion slot', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplSearchBar/Default',
      {
        ...baseProps,
        customSuggestion: true
      }
    )

    await component.locator('#search-bar').click()
    await expect(component.locator('[data-option-id="rip"]')).toContainText(
      'test - rip'
    )
  })

  test('updates', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplSearchBar/Default',
      baseProps
    )

    await expect(component.locator('.rpl-search-bar__clear')).not.toBeAttached()
    await component.locator('#search-bar').fill('rip')
    await expect
      .poll(async () =>
        JSON.parse(await component.getByTestId('changes').inputValue())
      )
      .toContain('rip')
    await expect(component.locator('.rpl-search-bar__clear')).toBeAttached()
  })

  test('submits when enter is pressed', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplSearchBar/Default',
      baseProps
    )

    await component.locator('#search-bar').fill('ripple')
    await component.locator('#search-bar').press('Enter')

    await expect
      .poll(async () =>
        JSON.parse(await component.getByTestId('submissions').inputValue())
      )
      .toMatchObject([{ value: 'ripple' }])
  })

  test('submits when submit button is clicked', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplSearchBar/Default',
      baseProps
    )

    await component.locator('#search-bar').fill('ripp')
    await component.locator('button[type="submit"]').click()

    await expect
      .poll(async () =>
        JSON.parse(await component.getByTestId('submissions').inputValue())
      )
      .toMatchObject([{ value: 'ripp' }])
  })

  test('does not submit if suggestion selection is required and there are no suggestions', async ({
    mount
  }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplSearchBar/Default',
      {
        ...baseProps,
        submitOnSuggestionOnly: true,
        suggestions: []
      }
    )

    await component.locator('#search-bar').fill('ripx')
    await component.locator('#search-bar').press('Enter')
    await expect(component.getByTestId('submissions')).toHaveValue('[]')

    await component.locator('#search-bar').fill('ripz')
    await component.locator('#search-bar').press('Enter')
    await expect(component.getByTestId('submissions')).toHaveValue('[]')
  })

  test('auto submits with first suggestion when a suggestion selection is required', async ({
    mount
  }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplSearchBar/Default',
      {
        ...baseProps,
        submitOnSuggestionOnly: true,
        suggestions: ['ripple', 'riptide']
      }
    )

    await component.locator('#search-bar').fill('ripp')
    await component.locator('#search-bar').press('Enter')

    await expect
      .poll(async () =>
        JSON.parse(await component.getByTestId('submissions').inputValue())
      )
      .toMatchObject([{ value: 'ripple' }])
    await expect(component.locator('#search-bar')).toHaveValue('ripple')
  })
})

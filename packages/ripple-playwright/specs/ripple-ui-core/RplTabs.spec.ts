import { test, expect } from '@playwright/test'
import type { Default } from './RplTabs.story'

const props = {
  tabs: [
    {
      title: 'One',
      key: 'one'
    },
    {
      title: 'Two',
      key: 'two'
    }
  ],
  mode: 'horizontal' as const
}

test.describe(() => {
  test('mounts', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplTabs/Default',
      props
    )
    await expect(component.getByRole('tablist')).toBeAttached()
  })

  test('switches tabs when clicked', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplTabs/Default',
      {
        ...props,
        activeTab: 'one'
      }
    )

    await component.getByRole('tab', { name: 'Two' }).click()

    await expect(component.getByTestId('toggle-calls')).toHaveValue(
      JSON.stringify([
        {
          action: 'select',
          id: 'two',
          key: 'two',
          text: 'Two'
        }
      ])
    )
  })

  test('sets the correct default tab', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplTabs/Default',
      {
        ...props,
        activeTab: 'two'
      }
    )

    await expect(component.locator('.rpl-tab--active')).toContainText('Two')
  })
})

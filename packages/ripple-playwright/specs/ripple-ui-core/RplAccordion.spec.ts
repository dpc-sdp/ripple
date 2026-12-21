import { test, expect } from '@playwright/test'
import type { Default } from './RplAccordion.story'

test.describe(() => {
  test('mounts', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplAccordion/Default'
    )
    await expect(component.locator('.rpl-accordion__toggle-all')).toContainText(
      'Open all'
    )
    await expect(component.locator('.rpl-accordion__item-number')).toHaveCount(
      0
    )
  })

  test('allows individual accordion items to be toggled', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplAccordion/Default'
    )
    const item = component.locator('.rpl-accordion__item').first()
    const toggle = item.locator('.rpl-accordion__item-toggle')
    await toggle.click()
    await expect(item.getByRole('region')).toBeVisible()
  })

  test('toggles all accordions when open/close all button is clicked', async ({
    mount
  }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplAccordion/Default'
    )
    const toggleAll = component.locator('.rpl-accordion__toggle-all')
    await expect(component.getByRole('region')).toHaveCount(0)
    await toggleAll.click()
    await expect(component.getByRole('region')).toHaveCount(3)
    await toggleAll.click()
    await expect(component.getByRole('region')).toHaveCount(0)
  })

  test('toggles the open/close all text when all items have been individually toggled', async ({
    mount
  }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplAccordion/Default'
    )
    const toggleAll = component.locator('.rpl-accordion__toggle-all')
    await toggleAll.click()
    await expect(toggleAll).toContainText('Close all')
    await toggleAll.click()
    await expect(toggleAll).toContainText('Open all')
  })

  test('shows numbered accordions', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplAccordion/Default',
      {
        numbered: true
      }
    )
    const itemNumbers = component.locator('.rpl-accordion__item-number')
    for (let i = 0; i <= 2; i++) {
      await expect(itemNumbers.nth(i)).toHaveText((i + 1).toString())
    }

    await component.update({ numbered: false })
    await expect(itemNumbers).toHaveCount(0)
  })

  test('accepts accordion props', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplAccordion/Default',
      {
        id: 'custom',
        items: [
          { id: 'one', title: 'One', content: 'First item' },
          { id: 'two', title: 'Two', content: 'Second item' }
        ],
        displayToggleAll: false
      }
    )

    await expect(component.locator('#accordion-custom')).toBeVisible()
    await expect(component.locator('.rpl-accordion__item')).toHaveCount(2)
    await expect(component.locator('.rpl-accordion__toggle-all')).toHaveCount(0)
  })
})

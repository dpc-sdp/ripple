import { test, expect } from '@playwright/test'
import type { Default, Item } from './RplLinkList.story'

test.describe(() => {
  test('mounts when empty', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplLinkList/Default'
    )
    await expect(component.locator('.rpl-link-list')).toBeAttached()
  })

  test('mounts with slot contents', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplLinkList/Default',
      {
        content: 'testSlotContents'
      }
    )

    await expect(component.locator('.rpl-link-list')).toContainText(
      'testSlotContents'
    )
  })
})

test('RplLinkListItem mounts', async ({ mount }) => {
  const component = await mount<typeof Item>(
    'ripple-ui-core/RplLinkList/Item',
    {
      url: '/test/url',
      content: 'testSlotContents'
    }
  )

  await expect(component.locator('.rpl-link-list-item__link')).toContainText(
    'testSlotContents'
  )
  await expect(component.locator('.rpl-link-list-item__link')).toHaveAttribute(
    'href',
    '/test/url'
  )
})

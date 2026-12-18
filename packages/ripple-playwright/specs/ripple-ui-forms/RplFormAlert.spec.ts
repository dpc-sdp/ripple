import { test, expect } from '@playwright/test'
import type { Default } from './RplFormAlert.story'

test.describe(() => {
  test('renders', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-forms/RplFormAlert/Default',
      { title: 'Test title', status: 'success' }
    )
    await expect(component.locator('.rpl-form-alert')).toBeAttached()
  })
})

import { test, expect } from '@playwright/test'
import type { Default } from './RplAlert.story'

const props = {
  variant: 'information' as const,
  iconName: 'icon-fire' as const,
  message: 'This is a test alert, be alert but not alarmed',
  linkText: 'Find out more',
  linkUrl: '/',
  dismissed: false,
  alertId: '1234'
}

test.describe(() => {
  test('mounts', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplAlert/Default',
      props
    )
    await expect(component.locator('.rpl-alert')).toBeVisible()
  })

  test('fires dismiss event when cleared', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplAlert/Default',
      props
    )

    await expect(component.getByTestId('dismissed')).toHaveValue('false')
    await component.locator('.rpl-alert__btn-close').click()
    await expect(component.getByTestId('dismissed')).toHaveValue('true')
  })
})

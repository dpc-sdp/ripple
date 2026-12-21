import { test, expect } from '@playwright/test'
import type { Default } from './RplCardCarousel.story'

const items = [
  {
    type: 'promo',
    title: 'First card',
    url: '#'
  },
  {
    type: 'promo',
    title: 'Second card',
    url: '#'
  }
] as any

test.describe(() => {
  test('mounts', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplCardCarousel/Default',
      { items }
    )
    await expect(component.locator('.rpl-card-carousel')).toBeAttached()
  })

  test('navigates through cards with pagination', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplCardCarousel/Default',
      { items }
    )

    await component.getByLabel('Go to next item').click()
    await expect(component.locator('.swiper-slide-active')).toHaveText(
      items[1].title
    )

    await component.getByLabel('Go to previous item').click()
    await expect(component.locator('.swiper-slide-active')).toHaveText(
      items[0].title
    )
  })

  test('navigates through slot provided cards', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-core/RplCardCarousel/Default',
      {
        perView: 1,
        slotItems: items
      }
    )

    await expect(component.locator('.rpl-card-carousel')).toBeAttached()

    await component.getByLabel('Go to next item').click()
    await expect(component.locator('.swiper-slide-active')).toHaveText(
      `${items[1].title} slot`
    )

    await component.getByLabel('Go to previous item').click()
    await expect(component.locator('.swiper-slide-active')).toHaveText(
      `${items[0].title} slot`
    )
  })
})

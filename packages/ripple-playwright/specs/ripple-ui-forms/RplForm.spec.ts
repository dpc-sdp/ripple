import { test, expect } from '@playwright/test'
import type { Default } from './RplForm.story'
import { schema } from '../../../ripple-ui-forms/src/components/RplForm/fixtures/sample'

const formProps = { id: 'test-form', schema }
const submissionState = (status: 'idle' | 'submitting' | 'success') => ({
  submissionState: { status, title: '', message: '' }
})

test.describe(() => {
  test('renders', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-forms/RplForm/Default',
      {
        ...formProps
      }
    )
    await expect(component.locator('[name="name"]')).not.toBeDisabled()
    await expect(component.locator('[name="message"]')).not.toBeDisabled()
    await expect(component.locator('[name="colour"]')).not.toHaveAttribute(
      'aria-disabled',
      'true'
    )
    expect(await component.locator('[name="pet"]').all()).toHaveLength(2)
    await expect(component.locator('[name="terms"]')).not.toBeDisabled()
    await expect(component.locator('button[type="submit"]')).not.toBeDisabled()
    await expect(component.locator('button[type="reset"]')).not.toBeDisabled()
  })

  test('form is disabled while submitting', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-forms/RplForm/Default',
      {
        ...formProps,
        ...submissionState('submitting')
      }
    )
    await expect(component.locator('[name="name"]')).toBeDisabled()
    await expect(component.locator('[name="message"]')).toBeDisabled()
    await expect(component.locator('[name="colour"]')).toHaveAttribute(
      'aria-disabled',
      'true'
    )
    expect(await component.locator('[name="pet"]').all()).toHaveLength(2)
    await expect(component.locator('[name="terms"]')).toBeDisabled()
    await expect(component.locator('button[type="submit"]')).toBeDisabled()
    await expect(component.locator('button[type="reset"]')).toBeDisabled()
  })

  test('resets form values after successful submission', async ({ mount }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-forms/RplForm/Default',
      {
        ...formProps,
        ...submissionState('idle')
      }
    )

    await component.getByLabel('Name').fill('Jane Doe')
    await component.getByLabel('Message').fill('Hello world')

    await component.update({
      ...formProps,
      ...submissionState('submitting')
    })
    await component.update({
      ...formProps,
      ...submissionState('success')
    })

    await expect(component.getByLabel('Name')).toHaveValue('')
    await expect(component.getByLabel('Message')).toHaveValue('')
  })

  test('does not reset form values after successful submission when resetOnSubmit is false', async ({
    mount
  }) => {
    const component = await mount<typeof Default>(
      'ripple-ui-forms/RplForm/Default',
      {
        ...formProps,
        resetOnSubmit: false,
        ...submissionState('idle')
      }
    )

    await component.getByLabel('Name').fill('Jane Doe')
    await component.getByLabel('Message').fill('Hello world')

    await component.update({
      ...formProps,
      resetOnSubmit: false,
      ...submissionState('submitting')
    })
    await component.update({
      ...formProps,
      resetOnSubmit: false,
      ...submissionState('success')
    })

    await expect(component.getByLabel('Name')).toHaveValue('Jane Doe')
    await expect(component.getByLabel('Message')).toHaveValue('Hello world')
  })
})

<script setup lang="ts">
import { reset } from '@formkit/vue'
import { computed, inject, onMounted, ref } from 'vue'
import { useRippleEvent } from '@dpc-sdp/ripple-ui-core'
import type { rplEventPayload } from '@dpc-sdp/ripple-ui-core'
import { getCaptchaElementId } from '../../utils/getCaptchaElementId'
import type { IRplFormProvidedState } from '../../types'

interface Props {
  id: string
  disabled?: boolean
  className?: string
  label?: string
  resetLabel?: string
  variant?: 'filled' | 'outlined' | 'white' | 'elevated' | 'destructive'
  prefixIcon?: string
  suffixIcon?: string
  displayResetButton?: boolean
  globalEvents?: boolean
  display?: 'inline' | 'block'
}

const props = withDefaults(defineProps<Props>(), {
  type: 'submit',
  variant: 'filled',
  className: 'rpl-form__input',
  label: 'Submit',
  resetLabel: 'Clear form',
  displayResetButton: false,
  prefixIcon: undefined,
  suffixIcon: undefined,
  disabled: false,
  globalEvents: true,
  display: 'inline'
})

const emit = defineEmits<{
  (e: 'reset', payload: rplEventPayload & { action: 'click' }): void
}>()

const { emitRplEvent } = useRippleEvent('rpl-form-actions', emit)

const iconPosition = computed(() => {
  if (props.prefixIcon) {
    return 'left'
  }
  if (props.suffixIcon) {
    return 'right'
  }
  return undefined
})

const form: IRplFormProvidedState = inject('form', {})
const onCaptchaElementReady: (() => void) | undefined = inject(
  'onCaptchaElementReady',
  undefined
)
const isFormSubmitting: any = inject('isFormSubmitting', ref(false))
const onFormReset = inject('onFormReset', undefined)

const handleReset = () => {
  if (typeof onFormReset === 'function') {
    onFormReset()
  }

  reset(form.id)

  emitRplEvent(
    'reset',
    {
      action: 'click',
      text: props?.resetLabel,
      contextId: form?.id,
      contextName: form?.name
    },
    { global: props.globalEvents }
  )
}

const captchaElementId = computed(() => {
  return getCaptchaElementId(form?.id)
})

onMounted(() => {
  if (typeof onCaptchaElementReady === 'function') {
    onCaptchaElementReady()
  }
})

const isDisabled = computed(() => props.disabled || isFormSubmitting.value)
</script>
<template>
  <div v-if="captchaElementId" :id="captchaElementId"></div>
  <div
    :class="`rpl-form-actions rpl-u-screen-only rpl-form-actions--${display}`"
  >
    <RplButton
      :id="id"
      :variant="variant"
      type="submit"
      :disabled="isDisabled"
      :icon-name="prefixIcon || suffixIcon"
      :icon-position="iconPosition"
      :busy="isFormSubmitting"
    >
      {{ label }}
    </RplButton>
    <RplButton
      v-if="displayResetButton"
      variant="white"
      type="reset"
      :disabled="isDisabled"
      class="rpl-form-actions__reset"
      iconName="icon-cancel-circle-filled"
      iconPosition="left"
      @click.prevent="handleReset"
    >
      {{ resetLabel }}
    </RplButton>
  </div>
</template>

<style src="./RplFormActions.css" />

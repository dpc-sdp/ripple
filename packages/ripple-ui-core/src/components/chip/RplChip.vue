<script setup lang="ts">
import type { rplEventPayload } from '../../composables/useRippleEvent'
import { useRippleEvent } from '../../composables/useRippleEvent'

interface Props {
  variant?: 'default' | 'reverse'
  label?: string
  url?: string
  index?: number
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  label: '',
  url: '#',
  index: 0
})

const emit = defineEmits<{
  (e: 'navigate', payload: rplEventPayload & { action: 'click' }): void
}>()

const { emitRplEvent } = useRippleEvent('rpl-chip', emit)

const onClick = () => {
  emitRplEvent(
    'navigate',
    {
      action: 'click',
      value: props.url,
      text: props.label,
      index: props?.index + 1
    },
    { global: true }
  )
}
</script>

<template>
  <RplLink
    :class="`rpl-chip rpl-chip--${variant} rpl-type-label rpl-u-focusable-block rpl-u-screen-only`"
    :url="url"
    @click="onClick"
  >
    {{ label }}
  </RplLink>
</template>

<style src="./RplChip.css" />

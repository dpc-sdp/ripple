<script setup lang="ts">
import { computed } from 'vue'
import RplTextLink from '../text-link/RplTextLink.vue'
import { useAccessibleContainer } from '../../composables/useAccessibleContainer'
import type { rplEventPayload } from '../../composables/useRippleEvent'
import { useRippleEvent } from '../../composables/useRippleEvent'

interface Props {
  title: string
  url: string
  content?: string
  updated?: string
  dateLabel?: string
  showUrl?: boolean
  globalEvents?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  content: undefined,
  updated: undefined,
  dateLabel: 'Updated',
  showUrl: true,
  globalEvents: true
})

const emit = defineEmits<{
  (e: 'navigate', payload: rplEventPayload & { action: 'click' }): void
}>()

const { emitRplEvent } = useRippleEvent('rpl-search-result', emit)

// Underscore prefixes to avoid unused variable typescript error, as these are only used in template refs.
const { container: _container, trigger: _trigger } = useAccessibleContainer()

const displayUrl = computed(() => props.url.replace('https://', ''))

const handleClick = () => {
  emitRplEvent(
    'navigate',
    {
      action: 'click',
      value: props?.url,
      text: props.title
    },
    { global: props.globalEvents }
  )
}
</script>

<template>
  <div class="rpl-search-result">
    <div
      v-if="$slots.meta"
      class="rpl-search-result__meta rpl-type-label-small"
    >
      <slot name="meta"></slot>
    </div>
    <div ref="_container" class="rpl-search-result__heading">
      <h2 class="rpl-search-result__title rpl-type-h3">
        <RplTextLink
          ref="_trigger"
          :url="url"
          class="rpl-u-link-visited"
          @click="handleClick"
        >
          {{ title }}
        </RplTextLink>
      </h2>
      <div
        v-if="url && showUrl"
        aria-hidden="true"
        class="rpl-search-result__url rpl-type-p-small rpl-u-screen-only"
      >
        {{ displayUrl }}
      </div>
    </div>
    <div v-if="$slots.details" class="rpl-search-result__details rpl-type-p">
      <slot name="details"></slot>
    </div>
    <div
      v-if="content"
      class="rpl-search-result__body rpl-type-p"
      v-html="content"
    />
    <slot />
    <p v-if="updated" class="rpl-search-result__date rpl-type-p-small">
      {{ dateLabel ? `${dateLabel}: ` : '' }}{{ updated }}
    </p>
  </div>
</template>

<style src="./RplSearchResult.css" />

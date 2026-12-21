<script setup lang="ts">
import { computed, inject } from 'vue'
import type { RplCardElements } from './constants'
import { RplCardTitleClasses } from './constants'
import { useAccessibleContainer } from '../../composables/useAccessibleContainer'
import RplImage from '../image/RplImage.vue'
import RplCard from './RplCard.vue'
import RplTextLink from '../text-link/RplTextLink.vue'
import type { IRplImageType } from '../image/constants'
import type { IRplFeatureFlags } from './../../index'
import type { rplEventPayload } from '../../composables/useRippleEvent'
import { useRippleEvent } from '../../composables/useRippleEvent'

interface Props {
  el?: (typeof RplCardElements)[number]
  highlight?: boolean
  image?: IRplImageType
  title: string
  url?: string
}

const props = withDefaults(defineProps<Props>(), {
  el: 'div',
  highlight: false,
  image: undefined,
  url: undefined
})

const emit = defineEmits<{
  (e: 'navigate', payload: rplEventPayload & { action: 'click' }): void
}>()

const { emitRplEvent } = useRippleEvent('rpl-card', emit)

const titleClasses = computed(() => RplCardTitleClasses)

// Underscore prefixes to avoid unused variable typescript error, as these are only used in template refs.
const { container: _container, trigger: _trigger } = useAccessibleContainer()

// In SDP sites, the rainbow stripe can be toggled on/off globally via a feature flag.
// This setting will override the highlight prop.
const { hidePromoCardStripe }: IRplFeatureFlags = inject('featureFlags', {
  hidePromoCardStripe: false
})

const handleClick = () => {
  emitRplEvent(
    'navigate',
    {
      action: 'click',
      value: props?.url,
      text: props.title,
      type: 'promo'
    },
    { global: true }
  )
}
</script>

<template>
  <RplCard
    ref="_container"
    type="promo"
    :highlight="hidePromoCardStripe ? false : highlight"
    :link="url"
    :el="el"
  >
    <template v-if="image" #upper>
      <RplImage
        v-bind="image"
        class="rpl-card__media"
        :aspect="{
          xs: 'wide',
          s: 'ultrawide',
          m: 'wide'
        }"
        sizes="sm:768px"
        data-cy="image"
      />
    </template>
    <template v-if="$slots.meta" #meta>
      <div class="rpl-card__meta rpl-type-label-small">
        <slot name="meta"></slot>
      </div>
    </template>
    <template #title>
      <h3 :class="titleClasses" data-cy="title">
        <RplTextLink ref="_trigger" :url="url" @click="handleClick">
          {{ title }}
        </RplTextLink>
      </h3>
    </template>
    <slot></slot>
    <template v-if="$slots.lower" #lower>
      <div class="rpl-type-label-small">
        <slot name="lower"></slot>
      </div>
    </template>
  </RplCard>
</template>

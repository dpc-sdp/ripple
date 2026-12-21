<script setup lang="ts">
import { computed } from 'vue'
import type { RplCardElements} from './constants'
import { RplCardTitleClasses } from './constants'
import { useAccessibleContainer } from '../../composables/useAccessibleContainer'
import RplCard from './RplCard.vue'
import RplTextLink from '../text-link/RplTextLink.vue'
import RplImage from '../image/RplImage.vue'
import type { IRplImageType } from '../image/constants'
import type { rplEventPayload } from '../../composables/useRippleEvent'
import { useRippleEvent } from '../../composables/useRippleEvent'

interface Props {
  el?: (typeof RplCardElements)[number]
  image: IRplImageType
  title: string
  url?: string
}

const props = withDefaults(defineProps<Props>(), {
  el: 'div',
  url: undefined
})

const emit = defineEmits<{
  (e: 'navigate', payload: rplEventPayload & { action: 'click' }): void
}>()

const { emitRplEvent } = useRippleEvent('rpl-card', emit)

const titleClasses = computed(() => RplCardTitleClasses)

// Underscore prefixes to avoid unused variable typescript error, as these are only used in template refs.
const { container: _container, trigger: _trigger } = useAccessibleContainer()

const handleClick = () => {
  emitRplEvent(
    'navigate',
    {
      action: 'click',
      value: props?.url,
      text: props.title,
      type: 'avatar'
    },
    { global: true }
  )
}
</script>

<template>
  <RplCard ref="_container" :link="url" :el="el" type="avatar">
    <template #upper>
      <RplImage
        v-bind="image"
        class="rpl-card__media rpl-card__media--avatar"
        circle
        :aspect="{ xs: 'square' }"
        sizes="xs:148px"
        data-cy="image"
      />
    </template>
    <template v-if="$slots.meta" #meta>
      <div class="rpl-card__meta">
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
  </RplCard>
</template>

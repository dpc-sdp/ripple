<script setup lang="ts">
import RplHeader from './RplHeader.vue'
import type { IRplHeaderLinksList } from './constants'
import RplIcon from '../icon/RplIcon.vue'
import RplHeaderLinks from './RplHeaderLinks.vue'
import type { RplIconNames } from '../icon/constants'
import type { rplEventPayload } from '../../composables/useRippleEvent'
import { useRippleEvent } from '../../composables/useRippleEvent'

interface Props {
  title: string
  content?: string
  links?: IRplHeaderLinksList
  iconName?: (typeof RplIconNames)[number]
}

const props = withDefaults(defineProps<Props>(), {
  content: undefined,
  links: undefined,
  iconName: undefined
})

const emit = defineEmits<{
  (e: 'navigate', payload: rplEventPayload & { action: 'click' }): void
}>()

const { emitRplEvent } = useRippleEvent('rpl-header', emit)

const handleClick = (event) => {
  emitRplEvent(
    'navigate',
    {
      ...event,
      label: props?.title,
      type: 'intro'
    },
    { global: true }
  )
}
</script>

<template>
  <RplHeader class="rpl-header--intro">
    <template v-if="iconName" #upper>
      <RplIcon class="rpl-header__icon" :name="iconName" size="l" />
    </template>
    <template #title>
      <h2 class="rpl-header__title rpl-type-h2" data-cy="title">{{ title }}</h2>
    </template>
    <div v-if="$slots.default" data-cy="summary">
      <slot></slot>
    </div>
    <template v-if="links?.items?.length" #aside>
      <RplHeaderLinks
        :title="links?.title"
        :items="
          (links.items || []).map((item) => ({
            ...item,
            icon: item.icon || 'icon-arrow-right'
          }))
        "
        :type="links?.type"
        :more-link="links.more"
        @item-click="handleClick"
      />
    </template>
  </RplHeader>
</template>

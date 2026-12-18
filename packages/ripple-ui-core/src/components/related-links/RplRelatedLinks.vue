<script setup lang="ts">
import type { IRplListItemArray } from '../list/constants'
import RplList from '../list/RplList.vue'
import type { rplEventPayload } from '../../composables/useRippleEvent'
import { useRippleEvent } from '../../composables/useRippleEvent'

interface Props {
  title?: string
  items?: IRplListItemArray[]
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Related links',
  items: () => []
})

const emit = defineEmits<{
  (e: 'navigate', payload: rplEventPayload & { action: 'click' }): void
}>()

const { emitRplEvent } = useRippleEvent('rpl-related-links', emit)

const handleClick = (event) => {
  emitRplEvent(
    'navigate',
    {
      ...event,
      name: props.title
    },
    { global: true }
  )
}
</script>

<template>
  <div class="rpl-related-links">
    <h3 class="rpl-related-links__heading rpl-type-label-large">
      {{ title }}
    </h3>
    <RplList
      :items="items"
      container-class="rpl-related-links__list"
      item-class="rpl-related-links__item rpl-type-p"
      @item-click="handleClick"
    >
    </RplList>
  </div>
</template>

<style src="./RplRelatedLinks.css" />

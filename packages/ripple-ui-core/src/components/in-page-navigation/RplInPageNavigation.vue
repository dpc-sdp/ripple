<script setup lang="ts">
import type { IRplListItemArray } from '../list/constants'
import RplList from '../list/RplList.vue'
import type { rplEventPayload } from '../../composables/useRippleEvent'
import { useRippleEvent } from '../../composables/useRippleEvent'

interface Props {
  title?: string
  items?: IRplListItemArray[]
  titleTag?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'On this page',
  items: () => [],
  titleTag: 'h2'
})

const emit = defineEmits<{
  (e: 'navigate', payload: rplEventPayload & { action: 'click' }): void
}>()

const { emitRplEvent } = useRippleEvent('rpl-in-page-navigation', emit)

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
  <div class="rpl-in-page-navigation">
    <component :is="titleTag" class="rpl-in-page-navigation__title rpl-type-h3">
      {{ title }}
    </component>
    <RplList
      :items="items"
      item-class="rpl-type-p-small"
      @item-click="handleClick"
    ></RplList>
  </div>
</template>

<style src="./RplInPageNavigation.css" />

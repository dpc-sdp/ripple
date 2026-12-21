<script setup lang="ts">
import type { IRplListItemArray } from '../list/constants'
import { computed, useSlots } from 'vue'
import RplList from '../list/RplList.vue'
import type { rplEventPayload } from '../../composables/useRippleEvent'
import { useRippleEvent } from '../../composables/useRippleEvent'
import useEmptySlotCheck from '../../composables/useEmptySlotCheck'

interface IRplContactUsDetails {
  name?: string
  department?: string
  street?: string
}

interface Props {
  title?: string | boolean
  address?: IRplContactUsDetails
  items?: IRplListItemArray[]
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Contact us',
  address: null,
  items: () => []
})

const emit = defineEmits<{
  (e: 'itemClick', payload: rplEventPayload & { action: 'click' }): void
}>()

const { emitRplEvent } = useRippleEvent('rpl-contact-us', emit)

const slots = useSlots()
const defaultSlotIsEmpty = useEmptySlotCheck(slots.default)

const handleClick = (event) => {
  emitRplEvent(
    'itemClick',
    {
      ...event,
      label: typeof props.title === 'string' ? props.title : null
    },
    { global: true }
  )
}

// Replace icon-twitter with icon-x
const socialLinks = computed(() =>
  props.items.map((i) =>
    i.icon === 'icon-twitter' ? { ...i, icon: 'icon-x' } : i
  )
)
</script>

<template>
  <div class="rpl-contact-us">
    <h3 v-if="title" class="rpl-contact-us__title rpl-type-label-large">
      {{ title }}
    </h3>
    <div v-if="!defaultSlotIsEmpty" class="rpl-contact-us__content rpl-type-p">
      <slot />
    </div>
    <div v-if="address" class="rpl-contact-us__details rpl-type-p">
      <p>
        <template v-if="address.name"
          >{{ address.name }}<br v-if="address.department || address.street"
        /></template>
        <template v-if="address.department"
          >{{ address.department }}<br v-if="address.street"
        /></template>
        <template v-if="address.street">{{ address.street }}</template>
      </p>
    </div>
    <RplList
      :items="socialLinks"
      class="rpl-type-p"
      @item-click="handleClick"
    ></RplList>
  </div>
</template>

<style src="./RplContactUs.css" />

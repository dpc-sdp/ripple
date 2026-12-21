<script setup lang="ts">
import type { ImgHTMLAttributes, StyleValue } from 'vue'

// Need to disable inheritance to avoid rendering calc props
defineOptions({
  inheritAttrs: false
})

// Verbose declaration due to disabled inheritance
interface Props extends /* @vue-ignore */ ImgHTMLAttributes {
  class: string
  src: string
  alt?: string
  width: number | undefined
  height: number | undefined
  srcset?: string
  sizes?: any
  loading: 'lazy' | 'eager' | undefined
  fetchpriority: 'auto' | 'high' | 'low' | undefined
  style: StyleValue
}

const props = withDefaults(defineProps<Props>(), {
  alt: '',
  srcset: undefined,
  sizes: undefined
})
</script>

<template>
  <img v-bind="props" />
</template>

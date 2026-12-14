<script setup lang="ts">
import type { RplLinkExtended } from '../../lib/constants'

interface Props {
  prev?: RplLinkExtended
  next?: RplLinkExtended
}

withDefaults(defineProps<Props>(), {
  next: undefined,
  prev: undefined
})
</script>

<template>
  <nav class="rpl-page-links">
    <slot />
  </nav>
</template>

<style src="./RplPageLinks.css" />

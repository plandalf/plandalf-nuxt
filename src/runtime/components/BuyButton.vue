<script setup lang="ts">
import { useElement } from '../element'
import { priceKeys, type Mode } from '../settings'

defineProps<{
  checkout: string
  mode?: Mode
  frame?: 'modal' | 'slideout' | 'bottom' | 'fullscreen'
  size?: 'compact' | 'standard' | 'wide' | 'fullscreen'
  promo?: string
  price?: string | string[]
}>()
const resolveMode = useElement()
</script>

<template>
  <button
    type="button"
    class="plandalf-buy"
    :data-plandalf-present="checkout"
    :data-plandalf-mode="resolveMode(mode)"
    :data-plandalf-frame="frame || undefined"
    :data-plandalf-size="size || undefined"
    :data-plandalf-apply-promo="promo || undefined"
    :data-plandalf-price="priceKeys(price)"
  >
    <slot>Buy now</slot>
  </button>
</template>

<script setup lang="ts">
import { useElement } from '../element'
import { priceKeys, type Mode } from '../settings'

withDefaults(defineProps<{
  checkout: string
  mode?: Mode
  promo?: string
  price?: string | string[]
  minHeight?: string | number
}>(), { minHeight: 480 })
const resolveMode = useElement()
</script>

<template>
  <div
    :data-plandalf-mount="checkout"
    :data-plandalf-mode="resolveMode(mode)"
    :data-plandalf-apply-promo="promo || undefined"
    :data-plandalf-price="priceKeys(price)"
    :style="{ minHeight: typeof minHeight === 'number' ? minHeight + 'px' : minHeight }"
  />
</template>

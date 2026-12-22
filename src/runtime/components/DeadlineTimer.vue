<script setup lang="ts">
import { useElement } from '../element'

defineProps<{
  /** Use the shop's own Plandalf host for Deadline timers. */
  promo: string
  frame?: 'inline' | 'bar' | 'banner'
  headline?: string
  button?: string
  align?: 'left' | 'center' | 'right'
  timerStyle?: Record<string, unknown>
}>()
useElement()
</script>

<template>
  <div
    :data-plandalf-promo="promo"
    :data-plandalf-frame="frame || undefined"
    :data-plandalf-headline="headline || undefined"
    :data-plandalf-button="button || undefined"
    :data-plandalf-align="align || undefined"
    :data-plandalf-style="timerStyle ? JSON.stringify(timerStyle) : undefined"
  />
</template>

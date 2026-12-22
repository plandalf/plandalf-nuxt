import { useNuxtApp } from '#app'
import { onMounted } from 'vue'
import type { Mode } from './settings'

export function useElement() {
  const { $plandalf } = useNuxtApp()
  // Let Vue hydrate the empty containers before the SDK fills them.
  onMounted($plandalf.load)
  return (mode?: Mode) => mode === 'test' || mode === 'live' ? mode : $plandalf.mode
}

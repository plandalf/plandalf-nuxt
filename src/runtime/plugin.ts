import { defineNuxtPlugin, useHead, useRuntimeConfig } from '#app'
import { ref } from 'vue'
import { settings } from './settings'

export default defineNuxtPlugin((app) => {
  const config = settings(useRuntimeConfig().public.plandalf)
  // Own the head entry for the app lifetime, even when a page unmounts.
  const requested = ref(false)
  function load() {
    requested.value = true
  }
  if (import.meta.client) {
    useHead(() => ({
      script: requested.value
        ? [{
            key: 'plandalf-sdk',
            src: `https://${config.host}/js/plandalf-sdk.js`,
            async: true,
          }]
        : [],
    }))
    if (config.loadOnEveryPage) app.hook('app:mounted', load)
  }
  return { provide: { plandalf: { load, mode: config.mode } } }
})

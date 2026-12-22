import { createConfigForNuxt } from '@nuxt/eslint-config/flat'

export default createConfigForNuxt({
  features: { tooling: true, stylistic: true },
  dirs: { src: ['./playground'] },
}).prepend({ ignores: ['.sandbox/**', 'dist/**', '**/.nuxt/**', '**/.output/**'] })
  .append({
    files: ['playground/app/pages/*.vue', 'src/runtime/components/Checkout.vue'],
    rules: { 'vue/multi-word-component-names': 'off' },
  })

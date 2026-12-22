import { addComponent, addPlugin, createResolver, defineNuxtModule } from '@nuxt/kit'
import { settings, type Settings } from './runtime/settings'

export type ModuleOptions = Partial<Settings>

declare module 'nuxt/schema' {
  interface PublicRuntimeConfig {
    plandalf: Settings
  }
}

export default defineNuxtModule<ModuleOptions>({
  meta: { name: '@plandalf/nuxt', configKey: 'plandalf', compatibility: { nuxt: '^4.7.1' } },
  setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)
    const config = nuxt.options.runtimeConfig.public
    config.plandalf = settings({ ...settings(options), ...config.plandalf })
    addPlugin(resolve('./runtime/plugin'))
    for (const name of ['BuyButton', 'Checkout', 'DeadlineTimer']) {
      addComponent({ name, filePath: resolve(`./runtime/components/${name}.vue`) })
    }
  },
})

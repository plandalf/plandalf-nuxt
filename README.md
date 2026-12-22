# Plandalf for Nuxt

Add a Buy button, an inline Checkout or a Deadline timer to a Nuxt 4.7.1+ app on Nuxt 4. Sellers need a Plandalf account. Checkouts pricing is **Free for your first $2k in sales**.

## Install

Until npm publication, download `plandalf-nuxt-1.0.0.tgz` from the [latest release](https://github.com/plandalf/plandalf-nuxt/releases/latest) and run this from your app directory with the file there.

```sh
npm install ./plandalf-nuxt-1.0.0.tgz
```

After publication, use `npx nuxi module add @plandalf/nuxt`. Keep one module entry in `nuxt.config.ts` and remove any separate Plandalf script tag.

```ts
export default defineNuxtConfig({
  modules: ['@plandalf/nuxt'],
  plandalf: {
    host: 'your-shop.plandalf.dev',
    mode: 'test',
    loadOnEveryPage: false,
  },
})
```

Copy your shop hostname from the Checkout Share script address. Use your shop’s own host for Checkouts and Deadline timers. The host defaults to `admin.plandalf.dev` and must be a subdomain of `plandalf.dev` without a scheme, port or path. Mode defaults to `live`. Use `test` while setting up.

The public settings accept deployment overrides through `NUXT_PUBLIC_PLANDALF_HOST`, `NUXT_PUBLIC_PLANDALF_MODE` and `NUXT_PUBLIC_PLANDALF_LOAD_ON_EVERY_PAGE` (true or false). Set them before generation for static sites. No API key is needed.

## Use

Nuxt imports these components automatically. Replace the example slugs with your own.

```vue
<template>
  <section>
    <DeadlineTimer promo="spring" frame="inline" />
    <BuyButton checkout="portraits" promo="spring" frame="modal" size="wide">
      Buy the course
    </BuyButton>
    <Checkout checkout="portraits" :min-height="480" />
  </section>
</template>
```

- **BuyButton** opens a Checkout. Its default slot reads “Buy now”. Add your site’s button class or style `.plandalf-buy`. Choose a frame of `modal` (default), `slideout`, `bottom` or `fullscreen`. Optional sizes are `compact`, `standard`, `wide` and `fullscreen`.
- **Checkout** displays the Checkout in the page. Set `minHeight` to pixels as a number or a CSS length string. The default is 480px.
- Both take a required `checkout` slug. Optional props include `mode` to override the site setting, `price` for a lookup key or array of keys, and `promo` for a Deadline timer slug to apply its current price.
- **DeadlineTimer** takes the timer slug as `promo`. Its frame is `inline` by default. For `bar` or `banner`, set `headline`, `button` and `align` (left, center or right). Pass a style object as `timerStyle`.

## Browser loading and launch

The server renders the button and empty containers. When the first component mounts, the browser loads `https://<host>/js/plandalf-sdk.js` asynchronously. It stays loaded across NuxtLink navigation. Set `loadOnEveryPage` to true to load it on app mount even on plain pages. The SDK handles Checkout and timer requests in the browser. The module makes no server calls to Plandalf. See the [content security policy list](https://plandalf.com/docs/help/troubleshooting#csp).

Before launch, add your site's address in Plandalf under **Settings → Advanced → Test domains** and set mode to `test`. Without the test domain, buyers get a live checkout. Look for the yellow **Test mode** strip, then make a test purchase. See [Test mode](https://plandalf.com/docs/get-started/test-mode). Navigate away and back and check the timer and price. To go live, use your production hostname, set mode to `live`, remove test overrides and redeploy. Verify the displayed price before sharing the page.

To uninstall, remove the components and module configuration, run `npm uninstall @plandalf/nuxt` and rebuild.

## Development

Use Node 24 and npm. Run `npm ci`, `npm test`, `npm run lint`, `npm run typecheck` and `npm pack`. Run `npm run dev` for the Aperture School example. Its course and slugs are fictional.

MIT licensed. See [LICENSE](LICENSE).

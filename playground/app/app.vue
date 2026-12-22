<template>
  <main>
    <nav>
      <NuxtLink to="/">Aperture School</NuxtLink>
      <NuxtLink to="/enrol">Enrol</NuxtLink>
      <NuxtLink to="/about">About</NuxtLink>
    </nav>
    <NuxtPage />
  </main>
</template>

<style>
body { margin: 0; background: #f7f7ef; color: #173c32; font: 18px/1.6 system-ui, sans-serif; }
main { max-width: 46rem; margin: auto; padding: 2rem 6vw; }
nav { display: flex; gap: 1.25rem; align-items: center; margin-bottom: 12vh; }
a { color: inherit; text-underline-offset: .3em; }
nav a:first-child { margin-right: auto; font-weight: 750; text-decoration: none; }
h1 { font: 500 clamp(3rem, 8vw, 5rem)/1.05 Georgia, serif; letter-spacing: -.04em; margin: .3em 0; }
p { max-width: 34rem; }
button.plandalf-buy { font: inherit; font-weight: 650; background: #174f43; color: white; border: none; padding: .8rem 1.4rem; border-radius: 8px; cursor: pointer; }
</style>

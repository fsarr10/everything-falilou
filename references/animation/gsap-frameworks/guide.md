# GSAP dans Vue / Svelte (`gsap-frameworks`)

## Vue 3 (`<script setup>`)
- Créer un `gsap.context(() => { ... }, rootRef)` dans `onMounted` et appeler `ctx.revert()` dans `onUnmounted`.
- Attendre `await nextTick()` si les éléments dépendent d'un `v-for` dynamique.

## Svelte / SvelteKit
- Initialiser `gsap.context()` dans `onMount` et retourner `() => ctx.revert()` pour le nettoyage automatique lors de la navigation.
- Sur SSR (SvelteKit / Nuxt), garder les appels `gsap` et `ScrollTrigger` exclusivement côté client (`onMount` / `onMounted`).

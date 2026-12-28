# Séquences GSAP (`gsap-timeline`)

## Patterns clés
```js
const tl = gsap.timeline({ defaults: { duration: 0.6, ease: "power3.out" } });
tl.from(".hero-title", { y: 30, autoAlpha: 0 })
  .from(".hero-sub", { y: 20, autoAlpha: 0 }, "-=0.35")
  .from(".hero-cta", { scale: 0.95, autoAlpha: 0 }, "<0.15");
```
- Utiliser les positions relatives (`"-=0.3"`, `"<0.1"`, `"label"`) plutôt que des `delay` fixes.
- Ajouter des labels (`tl.addLabel("intro")`) pour synchroniser facilement plusieurs pistes.
- Pour réutiliser une séquence : l'encapsuler dans une fonction qui retourne `tl`.

# Animation au scroll (`gsap-scrolltrigger`)

> Pack autonome intégré : motion-3d-et-scroll.md (non inclus) (`gsap-scrolltrigger`).

## Règles pratiques
- Enregistrer le plugin : `gsap.registerPlugin(ScrollTrigger)`.
- Syntaxe type :
  ```js
  gsap.from(".card", {
    y: 40, autoAlpha: 0, stagger: 0.08,
    scrollTrigger: { trigger: ".cards", start: "top 80%", once: true }
  });
  ```
- Utiliser `scrub: 1` (lissage) uniquement pour les animations liées directement à la progression du scroll (parallaxe, pin, scrub timeline).
- Utiliser `pin: true` avec `anticipatePin: 1` pour éviter les sauts sur mobile/trackpad.
- Appeler `ScrollTrigger.refresh()` après chargement asynchrone d'images ou changement de layout.

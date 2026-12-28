# Fluidité GSAP (`gsap-performance`)

- Animer uniquement `transform` (`x`, `y`, `scale`, `rotation`) et `opacity` (`autoAlpha`).
- Éviter `filter: blur(...)` ou `box-shadow` animés sur de grandes surfaces (coûteux sur GPU mobile).
- Utiliser `gsap.quickSetter` / `gsap.quickTo` dans les boucles `mousemove` / `ticker`.
- Limiter `will-change: transform` aux éléments activement animés, ne pas le poser sur toute la page.
- Tester avec `prefers-reduced-motion: reduce` via `gsap.matchMedia()`.

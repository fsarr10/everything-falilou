# Plugins GSAP (SplitText, Flip, SVG)

- **SplitText** : découper en `lines`, `words`, `chars` avec `mask: "lines"` pour des révélations typographiques propres ; appeler `split.revert()` au cleanup.
- **Flip** : capturer l'état (`const state = Flip.getState(items)`), modifier le DOM/CSS (grille → liste, filtre), puis `Flip.from(state, { duration: 0.5, ease: "power2.inOut", absolute: true })`.
- **DrawSVG / MorphSVG** : animer `drawSVG: "0% 100%"` sur des `<path>` propres (éviter trop de points) pour tracer logos, courbes et schémas.

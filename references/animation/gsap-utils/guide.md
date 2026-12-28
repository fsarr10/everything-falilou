# Fonctions utilitaires GSAP (`gsap-utils`)

- `gsap.utils.toArray(".item")` : convertit sélecteur/NodeList en vrai tableau JS.
- `gsap.utils.clamp(min, max, val)` / `mapRange(inMin, inMax, outMin, outMax, val)` : parfait pour convertir la position souris ou scroll en angle/échelle.
- `gsap.utils.wrap(array)` : faire boucler couleurs, délais ou variantes sur une liste.
- `gsap.quickTo(el, "x", { duration: 0.3, ease: "power3" })` : ultra-performant pour suivre le curseur à 60/120fps sans créer un tween à chaque `mousemove`.
- `gsap.matchMedia()` : gérer desktop vs mobile et `(prefers-reduced-motion: reduce)` proprement avec cleanup automatique.

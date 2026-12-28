# Bases GSAP (`gsap-core`)

## Essentiels
- `gsap.to(target, { x, y, opacity, duration, ease })` : anime vers l'état cible.
- `gsap.from(target, { ... })` : anime depuis un état initial vers l'état CSS actuel (attention au FOUC : masquer initialement en CSS puis révéler avec `autoAlpha: 1`).
- `gsap.fromTo(target, fromVars, toVars)` : contrôle explicite du départ et de l'arrivée.
- `gsap.set(target, { ... })` : applique instantanément sans durée.
- **Propriétés rapides** : privilégier `x`, `y`, `scale`, `rotation`, `autoAlpha` (évite `top`, `left`, `width`, `height`).
- **Eases recommandés** : `power2.out` / `power3.out` pour les entrées, `power2.inOut` pour les transitions d'état.

# Optimiser les animations Web (`optimize-web-animations`)

> Règles communes GPU (`transform`/`opacity`) & `prefers-reduced-motion` : voir `references/animation/gsap-performance/guide.md` et `references/REGLES.md`.

## Spécificités UI & Timing (non GSAP)
- Durées recommandées : micro-interactions `120–200ms`, transitions de panneaux `220–350ms`, jamais > `500ms` pour une UI fonctionnelle.
- Toujours permettre l'interruption (ne pas bloquer les clics pendant une transition).
- Sur mobile, simplifier ou désactiver `backdrop-filter` empilés et effets parallax lourds.

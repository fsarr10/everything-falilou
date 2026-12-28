# Performance Web (Core Web Vitals)

> Skills locaux associés : `fixing-motion-performance`, `performance-budget`.

## Checklist Core Web Vitals
- **LCP (< 2.5s)** : précharger l'image hero (`fetchpriority="high"`), formats modernes (`avif`/`webp`), dimensions explicites `width`/`height`.
- **CLS (< 0.1)** : réserver l'espace des images, polices (`font-display: swap` + fallback métrique proche), bannières et embeds.
- **INP (< 200ms)** : éviter les tâches longues > 50ms sur le thread principal, débouncer les filtres/recherches, virtualiser les longues listes.
- **Bundle JS** : lazy-loader les routes et gros composants (`Three.js`, éditeurs, graphiques) avec `dynamic import`.
- **Animations** : animer uniquement `transform` et `opacity` (propriétés compositeur GPU).

## Performance perçue & UX instantanée
- **Optimistic updates** : mettre à jour l'UI immédiatement au clic (rollback propre en cas d'erreur API).
- **Skeleton loaders & blur placeholders** : remplacer les spinners génériques par des squelettes dimensionnés (évite le CLS).
- **Cache-first & prefetch au survol** : précharger la route/donnée sur `hover`/`focus` et déclencher l'action critique sur `pointerdown` quand pertinent.
- **Debounce recherche & listes virtualisées** : limiter les appels réseau sur saisie et virtualiser toute liste > 100 items.

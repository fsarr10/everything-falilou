# Récit au scroll (`scroll-world-storytelling`)

> Skills locaux associés : `cinematic-scroll-storytelling`, `scroll-narrative-director`.

## Architecture d'une page narrative
1. **Découper en chapitres** (3 à 6 scènes max) avec une idée claire par écran.
2. **Contraste de rythme** : alterner scènes immersives (`pin` + progression) et respiration éditoriale.
3. **Repères utilisateur** : indicateur de progression discret, bouton « passer / aller à l'essentiel », scroll naturel préservé (éviter le scroll-jacking agressif).
4. **Fallback mobile & accessibilité** : sur petit écran ou `prefers-reduced-motion`, passer en empilement vertical fluide sans `pin` bloquant.

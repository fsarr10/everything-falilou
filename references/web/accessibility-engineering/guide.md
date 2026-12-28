# Accessibilité (A11y Engineering)

> Skills locaux associés : `accessibility-review`, `fixing-accessibility`.

## Règles non négociables (WCAG 2.2 AA)
- **Sémantique HTML** : `<header>`, `<nav>`, `<main>`, `<button>` (jamais `<div onClick>` pour un bouton), `<a href>` pour la navigation.
- **Clavier** : tout élément interactif atteignable via `Tab`, activable via `Enter`/`Space`, modales fermables via `Esc` avec piège de focus (`focus trap`) et retour du focus à la fermeture.
- **Focus visible** : ne jamais faire `outline: none` sans `:focus-visible` alternatif bien contrasté.
- **Formulaires** : chaque champ a un `<label for>`, messages d'erreur reliés par `aria-describedby`, `aria-invalid="true"`.
- **Médias & mouvement** : `alt` descriptif (ou `alt=""` si décoratif), respecter `@media (prefers-reduced-motion: reduce)`.

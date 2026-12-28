# Modern Web Guidance (Google Chrome — 212 fonctionnalités web modernes)

> Source : `developer.chrome.com/docs/modern-web-guidance` (Google Chrome). Objectif : utiliser les standards HTML/CSS/JS modernes (**Baseline**) plutôt que des hacks hérités de 2019 ou des dépendances lourdes.

## Quand l'appliquer (en premier sur toute tâche Web UI)
À vérifier **avant** d'écrire du CSS/JS ad-hoc ou d'ajouter une librairie externe pour :
- **Modales, tiroirs & infobulles** : `<dialog>` (`showModal()`, `closedby="any"`), **Popover API** (`popover`, `popovertarget`), **CSS Anchor Positioning** (`anchor-name`, `position-anchor`).
- **Mise en page & responsive** : **Container Queries** (`@container`, `cqi`), `subgrid`, `:has()`, `field-sizing: content`, `overflow-x: clip`.
- **Transitions & scroll natifs** : **View Transitions API**, **Scroll-Driven Animations** (`animation-timeline: view()` / `scroll()`), `@starting-style` + `transition-behavior: allow-discrete` pour animer `display: none`.
- **Formulaires & UX** : validation native + `:user-invalid`, `autocomplete` strict, `<input type="checkbox" switch>`, `<select>` personnalisable.
- **Performance & Core Web Vitals** : `content-visibility: auto`, `fetchpriority="high"` sur l'image LCP, `loading="lazy"`, dimensions explicites anti-CLS, `inert`.
- **Sécurité & plateforme** : Passkeys (WebAuthn), Sanitizer API, `Intl` / `Temporal` pour dates et fuseaux horaires.

## Politique de compatibilité & replis (Baseline)
- **Baseline Widely Available** : utilisable directement sans polyfill ni repli.
- **Newly Available / Limited** : toujours fournir une dégradation gracieuse légère (`@supports (...)`, détection de fonctionnalité en JS, contenu visible par défaut sans JS).
- **SSR & frameworks (React / Next.js)** :
  - Protéger tout accès `window` / `HTMLElement` en SSR.
  - Utiliser `useId()` pour les IDs et `anchor-name` par instance.
  - Garder `:root` et `@starting-style` au niveau racine (non scopés).

## Outil CLI optionnel (si réseau disponible et autorisé par l'utilisateur)
Si l'utilisateur souhaite interroger le corpus officiel complet (212 guides) ou auditer des patterns obsolètes :
```bash
# Rechercher un guide (requête courte 2–5 mots en anglais, sans nom de framework)
npx -y modern-web-guidance@latest search "light dismiss dialog"
# Récupérer le guide complet par ID
npx -y modern-web-guidance@latest retrieve "<guide-id>"
# Auditer les patterns legacy d'un dépôt existant (uniquement si modernisation demandée)
npx -y modern-web-guidance@latest legacy-scan src/ --json
```
*(Ne jamais exécuter de téléchargement réseau automatique sans accord ; appliquer les règles ci-dessus directement hors ligne.)*

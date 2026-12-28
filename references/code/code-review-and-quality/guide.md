# Revue de code (`code-review-and-quality`)

> Skill local associé : `code-review`.

## Checklist de revue
- **Exactitude** : cas limites (`null`, vide, concurrence, erreurs réseau) gérés ?
- **Lisibilité & architecture** : séparation domaine/infra/UI, fonctions courtes, noms explicites, pas de duplication.
- **Types & lint** : `tsc --noEmit`, `eslint` propres, pas de code mort.
- **Tests** : chaque changement critique est couvert et vérifié après le dernier edit.

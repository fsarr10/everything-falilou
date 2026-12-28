# Développer par étapes (`incremental-implementation`)

> Skill local associé : `incremental-implementation`.

- Travailler par **petits incréments compilables et testables** (jamais 20 fichiers modifiés sans lancer les tests).
- À chaque étape : modifier → lancer `typecheck` / `lint` / tests ciblés → corriger avant d'avancer.
- Garder les fonctions courtes, typées strictement (`strict: true`, zéro `any` injustifié), sans duplication.

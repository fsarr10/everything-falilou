# Simplifier (`code-simplification`)

> Skill local associé : `code-simplification`.

- Supprimer le code mort, les abstractions prématurées et les commentaires redondants.
- Remplacer les `if/else` imbriqués par des **early returns** et des tables de correspondance (`Record<Key, Handler>`).
- Extraire un helper partagé uniquement dès qu'une logique est dupliquée >= 2 fois.
- Préserver exactement le comportement existant (relancer les tests après chaque simplification).

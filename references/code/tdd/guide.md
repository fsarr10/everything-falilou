# Tests d'abord (`tdd`)

> Skills locaux associés : `tdd-workflow`, `audit-test`.

## Cycle Red → Green → Refactor
1. **Red** : écrire un test qui échoue pour le comportement attendu (ou pour reproduire un bug).
2. **Green** : écrire le minimum de code propre pour faire passer le test.
3. **Refactor** : nettoyer/factoriser sans casser les tests.
- Tester les **comportements et frontières** (pas les détails internes privés).
- Viser la pyramide : unitaires rapides sur la logique métier, intégration sur API/DB, quelques E2E critiques.

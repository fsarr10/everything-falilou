# Bug difficile (`diagnosing-bugs`)

> Skill local associé : `debug`.

## Méthode structurée
1. **Reproduire** à coup sûr (commande, entrée exacte, logs).
2. **Isoler** : réduire à la plus petite surface possible (binaire/git bisect, logs ciblés aux frontières).
3. **Formuler 1–3 hypothèses** classées par probabilité et les tester une par une (ne pas changer 5 choses à la fois).
4. **Corriger la cause racine** (pas le symptôme) + ajouter un **test de non-régression**.

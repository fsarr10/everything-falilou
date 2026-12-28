# Mise en ligne (`shipping-and-launch`)

> Skill local associé : `deploy-checklist`.

## Checklist pré-déploiement
1. `lint`, `typecheck`, `test`, `build` tous verts après le dernier commit.
2. Variables d'environnement de production vérifiées (sans secrets dans le repo).
3. Migrations base de données testées + plan de rollback prêt.
4. Vérification post-déploiement : healthcheck, parcours critique, logs sans erreur 5xx.

# Sécurité (`security-and-hardening`)

> Skill local associé : `security-review`.

## Garde-fous par défaut
- **Secrets** : jamais de clé/token en dur dans le code ou les logs (`.env` + `.env.example`, `.gitignore`).
- **Entrées** : valider toutes les entrées externes (Zod/Valibot) côté serveur.
- **AuthN / AuthZ** : vérifier l'identité ET les droits sur chaque route/action côté serveur.
- **Injections & XSS** : requêtes paramétrées uniquement, pas de `dangerouslySetInnerHTML` non sanitisé.
- **Dépendances & headers** : `npm audit`, CORS restrictif, rate limiting sur endpoints sensibles.

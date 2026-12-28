# Règles Communes Transverses (`references/REGLES.md`)

> Source unique des règles applicables à **tous** les domaines. Les autres guides y renvoient sans les répéter.

## 1. Priorités & Décision
1. Consignes de l'utilisateur et règles du projet (`AGENTS.md`) avant tout guide.
2. Sécurité et accessibilité avant la vitesse d'exécution ou l'esthétique.
3. Documentation officielle actuelle de l'outil avant toute habitude ou popularité.

## 2. Sécurité (par défaut)
- **Zéro secret** dans le code, les commits ou les logs (`.env` + `.env.example`, `.gitignore`).
- **Validation stricte** de toutes les entrées externes côté serveur (Zod ou équivalent).
- **AuthN / AuthZ** vérifiées côté serveur sur chaque route ou action protégée.
- **Requêtes paramétrées** uniquement ; pas d'injection HTML/XSS non sanitisée.
- **Dépendances** : aucun téléchargement/installation automatique sans accord ; `npm audit` propre.

## 3. Accessibilité & Mouvement (WCAG 2.2 AA)
- **Sémantique & clavier** : HTML sémantique (`<button>`, `<a href>`, `<label for>`), navigation `Tab` complète, `:focus-visible` contrasté.
- **Contraste** : ratio >= `4.5:1` (texte courant) et >= `3:1` (grands titres/icônes).
- **Mouvement réduit** : toujours respecter `@media (prefers-reduced-motion: reduce)` (et `gsap.matchMedia()`).

## 4. Qualité & Vérification avant livraison
- Code strict (`strict: true`, pas de `any` injustifié), fonctions courtes, zéro duplication.
- **Vérification réelle** après la dernière modification : `lint`, `typecheck`, `test`, `build` et rendu desktop/mobile. Ne jamais déclarer « terminé » sans preuve d'exécution.
- **Git** : branches courtes (`feat/`, `fix/`, `chore/`), Conventional Commits, relecture `git diff` avant commit, jamais de `force-push` sur `main`/`master`.
- **Catalogue visuel** : dès qu'un nouvel élément visuel, animation, composant ou bibliothèque UI est ajouté au skill, mettre systématiquement à jour `/home/falilou/Bureau/everything-falilou-catalogue.html` avec un aperçu interactif et son bouton « Copier pour mon agent ».

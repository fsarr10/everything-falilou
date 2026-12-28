# Construire une interface (Frontend UI Engineering)

> Skills locaux associés : `emil-design-eng`, `baseline-ui`, `frontend-dev`.

## Checklist d'implémentation
- **Composants atomiques** : séparer primitives UI (Button, Input, Dialog, Card) et logique métier.
- **Tous les états** : prévoir systématiquement `default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, `empty`, `error`.
- **Responsive mobile-first** : tester 375px, 768px, 1280px ; aucune barre de scroll horizontale involontaire.
- **Tokens CSS** : centraliser couleurs, rayons, ombres, espacements et z-index dans des variables CSS (`:root`).
- **Feedback immédiat** : transitions courtes (`150ms–250ms` `cubic-bezier(0.22, 1, 0.36, 1)`), pas de saut de layout (CLS = 0).


---

## 10 détails UX qui distinguent une application pro

Checklist à appliquer par défaut sur toute application web, e-commerce ou SaaS :

1. **Un seul bouton principal par écran** : une seule action primaire visuelle ; les actions secondaires restent en contour/texte pour ne jamais créer d'hésitation.
2. **Bouton principal sticky** : sur mobile, fiche produit ou long formulaire, garder le CTA principal accessible en bas d'écran pendant le scroll.
3. **Validation et erreurs en direct** : signaler une erreur dès la sortie/saisie du champ (`onBlur` / inline), jamais uniquement après soumission complète du formulaire.
4. **Aperçu en direct (*Live Preview*)** : refléter immédiatement toute modification (prix, thème, profil, configurateur) pendant l'édition, sans attendre la sauvegarde.
5. **Auto-remplissage des adresses** : proposer l'autocomplétion de rue qui remplit automatiquement ville, code postal et pays (plus attributs `autocomplete` HTML natifs).
6. **Pré-remplir l'évident (*Smart Defaults*)** : pays/devise par défaut, quantité `1`, offre recommandée présélectionnée pour réduire les frictions.
7. **Recherche tolérante aux fautes (*Fuzzy Search*)** : tolérer fautes de frappe et accents (`sneeker` → `sneakers`, `thieb` → `Thiéboudienne`) via normalisation NFD + distance d'édition / `Fuse.js` côté client ou `pg_trgm` côté PostgreSQL.
8. **Un label visible sur chaque icône** : accompagner chaque icône d'action d'un court libellé (ou texte explicite) afin que personne n'ait à deviner sa fonction.
9. **Vrai total et frais dès le début** : afficher livraison, taxes et prix final dès la fiche/panier — les frais surprises à la dernière étape détruisent la conversion.
10. **Éléments vus récemment** : mémoriser les derniers produits/pages consultés (`localStorage`) pour permettre de reprendre sa navigation en un clic.

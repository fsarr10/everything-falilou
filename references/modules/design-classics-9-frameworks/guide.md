# Les 9 Frameworks Classiques de Design UI/UX

> Synthèse actionnable des 9 ouvrages/référentiels majeurs (veille TikTok `@henriexploria` + standards produit). À appliquer en revue ou refonte de tout site/app avec `references/modules/anti-vibecode/guide.md`.

## 1. Design Visuel
1. **Refactoring UI (Adam Wathan & Steve Schoger)** :
   - Partir d'une échelle d'espacement stricte (4/8/12/16/24/32/48/64px) et donner plus d'air autour des groupes que dedans.
   - Hiérarchie par poids, taille et contraste (primaire / secondaire / tertiaire), pas par bordures partout.
   - 1 couleur d'accent + gris neutres teintés + couleurs sémantiques réservées aux états.
2. **On Web Typography (Jason Santa Maria)** :
   - Choisir la police selon le rôle (lecture longue vs titrage) ; limiter à 1–2 familles.
   - Longueur de ligne idéale : **45–75 caractères** (`max-w-[65ch]`), interlignage **1.45–1.65** pour le corps, **0.95–1.15** pour les grands titres.

## 2. Utilisabilité
3. **Don't Make Me Think (Steve Krug)** :
   - Chaque écran doit être compréhensible en **3 secondes sans mode d'emploi**.
   - Conventions familières (panier en haut à droite, recherche claire, liens cliquables évidents), supprimer 50 % des mots inutiles puis encore la moitié.
4. **The Design of Everyday Things (Don Norman)** :
   - **Affordances & Signifiants** : ce qui est cliquable doit *avoir l'air* cliquable (bouton primaire contrasté, action destructive clairement distinguée, pas d'ambiguïté entre « Annuler » et « Enregistrer »).
   - **Feedback immédiat** : chaque action renvoie un retour clair (état de chargement, confirmation, erreur compréhensible).
5. **Apple Human Interface Guidelines (Apple HIG)** :
   - Clarté, déférence (le contenu avant le chrome), profondeur, gestes fluides et cibles tactiles ≥ 44×44 pt (voir aussi `references/packs/design-ui-ux-et-apple.md`).

## 3. Se Démarquer
6. **Microinteractions (Dan Saffer)** :
   - Concevoir chaque micro-interaction en 4 éléments : **Déclencheur** (clic/scroll/état) → **Règles** → **Feedback** (visuel/sonore/haptique) → **Boucles & Modes**.
   - Utiles, rapides (150–300 ms), respectant `prefers-reduced-motion`.
7. **Top Design (Sites mémorables)** :
   - Une signature visuelle assumée (rythme éditorial, grille asymétrique, interaction marquante) plutôt qu'un template SaaS interchangeable.

## 4. Savoir Quoi Améliorer
8. **Lean UX (Jeff Gothelf)** :
   - Remplacer les débats d'opinion par des **hypothèses testables** (A/B sur un CTA, un wording ou un parcours) mesurées sur de vrais utilisateurs.
9. **Steve Jobs Design Review (Épure radicale)** :
   - Passer chaque barre d'outils, nav et carte au scalpel : si un écran propose 8 actions dont 5 rares, **retirer les 5 superflues** (ou les reléguer en menu secondaire) pour ne garder que les 2–3 actions vitales.

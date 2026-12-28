# Créations Falilou — Boutique Luxe Showroom & Configurateur Temps Réel (Pattern SATINE)

> Règles transverses (WCAG 2.2 AA, `prefers-reduced-motion`, 60fps) : voir `references/REGLES.md`.
> Référence visuelle analysée : **SATINE Paris** (`https://satine.vivant-kombucha.workers.dev`, concept `@the.d.web.designe`).

## 1. Direction Artistique « Maison de Luxe »
- **Palette chaude & couture** :
  - Fond scène profond : `#1a0c09` (espresso noir) → `#4f2117` (acajou/terracotta)
  - Accent métal précieux : `#e5b968` / `#c8943e` (or champagne / laiton)
  - Contraste éditorial clair : `#faf3eb` (crème ivoire) pour le manifeste et le bas de page
- **Typographie** :
  - Titres & chiffres de prix : Serif éditoriale (`Cormorant Garamond` / `Playfair Display`, poids 500–600, italique sur les accents).
  - Navigation, index (`05 / 07`) & badges : Sans géométrique fine (`Plus Jakarta Sans`, `uppercase`, `letter-spacing: 0.16em`, `font-size: 0.72rem`).

## 2. Architecture en 5 Actes (Showroom → Configurateur → Sac)
1. **Header minimaliste sticky** : Logo serif à gauche · 4 ancres centrées espacées · bouton `SAC (n)` à droite qui ouvre un tiroir latéral.
2. **Scène Galerie Showroom (« Meet the Collection »)** :
   - Produits exposés côte à côte sur un socle doré devant un drapé éclairé par des spots.
   - Index numérique (`05 / 07`) + mise au point sur l'élément actif (les autres s'assombrissent légèrement `opacity: 0.55; filter: brightness(0.75)`).
   - Clic sur un produit → **Modale Fiche Produit 360°** : aperçu interactif glissable gauche/droite (`pointerdown` + `pointermove` → rotation/angle 360°) + sélecteurs pilules (taille, densité, finition) avec recalcul du prix en direct.
3. **Vestiaire / Portant Interactif** :
   - Pièces suspendues sur une tringle dorée ; le survol affiche une étiquette flottante précise (nom, longueur, tarif).
4. **L'Atelier — Configurateur Visuel Temps Réel** :
   - Étapes numérotées (`01 La matière/texture` → `02 Les dimensions` via sliders dorés → `03 L'option signature`).
   - À droite : **aperçu visuel synchronisé en direct** (la longueur/forme des éléments suspendus sur le portant change réellement quand l'utilisateur glisse les curseurs !) + récapitulatif et prix total calculé instantanément.
5. **Manifeste Éditorial & Tiroir Panier (Sac)** :
   - Bandeau citation luxe sur fond chaud, puis respiration claire crème ivoire avec engagements (`Livraison 48h · Retours 14j · Paiement 3x`).
   - Tiroir latéral « Mon Sac » avec ajout, suppression et total dynamique.

## 3. Règles de Finition & Performance
- **Rideaux d'ouverture réalistes** : utiliser 2 vrais panneaux photo velours/soie plissés (`rideau-g.jpg` / `rideau-d.jpg`) plutôt qu'un dégradé CSS plat, avec froncement réaliste (`transform-origin: left/right center`, `translateX(±78%) scaleX(0.38) skewY(±1.2deg)`) + ombre de séparation centrale.
- Aucune dépendance lourde obligatoire : le 360° interactif, le portant configurateur SVG/CSS et le tiroir panier tournent à 60fps en HTML/CSS/JS pur ou React.
- Tous les sliders, pilules d'options et modales doivent être utilisables au clavier (`Tab`, `Esc`, `aria-pressed`, `role="dialog"`).
- Respecter `prefers-reduced-motion: reduce` pour désactiver les transitions lentes.

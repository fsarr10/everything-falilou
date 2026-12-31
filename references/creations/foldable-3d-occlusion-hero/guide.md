# Template 3D Produit — Occlusion Typographique & Appareil Pliable (« UNFOLD / iPhone Duo »)

> Référence live : `https://unfold-clone-jet.vercel.app` · Repo : `https://github.com/fsarr10/unfold-duo` · Inspiration : `@codevibes_1` (`https://vt.tiktok.com/YSJNBUb3EP/`).
> Idéal pour : lancements hardware, smartphones, montres, casques, objets tech ou luxe à fort impact 3D sans moteur WebGL lourd (< 900 Ko, 60 fps).

## Architecture en 6 couches de profondeur (du fond vers l'avant)
1. **Couche 0 (`z-index: 1`) — Décor principal full-bleed** : photo panoramique haute définition (`canyon-bg.webp`, `inset: -4%; width: 108%; height: 108%`) avec léger parallaxe souris + zoom progressif au scroll (`scale(1.02 → 1.17)`).
2. **Couche 1 (`z-index: 2`) — Typographie géante occluse** : mot-clé court ultra-gras (`OPEN WIDE`, `Unbounded 800`, `clamp(3.4rem, 12.1vw, 14.4rem)`) placé **derrière** les reliefs centraux. Se dissout proprement entre `p = 0.14` et `p = 0.62`.
3. **Couche 2 (`z-index: 3`) — Détourage chirurgical du relief central** : PNG/WebP transparent (`canyon-spires.webp`) extrait du **même** cliché que la couche 0 (détourage sur le canal bleu/luminance + flood-fill bord à bord + contour lissé `0.8px`). Partage **exactement** le même `transform` que la couche 0 → **0 px de décalage**, éclairage 100 % identique.
4. **Couche 3 (`z-index: 6`) — 6 éléments flottants en parallaxe 3D** : planche d'objets sur fond noir pur `#000000` découpée par flood-fill + érosion `1px` + flou de profondeur de champ gradué (`blur(0px)` au plan moyen → `blur(7px)` au tout premier plan). Chaque objet combine flottaison sinusoïdale (`sin(t)`), parallaxe souris et écartement au scroll.
5. **Couche 4 (`z-index: 12`) — Produit 3D articulé en CSS pur (`perspective: 1800px; transform-style: preserve-3d`)** :
   - **Double contrôle temps réel** : piloté **au scroll** (`290vh` track avec stage `position: fixed; inset: 0`) **ET** par **glisser-déposer horizontal direct** (`pointerdown/move/up` + `setPointerCapture` + clavier `ArrowLeft/ArrowRight`).
   - **Zéro z-fighting plié** : séparer physiquement les faces sur l'axe Z (`wing-left` à `translateZ(3px)`, face externe `.face-outer` à `rotateY(180deg) translateZ(6px)`, `wing-right` à `translateZ(-3px)` avec `opacity: smoothstep(0.01, 0.08, unfoldEase)`).
   - **Zéro couture déplié (« ONE SCREEN. NO SEAM. »)** : faire chevaucher les 2 moitiés de `0.5px`, partager le même fond d'écran (`width: 200%`, `left: 0` / `left: -100%`) **et** le même reflet `.glass-glare` continu sur `200%`, puis annuler l'ombre de charnière dès `p > 0.85`.
6. **Couche 5 (`z-index: 18`) — Révélation éditoriale & Configurateur live** :
   - État plié (`p < 0.24`) : repère discret `——— DRAG TO UNFOLD` + pilule `Scroll Down ↓`.
   - État déplié (`p > 0.64`) : bloc gauche titre + pitch, bloc droit prix + bouton pilule `Pick your finish` (passe blanc pur au survol) ouvrant un configurateur qui modifie en direct les variables CSS `--frame-outer` / `--frame-mid` du châssis 3D.

## Checklist anti-pièges
- Toujours utiliser `.stage { position: fixed; inset: 0; }` sur une expérience 100 % scroll-stage pour éliminer toute bande sombre en bas de viewport.
- Toujours partager une seule chaîne `transform` calculée en JS entre `layerBg` et `layerSpires`.
- Sur mobile (`<= 900px`), basculer `.navbar` en `display: flex; justify-content: space-between; width: 100vw` pour éviter tout débordement du CTA droit.

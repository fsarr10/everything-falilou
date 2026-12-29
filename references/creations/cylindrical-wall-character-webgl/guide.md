# Mur Cylindrique WebGL 2 + Personnage Pointeur & Fil SVG

> Architecture complète apprise de `mehdi-khochman.vercel.app` : un portfolio immersif ultra-fluide en **HTML/CSS/JS pur + WebGL 2 + GSAP + Lenis** (zéro bloat framework) où l'utilisateur est placé au centre d'un mur cylindrique 360° de projets, au-dessus d'un sol carrelé radial réfléchissant, avec un personnage articulé qui saute, se tourne et pointe le projet survolé relié par un fil SVG animé (`svg.fils`).

## 1. Architecture en 4 couches (`z-index`)

1. **Couche 0 — `<canvas id="mur">`** (`position: fixed; inset: 0; width: 100%; height: 100lvh`):
   - Fragment shader WebGL 2 (`#version 300 es`) qui raycaste l'intérieur d'un cylindre de rayon `1.0` depuis `uRecul = 0.42` derrière le centre.
   - Grille de projets sur **2 rangées quinconce** (`a = (angle + uTourne) / arc + r * 0.5`), coins arrondis SDF (`coin = 0.042`), textures empilées dans un **`sampler2DArray` (1024×640, mipmaps + filtrage anisotrope `EXT_texture_filter_anisotropic`)**.
   - **Sol radial carrelé en perspective** (`y < uMur.w`) : anneaux concentriques (`rang = r * 5.0`), 12 puis 24 dalles par anneau décalées en quinconce, joints anti-aliasés (`fwidth`), micro-variation de teinte par dalle, filet lumineux de plinthe à la jonction mur/sol, et **reflet flouté du mur** (`textureGrad` avec flou amplifié `9.0` et `pas * 7.0`).
   - **Personnage sur le sol** : reflet au sol (`exp(-d * 9.0)`), ombre portée directionnelle multi-échantillons (10 samples en spirale d'or), ombres de contact nettes sous chaque pied (`uPieds`), inclinaison dynamique du buste (`uCorps.y`), miroir gauche/droite (`uCorps.x = -1 | 1`), saut parabolique (`uSaut`), et **rotation du bras tendu autour de l'épaule** (`uEpaule`, `uBras` via `mat2(cos, sin, -sin, cos)`).
   - **Lifting du mur au scroll** : arrivé en fin de piste (`piste.offsetHeight - H`), `uMonte` fait monter le mur cylindrique hors champ tandis que le personnage se déplace à gauche et pointe la section `#contact`.
2. **Couche 1 — `<svg class="fils">`** (`position: fixed; inset: 0; pointer-events: none`):
   - Un `<path pathLength="1">` (`stroke-dasharray: 1; stroke-dashoffset: 1 - fil`) et un `<circle r="5">` qui relient en temps réel le bout du doigt articulé du personnage au bord du projet survolé.
3. **Couche 2 — `<main>`**:
   - `.piste` (`height: 230svh`) contenant `.salle` (`position: sticky; top: 0; height: 100svh; cursor: grab`).
   - `.prises` : vrais liens `<a class="prise" href="#/<id>">` positionnés dynamiquement sur chaque écran du mur pour l'accessibilité clavier (`Tab`), lecteurs d'écran et l'animation de vol FLIP vers la fiche projet.
   - `.legende` (bas-gauche) : fondu croisé fluide entre le bloc identité (`.legende-nom`) et la fiche rapide du projet survolé (`.legende-projet`).
   - `section.rencontre#contact` (`height: 100svh`) : bloc contact aligné à droite du personnage (`margin-left: calc(37vw + min(34svh, 23.5vw) - var(--marge))`).
4. **Couche 3 — `<header class="nav">` & `<dialog class="fiche">`**:
   - Navbar pilule centrée en verre dépoli (`backdrop-filter: blur(16px) saturate(1.25)`), boutons pilules `border-radius: 999px`.
   - Fiche projet modale `<dialog class="fiche">` avec transition **FLIP clip-path** (`voler()` : `translate + scale + clip-path: inset(...) round ...`), header plein écran, chiffres en escalier, grille 12 colonnes (`subgrid`), section « Comment c'est fait » sticky et carte « Projet suivant ».

## 2. Pipeline personnage (2 approches)

| Approche | Quand l'utiliser | Avantage |
|---|---|---|
| **Sprites RGBA détourés (Idle + Saut + Pointe)** | Personnage manga/humain illustré ou généré | **Alpha 100 % propre** (zéro halo chroma-key), chargement instantané (< 400 Ko), saut parabolique 60 fps avec squash-and-stretch + demi-tour au sommet + bras articulé shader `uBras` |
| **Vidéo MP4 + WebCodecs + Optical Flow (`film.js` + `mouvement.js`)** | Personnage 3D pré-rendu sur fond uni | Interpole entre 24 fps et 60/120 fps via flot optique GPU |

### Coordonnées clés du personnage (en UV normalisés `0..1`)
- `EPAULE = [u, v]` : pivot exact de l'épaule du bras qui pointe (ex. `[0.56, 0.38]`).
- `DOIGT = [u, v]` : bout de l'index tendu à l'horizontale sur la pose `pointe` (ex. `[0.86, 0.38]`).
- `PIEDS = { neutre: [x1, y1, x2, y2], pointe: [x1, y1, x2, y2] }` : points de contact exacts des deux semelles pour ancrer le reflet et les ombres de contact au sol.
- **Bande de masque du bras (`bande(b, debut)`)** : isole uniquement le bras tendu au-delà de l'épaule pour le pivoter proprement sans déformer le torse.

## 3. Interaction & Chorégraphie complète

- **Auto-rotation** : `3.2°/s` au repos ; s'arrête en douceur (`exp(-dt * 14)`) dès qu'un projet est survolé ou saisi.
- **Scroll vertical (Lenis)** : fait tourner le mur (`+150°` sur toute la course `.piste`), puis soulève le mur (`uMonte`) et déclenche le geste vers `#contact`.
- **Drag souris / tactile + molette horizontale** : fait tourner le cylindre avec inertie (`elan *= exp(-dt * 2.4)`).
- **Hover / Tap** :
  - Desktop : survol d'un écran → grossissement SDF (`1 + 0.07 * uActif.z`), filet crème autour de l'écran, assombrissement des voisins, saut du personnage sur le meilleur côté (`ouSeMettre()`), bras articulé vers le centre de l'écran, fil SVG tendu jusqu'au cadre.
  - Mobile (`pointer: coarse`) : 1er tap montre le projet, recentre le mur et affiche le bouton « Voir le projet » ; 2e tap ouvre la fiche `<dialog>`.
- **Dégradation gracieuse** :
  - `prefers-reduced-motion: reduce` : pas de rotation auto ni de saut, transitions instantanées.
  - Sans WebGL 2 (`.sans-mur`) : bascule automatiquement vers une grille responsive propre des projets.
  - Adaptation dynamique de qualité (`juger(ms)`) : réduit le DPR si la frame médiane dépasse `22ms`, remonte dès que fluide.

## 4. Déclinaison de palette (re-skinning propre)

Pour adapter le template à une autre marque (ex. **FallouTech Émeraude**), il suffit de synchroniser **3 endroits** :
1. `style.css` : `--encre`, `--creme`, `--accent` (ex. `#0B3B26`), dégradé `body::before`, fond verre `.nav`.
2. `mur-dessin.js` (shader) : `fondCouleur(q)` (dégradé radial), couleurs des dalles `s`, filet de plinthe, teinte de reflet/ombre au sol et voile sombre sous les textes (`uTextes`).
3. `fiche.css` : fond sombre `.fiche .fond`, `.une-image::after`, `.panneau` et `meta[name="theme-color"]`.

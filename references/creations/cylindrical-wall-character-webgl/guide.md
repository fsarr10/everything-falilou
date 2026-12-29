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

Pour adapter le template à une autre marque (ex. **FallouTech Émeraude Studio** — `https://v2.falloutech.site`), il suffit de synchroniser **3 endroits** :
1. `style.css` : `--encre` (`#051c12`), `--creme` (`#f4fbf7`), `--fond` (`#0b7a4b`), dégradé studio lumineux `body::before`, fond verre `.nav`.
2. `mur-dessin.js` (shader) : `fondStudio(q)` (dégradé radial lumineux + halo dynamique qui suit la position X du personnage), dalles `sd`, filet de plinthe vif, teinte de reflet/ombre au sol et voile sombre sous les textes (`uTextes`).
3. `fiche.css` : fond sombre `.fiche .fond`, `.une-image::after`, et `meta[name="theme-color"]`.

## 5. Leçons de production (`v2.falloutech.site` — pièges corrigés)

1. **Personnage 3D anime HQ en 3 poses (`neutre`, `pointe`, `croise`)** :
   - Générer les 3 poses sur **fond magenta uni `#FF00FF`** sans ombre au sol (style 3D anime avec rim-light studio assorti à la palette), puis détourer avec `despill` magenta et aligner les 3 sprites à la même hauteur de semelles (`y = 0.968`).
   - **Pose bras croisés après 3 secondes d'inactivité** : incrémenter `perso.tempsRepos += dt` quand `etat === "repos" && !auContact`, basculer `uCroiseMix` vers `1` à `>= 3.0s` (transition rapide `suivre(..., 18, dt)` avec snap `< 0.04` / `> 0.96` pour ne jamais rester dans un fondu mou), et penser au cache-busting `?v=2` sur les URLs WebP lors des mises à jour.
2. **Correspondance 100 % écran ↔ clic sur N projets (7 colonnes géantes)** :
   - Garder **`colonnes = 7`** pour préserver la courbure enveloppante et la grande taille des écrans, et répartir jusqu'à 9–14 projets sur les 2 rangées via une formule entière strictement identique en GLSL et JS :
     `ii = mod(floor(i + 0.5), 7)` → `n = mod(ii + rr * 4, nombre)`.
   - Dans `toucher(x, y)`, toujours tester **en premier** l'écran agrandi actif (`1 + 0.07 * e.actif.force`) puis vérifier les bornes exactes `abs(px) <= demiX && abs(py) <= demiY` pour ignorer les marges vertes entre écrans.
3. **Articulation d'épaule circulaire sans coupure (GLSL column-major)** :
   - Si la pose `pointe` a un angle naturel de bras (`BASE_BRAS = atan2(EPAULE.y - DOIGT.y, DOIGT.x - EPAULE.x)`), aligner le masque (`axeBras`) sur l'axe réel du bras en tenant compte que **`mat2(a, b, c, d)` est column-major en GLSL** !
   - Utiliser un capuchon circulaire sur l'épaule (`1.0 - smoothstep(.026, .044, length(u))`) et une enveloppe verticale assez large (`±0.095`) pour que la manche, le poignet et la main restent 100 % solidaires en haut, à l'horizontale (Contact) et en bas.
   - Vérifier en continu `coteIdeal = but[0] >= L/2 + perso.x ? 1 : -1` : si le côté change, déclencher automatiquement le demi-tour 3D en l'air (`e.miroir`) pour changer de bras (droit ↔ gauche) sans jamais rester figé sur l'ancien projet.
4. **Trait blanc SVG (`svg.fils`) toujours visible** :
   - Si le bout du doigt est déjà proche ou dans le bord de l'écran survolé, tracer quand même vers l'intérieur du projet (`bout + (but - bout) * 0.55`) pour que le fil blanc + point s'affichent systématiquement sur les 4 quadrants.
5. **Zéro flou après les mouvements (verrouillage Retina)** :
   - Ne **jamais** réduire automatiquement la résolution canvas (`qualite *= 0.67`) sur un shader léger de sprites RGBA : verrouiller le DPR à `Math.min(devicePixelRatio || 1, 2)` pour garder une netteté constante desktop & mobile.
6. **Navbar mobile & pilule active dynamique** :
   - Déplacer `aria-current="page"` entre `Projets` et `Contact` (au clic et au scroll `auContact`), et sur mobile (`max-width: 640px`) utiliser `padding: 0 12px 0 14px`, `gap: 12px`, `flex-shrink: 0` pour éviter toute collision ou débordement.
7. **Déploiement multi-sites sur le même repo GitHub + sous-domaine Vercel** :
   - Placer la V2 dans un dossier `v2/` du même repo Next.js (`tsconfig.json` n'inclut que `*.ts/*.tsx`, zéro impact sur le build principal), lier un 2e projet Vercel (`vercel link --project <nom>-v2` depuis `v2/`), déployer `vercel --prod` et attacher le sous-domaine (`vercel domains add v2.domaine.site <nom>-v2`).


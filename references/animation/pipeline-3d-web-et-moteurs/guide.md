# Pipeline 3D Web, Moteurs Graphiques & Transitions Avancées

> Règles transverses (WCAG 2.2 AA, `prefers-reduced-motion`, budgets GPU/LCP) : voir `references/REGLES.md`.
> Sources : `freshtechbro/claudedesignskills` (MIT, `licenses/claudedesignskills-MIT.txt`) + index `skilldb` (`3d-animation-skills`, `animation-services-skills`).

## 1. Choisir le bon moteur 3D / 2D / Motion selon le besoin
| Besoin | Outil recommandé | Quand l'éviter |
|---|---|---|
| Scène 3D web légère / vitrine / produit | **Three.js** / **React Three Fiber (R3F)** | Si un simple CSS/SVG suffit |
| Jeu 3D riche, PBR avancé, physique intégrée | **Babylon.js** ou **PlayCanvas** | Landing pages marketing légères |
| Expérience VR / WebXR déclarative HTML | **A-Frame** | Apps 2D ou sites éditoriaux |
| Canvas 2D ultra-rapide (particules, jeux, filtres) | **PixiJS** | Interfaces formulaires/DOM classiques |
| Effets 3D ultra-légers (fonds, tilt, pseudo-3D) | **Vanta.js** / **Zdog** / CSS 3D | Scènes complexes avec caméras libres |
| Transitions fluides entre pages HTML (MPA) | **Barba.js + GSAP** (ou View Transitions API) | Apps déjà en SPA React/Next.js |
| Physique ressort interactive React | **Motion** / **React Spring** | Séquences timelines longues (préférer GSAP) |
| Animations vectorielles interactives / UI | **Rive** (state machines) ou **Lottie** | Rendu photoréaliste 3D |

## 2. Pipeline Authoring 3D → Web (Blender, Spline, glTF/GLB)
1. **Modélisation & Retopology** : garder une topologie propre en quads avant export ; viser `< 50k` triangles sur scène héro mobile (`< 100k` desktop).
2. **LOD Optimization (Levels of Detail)** : préparer 2 à 3 niveaux de détail pour les objets complexes ; basculer selon la distance caméra ou `navigator.deviceMemory`.
3. **Export glTF/GLB optimisé** :
   - Compresser la géométrie (**Draco** ou **Meshopt**) et les textures (**KTX2 / WebP**, max `1024px`–`2048px`).
   - Fusionner les draw calls statiques ; privilégier `InstancedMesh` (ou Geometry Nodes instancing) pour les éléments répétés.
4. **Spline Scene Export** : séparer clairement les animations de transformation bakées (boucles simples) des états interactifs pilotés par le code pour éviter les conflits d'état.
5. **Three.js `AnimationMixer` & Caméra** :
   - Charger les clips squelettiques/morph via `THREE.AnimationMixer` et mettre à jour avec `mixer.update(dt)` (borné à `Math.min(dt, 0.05)`).
   - Libérer systématiquement `geometry.dispose()`, `material.dispose()` et `texture.dispose()` au démontage.

## 3. Principes Clés d'Animation 3D & Caméra (`skilldb`)
- **Scene Composition & Lighting** : 3 points lumineux (key, fill, rim) ou HDRI léger + 1 ombre directionnelle max ; ne jamais surcharger en lumières temps réel.
- **Camera Animation** : trajectoires courbes douces (`CatmullRomCurve3`), amortissement (`lerp`/damping), éviter les accélérations brusques qui provoquent la cinétose.
- **Transitions Multi-Pages (Barba.js + GSAP)** : toujours synchroniser `leave()` → `enter()`, réinitialiser `ScrollTrigger.refresh()` et restaurer le focus clavier sur `<main>` après chaque navigation.

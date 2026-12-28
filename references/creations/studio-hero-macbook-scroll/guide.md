# Studio Hero Émeraude, Regard 360° & Scroll MacBook (Desktop + Mobile 60fps)

Recette complète éprouvée en production (architecture inspirée de Haldoren + Next.js App Router + Motion `LazyMotion strict`). À appliquer pour créer un hero studio éditorial ultra-réaliste avec plongée caméra 3D dans un MacBook Pro et défilement des projets sur son écran.

## 1. Direction Artistique « Emerald Studio & Paper Tickets »
- **Palette** : studio émeraude profond (`#0C3523 → #14503A → #7FB79D`), tickets papier blanc pur (`#FFFFFF`) avec 4 perforations émeraude (`#11402C`) aux coins, texte `#0D0F0E`, zéro glassmorphism générique, zéro pastille colorée superflue.
- **Typographie** : titres tickets en `Anton` uppercase serré (`tracking-[-0.01em]`), wordmark monumental en `Inter Tight` 900, métadonnées en `JetBrains Mono` / `Geist Mono` uppercase.
- **Wordmark monumental derrière le fondateur** :
  - Utiliser un `<svg viewBox="0 0 1440 240">` avec `x="720" textAnchor="middle" className="overflow-visible"` et `fontSize: "194px"` — **ne jamais utiliser `textLength`** (coupe la 1re et dernière lettre sur mobile).
  - Ordre de couches strict : `z-10` fond studio sans tête → `z-20` wordmark SVG → `z-30 isolate` détourage fondateur → `z-40` badge Lanyard & texte éditorial.

## 2. Suivi du Regard 360° Réaliste (Portrait Fondateur)
- **Zéro transparence sur le visage** : générer 6 poses directionnelles (`center`, `left`, `right`, `up`, `down`, `upleft`) avec masque alpha **100 % opaque (`alpha = 255`)** sur toute la silhouette/tête, dans un conteneur `z-30 isolate` dédié (contexte d'empilement 2D isolé pour que `rotateY`/`rotateX` 3D ne traverse jamais le texte `z-20`).
- **Hystérésis anti-scintillement** :
  - `dist < 0.20` → `center`, `dist > 0.28` → angle `atan2(ny, nx)` réparti sur les 5 directions.
  - Combiner avec une micro-rotation 3D amortie (`useSpring({ stiffness: 82, damping: 20, mass: 0.5 })`, `rotateY: ±6.5°`, `rotateX: ±4.2°`, `transformPerspective: 1100`).
- **Bascule instantanée** : utiliser `opacity-100` / `opacity-0` **sans `transition-opacity`** sur les 6 poses — une transition d'opacité crée 25 % de transparence pendant le fondu et laisse voir le wordmark derrière le visage.

## 3. Badge Studio Lanyard (Physique Pendulaire)
- Point de pivot au sommet du cordon (`transformOrigin: "50% 0%"`).
- Ressort sous-amorti réaliste : `useSpring(rawAngle, { stiffness: 78, damping: 7.5, mass: 1.25 })`, repos `-2.4°`, impulsion au survol (`±9.5°` selon position X souris).

## 4. Plongée Caméra 3D au Scroll → MacBook Pro (Desktop)
- **Track** : conteneur `h-[430svh]` + `sticky top-[var(--header-h)] h-[calc(100svh-var(--header-h))]` + `useSpring(scrollYProgress, { stiffness: 115, damping: 26, mass: 0.32 })`.
- **Stage 1 (0.00 → 0.21) — Orbite caméra 3D** :
  - Origine calée sur le laptop du bureau (`transformOrigin: "31% 81%"`).
  - Combiner `scale` (courbe en S multi-paliers `1 → 3.35`), `rotateY: 0 → -28°`, `rotateX: 0 → 12°`, `x`/`y` latéraux + vignettage de profondeur + bascule lumineuse d'ambiance (`#0C3523` → `#1B4A34 → #7FB79D`).
- **Stage 2 (0.12 → 0.26) — Arrivée du MacBook Pro de face** :
  - Contre-rotation 3D (`rotateY: +34° → 0°`, `rotateX: +14° → 0°`, `scale: 0.62 → 1`, `transformPerspective: 1100`) jusqu'au verrouillage frontal.
  - Dalle écran calée au pourcentage exact sur l'image `16:9` (ex. `left: 25.07%, top: 14.95%, width: 49.78%, height: 60.18%`).
- **Stage 3 (0.17 → 0.27) — Réveil d'écran & UI Haldoren** :
  - Allumage progressif de l'écran + flash optique blanc subtil (`opacity: 0 → 0.22 → 0`, et `0.14 → 0` en 220ms à chaque changement de projet) + reflet vitré `linear-gradient(115deg, rgba(255,255,255,0.08) 0%, transparent 36%)`.
  - Entrée en balancier du ticket papier (`transformOrigin: "50% 0%"`, `y: -22 → 0`, `rotate: 2.6° → 0°`).
- **Option Vidéo Transition (`<video class="trans">`)** :
  - Si une vraie vidéo 180° (Veo / Flow / Kling) relie la photo studio au gros plan MacBook, l'encoder avec `ffmpeg -movflags +faststart -g 2 -keyint_min 2 -bf 0 -an` (keyframe toutes les 2 frames) pour un scrubbing fluide avant/arrière.

## 5. Zéro Écran Noir au Changement de Projet
- **Ne jamais** démonter/remonter `<Image key={active.slug} />` dans le MacBook.
- Pré-monter **tous** les `<Image loading="eager" />` en `fill object-cover object-top` et animer uniquement l'opacité (`duration-150..250`).
- Captures de projets en `1440×980` WebP pleine largeur pour remplir 100 % de l'écran sans bandes noires ni étirement.

## 6. Mobile Sticky MacBook 60/120 fps — Les 5 Règles Anti-Vibration
1. **`overflow-x-clip` obligatoire** sur les ancêtres du `sticky` — **JAMAIS `overflow-hidden`** (casse `position: sticky` et laisse une page vide).
2. **Pure CSS `sticky`** : **JAMAIS** `transform: translate3d(0,0,0)`, `contain: layout paint` ni `backface-visibility: hidden` sur l'élément `sticky` mobile (force le main thread et provoque une vibration verticale sur iOS/Android).
3. **Zéro listener `scroll` sur mobile** : isoler le bloc mobile dans un composant `React.memo` piloté par **`IntersectionObserver`** (`rootMargin: "-45% 0px -45% 0px"`) sur des sentinelles invisibles (`h-[320px]`), et ignorer les callbacks `useMotionValueEvent` desktop quand `window.innerWidth < 1024`.
4. **Hauteur fixe du ticket mobile** (`h-[164px] shrink-0`, description `h-[36px] line-clamp-2`) pour empêcher tout décalage vertical du MacBook au changement de projet.
5. **Sobriété GPU mobile** : pas de double `maskComposite: "intersect"`, pas de `will-change` ni de `scale` sur les images empilées — uniquement `transition-opacity duration-150 ease-out`.

## 7. Garde-fous Next.js / Motion / UI
- Sous `<LazyMotion features={domMax} strict>`, importer et rendre **strictement `m.*`** (jamais `motion.*`).
- Sur un `role="tablist"` avec pastille active `layoutId`, ajouter `isolate` sur le conteneur, `z-0` sur la pastille active (jamais `-z-10`) et `z-10` sur le texte du bouton pour garantir le contraste.
- Utiliser `h-[calc(100svh-var(--header-h))]` (`svh`, pas `dvh`/`vh`) pour éviter le redimensionnement quand la barre d'adresse mobile apparaît/disparaît.

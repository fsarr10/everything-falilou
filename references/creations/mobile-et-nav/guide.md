# Créations Falilou — Mobile UI, Navigation & Animations Premium

> Règles transverses (WCAG 2.2 AA, cibles tactiles >= 44px, `prefers-reduced-motion`, 60fps sur `transform`/`opacity`) : voir `references/REGLES.md`.

## 1. Patterns Application Mobile (iOS / Android / PWA / React Native / Flutter)

### A. Floating Bottom Tab Bar (Pill Dock)
- **Usage** : navigation principale mobile (3 à 5 onglets max), flottante au-dessus de la `safe-area-inset-bottom`.
- **Règles** : hauteur >= 56px, cible tactile >= 44×44px par onglet, indicateur actif glissant (`transform: translateX(...)`), libellé court lisible, retour haptique léger sur natif (`Haptics.selectionAsync()`).

### B. Bottom Sheet / Drawer Tactile (style iOS / Vaul)
- **Usage** : filtres, détails d'un produit, actions secondaires sans quitter l'écran.
- **Règles** : poignée de glissement visible en haut (`36×4px`), fermeture par swipe vers le bas, clic backdrop ou touche `Esc`, piège de focus clavier (`role="dialog"`, `aria-modal="true"`), animation sur `transform: translateY()` uniquement.

### C. Swipeable Card Stack (Cartes à glisser)
- **Usage** : découverte, onboarding, flashcards, sélection rapide.
- **Règles** : suivi direct du doigt (`translate3d` + légère rotation `<= 12deg`), seuil de validation (~30% de largeur), bouton alternatif accessible (gauche / droite) pour les utilisateurs clavier/accessibilité.

### D. Segmented Control iOS & Floating Action Button (FAB)
- **Segmented Control** : fond neutre arrondi (`999px`), pastille blanche/marque animée (`cubic-bezier(0.22, 1, 0.36, 1)`), `role="tablist"`.
- **FAB dépliable** : bouton `+` 56×56px en bas à droite (`safe-area`), rotation `45deg` à l'ouverture, sous-actions en cascade (`stagger 40ms`).

### E. Dynamic Toast Stack (style Sonner) & Onboarding Carousel
- **Toast Stack** : empilement max 3 toasts avec échelle décroissante (`scale(0.94)`), fermeture au swipe, `aria-live="polite"`.
- **Onboarding Carousel** : 3–4 écrans max, `scroll-snap-type: x mandatory`, indicateurs de progression qui s'allongent sur l'étape active, bouton « Passer » toujours visible.

## 2. Navigation Web Premium

### A. macOS Dock Magnétique
- Icônes qui grossissent en courbe gaussienne selon la distance au pointeur (`scale(1)` → `scale(1.45)`), retour fluide à `pointerleave`. Désactivé sous `prefers-reduced-motion: reduce`.

### B. Navbar Pill Flottante (Glass Sticky)
- Barre centrée `max-width: 720px`, `position: sticky; top: 16px`, `backdrop-filter: blur(12px)`, bordure fine contrastée, réduction subtile de hauteur après 40px de scroll.

### C. Command Palette (`⌘K` / `Ctrl+K`)
- Modale centrée de recherche instantanée + raccourcis clavier (`↑`/`↓`/`Enter`/`Esc`), indispensable pour apps SaaS, dashboards et outils développeurs.

## 3. Animations Premium & Scroll Video Storytelling

### A. Scroll Video Storytelling (Canvas Frame Scrubbing — style Apple)
- **Principe** : extraire la vidéo en frames WebP optimisées (`ffmpeg -i video.mp4 -vf "scale=1280:-1,fps=24" -q:v 78 frames/f_%04d.webp`) et dessiner la frame correspondant à la progression du scroll (`scrollProgress * totalFrames`) dans un `<canvas>` `position: sticky`.
- **Performance** : précharger les 15 premières frames immédiatement, charger le reste par lots, ne redessiner que si `frameIndex !== lastFrame`, respecter `prefers-reduced-motion` (afficher une frame clé fixe + chapitres lisibles).

### B. Spotlight Card (Lampe torche au curseur — style Linear / Vercel)
- `background: radial-gradient(240px circle at var(--x) var(--y), rgba(255,194,61,0.22), transparent 70%)` mis à jour via `pointermove` sur une carte sombre.

### C. Aurora Mesh Gradient, Text Scramble, KPI Ticker & Confetti Canvas
- **Aurora Mesh** : 2–3 halos doux animés lentement sur `transform` (compositor-only, sans animer `filter: blur`).
- **Text Scramble** : décodage progressif caractère par caractère au survol/entrée (durée <= 500ms, texte final immédiatement présent dans `aria-label`).
- **KPI Number Ticker** : interpolation `easeOutExpo` déclenchée une seule fois via `IntersectionObserver`.
- **Micro-célébration Confetti** : 25–40 particules sur `<canvas>` léger (< 1,2s, auto-nettoyé), idéal pour victoires de jeu, inscriptions ou paiements réussis.

## 4. Tendances 2026 — Liquid Glass, AI-Native UI & View Transitions

### A. Apple Liquid Glass (Réfraction Optique) & Dynamic Island
- **Liquid Glass** : au-delà du simple `backdrop-filter: blur()`, combiner bordure lumineuse spéculaire (`inset 0 1px 1px rgba(255,255,255,0.65)`), légère dispersion chromatique sur les arêtes et reflet radial qui suit le pointeur (`pointermove`). Prévoir un repli contrasté si `prefers-reduced-transparency: reduce`.
- **Dynamic Island / Live Activity** : pilule compacte en haut d'écran qui s'étend fluidement (`width` / `border-radius` / `scale`) au clic pour afficher un statut temps réel (livraison, minuteur, appel, audio).

### B. Interfaces AI-Native (Vercel AI Elements / `assistant-ui`)
- **Prompt Box riche** : sélecteur de modèle, pièces jointes, raccourci `Cmd+Enter`, état stop pendant le streaming.
- **Chain-of-Thought / Reasoning Accordion** : bloc pliable discret montrant les étapes de réflexion avec indicateur de durée.
- **Streaming Markdown + Curseur vivant** : rendu progressif fluide sans saut de scroll (auto-scroll uniquement si l'utilisateur est en bas).
- **Human-in-the-Loop Approval Gate** : carte d'approbation explicite avant toute action sensible (paiement, suppression, envoi).
- **AI Voice Orb (Blob Warp)** : sphère organique réactive à l'état (`idle` / `listening` / `speaking`).

### C. Native View Transitions API, Holographic Foil & WebGPU/TSL
- **View Transitions API** : utiliser `document.startViewTransition()` + `view-transition-name` pour transformer une carte en vue détaillée sans rupture visuelle.
- **Holographic Foil Card** : reflet irisé diagonal (`linear-gradient` + `mix-blend-mode: color-dodge`) piloté par la position du pointeur.
- **WebGPU / TSL (Three.js Shading Language)** : privilégier TSL pour les shaders procéduraux modernes (verre réfractif, particules, transitions organiques) avec fallback WebGL propre.

## 5. Niveau Studio Awwwards, Spatial VisionOS & Fintech Luxe

### A. Spatial VisionOS Depth & Luxury Metallic Cards
- **Spatial Glass (2 couches 3D)** : carte translucide avec `transform-style: preserve-3d` où l'icône/badge est projeté en avant (`translateZ(26px)`) pour une vraie parallaxe de profondeur au curseur.
- **Obsidian & Gold Fintech Card** : surface métal brossé sombre (`#0a0a0c`), filet doré fin (`1px`), reflet spéculaire doux qui glisse au pointeur.

### B. Editorial Magazine, Curtain Reveal & Loupe X-Ray
- **Editorial Luxury** : contraste typographique fort (serif éditoriale + mono fine pour les index `01 / 04`), grands espaces blancs, filets `1px`, zéro surcharge visuelle.
- **Curtain Reveal** : révélation d'images par `clip-path: inset(0 0 100% 0)` → `inset(0)` (`cubic-bezier(0.77, 0, 0.175, 1)`).
- **X-Ray / Before-After Lens** : loupe circulaire (`clip-path: circle(52px at var(--x) var(--y))`) révélant la version wireframe, code ou « après » sous le curseur.

### C. Apple Watch Rings, Coverflow 3D & Checkout Biométrique
- **Activity Rings** : anneaux SVG `stroke-dasharray` animés en cascade (`stagger 120ms`).
- **3D Coverflow** : cartes inclinées (`rotateY(±28deg) scale(0.86)`) centrées sur l'élément actif avec navigation clavier `←`/`→`.
- **Mobile Checkout Sheet** : feuille de paiement ultra-épurée (récapitulatif 1 ligne + confirmation biométrique/FaceID en 1 geste).

## 6. Patterns Interactifs Ultra-Premium (SaaS, E-commerce, DevTools & Gamification)
- **3D Isometric App Stack** : 3 calques d'interface empilés (`rotateX(52deg) rotateZ(-28deg)`) qui s'écartent sur l'axe Z au survol.
- **Interactive Node Graph (React Flow / n8n)** : nœuds connectés par courbes de Bézier avec pulsation de données lors de l'exécution.
- **Magnetic Dual Split-Screen** : 2 panneaux côte à côte dont la largeur (`flex`) s'adapte fluidement au survol.
- **iOS Stacked Notification Deck** : 3 cartes empilées avec décalage vertical et `scale` décroissant qui se déploient au clic.
- **Radial Context Menu** : 4 à 6 actions déployées en cercle autour du point d'appui (idéal outils créatifs & mobile).
- **E-commerce Swatches Quick-View & Radar Map Pin** : sélection de variante couleur instantanée et épingle radar pulsée pour immobilier/livraison.
- **Split-Flap Mechanical Board, CLI Terminal Demo & Contribution Heatmap** : affichage mécanique d'aéroport, terminal typé pour DevTools, et grille d'activité interactive.
- **Custom Cursor Magnetic Badge** : pilule contextuelle (« VOIR ↗ ») qui suit le pointeur dans une zone précise (désactivée sur tactile et sous `prefers-reduced-motion`).


---

## Screenshots App Store & Google Play qui convertissent (méthode ASO Shots)

Inspiré du skill open-source **ASO Shots** (`github.com/ceorkm/aso-shots`) pour transformer des captures brutes d'application mobile en un set complet prêt pour les stores :

### Workflow en 4 étapes
1. **Copywriting orienté bénéfice (1 promesse par écran)** :
   - Slide 1 : promesse principale + écran héros (lisible en 1 seconde sur miniature).
   - Slides 2–5 : 1 fonctionnalité différenciante par visuel (titre court 3–6 mots + sous-titre optionnel, jamais un paragraphe).
2. **Proposer 3 directions créatives avant export** :
   - *Éditorial clair* (fond papier/crème, typo serif/display contrastée, mockup net).
   - *Sombre premium* (surface profonde, lumière directionnelle, chiffres/badges mis en avant).
   - *Couleur marque vibrante* (fond signature de l'app, contraste élevé WCAG AA, cadrage dynamique incliné ou débordant).
3. **Construire le set en HTML/CSS pur** :
   - Un canvas HTML par slide avec polices chargées, cadre appareil propre (ou capture bord à bord arrondie), badges réels (zéro faux avis ou faux score).
4. **Exporter en PNG aux dimensions exactes des stores** (via Playwright / Chrome headless `deviceScaleFactor: 1`) :
   - **Apple App Store (iPhone 6.9" / 6.7")** : `1320 × 2868 px` ou `1290 × 2796 px` (portrait, PNG sans transparence).
   - **Google Play Store (Téléphone)** : `1080 × 1920 px` (ratio 9:16, PNG/JPEG) + Bannière de présentation `1024 × 500 px`.

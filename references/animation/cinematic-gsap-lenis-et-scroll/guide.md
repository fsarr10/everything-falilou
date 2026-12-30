# Système Motion Cinématique (GSAP + Lenis) & 8 Animations au Scroll

> Règles transverses (WCAG 2.2 AA, `prefers-reduced-motion`, 60fps) : voir `references/REGLES.md`.
> Sources : `MengTo/Skills` (`cinematic-gsap-lenis-motion-system`, licence MIT dans `licenses/mengto-skills-MIT.txt`) + Maglr Scroll Animations.

## 1. Système Cinématique GSAP + ScrollTrigger + Lenis (MengTo)

### Direction & goût motion
- Fluide, intentionnel, légèrement retardé (`scrub: 0.8` à `1.4`), subtil.
- **Éviter** sur un site éditorial/luxe : rebonds excessifs (`bounce`/`elastic`), sauts d'échelle brusques, surcharge d'animations simultanées.

### Tokens de base
- **Eases** : `power3.out`, `power4.out`, `expo.out`.
- **Durées** : reveals `0.75s`–`1.1s` · hover `0.35s`–`0.6s` · cursor lag `0.25s`–`0.45s`.
- **Staggers** : mots `0.035s`–`0.07s` · lignes `0.08s`–`0.14s` · cartes `0.06s`–`0.1s`.
- **Triggers** : `start: "top 82%"`, `anticipatePin: 1` pour les sections épinglées.

### Initialisation synchronisée (Lenis sur `gsap.ticker`)
```js
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "power3.out", duration: 0.85 });

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
  const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, wheelMultiplier: 0.9, anchors: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
window.addEventListener("load", () => ScrollTrigger.refresh());
```

### API HTML réutilisable (`data-*`)
- `data-motion-text="lines"` / `"words"` : split masqué avec `aria-label` conservé sur le parent et `aria-hidden="true"` sur les spans visuels.
- `data-reveal-group` + `data-reveal="fade-up"` : révélation échelonnée en cascade.
- `data-image-reveal` + `data-parallax-image` (`height: 115%; object-fit: cover; will-change: transform`).
- `data-cursor` : curseur custom (`mix-blend-mode: difference`), automatiquement masqué sous `(prefers-reduced-motion: reduce)` et `(pointer: coarse)`.

## 2. Les 8 Animations au Scroll du Storytelling (Maglr)

| # | Animation | Effet & usage recommandé | Propriétés GPU sûres |
|---|---|---|---|
| 1 | **Parallax** | Couches à vitesses différentes (arrière-plan lent, premier plan rapide) pour créer de la profondeur | `transform: translate3d(0, y, 0)` |
| 2 | **Sticky** | Visuel ou titre épinglé (`position: sticky` ou `pin: true`) pendant que les chapitres défilent à côté | `position: sticky` / `ScrollTrigger pin` |
| 3 | **Keyframe Animation** | Mouvement multi-étapes (rotation, trajectoire, échelle) synchronisé au pourcentage de scroll | `gsap.timeline({ scrollTrigger: { scrub } })` |
| 4 | **Scrubbing Video** | Vidéo / séquence WebP pilotée frame par frame par le scroll (style Apple) | `<canvas>` + `drawImage(frames[i])` |
| 5 | **Scrolling Slideshow** | Diaporama horizontal ou empilé dont la slide active avance au scroll | `xPercent` + `pin: true` |
| 6 | **Zoom Animation** | Zoom cinématique progressif sur un produit/détail au fil du scroll | `transform: scale(1 → 1.18)` |
| 7 | **Move** | Glissement directionnel contrôlé (gauche/droite/bas) pour guider le regard | `transform: translate3d(...)` |
| 8 | **Fade** | Apparition/disparition en fondu croisé entre deux scènes ou titres | `opacity: 0 → 1` |

### Règle de séquençage combiné
- Combiner au maximum **2 à 3 effets** dans une même scène (ex. `Sticky` + `Fade` + `Zoom` léger), en décalant les temps d'entrée pour guider l'ordre de lecture.
- Ne jamais bloquer la lecture si l'utilisateur active `prefers-reduced-motion: reduce` (afficher les scènes directement lisibles).

## 3. Techniques Avancées Complémentaires (`MengTo/Skills`, MIT)
- **Progressive Blur** (`progressive-blur`) : flou graduel en haut/bas du viewport pour une lecture douce façon iOS.
- **Horizontal Scroll Scenes** (`horizontal-scroll-scenes`) : défilement horizontal fluide piloté par le scroll vertical avec barre de progression.
- **Scroll-Scrubbed Word Reveal** (`scroll-scrubbed-word-reveal`) : paragraphe dont chaque mot passe d'opacité `0.2` à `1` au fil du scroll.
- **Scroll Fisheye Dolly Zoom** (`scroll-fisheye-dolly-zoom`) : effet cinéma (variation FOV + distance caméra Three.js) au scroll.
- **Ink Brush Heading & Paper Cinder** (`ink-brush-heading`, `paper-cinder-transition`) : masques organiques pinceau d'encre ou braise sur titres/transitions.
- **Hover Particle Dissolve & Cursor Ripples** (`hover-particle-dissolve`, `shaders-cursor-ripples`, `refract-rain-glass`) : effets shaders WebGL/Three.js réactifs au pointeur.

## 4. Formats Éditoriaux Interactifs (Inspiration Maglr Inspire)
Source : `https://www.maglr.com/inspire/all` — idéal pour transformer un PDF statique ou une présentation en expérience web mémorable :
- **Digital Magazine** : couverture plein écran, sommaire visuel numéroté (`01 → 06`), doubles-pages asymétriques, lettrines et pull-quotes.
- **Annual Report / Rapport ESG** : ouverture chiffrée animée, comparaison d'années interactive (`2024 / 2025 / 2026`), graphiques déclenchés au scroll.
- **Interactive Infographic** : schéma ou produit annoté de hotspots numérotés cliquables (zéro surcharge de texte à l'écran).
- **Interactive Brochure & Pitch Deck Web** : navigation par slides/chapitres au clavier (`←`/`→`), indicateur de progression discret, bouton partage direct.
- **Narrative Case Study** : structure *Contexte → Défi → Solution interactive → Impact chiffré* avec transition fluide entre chapitres.

## 5. Animation On Scroll légère — Zéro dépendance (`MengTo/Skills: animation-on-scroll`, MIT)
Quand GSAP/Lenis n'est pas nécessaire, utiliser un `IntersectionObserver` + `animation-play-state` compatible Tailwind :

```css
@keyframes animationIn {
  0% { opacity: 0; transform: translateY(30px); filter: blur(8px); }
  100% { opacity: 1; transform: translateY(0); filter: blur(0); }
}
.animate-on-scroll { animation-play-state: paused !important; }
.animate-on-scroll.animate { animation-play-state: running !important; }
@media (prefers-reduced-motion: reduce) {
  .animate-on-scroll { animation: none !important; opacity: 1 !important; transform: none !important; filter: none !important; }
}
```

```js
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('animate'); io.unobserve(e.target); }
  });
}, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('.animate-on-scroll').forEach((el) => io.observe(el));
```

- **Classe Tailwind** : `animate-on-scroll [animation:animationIn_0.8s_ease-out_0.1s_both]`.
- **Réglages rapides** : `once = false` pour rejouer au retour dans le viewport, ajuster `threshold`/`rootMargin`, ou supprimer `filter: blur()` sur mobile d'entrée de gamme pour garantir 60fps.


---

## Trio Motion Web & workflow d'intégration itératif (GSAP + Lenis + React Bits)

Pour transformer un site statique en expérience fluide sans surcharger le rendu ni casser la mise en page :

- **Stack de référence** :
  - **GSAP** (`github.com/greensock/GSAP`) : chorégraphie des entrées, timelines et déclencheurs au scroll (`ScrollTrigger`).
  - **Lenis** (`github.com/darkroomengineering/lenis`) : défilement fluide inertiel synchronisé avec `gsap.ticker`.
  - **React Bits** (`github.com/DavidHDev/react-bits` / `reactbits.dev` — 240+ composants animés gratuits) + **21st.dev** : textes animés, arrière-plans (*Aurora*, *Particles*, *Beams*) et boutons prêts à copier-coller.
- **Méthode 1 couche à la fois (anti-chaos)** :
  1. Installer le trio et brancher Lenis + `gsap.ticker` avant toute animation.
  2. Ajouter les entrées GSAP (titre + apparition de sections) et vérifier la lisibilité mobile.
  3. Choisir **1 seul** fond, **1** texte animé et **1** bouton nommés précisément depuis `reactbits.dev` (ex. `Aurora` derrière le Hero) au lieu d'empiler des effets.
  4. Affiner par retouches ciblées : vitesse (« plus lent »), intensité (« plus discret ») et portée (« uniquement sur l'accueil »).

---

## Les 10 Principes de Motion Design & Psychologie UX (Apps & Web)
1. **Squash & stretch** : légère déformation élastique à l'impact pour donner du poids et de la vie.
2. **Anticipation** : micro-mouvement en sens inverse juste avant l'action principale (ex. icône d'envoi qui recule avant de partir).
3. **Slow in, slow out** : toujours accélérer/décélérer en douceur (`cubic-bezier` / `ease-out`), **jamais linéaire** sur les transitions UI.
4. **Follow through** : légère inertie des éléments secondaires juste après l'arrêt principal.
5. **Staggering** : apparition en décalé (`30–60 ms`) des items d'une liste plutôt que d'un seul bloc.
6. **Doherty threshold** : garder toute réponse/transition interactive **sous 400 ms** pour maintenir l'attention.
7. **Loi de Fitts** : cibles primaires larges et proches du pouce/curseur (min `44×44 px`).
8. **Loi de Hick** : limiter le nombre de choix visibles pour accélérer la décision.
9. **Effet Von Restorff** : un seul élément visuellement contrasté pour guider l'œil vers l'action clé.
10. **Peak-End Rule** : l'utilisateur juge l'ensemble de l'expérience sur son **pic émotionnel** et sa **fin** (soigner l'état de confirmation / succès final).

## Répertoire des 20 Styles d'Animation Motion (Vocabulaire de direction)
1. `Particles` · 2. `Liquid morph` · 3. `Holographic` · 4. `Neon glow` · 5. `Wireframe 3D` · 6. `Glassmorphism` · 7. `Kinetic type` · 8. `Isometric` · 9. `Clay 3D` · 10. `ASCII art` · 11. `Gradient mesh` · 12. `Comic book` · 13. `Split-flap` (panneau mécanique d'aéroport) · 14. `Retro VHS` · 15. `Halftone` (trame de points) · 16. `Bauhaus` · 17. `Pixel art` · 18. `Blueprint` (plan technique bleu) · 19. `Art Deco` · 20. `Neo-brutalism`.
*(Toujours filtrer le choix par la Loi Zéro-Vibecode : 1 seul style fort adapté au métier, jamais de mélange ou de néon/glassmorphism par défaut sans brief).*

# Monde 3D Three.js au scroll (`build-threejs-scroll-worlds`)

> **Source unique** : `references/modules/threejs-scroll-worlds/guide.md` (contient `scroll-conductor.js` et l'architecture temps réel).
> Pour une scène Three.js autonome sans scroll : voir `references/modules/threejs-scene/guide.md`.

## Choix contextuel : ScrollTrigger vs `scroll-conductor.js`
- **DOM / CSS / timelines GSAP** : utiliser `references/animation/gsap-scrolltrigger/guide.md`.
- **Canvas WebGL / Three.js sans dépendance GSAP** : utiliser `references/modules/threejs-scroll-worlds/references/scroll-conductor.js`.


---

# Module `threejs-scroll-worlds` (Mondes WebGL pilotés par le scroll)

## Fichiers embarqués (`references/`)
- `references/scroll-conductor.js` : conducteur de scroll natif sans dépendance (`createScrollConductor`)
- `references/quality-and-qa.md` : checklist QA rendu & FPS
- `references/world-bible.md` : conception de scènes et chapitres 3D
- `references/kage-anatomy.md` & `references/realtime-architecture.md` : architecture temps réel

## Exemple rapide avec `scroll-conductor.js`
```js
const conductor = createScrollConductor({
  sections: document.querySelectorAll('[data-cam]'),
  damping: 5.2,
  reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
  onUpdate(state) { /* interpoler caméra/scène avec state.progress */ },
  onChapterChange(index) { /* mettre à jour l'état DOM */ }
});
conductor.start();
```

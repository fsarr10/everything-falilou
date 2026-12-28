# Créations Falilou — Walk-In 3D prêt à copier (Three.js)

> Règles transverses (WCAG 2.2 AA, `prefers-reduced-motion`, performance) : voir `references/REGLES.md`.
> Starter Three.js embarqué compatible : `references/modules/threejs-scene/assets/starter/`.

## Ce que fournit ce template
- **3 vues caméra** : `3D` (OrbitControls), `Walk` (déplacement `WASD` / flèches avec limites de pièce), `Plan` (vue de dessus).
- **Hotspots interactifs (`Raycaster`)** : clic sur un socle/objet pour ouvrir sa fiche (nom, description, prix, action).
- **Mini-plan 2D temps réel** (`<canvas>`) : position et direction de la caméra en direct.
- **Accessible & fluide** : raccourcis clavier `1`/`2`/`3` + `Esc`, `devicePixelRatio <= 2`, transitions instantanées sous `prefers-reduced-motion: reduce`.

## 1. Contrôleur Walk-In 3D (`walk-in-controller.js`)
```js
import * as THREE from './vendor/three/build/three.module.js';
import { OrbitControls } from './vendor/three/examples/jsm/controls/OrbitControls.js';

export function createWalkInController({ camera, domElement, bounds = { x: 8, z: 8 }, eyeHeight = 1.65 }) {
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.maxPolarAngle = Math.PI * 0.49;

  const keys = new Set();
  const state = { mode: '3d', speed: 4.5, yaw: 0 };
  const targetPos = new THREE.Vector3(6, 5, 8);
  const targetLook = new THREE.Vector3(0, 1, 0);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setMode(mode) {
    state.mode = mode;
    controls.enabled = mode !== 'walk';
    if (mode === '3d') {
      targetPos.set(7, 5.5, 9);
      targetLook.set(0, 1, 0);
    } else if (mode === 'plan') {
      targetPos.set(0, 16, 0.01);
      targetLook.set(0, 0, 0);
    } else if (mode === 'walk') {
      targetPos.set(0, eyeHeight, bounds.z - 1.5);
      targetLook.set(0, eyeHeight, 0);
      state.yaw = 0;
    }
    if (reduced) {
      camera.position.copy(targetPos);
      controls.target.copy(targetLook);
      camera.lookAt(targetLook);
    }
  }

  const onKeyDown = (e) => {
    const k = e.key.toLowerCase();
    keys.add(k);
    if (k === '1') setMode('3d');
    if (k === '2') setMode('walk');
    if (k === '3') setMode('plan');
  };
  const onKeyUp = (e) => keys.delete(e.key.toLowerCase());
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  function update(dt) {
    if (state.mode === 'walk') {
      const forward = (keys.has('w') || keys.has('z') || keys.has('arrowup') ? 1 : 0)
        - (keys.has('s') || keys.has('arrowdown') ? 1 : 0);
      const turn = (keys.has('a') || keys.has('q') || keys.has('arrowleft') ? 1 : 0)
        - (keys.has('d') || keys.has('arrowright') ? 1 : 0);
      state.yaw += turn * 1.9 * dt;
      const move = forward * state.speed * dt;
      camera.position.x = THREE.MathUtils.clamp(camera.position.x - Math.sin(state.yaw) * move, -bounds.x, bounds.x);
      camera.position.z = THREE.MathUtils.clamp(camera.position.z - Math.cos(state.yaw) * move, -bounds.z, bounds.z);
      camera.position.y = eyeHeight;
      camera.rotation.set(0, state.yaw, 0, 'YXZ');
    } else {
      if (!reduced) {
        camera.position.lerp(targetPos, Math.min(1, dt * 4));
        controls.target.lerp(targetLook, Math.min(1, dt * 4));
      }
      controls.update();
    }
  }

  function dispose() {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    controls.dispose();
  }

  setMode('3d');
  return { setMode, update, dispose, getState: () => state };
}
```

## 2. Mini-plan 2D & Hotspots cliquables (`minimap-and-pick.js`)
```js
import * as THREE from './vendor/three/build/three.module.js';

export function drawMiniMap(ctx, { width, height, bounds, camera, items = [] }) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#141414';
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = '#fff6ec';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, width - 16, height - 16);

  const toMap = (x, z) => [
    ((x + bounds.x) / (bounds.x * 2)) * (width - 24) + 12,
    ((z + bounds.z) / (bounds.z * 2)) * (height - 24) + 12,
  ];

  // Produits / socles
  ctx.fillStyle = '#ffc23d';
  for (const it of items) {
    const [mx, mz] = toMap(it.position.x, it.position.z);
    ctx.beginPath(); ctx.arc(mx, mz, 4, 0, Math.PI * 2); ctx.fill();
  }

  // Position joueur
  const [px, pz] = toMap(camera.position.x, camera.position.z);
  ctx.fillStyle = '#e8622c';
  ctx.beginPath(); ctx.arc(px, pz, 5.5, 0, Math.PI * 2); ctx.fill();
}

export function attachHotspotPicker({ domElement, camera, meshes, onSelect }) {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const onClick = (e) => {
    const r = domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(meshes, true)[0];
    if (hit) onSelect(hit.object.userData);
  };
  domElement.addEventListener('click', onClick);
  return () => domElement.removeEventListener('click', onClick);
}
```

## 3. HUD minimal accessible (HTML)
```html
<div class="walkin-hud" role="toolbar" aria-label="Modes de vue 3D">
  <button type="button" data-mode="3d" aria-pressed="true">3D (1)</button>
  <button type="button" data-mode="walk" aria-pressed="false">Walk WASD (2)</button>
  <button type="button" data-mode="plan" aria-pressed="false">Plan (3)</button>
</div>
<canvas id="minimap" width="140" height="140" aria-label="Mini-plan de la pièce"></canvas>
```

## 4. 7 sites Walk-In open-source prêts à cloner (`Motionsites-AI/walk-in-skill`, licence MIT)
Chaque dépôt contient un fichier HTML complet, les médias, le film et `PROMPT.md` pour l'adapter à n'importe quel commerce ou projet :

| Site | Expérience | Démo live | Dépôt GitHub (MIT) |
|---|---|---|---|
| **Bakery Tour** (Maison Levain) | Boulangerie 3D, interrupteurs lumières/fours, mini-plan, boîte de croissants | `https://motionsites.ai/design/bakery-tour` | `https://github.com/Motionsites-AI/bakery-tour` |
| **Barbershop Walk-In** (Harlow & Sons) | Entrée de rue nocturne → portes → fauteuil de barbier au scroll | `https://motionsites.ai/design/barbershop-walk-in` | `https://github.com/Motionsites-AI/barbershop-walk-in` |
| **Alpine Tower Ride** (Halden Peaks) | Ascenseur au scroll du lobby au penthouse et piscine rooftop | `https://motionsites.ai/design/alpine-tower-ride` | `https://github.com/Motionsites-AI/alpine-tower-ride` |
| **Chaverse Tea House** | Film d'entrée ruelle japonaise + changement de thés au pinceau d'encre | `https://motionsites.ai/design/tea-house` | `https://github.com/Motionsites-AI/chaverse-tea-house` |
| **Ghost Gallery** (Haunted Hall) | Galerie 3D courbée éclairée à la bougie + fiche produit & panier | `https://motionsites.ai/design/print-gallery` | `https://github.com/Motionsites-AI/ghost-gallery` |
| **Gym Flythrough** | Caméra traversant une salle cuivre sombre, cartes d'abonnement, vue aérienne | `https://motionsites.ai/design/gym-flythrough` | `https://github.com/Motionsites-AI/gym-flythrough` |
| **Climbing Gym** | Salle d'escalade en vue maquette interactive + interrupteurs + pass journée | `https://motionsites-ai.github.io/climbing-gym/` | `https://github.com/Motionsites-AI/climbing-gym` |

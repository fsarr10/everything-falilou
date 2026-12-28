# Créations Falilou — Boutons prêts à copier

## 1. Bouton Tactile + Shimmer (CSS pur, propriétés compositeur (`transform`/`opacity`), accessible)
```html
<button class="btn-falilou" type="button">
  <span>Découvrir</span>
</button>
```
```css
.btn-falilou {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.35rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: #141414;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  overflow: hidden;
  transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1), translate 160ms ease-out, background-color 160ms ease;
}
.btn-falilou::after {
  content: "";
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(110deg, transparent 25%, rgba(255, 255, 255, 0.22) 50%, transparent 75%);
  transition: transform 550ms ease;
}
.btn-falilou:hover::after { transform: translateX(100%); }
.btn-falilou:hover { transform: translateY(-1px); }
.btn-falilou:active { transform: scale(0.97); }
.btn-falilou:focus-visible { outline: 2px solid #e8622c; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  .btn-falilou, .btn-falilou::after { transition: none; }
}
```

## 2. Bouton Magnétique (JS léger avec `prefers-reduced-motion`)
```js
export function attachMagnetic(btn, strength = 0.28) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const onMove = (e) => {
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    btn.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
  };
  const onLeave = () => { btn.style.translate = ''; };
  btn.addEventListener('pointermove', onMove);
  btn.addEventListener('pointerleave', onLeave);
  return () => {
    btn.removeEventListener('pointermove', onMove);
    btn.removeEventListener('pointerleave', onLeave);
  };
}
```


---

## 10 micro-transitions UI signatures (au-delà du standard IA)

Patterns concrets à proposer ou intégrer sur les boutons, menus, onglets et retours d'action (toujours désactivés ou simplifiés si `prefers-reduced-motion: reduce`, propriétés GPU `transform`/`opacity`/`clip-path` uniquement) :

1. **Interrupteur écrasé (*Squishy Toggle*)** : au clic/glissement, le pouce s'étire horizontalement (`scaleX(1.28)`) pendant la traversée puis retombe rond avec un rebond ressort (`stiffness: 420, damping: 24`).
2. **Maintenir pour confirmer (*Hold-to-Confirm*)** : pour toute action destructive (supprimer, révoquer), une jauge se remplit sur `pointerdown` (~900–1200 ms) et se vide instantanément si on relâche trop tôt (`pointerup`/`pointerleave`). Élimine les suppressions accidentelles sans modale lourde.
3. **Bouton magnétique + parallaxe du texte interne** : le bouton suit légèrement la souris (`±6 px`), et le label/icône à l'intérieur se déplace avec un multiplicateur supérieur (`1.4×`) pour créer une vraie sensation de profondeur.
4. **Onglet glissant élastique (*Elastic Sliding Tab*)** : l'indicateur actif (`layoutId` ou `scaleX`) étire son bord avant en premier, puis son bord arrière rattrape au ressort.
5. **Chargement qui passe le relais (*Shimmer-to-Reveal Handoff*)** : le balayage lumineux du skeleton s'aligne sur le fondu d'arrivée du contenu réel (`cross-fade` sans coupure sèche).
6. **Bouton qui devient une barre (*Morphing Progress Button*)** : au clic d'envoi, le bouton se contracte en barre de progression animée, affiche l'avancement réel, puis revient à sa forme initiale en état succès (`✓`).
7. **Menu conscient de son origine (*Origin-Aware Popover*)** : calculer `transform-origin` depuis le bord du bouton déclencheur (ex. `top right` pour un menu en haut à droite) pour que le panneau « sorte » du bouton, jamais du vide.
8. **Recherche qui se déroule (*Expanding Search Pill*)** : bouton loupe compact qui s'étend fluidement en champ de saisie avec `autoFocus` et rétraction propre sur `Escape` / champ vide.
9. **Inclinaison liée à la vitesse (*Velocity-Based Tilt*)** : une bulle/tooltip/carte qui suit le curseur bascule légèrement selon la vélocité horizontale (`useVelocity(x)` clampée à `±12°`).
10. **Cœur / Favori liquide (*Liquid Fill*)** : remplissage par `clip-path` / masque SVG ondulant qui monte comme un liquide puis se stabilise avec un léger micro-rebond.

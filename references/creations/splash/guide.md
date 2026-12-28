# Créations Falilou — Splash Screen prêt à copier

## Splash Screen propriétés compositeur (`transform`/`opacity`) (une seule fois par session, non bloquant)
```html
<div id="splash" class="splash" aria-hidden="true">
  <div class="splash-inner">
    <span class="splash-logo">FALILOU</span>
    <span class="splash-bar"></span>
  </div>
</div>
```
```css
.splash {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  background: #141414;
  color: #fff6ec;
  transition: transform 550ms cubic-bezier(0.77, 0, 0.175, 1), opacity 400ms ease;
}
/* secours : disparaît même si le JavaScript ne se charge pas */
.splash { animation: splashFailsafe 0s linear 3s forwards; }
@keyframes splashFailsafe { to { visibility: hidden; pointer-events: none; } }
.splash.is-done {
  transform: translateY(-100%);
  opacity: 0;
  pointer-events: none;
}
.splash-inner { display: grid; gap: 0.75rem; justify-items: center; }
.splash-logo { font-weight: 800; letter-spacing: 0.18em; font-size: 1.25rem; }
.splash-bar {
  width: 120px; height: 2px; background: rgba(255,255,255,0.18); position: relative; overflow: hidden;
}
.splash-bar::after {
  content: ""; position: absolute; inset: 0; background: #e8622c;
  transform: translateX(-100%); animation: splashLoad 700ms ease forwards;
}
@keyframes splashLoad { to { transform: translateX(0); } }
@media (prefers-reduced-motion: reduce) { .splash { display: none; } }
```
```js
const splash = document.getElementById('splash');
if (splash) {
  let seen = false;
  try {
    seen = sessionStorage.getItem('splash_seen') === '1';
    sessionStorage.setItem('splash_seen', '1');
  } catch {}
  if (seen) {
    splash.remove();
  } else {
    setTimeout(() => {
      splash.classList.add('is-done');
      setTimeout(() => splash.remove(), 600);
    }, 750);
  }
}
```

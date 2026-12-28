# GSAP dans React / Next.js (`gsap-react`)

## Pattern officiel (`@gsap/react`)
```jsx
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const container = useRef(null);
  useGSAP(() => {
    gsap.from(".item", { y: 24, opacity: 0, stagger: 0.1 });
  }, { scope: container });
  return <section ref={container}>...</section>;
}
```
- Toujours passer `{ scope: container }` pour limiter les sélecteurs au composant et nettoyer automatiquement au démontage (StrictMode safe).
- Pour les animations déclenchées par événement (clic, hover), utiliser `contextSafe(() => { ... })`.

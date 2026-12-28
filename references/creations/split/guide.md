# Créations Falilou — Split Text & Split Layout prêts à copier

## 1. Split Text sans plugin payant (mot par mot, accessible)
```js
export function splitWordsReveal(el) {
  if (el.dataset.split) return;
  el.dataset.split = '1';
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  let i = 0;
  let last = null; // dernier mot, tant qu'aucune espace ne le suit
  for (const node of nodes) {
    const parts = document.createDocumentFragment();
    for (const piece of node.data.split(/(\s+)/)) {
      if (!piece) continue;
      if (!piece.trim()) { parts.append(piece); last = null; continue; }
      // la ponctuation reste collée au mot précédent, même après </em>
      if (last && /^[,.;:!?…)\]»]+$/.test(piece)) { last.textContent += piece; continue; }
      const mask = document.createElement('span');
      const word = document.createElement('span');
      mask.className = 'split-mask';
      word.className = 'split-word';
      word.style.setProperty('--i', i++);
      word.textContent = piece; // jamais innerHTML : le texte reste du texte
      mask.append(word);
      last = word;
      parts.append(mask);
    }
    node.replaceWith(parts);
  }
}
```
```css
.split-mask { display: inline-block; overflow: hidden; vertical-align: bottom; }
.split-word {
  display: inline-block;
  transform: translateY(110%);
  opacity: 0;
  animation: splitUp 600ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
  animation-delay: calc(var(--i) * 35ms);
}
@keyframes splitUp {
  to { transform: translateY(0); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .split-word { transform: none; opacity: 1; animation: none; }
}
```

## 2. Split Screen Sticky (éditorial 50/50 responsive)
```css
.split-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}
@media (min-width: 900px) {
  .split-layout { grid-template-columns: 1fr 1fr; align-items: start; }
  .split-sticky { position: sticky; top: 5rem; }
}
```

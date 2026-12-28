# Module `ui-ux-pro-max` (Moteur de recherche Design System)

## Fichiers embarqués
- `scripts/search.py` (moteur BM25 hors-ligne)
- `data/*.csv` (styles, couleurs, typographies, landing, UX, stacks)

## Utilisation hors-ligne (depuis ce dossier)
```bash
python3 references/modules/ui-ux-pro-max/scripts/search.py "fintech dashboard dark" --design-system -p "MonProjet"
python3 references/modules/ui-ux-pro-max/scripts/search.py "glassmorphism" --domain style --max-results 3
python3 references/modules/ui-ux-pro-max/scripts/search.py "form validation" --stack react --max-results 3
```
- Domaines disponibles : `style`, `color`, `chart`, `landing`, `product`, `ux`, `typography`, `google-fonts`, `icons`, `gsap`, `react`, `web`.
- Stacks : `react`, `nextjs`, `vue`, `svelte`, `astro`, `html-tailwind`, `shadcn`, `threejs`, `flutter`, `react-native`.

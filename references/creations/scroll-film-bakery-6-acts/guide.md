# Template Scroll-Film Artisanal 6 Actes (« Sen Brioche / Maison Crumb »)

> Référence live : **Sen Brioche** (`https://sen-brioche.vercel.app`) · Repo : `https://github.com/fsarr10/sen-brioche` · Inspiration : *Maison Crumb* (`@codevibes_1`, `https://vt.tiktok.com/YSJNBUb3EP/`).
> Idéal pour : boulangeries, pâtisseries, parfumerie, joaillerie, café de spécialité, cosmétiques ou tout produit artisanal raconté étape par étape au scroll.

## Principe clé : vrai film découpé en frames WebP sur `<canvas>`
Ne **jamais** simuler une transformation physique complexe (œuf qui casse, ruban de beurre, pâte qui roule, cuisson au four) par de simples fondus entre photos fixes ou de l'interpolation optique seule. Le rendu cinéma vient d'un **vrai film continu** découpé en **200 à 260 frames WebP HD (`1280×720`, 12 fps, ~5 Mo total)** pilotées sur `<canvas>` au scroll avec amortissement `lerp(currentP, targetP, 0.12)`.

## Pipeline de production en 4 étapes (Google Flow / Veo 3 → Web)
1. **Générer les images clés studio (`16:9`)** sur un **fond uni identique** (ex. crème boulangerie `#EFE6DA`, lumière douce, espace négatif généreux à gauche et à droite pour la typo) + 1 scène sombre contrastée pour l'acte climax (ex. four doré sombre).
2. **Générer 6 clips séparés en *Frames to Video* (4 s chacun)** plutôt qu'un seul clip de 8 s (qui saute les gestes intermédiaires) :
   - Clip 1 : chute ingrédients (œuf qui casse, beurre en rubans, pluie de farine).
   - Clip 2 : mélange et pétrissage visible dans le bol jusqu'à la boule de pâte.
   - Clip 3 : planche bois + rouleau qui aplatit + pliage 81 couches. *(Astuce : privilégier un rouleau cylindrique sans poignées ou couper avant la fin si les poignées disparaissent.)*
   - Clip 4 : façonnage du croissant cru + décollage en lévitation.
   - Clip 5 : entrée dans le four sombre, gonflement, dorure et vapeur.
   - Clip 6 : sortie du four + atterrissage sur l'assiette en grès avec confiture.
3. **Montage chirurgical & extraction WebP (`ffmpeg` + PIL)** :
   - Couper toute fin de clip présentant un artefact IA (ex. `-t 2.95` sur le clip 3), extraire à `12 fps`, fusionner chaque raccord par **fondu croisé de 3 frames** (`Image.blend`), puis encoder en `WEBP quality=82` (`f_001.webp` … `f_251.webp`).
4. **Moteur `<canvas>` ultra-fluide (`scroll-track: 760vh`)** :
   - Précharger d'abord 1 frame sur 10 (`i += 10`) + la dernière frame pour un scroll instantané dès 300 ms, puis streamer toutes les autres en arrière-plan.
   - Utiliser `findNearestLoaded(idx)` pour ne jamais afficher un écran noir pendant le chargement.

## Direction artistique & UI éditoriale
- **Palette** : crème chaud `#EFE6DA` + brun espresso `#2D140C` + accent rouille `#8F3D23`.
- **Typographie** : serif Didone à fort contraste (`Bodoni Moda` 700/800) pour le logo, les grands titres majuscules et le compteur géant bas-gauche `01`…`06` ; sans-serif propre (`DM Sans`) pour les textes et le menu.
- **Mode Sombre Automatique sur l'Acte 05 (Four)** : bascule `body.classList.toggle('is-oven', ovenWeight > 0.25)` qui inverse instantanément en blanc la navbar, le numéro `05`, le stepper vertical droit et la pilule `Panier ▾`.
- **Finale Acte 06** : 3 cartes spécifications flottantes blanches à gauche (`FARINE`, `POUSSE`, `CUISSON`) avec ligne ondulée SVG minimaliste + titre & CTA à droite ouvrant un tiroir panier coulissant fonctionnel (en FCFA ou €).

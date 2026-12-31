# Video AI Skills Pack (HyperFrames, Stickman, OpenMontage, Remotion)

> Source : veille TikTok `@zac.ai` (*« best skills to make videos with ai »*, `https://vt.tiktok.com/YSJ235CPMD/`). Les 4 skills sont installés globalement dans `~/.agents/skills/` **et** embarqués ici pour portabilité complète.

## Matrice de choix rapide

| Besoin vidéo | Skill à invoquer | Repo officiel & licence | Fichier embarqué |
|---|---|---|---|
| **HTML/CSS/GSAP → Vidéo 60fps** (lancements produit, UI démos, courbes & raccords ciné) | `/hyperframes` | `heygen-com/hyperframes` (Apache-2.0) | `hyperframes-SKILL.md` |
| **Vidéo explicative Stickman en code** (storytelling animé, personnages bâtons, scènes) | `/directing-stickman-videos` | `simlpandordinary/directing-stickman-videos` (MIT) + `dsauce/stickman-kino` (MIT) | `directing-stickman-videos-SKILL.md` |
| **Production vidéo complète (12 formats)** : `/reel`, `/ink-art`, `/animated-drawing`, `/backlot` | `/openmontage` | `OpenMontageInc/OpenMontage` (AGPL-3.0) | `openmontage-SKILL.md` |
| **React / TypeScript → Vidéo programmatique** (pub app, data-viz animée, motion design) | `/remotion-video-creation` | `remotion-dev/skills` (voir `licenses/remotion-skills-LICENSE.txt`) | `remotion-video-creation-SKILL.md` |

## Sous-guides embarqués dans ce module

### 1. HyperFrames (`heygen-com/hyperframes`)
- `references/modules/video-ai-skills/hyperframes-SKILL.md` — Doctrine motion complète HTML → vidéo (`motion-doctrine`, pipeline de rendu).
- `references/modules/video-ai-skills/hyperframes-seam-craft.md` — Raccords entre scènes (*seam craft*), continuité spatiale et coupes invisibles.
- `references/modules/video-ai-skills/hyperframes-cut-the-curve.md` — Couper les courbes d'animation avant l'arrêt mou (*cut the curve*) pour garder un rythme agence.
- `references/modules/video-ai-skills/hyperframes-oversized-cursor.md` — Direction artistique du curseur surdimensionné pour les démos produit/UI.

### 2. Directing Stickman Videos (`simlpandordinary/directing-stickman-videos` + `dsauce/stickman-kino`)
- `references/modules/video-ai-skills/directing-stickman-videos-SKILL.md` — Mise en scène, rythme, poses expressives et découpage d'une vidéo stickman en code.
- `references/modules/video-ai-skills/stickman-kino-director.md` — Réalisation façon *Stickman Kino* (cadrages, timing, transitions narratives).

### 3. OpenMontage (`OpenMontageInc/OpenMontage`)
- `references/modules/video-ai-skills/openmontage-SKILL.md` — Pipeline de production vidéo multi-styles (12 types : reels, encre, dessin animé, backlot).
- `references/modules/video-ai-skills/openmontage-canvas.md` — Animation procédurale sur Canvas 2D synchronisée image par image.

### 4. Remotion Video Creation (`remotion-dev/skills`)
- `references/modules/video-ai-skills/remotion-video-creation-SKILL.md` — Bonnes pratiques officielles Remotion (audio, fonts, timing, `interpolate`, `spring`, rendu MP4).
- `references/modules/video-ai-skills/remotion-create.md` — Création guidée de compositions Remotion prêtes à rendre.

## Quand combiner avec `video-motion-ads`
- Utiliser `references/modules/video-motion-ads/guide.md` pour la direction artistique pub mobile (CashPilot, InDrive 2.0, KamiTolong) et les règles d'assemblage FFmpeg/Remotion.
- Utiliser **HyperFrames** (`cut-the-curve` + `seam-craft`) dès qu'une transition paraît molle ou « IA », et **Remotion** ou **OpenMontage** selon que la scène repose sur React ou sur un rendu Canvas/multi-formats.

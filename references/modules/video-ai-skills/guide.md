# Video AI Skills Pack (HyperFrames, Stickman, OpenMontage, Remotion)

> Source : veille TikTok `@zac.ai` (*« best skills to make videos with ai »*, `https://vt.tiktok.com/YSJ235CPMD/`). Les 4 skills sont installés globalement dans `~/.agents/skills/` **et** embarqués ici pour portabilité complète.

## Matrice de choix rapide

| Besoin vidéo | Skill à invoquer | Repo officiel & licence | Fichier embarqué |
|---|---|---|---|
| **HTML/CSS/GSAP → Vidéo 60fps** (lancements produit, UI démos, courbes & raccords ciné) | `/hyperframes` | `heygen-com/hyperframes` (Apache-2.0) | `hyperframes-SKILL.md` |
| **Vidéo explicative Stickman en code** (storytelling animé, personnages bâtons, scènes) | `/directing-stickman-videos` | `simlpandordinary/directing-stickman-videos` (MIT) + `dsauce/stickman-kino` (MIT) | `directing-stickman-videos-SKILL.md` |
| **Production vidéo complète (12 formats)** : `/reel`, `/ink-art`, `/animated-drawing`, `/backlot` | `/openmontage` | `OpenMontageInc/OpenMontage` (AGPL-3.0) | `openmontage-SKILL.md` |
| **React / TypeScript → Vidéo programmatique** (pub app, data-viz animée, motion design) | `/remotion-video-creation` | `remotion-dev/skills` (voir `licenses/remotion-skills-LICENSE.txt`) | `remotion-video-creation-SKILL.md` |
| **Film animé complet dans 99 styles** (tableau blanc, dessin animé, aquarelle, storyboard + voix off + musique) | `/lemo-opuscar` | `lemomo-ai/lemo-opuscar` (34,8k ★) | `lemo-opuscar-SKILL.md` |
| **Moteur de montage vidéo local + 13 skills** (coupes silences, sous-titres dynamiques, `/steal`, `/studio-script`, `/broll`) | `/melvynx-short-editing` | `Melvynx/video-agent-skills` (MIT) | `melvynx-short-editing-SKILL.md` |
| **Bruitages & synchro audio timeline** (250+ sons CPU local, synthèse sur mesure, `earshot timeline` / `measure` / `critique`) | `/earshot` & `/real-sound` | `Leonxlnx/earshot` (MIT, 8,3k ★) | `earshot-SKILL.md` |
| **Vidéo de lancement produit auto depuis le code** (15–25 s, 7 tons, storyboard + HyperFrames + poster frame 0 + texte de post) | `/brag` | `latent-spaces/brag` (MIT, 25,4k ★) | `brag-SKILL.md` |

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

### 5. Lemo Opuscar (`lemomo-ai/lemo-opuscar`)
- `references/modules/video-ai-skills/lemo-opuscar-SKILL.md` — Création de vidéos animées complètes en code dans **99 styles** (tableau blanc, dessin animé, aquarelle, blueprint, rétro, huile) avec scénario, storyboard, voix off et musique.

### 6. Melvynx Video Agent Skills (`Melvynx/video-agent-skills`, MIT)
- `references/modules/video-ai-skills/melvynx-short-editing-SKILL.md` — Moteur de montage local (Node + Chrome + FFmpeg + `whisper.cpp`) : coupe des silences, animations, sous-titres mot-à-mot et export `1080×1920`.
- `references/modules/video-ai-skills/melvynx-steal-SKILL.md` — Rétro-ingénierie d'un Reel/TikTok de référence (rythme de coupes, style de sous-titres, repères audio).
- `references/modules/video-ai-skills/melvynx-studio-script-SKILL.md` — Rédaction de scripts à forte rétention calés sur la voix du créateur (`voice.md`) avec hooks et repères visuels.

### 7. Earshot (`Leonxlnx/earshot`, MIT)
- `references/modules/video-ai-skills/earshot-SKILL.md` — Donne des « oreilles » à l'agent : analyse la timeline vidéo, pose le bon bruitage au frame exact (250+ sons procéduraux locaux sur CPU, ou synthèse sur mesure s'il manque un son) et vérifie la synchro (`peak_s`, `onset_s`).
- `references/modules/video-ai-skills/earshot-real-sound-SKILL.md` — Sound design réaliste et assemblage de kits sonores (`kit.json`) calés sur les coupes.

### 8. Brag (`latent-spaces/brag`, MIT)
- `references/modules/video-ai-skills/brag-SKILL.md` — Inspecte directement le code d'un projet, rédige le storyboard de lancement (`15–25 s`, 7 tons dont `polished`, `app-store`, `cinematic`, `chaotic`), compose et rend la vidéo via **HyperFrames** (HTML/CSS/GSAP → MP4 avec musique & SFX), choisit le meilleur poster en frame 0 et rédige le texte prêt à publier.

## Quand combiner avec `video-motion-ads`
- Utiliser `references/modules/video-motion-ads/guide.md` pour la direction artistique pub mobile (CashPilot, InDrive 2.0, KamiTolong) et les règles d'assemblage FFmpeg/Remotion.
- Utiliser **HyperFrames** (`cut-the-curve` + `seam-craft`) dès qu'une transition paraît molle ou « IA », et **Remotion** ou **OpenMontage** selon que la scène repose sur React ou sur un rendu Canvas/multi-formats.

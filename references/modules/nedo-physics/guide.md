# NeDO — Neural Deformable Optimizer (Simulation Physique 3D & Tissu par IA)

> Source : `https://github.com/zhojyu/nedo` (Apache-2.0, 2 844 ★, Dalian University of Technology & NVIDIA — arXiv `2612.31513`).
> Intégration active dans NVIDIA **Newton** (`SolverNeDO`).

## À quoi sert NeDO
NeDO est un **solveur physique neuronal générique** pour la simulation 3D ultra-rapide de **vêtements multi-couches**, **tissus**, **corps mous / élasticité volumétrique** et **collisions complexes**, avec export direct en vidéo ou en **scène Blender animée (`rollout.blend`)** — idéal pour du e-commerce mode 3D (drapés, T-shirts, robes), du motion design 3D et des pipelines Blender → glTF/WebGL.

### Capacités clés (généralisation zéro-shot)
- **Vêtements & mode 3D** : robes multi-couches, vêtements cousus (*stitching energy*), pliage de T-shirt par bras robotique (`franka`), mouvements rapides (`breakdancing`, `basketball`, `ballet`, `rumba`, `kick`).
- **Élasticité volumétrique (soft-body)** : balle molle (`squishy-ball`), récupération de maillage (`teapot-random`, `teapot-flat`), poutres à ratios de masse ou rigidité `100:1`.
- **Collisions haute vitesse** : Divide and Truncate (DAT) + backends CUDA rapides (`--collision-backend hybrid` / `fcd`) + CUDA Graphs.
- **Entraînement auto-supervisé ultra-rapide** : 500 000 étapes en ~48 min sur 1 seule RTX 4090 (~9–10 Go VRAM) sans données de simulation précalculées.

## Prérequis & Installation (Linux + GPU NVIDIA CUDA 12)
- Cloner le dépôt : `git clone https://github.com/zhojyu/nedo.git`
- Environnement Conda : `conda env create -f environment.yml && conda activate nedo`
- Rendu vidéo optionnel : `python -m pip install pyvista imageio-ffmpeg`

## Workflow Inférence → Vidéo ou Blender
1. **Simuler une scène avec un checkpoint pré-entraîné** (`checkpoints/2026-12-05.pt` ou `2026-12-28.pt`) :
   - `python infer.py --config examples/configs/breakdancing.yaml --weights checkpoints/2026-12-05.pt --output outputs/breakdancing`
2. **Rendre directement en vidéo** :
   - `python render.py outputs/breakdancing`
3. **Exporter en scène Blender animée** (pour éclairage studio, rendu Cycles/Eevee ou export WebGL/glTF) :
   - `blender -b -P render_blender.py -- outputs/breakdancing`
   - Ouvrir `outputs/breakdancing/rollout.blend` en gardant le dossier `rollout_cache/` à côté.

## Architecture du dépôt
- `nedo/collision/` — Broad-phase, body BVH, DAT, pont CUDA (`fcd_bridge.cu`)
- `nedo/energy/` — Énergies physiques (élasticité, contact, coutures `stitch.py`, tétraèdres `tet.py`)
- `nedo/nn/` & `nedo/solver/` — Réseau neuronal + solveur CUDA Graph
- `nedo/train/` — Boucle d'entraînement auto-supervisée (SMPL + HOOD + ContourCraft + VTO-Dataset)
- `examples/configs/` — 15 scènes prêtes (`two-layers`, `basketball`, `breakdancing`, `ballet`, `rumba`, `kick`, `franka`, `squishy-ball`, `teapot-flat`, `twist`, etc.)

## Quand combiner dans EveryThing Falilou
- **Mode / E-commerce 3D & Showrooms** : combiner avec `references/animation/pipeline-3d-web-et-moteurs/guide.md` (Blender → glTF/LOD) ou `references/creations/boutique-luxe-showroom/guide.md` pour créer des simulations réalistes de vêtements (drapés, T-shirts animés).
- **Vidéos 3D & Scroll-Film** : exporter un rollout NeDO via `render_blender.py`, rendre en MP4 studio sous Blender, puis découper en frames WebP sur `<canvas>` (`references/creations/scroll-film-bakery-6-acts/guide.md`).

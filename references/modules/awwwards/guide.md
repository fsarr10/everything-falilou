# Awwwards Studio Pack (Builder, Jury & Direction Artistique)

> Sources officielles :
> - [`juliobsz/skills`](https://github.com/juliobsz/skills) (**MIT**, `licenses/juliobsz-skills-MIT.txt`) — Builder Awwwards complet + scripts Playwright/audit + Jury de notation.
> - [`tponscr-debug/claude-skill-awwwards`](https://github.com/tponscr-debug/claude-skill-awwwards) — Direction artistique `/awwwards` (typographie `clamp()`, palettes `oklch`, motion, CSS avancé, WebGL & philosophie de studios).

## Les 3 sous-skills intégrés

| Sous-skill | Dossier local | Usage principal | Contenu inclus |
|---|---|---|---|
| **Awwwards Builder** | `awwwards-builder/SKILL.md` | Construire un site primé Awwwards complet de bout en bout (Astro, Next.js, WebGL, audit navigateur réel) | 15 guides (`art-direction`, `anatomy`, `concepts`, `engine`, `layout`, `motion`, `typography`, `webgl`, `nextjs`, `astro`, `patterns`, `quality`, `ship`) + 7 scripts (`audit.mjs`, `browser.mjs`, `font.mjs`, `og.mjs`, `photos.mjs`, `serve.mjs`, `shoot.mjs`) |
| **Awwwards Jury** | `awwwards-jury/SKILL.md` | Évaluer et noter un site existant comme un jury Awwwards (calibration + captures navigateur) | `references/calibration.md`, `references/quality-bar.md` + 4 scripts (`audit.mjs`, `browser.mjs`, `serve.mjs`, `shoot.mjs`) |
| **Awwwards Creative Direction** | `awwwards-creative-direction/SKILL.md` | Direction artistique d'élite `/awwwards` avant/pendant le code | 7 références (`color-systems.md`, `css-techniques.md`, `layouts-ux.md`, `motion-design.md`, `studios-philosophy.md`, `typography.md`, `webgl-3d.md`) |

## Méthode d'utilisation rapide
1. **Création d'un site niveau Awwwards** : ouvrir `awwwards-builder/SKILL.md` (pipeline complet) + au besoin `awwwards-creative-direction/references/` pour affiner la palette `oklch`, la typographie fluide `clamp()` ou la chorégraphie motion.
2. **Audit / notation jury** : ouvrir `awwwards-jury/SKILL.md` et lancer un contrôle navigateur réel (`audit.mjs` / `shoot.mjs`).
3. Toujours combiner avec la **Loi Zéro-Vibecode** (`references/REGLES.md`) et le scan `anti-vibecode` (`0/43`) avant livraison.

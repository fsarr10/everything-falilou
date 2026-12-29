<div align="center">

# ⚡ EveryThing Falilou

**Le skill tout-en-un pour transformer ton agent IA en studio produit, design & ingénierie full-stack.**

[![Claude Code](https://img.shields.io/badge/Claude_Code-Compatible-111111?style=for-the-badge&logo=anthropic&logoColor=white)](#-installation-rapide)
[![OpenAI Codex](https://img.shields.io/badge/Codex_CLI-Compatible-0B7A4B?style=for-the-badge&logo=openai&logoColor=white)](#-installation-rapide)
[![Antigravity](https://img.shields.io/badge/Antigravity-Compatible-14532D?style=for-the-badge&logo=google&logoColor=white)](#-installation-rapide)
[![Cursor](https://img.shields.io/badge/Cursor-Compatible-1F2937?style=for-the-badge)](#-installation-rapide)
[![Guides](https://img.shields.io/badge/Guides_%26_Modules-134+-0B7A4B?style=for-the-badge)](#-ce-que-contient-le-skill)
[![TikTok Watch](https://img.shields.io/badge/Veille_TikTok-150%2B_vidéos-111111?style=for-the-badge&logo=tiktok&logoColor=white)](#-ce-que-contient-le-skill)
[![License: MIT](https://img.shields.io/badge/License-MIT-0B7A4B?style=for-the-badge)](LICENSE)

[**Démo V2 3D WebGL 2**](https://v2.falloutech.site) · [**Studio FallouTech**](https://falloutech.site) · [**Guide d’entrée (`SKILL.md`)**](SKILL.md) · [**Index complet**](references/INDEX.md)

</div>

---

## 🎯 Pourquoi ce skill ?

La plupart des agents IA produisent par défaut des interfaces génériques (« AI slop » : mêmes dégradés violets, mêmes cartes sans âme, zéro motion, zéro vérification visuelle).

**EveryThing Falilou** est un **skill portable multi-agents** basé sur le standard ouvert `SKILL.md` + chargement progressif (*progressive disclosure*) : ton agent ne charge que les 1 à 3 guides exacts dont il a besoin pour ta demande — **sans jamais saturer sa fenêtre de contexte**.

> **150+ vidéos TikTok** analysées · **350+ composants, animations et templates** · **134 guides & modules** réunis dans un seul dépôt propre.

---

## 🚀 Réalisations construites avec ce skill

| Projet | Style & Stack | Lien live |
|---|---|---|
| **FallouTech V2** | Mur cylindrique 360° WebGL 2, sol carrelé réfléchissant, personnage 3D anime articulé (3 poses + fil SVG) | [v2.falloutech.site](https://v2.falloutech.site) |
| **FallouTech Studio** | Hero studio émeraude, suivi du regard 360°, plongée caméra MacBook au scroll, mobile 60 fps | [falloutech.site](https://falloutech.site) |
| **Alioune ABN** | Direction artistique forte, parcours interactif, fluidité éditoriale | [abn-topaz.vercel.app](https://abn-topaz.vercel.app) |
| **SenLudo** | Jeu multijoueur temps réel Web & Android, 1v1 classé & Pass & Play | [senludo.com](https://www.senludo.com) |
| **Guemilatou Tapsoba** | Portfolio éditorial clair (template Heyo.is) + CV PDF A4 généré en 1 page | [guemilatou-tapsoba.vercel.app](https://guemilatou-tapsoba.vercel.app) |

---

## ⚡ Installation rapide

### Option A — Script universel (1 commande)

```bash
# Installer pour tous tes agents détectés (Claude Code, Antigravity, Codex, Cursor)
curl -fsSL https://raw.githubusercontent.com/fsarr10/everything-falilou/main/install.sh | bash
```

Ou cibler un agent précis :

```bash
curl -fsSL https://raw.githubusercontent.com/fsarr10/everything-falilou/main/install.sh | bash -s -- --claude
curl -fsSL https://raw.githubusercontent.com/fsarr10/everything-falilou/main/install.sh | bash -s -- --antigravity
curl -fsSL https://raw.githubusercontent.com/fsarr10/everything-falilou/main/install.sh | bash -s -- --codex
curl -fsSL https://raw.githubusercontent.com/fsarr10/everything-falilou/main/install.sh | bash -s -- --cursor
curl -fsSL https://raw.githubusercontent.com/fsarr10/everything-falilou/main/install.sh | bash -s -- --project   # dans le projet courant (.agents/skills/)
```

### Option B — Installation manuelle par agent

<details>
<summary><b>Claude Code</b> (global ou par projet)</summary>

```bash
# Global
git clone https://github.com/fsarr10/everything-falilou.git ~/.claude/skills/everything-falilou

# Ou dans un projet spécifique
git clone https://github.com/fsarr10/everything-falilou.git .claude/skills/everything-falilou
```
</details>

<details>
<summary><b>Google Antigravity (<code>agy</code>) &amp; OpenAI Codex CLI</b></summary>

```bash
# Global (standard .agents/skills)
git clone https://github.com/fsarr10/everything-falilou.git ~/.agents/skills/everything-falilou

# Codex CLI dédié
git clone https://github.com/fsarr10/everything-falilou.git ~/.codex/skills/everything-falilou

# Ou dans un projet spécifique
git clone https://github.com/fsarr10/everything-falilou.git .agents/skills/everything-falilou
```
</details>

<details>
<summary><b>Cursor / Windsurf / GitHub Copilot</b></summary>

```bash
# Cursor & projets compatibles .agents/skills
git clone https://github.com/fsarr10/everything-falilou.git .agents/skills/everything-falilou

# Windsurf
git clone https://github.com/fsarr10/everything-falilou.git ~/.windsurf/skills/everything-falilou
```
Mentionne ensuite simplement `everything-falilou` ou `@SKILL.md` dans ton prompt.
</details>

---

## 🧠 Ce que contient le skill

| Catégorie | Contenu clé | Point d’entrée |
|---|---|---|
| **Web & UI/UX anti-AI slop** | Direction visuelle originale, 212 standards Chrome Baseline, audit anti-vibecode (43 signes), WCAG 2.2 AA, Core Web Vitals | `references/web/` |
| **Animations & 3D WebGL** | GSAP + Lenis, ScrollTrigger, mondes 3D au scroll, Three.js / R3F / PixiJS, optimisation 60 fps | `references/animation/` |
| **Créations & Templates prêts à copier** | **Mur cylindrique WebGL 2 + perso 3D pointeur**, **Studio Hero + plongée MacBook**, **Template Heyo.is + CV PDF**, **Boutique Luxe Showroom**, **Walk-In 3D**, **SaaS Data-Viz**, **Logos SVG anti-AI slop**, **Boutons & Nav Liquid Glass** | `references/creations/` |
| **Modules avancés & Scripts** | Moteur BM25 `ui-ux-pro-max`, `hallmark`, `impeccable`, `threejs-scroll-worlds`, `video-motion-ads` (Remotion/FFmpeg), `quality-gate.sh`, workflow ECC | `references/modules/` |
| **Ingénierie & Qualité** | Spec-driven dev, TDD, debug structuré, code review, sécurité OWASP/STRIDE, Git & shipping | `references/code/` |
| **Packs spécialisés** | Sécurité & Audit, Architecture & Backend, QA/DevOps, Apple HIG & Figma, Agents IA / RAG / MCP | `references/packs/` |
| **Veille TikTok & Ressources** | 150+ analyses TikTok triées en 4 thèmes + annuaire des meilleures libs UI/Motion/3D | `references/tiktok/` & `references/resources/` |

---

## 💬 Exemples de prompts prêts à l’emploi

Une fois installé, parle simplement en langage naturel à Claude, Codex, Antigravity ou Cursor :

```text
Utilise EveryThing Falilou pour créer un portfolio WebGL 2 avec mur cylindrique 360°
et personnage 3D interactif qui pointe chaque projet survolé.
```

```text
Utilise EveryThing Falilou : refais ma landing page en supprimant tout rendu IA générique,
avec une direction éditoriale claire, des micro-transitions fluides et un audit WCAG AA.
```

```text
Utilise EveryThing Falilou pour lancer une revue de code indépendante + audit sécurité OWASP
avant mise en production.
```

---

## 🗂️ Architecture du dépôt

```text
everything-falilou/
├── SKILL.md                  # Routage rapide (< 500 lignes) lu automatiquement par l'agent
├── README.md                 # Documentation & installation multi-agents
├── install.sh                # Installeur universel (Claude, Antigravity, Codex, Cursor)
├── PREREQUIS.md              # Outils optionnels (Node, Python, FFmpeg, Playwright)
├── CHANGELOG.md              # Historique des mises à jour
├── CONTRIBUTING.md           # Guide de contribution
├── LICENSE                   # Licence MIT
├── licenses/                 # Crédits et licences tierces
└── references/
    ├── INDEX.md              # Annuaire exhaustif (niveau 2)
    ├── REGLES.md             # Règles qualité & sécurité transverses
    ├── web/                  # UI/UX, accessibilité, performance, anti-AI slop
    ├── animation/            # GSAP, Lenis, scroll storytelling, pipelines 3D
    ├── creations/            # Templates complets & patterns prêts à copier
    ├── modules/              # Modules avec scripts Python/Bash
    ├── code/                 # TDD, architecture, review, sécurité, livraison
    ├── packs/                # Packs métiers (sécu, backend, QA, Apple, IA/RAG)
    ├── resources/            # Bibliothèques, dépôts & outils curatés
    └── tiktok/               # Veille TikTok analysée (4 catégories)
```

### Comment fonctionne le chargement progressif ?
1. Ton agent lit uniquement **`SKILL.md`** au démarrage (léger, rapide, zéro pollution de contexte).
2. Selon ta demande, il ouvre uniquement **1 à 3 guides précis** dans `references/`.
3. Il applique les règles de qualité (`references/REGLES.md`) et vérifie le rendu réel avant de livrer.

---

## 🛠️ Prérequis optionnels

Le skill fonctionne **immédiatement sans aucune dépendance** pour le design, le code et les prompts. Pour certains scripts utilitaires (`ui-ux-pro-max`, `quality-gate.sh`, montage vidéo), consulte [PREREQUIS.md](PREREQUIS.md).

---

## 🤝 Contribuer & Licence

Les contributions (nouveaux guides, patterns UI, corrections) sont les bienvenues — voir [CONTRIBUTING.md](CONTRIBUTING.md).

Distribué sous licence **MIT** — voir [LICENSE](LICENSE) et [licenses/](licenses/) pour les attributions tierces.

---

<div align="center">
  Créé et maintenu par <b>Mouhamadou Falilou Sarr</b> (<a href="https://falloutech.site">FallouTech</a> · <a href="https://v2.falloutech.site">Portfolio 3D V2</a>)
</div>

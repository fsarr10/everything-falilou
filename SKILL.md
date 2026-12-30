---
name: everything-falilou
description: Boîte à outils portable de Falilou pour web, UI/UX, animations (GSAP, scroll, Three.js), code (plan, tests, debug, revue, sécurité, livraison), créations UI, ECC et veille TikTok. Utiliser pour créer, animer ou vérifier un site, une app ou du code, ou sur « EveryThing Falilou ».
---

# EveryThing Falilou

## Méthode (stricte)
1. Répondre dans la langue de l'utilisateur et lire `references/REGLES.md` en priorité (sécurité, WCAG 2.2 AA, `prefers-reduced-motion`, **Loi Zéro-Vibecode & UI/UX Autonome**, vérification réelle).
2. **Loi Zéro-Vibecode (toujours active, même sur un prompt court du type « crée un site e-commerce »)** : pour **tout** site, landing page ou interface UI, même si l'utilisateur ne précise aucun design, appliquer obligatoirement les règles UI/UX du skill + les **43 règles anti-vibecode** (`references/modules/anti-vibecode/references/signs.md`) :
   - **Avant d'écrire 1 ligne d'UI** : annoncer en 1 ligne la direction artistique réelle adaptée au secteur (1 palette hors violet/indigo, 1 typographie hors Inter/Geist/Space Grotesk, 1 structure hors hero centré + 3 cartes).
   - **Avant livraison** : exécuter `node references/modules/anti-vibecode/scripts/scan.mjs <projet>` + contrôle visuel desktop/mobile jusqu'à **0/43 signes vibecodés** (sauf consigne explicite de l'utilisateur).
3. **Maximum 3 fichiers ouverts à la fois** : choisir **1 guide principal** dans la table ci-dessous. Pour un sous-guide précis (ex. GSAP React, Git, debug), consulter `references/INDEX.md`.
4. Les consignes explicites de l'utilisateur et du projet (`AGENTS.md` inclus) passent avant les guides. Aucun téléchargement ni installation automatique (voir `PREREQUIS.md`).
5. Avant de livrer, vérifier réellement le résultat (tests, lint, scan anti-vibecode `0/43`, rendu desktop/mobile, accessibilité).

## Routage Maître (1 besoin = 1 point d'entrée)
| Besoin | Guide principal | Complément si nécessaire |
|---|---|---|
| **Site, landing page ou design system** | `references/web/frontend-design/guide.md` | `references/modules/awwwards/guide.md`, `design-classics-9-frameworks/guide.md`, `antialgorithm/guide.md`, `ui-ux-pro-max/guide.md` ou `hallmark/guide.md` |
| **Site niveau Awwwards, Direction artistique & Jury** | `references/modules/awwwards/guide.md` | `references/modules/motionsites-web-builder/guide.md` ou `anti-vibecode/guide.md` |
| **Audit UI / « ça fait IA » (vibecodé)** | `references/modules/anti-vibecode/guide.md` | `references/modules/design-classics-9-frameworks/guide.md` ou `references/web/audit-ai-design-slop/guide.md` |
| **Copywriting humain, SEO, AI SEO (GEO) & Pricing** | `references/modules/marketing-seo-growth/guide.md` | `references/modules/humanizer/guide.md` ou `references/modules/antialgorithm/guide.md` |
| **Motion cinématique, GSAP, Lenis & Scroll** | `references/animation/cinematic-gsap-lenis-et-scroll/guide.md` | `references/modules/gsap-toolbox/guide.md` ou `motionsites-web-builder/guide.md` |
| **Site 3D Walk-In navigable & Coupes 3D** | `references/creations/walk-in-3d/guide.md` | `references/modules/visualize-3d/guide.md`, `threejs-scroll-worlds/guide.md` ou `motionsites-web-builder/guide.md` |
| **Pipeline 3D (Blender → glTF, LOD, Spline, Rive, Barba)** | `references/animation/pipeline-3d-web-et-moteurs/guide.md` | `references/modules/threejs-scene/guide.md` |
| **Boutique luxe showroom, rideaux & 360°** | `references/creations/boutique-luxe-showroom/guide.md` | `references/creations/boutons/guide.md` |
| **Hero Studio Émeraude, Regard 360° & Scroll MacBook** | `references/creations/studio-hero-macbook-scroll/guide.md` | `references/animation/cinematic-gsap-lenis-et-scroll/guide.md` |
| **App Mobile UI, Nav, Liquid Glass & AI UI 2026** | `references/creations/mobile-et-nav/guide.md` | `references/packs/design-ui-ux-et-apple.md` |
| **Dashboard Data-Viz, Onboarding & Checkout SaaS** | `references/creations/saas-dataviz-et-conversion/guide.md` | `references/web/performance-optimization/guide.md` |
| **Vidéo pub, Motion Design & Reels (Remotion/FFmpeg)** | `references/modules/video-motion-ads/guide.md` | `references/tiktok/motion-3d-and-video.md` |
| **Spec, TDD, implémentation & livraison** | `references/code/spec-driven-development/guide.md` | `references/modules/quality-gate/guide.md` ou `ecc-workflow/guide.md` |
| **Bug difficile ou simplification de code** | `references/code/diagnosing-bugs/guide.md` | `references/code/code-simplification/guide.md` |
| **Sécurité, OWASP & Threat Model** | `references/packs/securite-et-audit.md` | `references/code/security-and-hardening/guide.md` |
| **Architecture, Backend, SQL, Mobile & Blood** | `references/packs/architecture-et-backend.md` | `references/packs/qualite-tests-et-devops.md` ou `references/modules/blood-lang/guide.md` |
| **IA, Agents, Evals, RAG, MCP, Browser & Veille** | `references/packs/ia-agents-et-prompts.md` | `references/modules/agent-browser/guide.md` ou `references/resources/sites-et-bibliotheques.md` |

## Annuaire complet, Prérequis & Licences
- **Tous les sous-guides & scripts (60+ fichiers)** : `references/INDEX.md`
- **Outils optionnels** : `PREREQUIS.md` · **Licences officielles** : `licenses/SOURCES.md`

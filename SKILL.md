---
name: everything-falilou
description: Portable engineering & studio design toolkit (Awwwards, Zero-Vibecode UI/UX, 3D/WebGL, GSAP/Scroll, Motion UX, SEO/Copywriting, Video, TDD, Security, Agents). Use when building websites, apps, animations, logos, videos, audits, or on "EveryThing Falilou".
---

# EveryThing Falilou

## Protocole d'exécution rapide (4 étapes strictes)
1. **Route (≤ 2 fichiers au départ)** : choisir **1 guide principal** ci-dessous (ou lancer `node scripts/find-guide.mjs "<sujet>"` pour un besoin précis). Répondre dans la langue de l'utilisateur ; les consignes explicites de l'utilisateur et `AGENTS.md` priment.
2. **Lock (Loi Zéro-Vibecode — toujours active, même sur un prompt court)** : avant d'écrire 1 ligne d'UI, annoncer en 1 ligne la direction artistique adaptée au secteur (palette hors violet/indigo, typo hors Inter/Geist/Space Grotesk, structure hors hero centré + 3 cartes) et rejeter la 1re idée banale (`antialgorithm`). Règles complètes : `references/REGLES.md`.
3. **Build (Sécurité, Accessibilité & Faible RAM)** : zéro secret, entrées validées, WCAG 2.2 AA, `prefers-reduced-motion`, et optimisation mobile faible RAM (DPR adaptatif, WebP, pause WebGL/animations hors écran). Aucune installation automatique sans accord (`PREREQUIS.md`).
4. **Verify (obligatoire avant livraison)** : exécuter réellement lint/typecheck/tests/build + `node references/modules/anti-vibecode/scripts/scan.mjs <projet>` jusqu'à **0/43 signes vibecodés** + contrôle visuel desktop/mobile.

## Routage Maître (1 besoin = 1 point d'entrée)
| Besoin | Guide principal | Complément si besoin |
|---|---|---|
| **Site, landing page ou design system** | `references/web/frontend-design/guide.md` | `references/modules/design-classics-9-frameworks/guide.md` |
| **Site niveau Awwwards, Direction artistique & Jury** | `references/modules/awwwards/guide.md` | `references/modules/motionsites-web-builder/guide.md` |
| **Audit UI / « ça fait IA » (vibecodé)** | `references/modules/anti-vibecode/guide.md` | `references/web/audit-ai-design-slop/guide.md` |
| **Logo SVG, Affiche ou Nom original** | `references/modules/antialgorithm/guide.md` | `references/creations/logo-design-svg/guide.md` |
| **Copywriting humain, SEO, AI SEO (GEO), Pricing & 7 Livres Marketing** | `references/modules/marketing-seo-growth/guide.md` | `references/modules/marketing-classics-7-frameworks/guide.md` |
| **Motion cinématique, GSAP, Lenis, 20 Styles & 10 Lois UX** | `references/animation/cinematic-gsap-lenis-et-scroll/guide.md` | `references/modules/gsap-toolbox/guide.md` |
| **Site 3D Walk-In, Mur 360° & Coupes 3D** | `references/creations/walk-in-3d/guide.md` | `references/modules/visualize-3d/guide.md` |
| **Pipeline 3D (Blender → glTF, LOD, Spline, Rive)** | `references/animation/pipeline-3d-web-et-moteurs/guide.md` | `references/modules/threejs-scene/guide.md` |
| **Boutique luxe showroom, Hero Studio & App Mobile** | `references/creations/boutique-luxe-showroom/guide.md` | `references/creations/mobile-et-nav/guide.md` |
| **Dashboard Data-Viz, Onboarding & Checkout SaaS** | `references/creations/saas-dataviz-et-conversion/guide.md` | `references/web/performance-optimization/guide.md` |
| **Vidéo pub, Motion Design & Reels (HyperFrames/Remotion/OpenMontage/Stickman)** | `references/modules/video-motion-ads/guide.md` | `references/modules/video-ai-skills/guide.md` |
| **Spec, TDD, implémentation & livraison** | `references/code/spec-driven-development/guide.md` | `references/modules/quality-gate/guide.md` |
| **Bug difficile ou simplification de code** | `references/code/diagnosing-bugs/guide.md` | `references/code/code-simplification/guide.md` |
| **Sécurité, OWASP & Threat Model** | `references/packs/securite-et-audit.md` | `references/code/security-and-hardening/guide.md` |
| **Architecture, Backend, SQL, Mobile & Blood** | `references/packs/architecture-et-backend.md` | `references/modules/blood-lang/guide.md` |
| **IA, Agents (Decepticon/Paperclip), RAG, MCP & Browser** | `references/packs/ia-agents-et-prompts.md` | `references/modules/agent-browser/guide.md` |

## Outils, Annuaire & Licences
- **Recherche instantanée** : `node scripts/find-guide.mjs "<sujet>"` · **Audit d'intégrité** : `node scripts/health-check.mjs`
- **Index complet** : `references/INDEX.md` · **Carte machine** : `llms.txt` · **Prérequis** : `PREREQUIS.md` · **Licences** : `licenses/SOURCES.md`

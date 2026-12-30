# Agent Browser — Automatisation & Vérification Navigateur pour Agents

> **Source officielle** : `vercel-labs/agent-browser` (Licence Apache-2.0 — voir `licenses/agent-browser-LICENSE.txt`).  
> **Référence complète** : `references/modules/agent-browser/SKILL.md`.

## Quand l'utiliser
- Ouvrir un navigateur headless/réel, inspecter une page, remplir des formulaires, tester un parcours utilisateur E2E, capturer des screenshots desktop/mobile et vérifier l'absence d'erreurs console ou réseau.

## Workflow rapide (voir `SKILL.md`)
1. `agent-browser open <url>` — ouvrir la page cible.
2. `agent-browser snapshot -i` — obtenir l'arbre d'accessibilité avec références `@e1`, `@e2`...
3. `agent-browser fill @e1 "..."` / `agent-browser click @e2` — interagir de manière déterministe.
4. `agent-browser screenshot` + `agent-browser console` — vérifier le rendu réel et la console avant livraison.

## Installation optionnelle (si non installé)
Voir `PREREQUIS.md` — `npx skills add vercel-labs/agent-browser --skill agent-browser` (uniquement à la demande explicite de l'utilisateur).

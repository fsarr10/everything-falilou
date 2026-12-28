# CHANGELOG — Dédoublonnage & Harmonisation (`everything-falilou-v3`)

## 1. Centralisation des règles transverses
- **Créé** : `references/REGLES.md` — regroupe les règles communes (priorités projet/`AGENTS.md`, sécurité/zéro secret/validation Zod/authN-authZ, accessibilité WCAG 2.2 AA & `prefers-reduced-motion`, vérification `lint`/`typecheck`/`test`/`build` avant livraison, conventions Git).
- **Raison** : éliminer les répétitions sur 12 à 37 fichiers et garantir qu'aucune règle de sécurité ou d'accessibilité ne diverge.

## 2. Fusions & Arbitrages (hiérarchie : a. projet/utilisateur > b. sécurité/a11y > c. doc officielle > d. précision vérifiable)
- **`references/animation/optimize-web-animations/guide.md`** :
  - *Action* : suppression de la répétition sur `transform`/`opacity` et `prefers-reduced-motion`, remplacée par un renvoi vers `references/animation/gsap-performance/guide.md` et `references/REGLES.md`. Conservé uniquement les durées UI spécifiques (`120–200ms`, `220–350ms`, max `500ms`) et l'interruption.
  - *Raison* : une seule source pour la performance GPU (`gsap-performance/guide.md`), pas de perte d'info UI.
- **`references/animation/build-threejs-scroll-worlds/guide.md` vs `references/modules/threejs-scroll-worlds/guide.md` vs `gsap-scrolltrigger/guide.md`** :
  - *Action* : `references/modules/threejs-scroll-worlds/guide.md` désigné comme source unique pour les mondes WebGL au scroll (`scroll-conductor.js` inclus). Ajout d'un arbitrage contextuel explicite : **`gsap-scrolltrigger`** pour DOM/CSS/timelines GSAP ; **`scroll-conductor.js`** pour un canvas WebGL/Three.js sans dépendance GSAP.
  - *Raison* : critère (c) & (d) — les deux approches répondent à des contextes techniques distincts.
- **`references/packs/qualite-tests-et-devops.md`** :
  - *Action* : suppression des modules `code-reviewer`, `tdd-workflow`, `deploy-checklist` du pack, avec renvoi explicite vers leurs guides uniques (`references/code/tdd/guide.md`, `references/code/code-review-and-quality/guide.md`, `references/code/shipping-and-launch/guide.md`).
  - *Raison* : supprimer les doublons tout en conservant `product-manager`, `qa-engineer`, `devops-engineer`, `cicd-playbook`, `rollback-plan`, `docs-writer`, `ship`.
- **`references/modules/ecc-workflow/guide.md`** :
  - *Action* : suppression de la répétition des règles sécurité/Git/vérification, remplacée par un renvoi vers `references/REGLES.md`. Conservé uniquement la boucle d'exécution spécifique aux agents IA.
- **`SKILL.md` (`## Routage rapide`)** :
  - *Action* : chaque besoin pointe désormais vers un seul guide principal (limite stricte de 3 fichiers ouverts à la fois).

## v4 — Corrections
- Split text : plus d'`innerHTML` (faille d'injection), balises internes conservées.
- Splash : disparaît même sans JavaScript ; `sessionStorage` protégé.
- Bouton magnétique : utilise `translate`, l'effet d'appui fonctionne.
- Three.js : un seul guide (`references/modules/threejs-scroll-worlds/guide.md`).
- `impeccable` : module séparé avec ses fichiers `reference/`, sans programme.
- Renvois cassés corrigés ou marqués « non inclus » ; `__pycache__` supprimés ; licences ajoutées.

## v5
- `impeccable` : fichiers `reference/degraded/` ajoutés.
- Split text : la ponctuation reste collée au mot après une balise.
- Origines et licences retrouvées ajoutées.

## v6
- Ajout du module `anti-vibecode`.
- Three.js 0.169.0 embarqué dans `threejs-scene` (hors ligne).

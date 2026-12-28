# Prérequis & Solutions de repli

Ce skill ne télécharge rien automatiquement et n'exécute aucun binaire externe non vérifié.
Les guides Markdown fonctionnent sans aucun outil. Les scripts annexes utilisent uniquement des outils standards si disponibles :

| Outil | Utilisé par | Solution de repli si absent |
|---|---|---|
| **Python 3** (`>= 3.8`, stdlib uniquement) | `references/modules/ui-ux-pro-max/scripts/search.py`, `references/modules/gsap-toolbox/scripts/*.py` | Lire directement les CSV dans `references/modules/ui-ux-pro-max/data/` ou les guides dans `references/animation/`. |
| **Bash** | `references/modules/quality-gate/scripts/quality-gate.sh` | Lancer manuellement `npm run lint && npm run typecheck && npm test && npm run build`. |
| **Node.js / npm** | Projets web & `scroll-conductor.js` (navigateur/JS) | Copier le code directement dans votre projet frontend. |
| **FFmpeg** (optionnel) | Traitement vidéo/audio local (hors scripts du skill) | Utiliser des outils web/montage existants. |

## Connexion nécessaire
- La scène `threejs-scene` embarque Three.js 0.169.0 (MIT) : aucune connexion nécessaire, un serveur local suffit.
- `gitleaks` est facultatif : sans lui, `quality-gate.sh` avertit et n'analyse pas les secrets.

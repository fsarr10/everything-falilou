# Module `quality-gate` (Porte qualité automatisée)

## Script embarqué
- `scripts/quality-gate.sh` : exécute `lint`, `typecheck`, `test`, `build`, `npm audit --audit-level=high` et `gitleaks` (si installé).

## Utilisation dans un projet Node/TypeScript
```bash
bash references/modules/quality-gate/scripts/quality-gate.sh
```

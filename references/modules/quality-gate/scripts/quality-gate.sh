#!/usr/bin/env bash
# Porte qualité : toutes les vérifications automatiques, dans l'ordre. Échoue au premier problème.
set -euo pipefail

step() { printf '\n==> %s\n' "$1"; }

step "Lint";        npm run lint
step "Types";       npm run typecheck
step "Tests";       npm test
step "Build";       npm run build
step "Audit deps";  npm audit --audit-level=high

if command -v gitleaks >/dev/null 2>&1; then
  step "Secrets";   gitleaks detect --no-banner --redact
else
  echo "ATTENTION : gitleaks absent, détection de secrets ignorée." >&2
fi

printf '\nPorte qualité franchie.\n'

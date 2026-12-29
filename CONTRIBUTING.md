# Contribuer à EveryThing Falilou

Merci de contribuer à améliorer ce skill multi-agents ! Pour garder le skill rapide, propre et efficace sur Claude Code, Codex, Antigravity et Cursor, merci de suivre ces règles simples :

## Règles d’architecture
1. **Garder `SKILL.md` léger (< 500 lignes)** : il sert uniquement de table de routage. Tout contenu détaillé va dans `references/<catégorie>/<sujet>/guide.md`.
2. **Un guide = un sujet actionnable** : privilégié les patterns concrets, extraits de code vérifiés et pièges de production réels plutôt que de la théorie vague.
3. **Mettre à jour `references/INDEX.md`** à chaque nouveau guide ajouté.
4. **Zéro secret** : ne jamais commiter de clé API, token ou fichier `.env`.
5. **Crédits & licences** : citer clairement les sources et licences des bibliothèques tierces dans `licenses/`.

## Proposer une modification
```bash
git checkout -b feat/mon-nouveau-guide
# Ajoute ton guide dans references/ et mets à jour references/INDEX.md
git commit -m "feat(creations): add <nom-du-guide>"
git push origin feat/mon-nouveau-guide
```
Puis ouvre une Pull Request décrivant le cas d’usage et le résultat attendu.

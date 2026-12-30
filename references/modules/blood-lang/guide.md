# Langage Blood (`anomalyco/blood` — MIT)

> Source officielle : [`anomalyco/blood`](https://github.com/anomalyco/blood) (`blood-lang.org`, licence MIT, pre-alpha `v0.0.26`).  
> Pour la référence complète officielle (signatures `std`, pièges, CLI et `Already Exists`), lire `references/modules/blood-lang/SKILL.md`.

## Ce qu'est Blood
Langage de programmation généraliste et système compilé en **natif** et **WebAssembly**, pensé pour la vitesse incrémentale et les agents IA :
- **Vérification incrémentale ultra-rapide** : `blood check` (~0,2 s sur des millions de lignes) et `blood test` saute les tests non impactés.
- **Sûreté mémoire sans GC ni lifetimes (`'a`)** : ownership vérifié à la compilation (`mut`, `move`, types `linear`, buffers 24B zero-RC).
- **Services & effets typés (`needs`, `fails`, `provide`)** : les fonctions déclarent explicitement leurs dépendances externes (`std.sys.Fs`, `std.sys.Clock`, etc.) ; les tests les remplacent en 1 ligne via `provide { std.sys.MemFs } { ... }`.
- **Tests avancés intégrés** : tests unitaires, **property-based testing** avec auto-shrinking (`std.Tape`), **model checking** (`verify`) et concurrence structurée (`race`, `fork`, `Tasks.Deterministic`).
- **Batteries incluses** : UI native GPU (`ui`), `ui.web`, HTTP/WS/SSE, SQL (`sql.sqlite`, `sql.pg`), MCP, JSON-RPC, compression, etc.

> **Avertissement Pre-Alpha** : pas de rétrocompatibilité avant `1.0` ; `std.crypto` et TLS ne sont pas encore audités — ne pas utiliser en production critique.

## Syntaxe essentielle (v0.0.26)
- `let i: u64 = 0` (pas de `let mut`), `pub` / `priv`, pas de `;` en fin de ligne.
- `fn f(x: T) -> U needs { std.sys.Fs } fails { std.sys.IoError }` (`needs`/`fails` toujours après `-> U`).
- Erreurs & options : `.Some(x)`, `.None`, `f()?`, `f() ?? defaut`, `if x is .Some(v)`.
- Chaînes : `"Bonjour $name (${u.age + 1})"`, `s.push(t)` (pas de `+` sur `str`).
- Boucles & closures : `for i in 0..n`, `xs.filter { x => x.ok }`.
- Avant d'écrire un helper : toujours vérifier `blood pkg search <mot>` et `blood map --sig 'std.*<mot>*'`.

## Installation & prérequis CPU
```sh
curl -fsSL https://blood-lang.org/install.sh | sh
export PATH="$HOME/.blood/bin:$PATH"

blood new hello && cd hello
blood test
blood run
```
- **Prérequis Linux x86-64** : glibc 2.27+, **Clang 16+**, CPU exposant **AVX/AVX2** (Haswell / Zen ou plus récent).
- **Si `Illegal instruction (exit 132)` sur VM / CPU sans AVX2** : compiler depuis les sources avec `BLOOD_CPU=generic`.

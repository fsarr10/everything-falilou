# Règles Communes Transverses (`references/REGLES.md`)

> Source unique des règles applicables à **tous** les domaines. Les autres guides y renvoient sans les répéter.

## 1. Priorités & Décision
1. Consignes de l'utilisateur et règles du projet (`AGENTS.md`) avant tout guide.
2. Sécurité et accessibilité avant la vitesse d'exécution ou l'esthétique.
3. Documentation officielle actuelle de l'outil avant toute habitude ou popularité.

## 2. Sécurité (par défaut)
- **Zéro secret** dans le code, les commits ou les logs (`.env` + `.env.example`, `.gitignore`).
- **Validation stricte** de toutes les entrées externes côté serveur (Zod ou équivalent).
- **AuthN / AuthZ** vérifiées côté serveur sur chaque route ou action protégée.
- **Requêtes paramétrées** uniquement ; pas d'injection HTML/XSS non sanitisée.
- **Dépendances** : aucun téléchargement/installation automatique sans accord ; `npm audit` propre.

## 3. Accessibilité & Mouvement (WCAG 2.2 AA)
- **Sémantique & clavier** : HTML sémantique (`<button>`, `<a href>`, `<label for>`), navigation `Tab` complète, `:focus-visible` contrasté.
- **Contraste** : ratio >= `4.5:1` (texte courant) et >= `3:1` (grands titres/icônes).
- **Mouvement réduit** : toujours respecter `@media (prefers-reduced-motion: reduce)` (et `gsap.matchMedia()`).

## 4. Loi Zéro-Vibecode & Design UI/UX Autonome (OBLIGATOIRE — toujours active)

> **Déclenchement automatique** : s'applique à **chaque** création ou refonte de site web, boutique e-commerce, portfolio, SaaS ou interface UI — **même si l'utilisateur ne donne aucune consigne de design** (ex. « crée un site e-commerce »). Basée sur les 43 signes de `references/modules/anti-vibecode/references/signs.md` (Melvynx `anti-vibecode`) et les standards UI/UX du skill (`frontend-design`, `ui-ux-pro-max`, `hallmark`, `audit-ai-design-slop`).

### A. Verrouillage Direction Artistique (obligatoire AVANT le code)
Avant d'écrire la moindre page ou composant UI, choisir et annoncer en 1 ligne une direction **humaine, crédible et adaptée au métier** :
1. **Palette signature (hors clichés IA)** : jamais de dégradé violet/indigo sur fond noir (`from-purple`, `bg-indigo-500/600`, `#6366f1`, `#7c3aed`), jamais de néon cyan/lime/magenta sur dark, jamais de blanc plat `#FFFFFF` uniforme partout. Utiliser une vraie surface teintée/éditoriale, une couleur de marque intentionnelle, des bordures neutres (`1px`, sans glow `shadow-[0_0_...]`) et au moins une section qui casse le rythme.
2. **Typographie de marque (hors défauts IA)** : **INTERDIT** d'utiliser `Inter`, `Geist`, `Space Grotesk`, `Instrument Serif italic` au milieu d'un titre, ou des titres en dégradé (`bg-clip-text text-transparent`). Choisir un duo typographique adapté au secteur (ex. éditorial/luxe, mode/e-commerce, tech/studio, alimentaire).
3. **Architecture & Layout sur-mesure (hors moule IA)** : **INTERDIT** de produire le schéma « hero centré + 2 boutons + 3 cartes d'icônes côte à côte + bento grid générique + blobs floutés (`blur-3xl`) + grille de points (`bg-dot`) + glassmorphisme partout (`backdrop-blur`) ». Aligner le hero avec un vrai visuel produit/catalogue/démo dès le premier écran, une action principale claire, une échelle d'espacements unique (4/8px), une échelle de `border-radius` cohérente et des cartes plates (ombre réservée aux éléments flottants : modales, menus).

### B. Interdictions strictes (Signes #17 à #36)
- **Icônes & symboles** : zéro icône `Sparkles` / `✨` pour signifier « IA », zéro emoji dans `h1`–`h3`, zéro liste avec coche verte (`CheckCircle text-green-*`) à chaque ligne, pas d'icône Lucide générique sur chaque bloc (privilégier de vrais visuels produit ou une iconographie cohérente).
- **Motion & micro-interactions** : contenu visible dès le chargement (pas de `whileInView`/`data-aos` systématique), pas de compteurs animés factices (`10,000+`), pas de `hover:scale` / `transition-all` sur tout. Durées UI courtes (`150–250ms`), propriétés GPU (`transform`/`opacity`), respect de `prefers-reduced-motion`.
- **Copywriting & crédibilité** : zéro mots-valises IA (*booster, révolutionner, propulser, sans effort, seamless, unleash*), zéro structure *« Ce n'est pas X, c'est Y »*, zéro abus de tirets cadratins (`—`), zéro badge « Nouveau » factice au-dessus du `h1`, zéro faux témoignages (`John Doe`, avatars `pravatar`/`randomuser`), zéro grille 3 tarifs avec « Le plus populaire » inventé, zéro toggle soleil/lune non demandé. Si une donnée réelle n'existe pas encore, retirer le bloc plutôt que l'inventer.

### C. Finitions « Produit Réel » obligatoires (Signes #37 à #43)
Aucun site n'est livrable sans :
- Un `<title>` unique et descriptif par page (jamais `Create Next App` / `Vite + React`).
- Un vrai `favicon` + `apple-touch-icon` de la marque (jamais `next.svg` / `vite.svg` / `vercel.svg`).
- Des métadonnées Open Graph (`og:title`, `og:description`, `og:image`).
- Des liens 100 % fonctionnels dans le header et le footer (zéro `href="#"` ou `href=""`).
- Des pages légales (`mentions-legales` et `confidentialite` avec champs `TODO` à compléter par le propriétaire, jamais de faux SIRET/adresse).
- Des images optimisées et un chargement rapide (pas de médias non compressés de plusieurs Mo).

### D. Porte de sortie Anti-Vibecode (AVANT de déclarer terminé)
1. Exécuter le scanner intégré : `node <skill>/references/modules/anti-vibecode/scripts/scan.mjs <projet>`.
2. Corriger chaque signe détecté + vérifier visuellement desktop & mobile (signes visuels `#02, #08, #09, #16, #34, #43`) jusqu'à atteindre **0/43 signes vibecodés** (hors choix explicitement demandé par l'utilisateur).

## 5. Qualité & Vérification avant livraison
- Code strict (`strict: true`, pas de `any` injustifié), fonctions courtes, zéro duplication.
- **Vérification réelle** après la dernière modification : `lint`, `typecheck`, `test`, `build`, scan anti-vibecode (`0/43`) et rendu desktop/mobile. Ne jamais déclarer « terminé » sans preuve d'exécution.
- **Git** : branches courtes (`feat/`, `fix/`, `chore/`), Conventional Commits, relecture `git diff` avant commit, jamais de `force-push` sur `main`/`master`.
- **Catalogue visuel** : dès qu'un nouvel élément visuel, animation, composant ou bibliothèque UI est ajouté au skill, mettre systématiquement à jour `/home/falilou/Bureau/everything-falilou-catalogue.html` avec un aperçu interactif et son bouton « Copier pour mon agent ».

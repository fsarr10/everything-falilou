# Template Editorial Clair « Heyo.is » (Portfolio & Agence) + CV PDF A4

Direction artistique lumineuse, vive et ultra-lisible inspirée de `heyo.is`, idéale pour un portfolio étudiant/professionnel, un studio ou une agence créative.

## 1. Palette & Typographie
- **Fond principal** : blanc pur (`#FFFFFF`), encre carbone (`#0A0A0A`), neutres doux (`#525252`, `#8A8A8A`, `#F4F4F2`, `#F7F7F5`).
- **Accent signature unique** : jaune vif (`#FFE600`, hover `#F5DC00`) utilisé pour :
  - le **soulignement épais** (`height: 7px`) sous le mot-clé final du H1,
  - les **boutons CTA rectangulaires arrondis** (`border-radius: 12px`, texte `#0A0A0A`),
  - les **badges actifs** et la barre d'accent du CV PDF.
- **Bloc de contraste** : panneau noir arrondi (`#0D0D0C`, `border-radius: 28px`) et footer noir avec marquee géant gris foncé en pied de page.
- **Police** : `DM Sans` (ou `Plus Jakarta Sans`), corps généreux (`17.5px`), titres `font-weight: 600` à tracking serré (`-0.035em`).

## 2. Anatomie de la Page (7 blocs)
1. **Header sticky épuré** : nom complet simple à gauche (sans logo icône obligatoire), navigation centrée, bouton jaune `#FFE600` à droite.
2. **Hero 12 colonnes (`5fr / 7fr`)** :
   - Gauche : H1 3 lignes avec soulignement `#FFE600`, paragraphe court, 2 boutons (`#FFE600` + blanc bordé `CV PDF ↓`).
   - Droite : **collage asymétrique 3 rangées arrondies (`border-radius: 28px`)** : `8+4`, `4+8`, `8+4` mêlant tuiles crème (`#F5F3EE`), noir (`#0D0D0C`), lavande (`#ECEEFF`), sable (`#F4E6E0`), menthe (`#E7F0EC`) et ciel (`#E8EEFF`).
3. **Strip gris défilant** (`#A3A3A3` avec masque dégradé sur les bords) listant institutions, clients ou outils.
4. **Grille 2 colonnes « Travaux & Expériences »** : grandes cartes visuelles (`aspect-ratio: 16/10.6`, `border-radius: 28px`) contenant de vrais mini-mockups UI, suivies du titre à gauche et de tags gris uppercase (`#F4F4F2`) à droite + modale détaillée au clic.
5. **Panneau noir arrondi (`#0D0D0C`)** : accordéon `+` pleine largeur (rotation `45deg` en `#FFE600` à l'ouverture) pour les compétences / services.
6. **Cartes Parcours / Témoignages** : grille 4 colonnes sur fond `#F7F7F5` (`border-radius: 24px`) + bannière CTA claire 2 colonnes.
7. **Footer noir 4 colonnes + Marquee géant** (`clamp(4.5rem, 12vw, 9.5rem)`, opacité `0.14`) en bas de page.

## 3. CV PDF A4 1 Page Téléchargeable Directement
- Générer un vrai fichier `CV-<Nom>.pdf` en **1 page A4 exacte** (`210mm × 297mm`, `overflow: hidden`) via Chromium headless (`page.pdf({ format: 'A4', printBackground: true, margin: { top: '0', right: '0', bottom: '0', left: '0' }, pageRanges: '1' })`) en reprenant les mêmes couleurs (`#0D0D0C` + `#FFE600` + `#F6F6F3`).
- Brancher les boutons en téléchargement direct : `<a href="./CV-Nom.pdf" download="CV-Nom.pdf">CV PDF ↓</a>` (toujours vérifier visuellement la page 1 en PNG pour garantir zéro coupure en bas).

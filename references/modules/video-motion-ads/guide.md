# Module `video-motion-ads` — Montage vidéo, Motion Design & Publicité

> Règles transverses : voir `references/REGLES.md`. Outils optionnels (`ffmpeg`, Node/Remotion) : voir `PREREQUIS.md`.
> Veille TikTok associée : `references/tiktok/motion-3d-and-video.md`.

## 1. Architecture d'une publicité / vidéo courte (15–45s)
1. **Hook (0–3s)** : accroche visuelle forte + titre court (max 6 mots) + bruitage d'impact (whoosh/pop).
2. **Problème (3–8s)** : montrer la friction concrète en 1 plan clair.
3. **Démo produit / Motion (8–22s)** : changement visuel ou zoom toutes les `1.5–2.5s`, texte cinétique synchronisé sur la voix, sous-titres dynamiques.
4. **Preuve (22–30s)** : résultat mesurable, avant/après ou démo réelle.
5. **CTA (30–35s)** : une seule action claire + lien/logo.

### Formats & Safe Zones
- **TikTok / Reels / Shorts** : `1080×1920` (9:16), 30fps. Garder le texte principal dans la zone sûre (haut > `150px`, bas > `320px`, droite > `120px`).
- **YouTube / Landing** : `1920×1080` (16:9), 30fps ou 60fps.

## 2. Pipeline de production IA & Code
1. **Plan & Storyboard** : valider le script scène par scène (durée, texte à l'écran, SFX, voix) avant de coder.
2. **Audio & SFX** :
   - Effets sonores libres via **Openverse API** (`https://api.openverse.org/v1/audio/?q=whoosh`) ou pack local.
   - Voix off (`ElevenLabs` ou enregistrement micro) + musique de fond avec **ducking** (`-18 dB` sous la voix).
3. **Rendu Motion Design en code** :
   - **Remotion** (React/TypeScript → `.mp4`) pour titres cinétiques, transitions, UI animées et pubs reproductibles.
   - **3D produit** : `Three.js` (`references/modules/threejs-scene/`) ou **Blender MCP** + boucle critique (`dream-loop`).
4. **Post-prod & contrôle** : script embarqué `scripts/video-ops.sh` (`ffmpeg`) + extraction d'images clés pour contrôler visuellement chaque transition (principe `reanimate`).

## 3. Template Remotion prêt à copier (`AdComposition.tsx`, 1080×1920)
```tsx
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const AdComposition: React.FC<{ hook: string; cta: string }> = ({ hook, cta }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const opacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#141414', color: '#fff6ec', fontFamily: 'sans-serif' }}>
      <Sequence from={0} durationInFrames={90}>
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: 80 }}>
          <h1 style={{ fontSize: 88, textAlign: 'center', transform: `scale(${pop})`, opacity }}>
            {hook}
          </h1>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={90} durationInFrames={90}>
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: '#e8622c', padding: 80 }}>
          <div style={{ fontSize: 64, fontWeight: 800, background: '#ffc23d', color: '#141414', padding: '24px 48px', borderRadius: 24 }}>
            {cta}
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
```

## 4. Script FFmpeg embarqué (`scripts/video-ops.sh`)
```bash
bash references/modules/video-motion-ads/scripts/video-ops.sh crop-9-16 input.mp4 out_vertical.mp4
bash references/modules/video-motion-ads/scripts/video-ops.sh burn-subs out_vertical.mp4 subs.srt out_subs.mp4
bash references/modules/video-motion-ads/scripts/video-ops.sh mix-ducking video.mp4 voice.mp3 music.mp3 out_mix.mp4
bash references/modules/video-motion-ads/scripts/video-ops.sh frames out_mix.mp4 preview_frames/
```


---

## Pipeline Documentaire Narré Autonome (style LEMMINO / Cinematic Skill — MIT)

Pour produire un documentaire vidéo complet (90 s à 5 min+) **sans caméra, sans monteur et sans vidéo générée par IA** (rendu reproductible en code, ~6 min de rendu pour 1 min 30) :

### Les 3 portes de validation obligatoires (ne jamais enchaîner à l'aveugle)
1. **Porte 1 — Recherche, Script & Tableau des scènes** : sourcer les faits, rédiger le script minuté et valider le découpage scène par scène (durée, texte voix off, archive associée, visuel/chiffre clé).
2. **Porte 2 — Direction visuelle (*Look*)** : valider la palette, la typographie, le grain film, le style des cartes/tampons/compteurs et les transitions avant le rendu.
3. **Porte 3 — Brouillon 30 secondes** : rendre un aperçu court pour valider le rythme, la synchronisation voix/visuels et le mixage audio avant de lancer le film complet.

### Règles de production & droits d'auteur
- **Vraies archives libres de droits uniquement** : sourcer les photos sur **Wikimedia Commons** (Domaine Public / CC0 / CC-BY) et consigner automatiquement chaque URL, auteur et licence dans un fichier `CREDITS.md`.
- **Animation par code (Remotion / Canvas / FFmpeg)** : enchaîner les photos d'archives par un mouvement de caméra continu (Ken Burns fluide, panoramique, zoom 3D) plutôt que des coupes sèches.
- **Synchronisation exacte sur la voix off** : faire apparaître cartes géographiques, tampons de dates, citations et compteurs de chiffres au timestamp précis où la narration les mentionne.
- **Habillage sonore & sous-titres** : voix off (synthèse locale gratuite ou voix enregistrée/clonée autorisée) + effets sonores subtils (*whoosh*, clic archive, papier) + musique d'ambiance duckée (`-18 dB` sous la voix) + sous-titres synchronisés.
- **Qualité éditoriale (YouTube)** : apporter un vrai angle de recherche et une narration travaillée (éviter les vidéos génériques produites à la chaîne).

---

## Écosystème Code-Video & Animation 2026 (Veille TikTok)
- **HyperFrames** (`heygen-com/hyperframes`, Apache-2.0 — voir `licenses/hyperframes-LICENSE.txt`) : éditeur/moteur vidéo IA pilotable en code pour créer, monter et refaire des vidéos à partir de prompts ou de rushs.
- **Lemo-Opuscar** : 66 styles de films animés 100 % en code (Three.js / JS : *Spy titles*, *Glass product*, *Brick toy*, *Pixel RPG*) sans générateur vidéo payant.
- **Shorts Studio** : pipeline local **Remotion + Three.js** pour générer des courts-métrages/dessins animés 3D verticaux avec voix off et sous-titres synchronisés.
- **Keyframes** (`getkeyframes.com`) : montage rapide et habillage dynamique orienté Reels/TikTok tech.

---

## 3 Architectures de Pub App Mobile (Références Studio Validées — Zéro Rendu IA)

Bannir absolument le gabarit « 1 téléphone centré + titre en haut + pilule en bas » répété sur chaque plan. Choisir l'une de ces **3 mises en scène agence** :

1. **Architecture « CashPilot / Apple Studio » (Lancement Premium)** — réf. `@promotion.designer` :
   - Alterner **fond blanc pur `#FFFFFF`** et **fond couleur profonde** (jamais un seul fond sombre plat).
   - **Composition asymétrique 2 zones** : téléphone incliné à droite / texte net à gauche, puis bascule inverse.
   - **3 cartes UI flottantes en 3D côte à côte** avec profondeur de champ (flou sur les côtés, net au centre).
   - **Plan signature : 2 smartphones 3D qui se croisent en diagonale** sur fond blanc pur.
   - **End-card épurée sur fond blanc** : icône officielle de l'app (carré arrondi + ombre douce) + badges noirs `Download on the App Store` & `GET IT ON Google Play`.

2. **Architecture « InDrive 2.0 / Dark Cinema » (Conversion Ultra-Stylée, 15s)** — réf. `@younes.xm4ooo` :
   - Fond noir profond (`#050907`) avec 2 halos organiques doux dans les coins opposés.
   - **Hook par notification iOS live** en haut de l'écran verrouillé (badge `LIVE` + avatars + message concret) suivi d'un zoom caméra.
   - **Micro-UI flottante en gros plan** avec **profondeur de champ (flou sur les éléments secondaires)** + zoom macro sur le bouton d'action final.
   - **Typographie cinétique minimaliste** centrée sur fond noir : 1 ligne courte avec **1 seul mot surligné** dans la couleur d'accent.
   - **End-card sombre** : icône + nom de l'app + stores.

3. **Architecture « KamiTolong / Clean Tutorial » (Démo & Visite Guidée des Menus)** — réf. `@kamitolong` :
   - Fond **blanc pur `#FFFFFF`** avec halos pastel/marque très doux dans les coins.
   - **Icône d'app dans une tuile blanche arrondie** en ouverture.
   - **Téléphone 3D qui pivote** en alternant gauche/droite avec le texte explicatif court.
   - **Focus écran + Callouts fléchés propres** (`< Nom de l'action`) pointant directement les vrais boutons de l'interface.
   - **End-card claire** : logo + badges Google Play & App Store.

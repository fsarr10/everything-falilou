# Créations Falilou — SaaS, Dashboards Data-Viz, Formulaires & Conversion Pro

> Règles transverses (WCAG 2.2 AA, `prefers-reduced-motion`, validation aux frontières) : voir `references/REGLES.md`.

## 1. Choix de la bibliothèque Data-Viz / Dashboard (Open-Source)
| Besoin | Outil recommandé | Pourquoi |
|---|---|---|
| Dashboards SaaS React / Tailwind standard | **Recharts** (`shadcn/ui` charts, MIT) | Composants JSX déclaratifs SVG, intégration directe aux tokens Tailwind. |
| Blocs KPI + tableaux de bord rapides | **Tremor** (MIT, 100 % open-source) | Cartes métriques, barres de progression, badges delta et grilles prêts à l'emploi. |
| Gros volumes (> 10 000 points), temps réel, Sankey, cartes | **Apache ECharts** (Apache 2.0) | Rendu Canvas ultra-rapide avec zoom, brush et tooltips fluides. |
| Visualisations propriétaires sur-mesure | **Visx** (Airbnb, MIT) | Mathématiques D3 encapsulées en primitives React légères. |

## 2. Patterns Onboarding & Conversion (Modèle Linear / Vercel / Stripe)
- **Value First, Signup Second** : laisser l'utilisateur tester un aperçu ou un bac à sable avant d'exiger la création de compte.
- **Intent-Based Routing** : 1 à 2 questions légères (« Solo / Équipe / Agence ») pour pré-remplir le workspace et supprimer l'angoisse de la page blanche.
- **Progressive Disclosure** : ne montrer les réglages avancés qu'à la demande.
- **Pricing Anchor Tier** : mettre en valeur l'offre recommandée (bordure accentuée + badge discret + toggle Mensuel/Annuel animé affichant le montant annuel transparent).

## 3. Formulaires & Checkout Haute Confiance (Modèle Stripe Elements)
- **Détection de marque carte & formatage 4×4** : formater `0000 0000 0000 0000` sans déplacer le curseur et basculer l'icône (Visa / Mastercard / Amex).
- **Validation positive inline** : ne jamais afficher d'erreur rouge pendant la saisie ; valider au `blur` et confirmer les champs valides par une coche verte discrète.
- **Champs groupés unifiés** : regrouper Numéro + Expiration + CVC dans un cadre unique avec anneau de focus net.
- **Transition « Processing »** : au clic sur Payer/Valider, désactiver le bouton, afficher un spinner + message rassurant (« Sécurisation… ») puis passer à l'écran succès sans rechargement brutal.

## 4. Navigation Polymorphe & Thèmes Adaptatifs (« The Adaptation Method »)
- **Shell SaaS adaptatif (3 modes sans rechargement)** : permettre de basculer fluidement entre **Rail d'icônes compact**, **Sidebar complète groupée** (`OVERVIEW` / `CRM` / `SYSTEM` + badges compteurs + sélecteur de workspace) et **Dock flottant en bas** (`floating dock`) pour libérer 100 % de la largeur aux graphiques et pipelines.
- **Thèmes instantanés par CSS tokens** : switcher en un clic entre palettes de marque cohérentes (ex. *Sapphire* bleu nuit, *Amethyst* violet sombre, *Diamond* minimaliste clair) qui re-thématisent automatiquement la navigation, le funnel/pipeline, la jauge d'objectif mensuel et le calendrier.
- **Barre prompt IA contextuelle intégrée** : placer un champ *« Ask the AI »* accompagné de 2–3 chips d'actions rapides directement au-dessus des KPIs opérationnels.

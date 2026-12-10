# thehotel-framer-clone · Notes de clônage fidèle (1:1) & Suite Palmera

## Source d'origine
- URL clonée : https://thehotel.framer.website/
- Auteur / Template : Damir Cosic — "The Hotel" (Framer Template)
- Licence : Template Framer de démonstration. Usage local d'étude et de prévisualisation ; avant toute publication sur un domaine tiers, remplacer les textes, la marque et les visuels ou obtenir les droits nécessaires.

## Architecture technique
- **Mode** : Clone fidèle 1:1 (miroir statique complet des 18 routes Framer + runtime ES `.mjs` React/Framer Motion/Lenis + 12 fichiers binaires CMS `.framercms` + polices `.woff2` + photographies d'origine)
- **Répertoire web racine** : [`site/`](file:///C:/Users/User/.gemini/antigravity/scratch/thehotel-framer-clone/site)
- **Palette & Typographie (DA Palmera)** : Radix Colors (`Sand` #fdfdfc/#f9f9f8/#f1f0ef/#dad9d6, `Jade` #29a383/#208368/#1d3b31, `Bronze` #a18072/#7d5e54) + polices Fontshare auto-hébergées `Zodiak` & `General Sans` (`site/framer/assets/palmera/`) dans [`site/framer/palmera-theme.css`](file:///C:/Users/User/.gemini/antigravity/scratch/thehotel-framer-clone/site/framer/palmera-theme.css)
- **Serveur local dédié** : [`server.mjs`](file:///C:/Users/User/.gemini/antigravity/scratch/thehotel-framer-clone/server.mjs) (`http://localhost:4173/` — résolution sans `.html`, MIME `.mjs`/`.woff2`/`.framercms`, requêtes `?range=start-end,...`)

## Les 6 lots de remplacement de composants (`site/framer/palmera-components.js`)
Implémentés dans [`site/framer/palmera-components.js`](file:///C:/Users/User/.gemini/antigravity/scratch/thehotel-framer-clone/site/framer/palmera-components.js) (multi-sources : `dqnamo.com/kitchen`, `motion-primitives`, Framer Marketplace Components) avec nettoyage SPA (`data-palmera-route` + `history.pushState`/`replaceState`/`popstate`) :
1. **`/rooms`** : **Category Filter Grid** (`#palmera-rooms-toolbar` — onglets `All Rooms (6)`, `Standard (2)`, `Deluxe (1)`, `Suite (2)`, `Villa (1)` + tri prix par CSS `order`) + bouton **Quick View** ouvrant **Morphing Dialog** (`#palmera-morph-dialog`, touche `Esc`).
2. **`/gallery`** : **Gallery Lightbox Pro** (`#palmera-lightbox`, 6 photos cliquables, raccourcis `←` / `→` / `Esc`, compteur `tabular-nums`) + **Infinite Slider** (`#palmera-gallery-slider`, ruban continu).
3. **`/` (Hero & Avis)** : **Availability Badge** (`#palmera-avail-badge`, pastille pulsée *Available · Direct Booking Open*) + **02 Reviews Pro** (`#palmera-reviews-pro`, note globale `4.9 / 5` et barres de répartition `5★ 92%` / `4★ 8%`).
4. **`/` & `/about`** : **Animated Signature** (`#palmera-signature-wrap`, tracé SVG sous les CTAs Hero/Story) + **Image Comparison** (`#palmera-compare-section`, comparateur glissable + clavier `←` / `→` sur `/about`).
5. **`/services` & `/rooms/*`** : **3D Accordion FAQ** (`#palmera-faq-section`, 4 questions `aria-expanded`) + **Iridescent Foil** (`.palmera-foil` réactif au pointeur sur *Penthouse Suite* & *Garden Villa*).
6. **`/contact` & Navigation globale** : **Hold to Confirm** (`#palmera-hold-btn`, maintien 900 ms déterministe) + **Receipt Printer** (`.palmera-receipt`, reçu horodaté local) + **Floating Dock** (`#palmera-dock`, 6 icônes SVG trait `1.6`, zéro emoji, routage SPA).

*(Plus socle initial conservé : `Tactile Button`, `ScrollProgress`, `Magnetic`, `Tilt`, `Cursor`, `Spotlight`, `BorderTrail`, `AnimatedNumber`, `TextEffect`, `TextScramble`, `TextShimmer`, `Stamp`.)*

## Lancer en local
Depuis `C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone` :
```powershell
node server.mjs
```
Puis ouvrir `http://localhost:4173/`.

## Déploiement (décision P3, 2026-12-10)
- **Runtime de référence : `server.mjs` (Node, port `4173`/`PORT`).** Le zip `site-fr-valide.zip` contient le dossier `site/` + `server.mjs` à sa racine + un `LISEZ-MOI-DEPLOIEMENT.md` : dézipper, puis `node server.mjs` depuis le dossier dézippé.
- Raison : les variantes d'images `site/framer/images/opt/` et leur version WebP ne sont servies que par ce serveur (résolution des requêtes Framer `?scale-down-to=`/`?width=` et négociation `Accept: image/webp`). Sur un hébergement statique pur, dézipper uniquement le contenu du dossier `site/` : le site fonctionne, mais les images retombent sur les fichiers originaux (aucun lien cassé, aucun gain de bande passante).
- `site/_review/` est un dossier de travail dev : exclu du zip et bloqué par le serveur (404). Ne pas le republier.
- Après tout ré-export Framer vers `site/`, rejouer la post-édition documentée dans `post-export/README-POST-EXPORT.md` (titres/`alt`/fetchpriority/variantes/minification), faute de quoi les correctifs P1/P2 des HTML régénérés sont écrasés.

## Point connu — erreur React #405 à l’hydratation (investigué 2026-12-10)
- Constat : `Minified React error #405` (mismatch hydratation SSR HTML ↔ rendu client) sur `/` et `/rooms`, **avec et sans** `palmera-components.min.js` (expérience désactivation du script). Le script Palmera n’est donc pas la cause ; le mismatch est préexistant dans le couple HTML/bundles du miroir Framer.
- Impact : le site fonctionne (React régénère l’arbre côté client), mais le bénéfice SSR est réduit.
- Correctif propre (hors P3) : régénérer le miroir/export avec des données CMS cohérentes entre HTML SSR et bundles (pipeline `apply-palmera-content.mjs`), puis rejouer `post-export/`. Aucun contournement par délai de chargement Palmera ne corrige ce mismatch.

## Vérifications
- **Suite interactive Chromium (`test-6-replacements.mjs`)** : `0` erreur console, `0` erreur JS page, `0` débordement horizontal (`1440×900` & `390×844` sur `/`, `/rooms`, `/gallery`, `/about`, `/services`, `/contact`). Tous les composants interactifs vérifiés (`Morphing Dialog` avec photo 512px & tarif `$120 / night`, filtre `Suite -> 2` cartes, tri prix, Lightbox `1/6 -> 2/6 -> Esc`, Comparison `50% -> 60%`, FAQ accordéon `false -> true`, Hold to Confirm -> `Inquiry Receipt`, Dock SPA).
- **`/web-clone` (`audit-clone.mjs --strict`)** : code `0`, `0` défaut de fidélité (polices, images, couleurs), `0` script de tracking dans [`CLONE_AUDIT.md`](file:///C:/Users/User/.gemini/antigravity/scratch/thehotel-framer-clone/CLONE_AUDIT.md).
- **`/web-dna-page` (`benchmark-page.mjs`)** : captures `ref-desktop.png`, `target-desktop.png`, `target-mobile.png` inspectées visuellement (`automatedMaxScore: 77/100` — les -23 pts viennent de règles génériques Split-Studio `emptyVoidRatio` / `missing-selection-handles` liées aux grands visuels plein écran du template hôtelier d'origine ; tous les critères Anti-Slop d'interaction passent : zéro emoji UI, `tabular-nums`, cibles `>= 36–44 px`, raccourcis clavier).

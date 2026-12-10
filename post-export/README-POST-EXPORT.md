# Post-export Framer → site applicable (P1/P2/P3)

Un ré-export Framer vers `site/` écrase les correctifs appliqués dans les HTML et les bundles
(titres, `alt`, `fetchpriority`, image sociale, références minifiées, variantes `opt/`).
Après chaque ré-export, rejouer dans l’ordre :

## 1. Restaurer la couche custom Palmera

Copier les sources canoniques dans le webroot (les `.min` sont régénérés à l’étape 4) :

```
post-export/palmera-sources/palmera-components.js -> site/framer/palmera-components.js
post-export/palmera-sources/palmera-theme.css     -> site/framer/palmera-theme.css
```

Vérifier dans les HTML régénérés que les références `/framer/palmera-theme.css` et
`/framer/palmera-components.js` sont présentes (sinon, les réinjecter dans `<head>`/avant `</body>`).

## 2. P1 images (variantes, `fetchpriority`, image sociale)

```
python post-export/apply-p1-images.py
python post-export/prune-opt-variants.py
```

Le premier script sauvegarde les pages dans le dossier temporaire Kilo, génère les variantes
`site/framer/images/opt/`, pose `fetchpriority="high"` sur la 1re image JPG de chaque page,
remplace l’image sociale PNG par un JPG 1200×630 et déplace les PNG devenus orphelins en sauvegarde.
Le second supprime les variantes plus larges que les fichiers source réels.

## 3. P2 titres / metas / `alt` / WebP / références minifiées

```
python post-export/apply-p2-titles-alts.py
```

Titres et descriptions uniques par page (18 pages), `alt` FR dans les HTML et les données
des bundles, bascule des références vers `.min.js`/`.min.css`, génération des WebP `opt/webp/`.

## 4. Minification de la couche custom

Depuis la racine du projet (avec `site/` comme ci-dessous) :

```
npx esbuild site/framer/palmera-components.js --minify --outfile=site/framer/palmera-components.min.js
npx esbuild site/framer/palmera-theme.css     --minify --outfile=site/framer/palmera-theme.min.css
```

## 5. Vérification

```
node server.mjs                                   (terminal séparé, port 4173)
node tests/test-palmera-dialogs.mjs               (dialogues natifs <dialog>)
node tests/test-palmera-spa-title.mjs             (titre/description après navigation SPA)
node tests/measure-palmera-cwv.mjs                (FCP/LCP/CLS indicatifs en lab local)
```

Attendu : dialogues 17/17, titre de route correct après clic SPA et retour arrière.
L’erreur React #405 peut toujours apparaître : elle est préexistante au miroir
HTML/bundles (voir `NOTES.md`), Palmera activé ou non — ce n’est pas un échec de cette procédure.

## Notes

- Les scripts utilisent des chemins absolus vers
  `C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone\site` :
  ajuster la constante `SITE` en tête de chaque script si le projet est déplacé.
- Les tests utilisent le loader Playwright du skill `web-clone`
  (`C:\Users\User\.gemini\config\skills\web-clone\scripts\lib\playwright-loader.mjs`).
- Déploiement : voir « Déploiement (décision P3) » dans `../NOTES.md`.
  Le zip livrable est régénéré avec `site/` + `server.mjs`, hors `site/_review/`.

## Ajout 2026-12-10 — corrections d’audit (a11y/SEO/serveur)

Après les étapes 2–4, appliquer aussi les corrections d’audit puis re-minifier (étape 4) :

```
python post-export/apply-audit-fixes.py
```

Ce script ajoute `lang`/`aria-label`/`autocomplete` dans les HTML, insère un JSON-LD
par page (`palmera-jsonld`) et écrit `site/robots.txt`. Les correctifs runtime
(hold clavier + validation du Book Bar, labels des liens icônes, H4→H2 légaux,
`lang="fr"` forcé après hydratation) sont dans `palmera-sources/` (étape 1).
Le serveur (`../server.mjs`) doit être à jour : blocage `/_review/`,
cache immutable des assets hashés et gzip des ressources texte.

Vérification dédiée : `node tests/test-audit-fixes.mjs` (13 contrôles).

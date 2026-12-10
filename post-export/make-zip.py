import zipfile, shutil
from pathlib import Path

ROOT = Path(r"C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone")
SITE = ROOT / "site"
BACKUP = Path(r"C:\Users\User\AppData\Local\Temp\kilo\palmera-backup-2026-12-10")
BACKUP.mkdir(parents=True, exist_ok=True)
old_zip = ROOT / "site-fr-valide.zip"
if old_zip.exists():
    import datetime
    tag = datetime.datetime.fromtimestamp(old_zip.stat().st_mtime).strftime("%Y-%m-%d")
    dest = BACKUP / f"site-fr-valide-{tag}.zip"
    if not dest.exists():
        shutil.copy2(old_zip, dest)
    print("ancien zip sauvegarde ->", dest)

LISEZ = """# Villa la Palmeraie — déploiement

## Lancer (runtime de référence)

1. Dézipper cette archive.
2. Depuis le dossier dézippé (celui qui contient `server.mjs`) :

```
node server.mjs
```

3. Ouvrir http://localhost:4173/ (ou $PORT si défini).

Le serveur sert le dossier `site/` et résout les variantes d'images
`site/framer/images/opt/` (JPG/WebP selon le navigateur).

## Hébergement statique pur (secours)

Servir uniquement le contenu du dossier `site/` à la racine du site.
Tout fonctionne, mais les images retombent sur les fichiers originaux
(pas de variantes redimensionnées ni de WebP négocié).

## Ne pas publier

- `site/_review/` n'est PAS dans cette archive (dossier de travail dev).
- Ne pas ajouter de dossier `_review/` à la racine web en production.
"""

new_zip = BACKUP / "site-fr-valide-new.zip"
count = 0
with zipfile.ZipFile(new_zip, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    z.writestr("LISEZ-MOI-DEPLOIEMENT.md", LISEZ)
    z.write(ROOT / "server.mjs", "server.mjs")
    count += 2
    for f in sorted(SITE.rglob("*")):
        if not f.is_file(): continue
        rel = f.relative_to(SITE)
        if rel.parts and rel.parts[0] == "_review": continue
        z.write(f, "site/" + rel.as_posix())
        count += 1

with zipfile.ZipFile(new_zip) as z:
    names = z.namelist()
    assert not any(n.startswith("site/_review/") for n in names), "_review present !"
    assert "server.mjs" in names and "LISEZ-MOI-DEPLOIEMENT.md" in names
    print(f"nouveau zip: {len(names)} entrees, {new_zip.stat().st_size/1e6:.2f} Mo")
    print("  server.mjs:", "server.mjs" in names, "| _review:", any("_review" in n for n in names))
    print("  opt jpg:", sum(1 for n in names if "/opt/" in n and n.endswith(".jpg")), "| opt webp:", sum(1 for n in names if "/opt/webp/" in n))
    print("  palmera min:", [n for n in names if "palmera" in n and "min" in n])

shutil.copy2(new_zip, old_zip)
print("copie ->", old_zip, f"({old_zip.stat().st_size/1e6:.2f} Mo)")

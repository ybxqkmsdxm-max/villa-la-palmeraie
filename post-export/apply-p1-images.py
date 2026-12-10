import re, shutil
from pathlib import Path
from PIL import Image

SITE = Path(r"C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone\site")
ROOT = SITE.parent
BACKUP = Path(r"C:\Users\User\AppData\Local\Temp\kilo\palmera-backup-2026-12-10\pages-p1")
BACKUP.mkdir(parents=True, exist_ok=True)
TEXT_EXTS = {".html", ".mjs", ".js", ".css"}

def read(p): return p.read_text(encoding="utf-8", errors="ignore")
def write(p, t): p.write_text(t, encoding="utf-8")

pages = sorted(p for p in SITE.rglob("*.html") if "_review" not in p.parts)

# --- 0. sauvegardes des pages + shared-lib ---
def backup(p):
    rel = p.relative_to(SITE)
    d = BACKUP / rel.parent
    d.mkdir(parents=True, exist_ok=True)
    shutil.copy2(p, d / rel.name)

for p in pages: backup(p)
shared = SITE / "framer" / "sites" / "5SxcrzLPxn4jelaxocfOr4" / "shared-lib.DSJ_-B3r.mjs"
if shared.exists(): backup(shared)
print("backup pages + shared-lib ->", BACKUP)

# --- 1. demandes de largeurs (requetes Framer + descripteurs srcset) ---
url_re = re.compile(r"(\/(?:framer\/(?:images|assets)[^\"'\s),\\]*?\.(?:jpg|jpeg|png)))(?:\?([^\"'\s),\\]*))?")
demands = {}  # chemin relatif -> set(largeurs)
def add(rel, w):
    if w and w > 0:
        demands.setdefault(rel, set()).add(int(w))

for f in SITE.rglob("*"):
    if not f.is_file() or f.suffix.lower() not in TEXT_EXTS: continue
    if "_review" in f.parts or "opt" in f.parts: continue
    text = read(f)
    for m in url_re.finditer(text):
        rel = m.group(1).lstrip("/")
        q = (m.group(2) or "").replace("&amp;", "&")
        sm = re.search(r"scale-down-to=(\d+)", q) or re.search(r"(?:^|&)width=(\d+)", q)
        if sm: add(rel, int(sm.group(1)))
    if f.suffix.lower() == ".html":
        for ss in re.findall(r'srcset="([^"]*)"', text, flags=re.S):
            for cand in ss.split(","):
                parts = cand.strip().split()
                if len(parts) >= 2 and parts[1].endswith("w"):
                    src = parts[0].split("?")[0].lstrip("/")
                    if src.startswith("framer/"): add(src, int(parts[1][:-1]))

print(f"sources avec demandes: {len(demands)}")

# --- 2. generation des variantes opt/ ---
generated, total_bytes = 0, 0
for rel, widths in sorted(demands.items()):
    src_path = SITE / rel
    if src_path.suffix.lower() not in (".jpg", ".jpeg", ".png"):
        continue  # SVG : pas de variantes raster
    if not src_path.exists():
        print("MANQUANT:", rel); continue
    opt_dir = src_path.parent / "opt"
    opt_dir.mkdir(parents=True, exist_ok=True)
    with Image.open(src_path) as im:
        orig_w, orig_h = im.size
        for w in sorted(widths):
            target_w = min(w, orig_w)
            target_h = max(1, round(orig_h * target_w / orig_w))
            out = opt_dir / f"{src_path.stem}-{w}{src_path.suffix.lower()}"
            if out.exists() and out.stat().st_size > 0:
                generated += 1; total_bytes += out.stat().st_size; continue
            resized = im.resize((target_w, target_h), Image.LANCZOS) if target_w != orig_w else im.copy()
            if src_path.suffix.lower() in (".jpg", ".jpeg"):
                resized.convert("RGB").save(out, "JPEG", quality=82, optimize=True, progressive=True)
            else:
                resized.save(out, "PNG", optimize=True)
            generated += 1; total_bytes += out.stat().st_size
print(f"variantes opt/: {generated} fichiers, {total_bytes/1e6:.2f} Mo")

# --- 3. fetchpriority=high sur la 1re img JPG de chaque page ---
def attr(tag, name):
    m = re.search(rf'\b{name}="([^"]*)"', tag)
    return m.group(1) if m else ""

modified_pages = []
for p in pages:
    text = read(p)
    tags = list(re.finditer(r"<img\b[^>]*>", text, flags=re.S))
    done = False
    for m in tags:
        tag = m.group(0)
        if ".jpg" not in attr(tag, "src"): continue
        if attr(tag, "fetchpriority") or attr(tag, "loading") == "lazy":
            done = True; break  # 1re JPG deja priorisee ou lazy : on ne touche pas
        new_tag = tag[:-1].rstrip() + ' fetchpriority="high">'
        text = text[:m.start()] + new_tag + text[m.end():]
        write(p, text)
        modified_pages.append(str(p.relative_to(SITE)))
        done = True; break
    _ = done
print("fetchpriority=high ajoute (1re JPG) sur:", modified_pages)

# --- 4. image sociale : PNG assets -> JPG 1200x630, remplacement des references ---
soc_png_path = "/framer/assets/6wzs3ic9FNqRFr10d53wWJYHkxA.png"
soc_png = SITE / soc_png_path.lstrip("/")
soc_jpg_rel = "framer/assets/6wzs3ic9FNqRFr10d53wWJYHkxA.jpg"
soc_jpg = SITE / soc_jpg_rel
with Image.open(soc_png) as im:
    im.convert("RGB").resize((1200, 630), Image.LANCZOS).save(soc_jpg, "JPEG", quality=85, optimize=True, progressive=True)
print(f"image sociale JPG creee: {soc_jpg_rel} ({soc_jpg.stat().st_size/1e6:.2f} Mo, ex-PNG {soc_png.stat().st_size/1e6:.2f} Mo)")

refs_changed = 0
for p in pages:
    text = read(p)
    if soc_png_path in text:
        write(p, text.replace(soc_png_path, "/" + soc_jpg_rel)); refs_changed += 1
if shared.exists():
    text = read(shared)
    if soc_png_path in text:
        write(shared, text.replace(soc_png_path, "/" + soc_jpg_rel)); refs_changed += 1
print("pages/bundle avec reference sociale remplacee:", refs_changed)

# --- 5. PNG sociaux devenus orphelins ? deplacement vers backup (reversible) ---
removed = Path(r"C:\Users\User\AppData\Local\Temp\kilo\palmera-backup-2026-12-10\removed-png")
removed.mkdir(parents=True, exist_ok=True)
for rel in ["framer/assets/6wzs3ic9FNqRFr10d53wWJYHkxA.png", "framer/images/6wzs3ic9FNqRFr10d53wWJYHkxA.png"]:
    needle = "/" + rel
    refs = 0
    for f in SITE.rglob("*"):
        if f.is_file() and f.suffix.lower() in TEXT_EXTS and "_review" not in f.parts:
            refs += read(f).count(needle)
    target = SITE / rel
    if refs == 0 and target.exists():
        dest = removed / rel.replace("/", "__")
        shutil.move(str(target), str(dest))
        print(f"orphelin deplace vers backup: {rel} ({target.stat().st_size if target.exists() else 0} o) -> {dest.name}")
    else:
        print(f"conserve ({refs} references hors _review): {rel}")
print("TERMINE")

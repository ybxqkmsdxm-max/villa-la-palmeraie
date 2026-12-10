from pathlib import Path
from PIL import Image

site = Path(r"C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone\site")
opt = site / "framer" / "images" / "opt"
removed = kept = removed_bytes = kept_bytes = 0
for f in sorted(opt.glob("*")):
    stem = f.name.rsplit("-", 1)[0]
    w = int(f.name.rsplit("-", 1)[1].rsplit(".", 1)[0])
    src = f.parent.parent / (stem + f.suffix.lower())
    if not src.exists():
        print("sans source, supprime:", f.name); f.unlink(); removed += 1; continue
    with Image.open(src) as im:
        orig_w = im.size[0]
    if w > orig_w:
        removed_bytes += f.stat().st_size; f.unlink(); removed += 1
    else:
        kept += 1; kept_bytes += f.stat().st_size
print(f"supprimees (largeur demandee > largeur reelle): {removed} ({removed_bytes/1e6:.2f} Mo)")
print(f"conservees: {kept} ({kept_bytes/1e6:.2f} Mo)")

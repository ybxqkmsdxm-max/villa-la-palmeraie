import re, html, shutil
from pathlib import Path
from PIL import Image

SITE = Path(r"C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone\site")
BACKUP = Path(r"C:\Users\User\AppData\Local\Temp\kilo\palmera-backup-2026-12-10\pages-p2")
BACKUP.mkdir(parents=True, exist_ok=True)
pages = sorted(p for p in SITE.rglob("*.html") if "_review" not in p.parts)

def backup(p):
    rel = p.relative_to(SITE)
    d = BACKUP / rel.parent; d.mkdir(parents=True, exist_ok=True)
    shutil.copy2(p, d / rel.name)
for p in pages: backup(p)
print("backup pages ->", BACKUP)

TITLES = {
"index.html": ("Villa la Palmeraie — Maison d’hôtes face à l’océan à Avépozo, Lomé",
 "Quatre suites autour d’une piscine en mosaïque à Avépozo, Lomé : cuisine maison franco-togolaise, accueil attentif et transfert aéroport offert. Réservation directe."),
"about/index.html": ("Notre maison — Villa la Palmeraie | Avépozo, Lomé",
 "Maison d’hôtes intime à taille humaine à Avépozo : 4 suites, piscine mosaïque et transfert aéroport inclus. Découvrez l’histoire et l’équipe de la Villa la Palmeraie."),
"contact/index.html": ("Réservation et accès — Villa la Palmeraie, Avépozo Lomé",
 "Réservez votre suite à la Villa la Palmeraie : réponse rapide de notre équipe, transfert aéroport offert et accès facile à Avépozo, Lomé. Contactez-nous."),
"dining/index.html": ("Table d’hôtes — Cuisine franco-togolaise en terrasse | Villa la Palmeraie",
 "Une cuisine fraîche et maison, franco-togolaise, servie sur la terrasse haute ou près de la piscine à Avépozo. Découvrez les suggestions de la maison."),
"gallery/index.html": ("Galerie photos — Suites, piscine et jardins | Villa la Palmeraie",
 "Visite en images de la Villa la Palmeraie : suites climatisées, piscine en mosaïque, terrasses et jardins d’Avépozo, à Lomé."),
"services/index.html": ("Services de la villa — Navette, piscine et table d’hôtes | Villa la Palmeraie",
 "Navette aéroport offerte, piscine mosaïque, table d’hôtes sur place et services inclus pour un séjour serein à la Villa la Palmeraie, à Avépozo."),
"rooms/index.html": ("Nos suites — Villa la Palmeraie | Avépozo, Lomé",
 "Quatre suites climatisées avec vue piscine ou mer à Avépozo : Horizon Mer, Vue Piscine, Family Room et Garden Villa. Trouvez la suite faite pour vous."),
"rooms/classic-room/index.html": ("Suite Horizon Mer — Villa la Palmeraie, Avépozo Lomé",
 "Suite Horizon Mer pour 2 personnes : 24 m², grand lit double, douche à effet pluie, TV 43 pouces et Wi-Fi gratuit. Réservez face à l’océan à Avépozo."),
"rooms/deluxe-room/index.html": ("Suite Vue Piscine — Villa la Palmeraie, Avépozo Lomé",
 "Suite Vue Piscine pour 2 personnes : 34 m², lit king size, baignoire îlot et douche à l’italienne, face à la piscine mosaïque d’Avépozo."),
"rooms/family-room/index.html": ("Family Room — Suite familiale | Villa la Palmeraie, Avépozo",
 "Family Room pour 3 personnes : 48 m², deux grands lits et canapé-lit, douche à l’italienne et TV 55 pouces. L’espace famille à Avépozo, Lomé."),
"rooms/garden-villa/index.html": ("Garden Villa — Villa privée avec plunge pool | Villa la Palmeraie",
 "Garden Villa pour 4 personnes : 180 m² privatifs, plunge pool, terrasse-jardin, salon et service majordome à la Villa la Palmeraie, Avépozo."),
"rooms/junior-suite/index.html": ("Junior Suite — Villa la Palmeraie, Avépozo Lomé",
 "Junior Suite pour 3 personnes : 52 m², espace salon séparé, baignoire îlot, douche effet pluie et TV 65 pouces à Avépozo, Lomé."),
"rooms/penthouse-suite/index.html": ("Penthouse Suite — Terrasse privée | Villa la Palmeraie, Avépozo",
 "Penthouse Suite au dernier étage : 110 m², terrasse privée, service majordome, salle de bains en marbre Calacatta et deux douches effet pluie."),
"blog-posts/art-of-a-good-hotel-stay/index.html": ("L’Art d’un Séjour Paisible à Lomé — Villa la Palmeraie",
 "Conseils pour ralentir et profiter pleinement de votre séjour à Lomé : s’installer, respirer et vivre l’instant à la Villa la Palmeraie, Avépozo."),
"blog-posts/how-we-think-about-food/index.html": ("Notre Table d’Hôtes à Avépozo — Villa la Palmeraie",
 "Le chef de la Villa la Palmeraie parle de ses producteurs, du rythme des saisons et de la simplicité en cuisine. Notre vision de la table d’hôtes."),
"blog-posts/local-guide-neighbourhood/index.html": ("Guide Local d’Avépozo & Lomé — Villa la Palmeraie",
 "Six adresses et expériences à découvrir à pied depuis Avépozo : le littoral de Lomé, où manger, se promener et profiter du quartier."),
"legal-page/privacy-policy/index.html": ("Politique de Confidentialité — Villa la Palmeraie",
 "Politique de confidentialité de la Villa la Palmeraie : données collectées lors d’une réservation ou d’un contact, leur usage et vos droits. Mise à jour juin 2025."),
"legal-page/terms-conditions/index.html": ("Conditions Générales — Villa la Palmeraie",
 "Conditions générales de séjour à la Villa la Palmeraie : réservations, paiement, annulation à plus de 48 heures et règles de la maison. Mise à jour juin 2025."),
}

EN_TO_FR = {
 "dish on white ceramic plate": "Plat dressé sur assiette en céramique blanche",
 "white front load washing machine": "Lave-linge à hublot frontal dans la buanderie",
 "Junior suite": "Junior Suite de la Villa la Palmeraie",
 "tables and chairs near building during daytime": "Tables et chaises en terrasse près du bâtiment, en journée",
 "cooked food on gray ceramic plate": "Plat cuisiné servi sur assiette en céramique grise",
 "Deluxe room": "Suite Vue Piscine de la Villa la Palmeraie",
 "Penthouse suite": "Penthouse Suite de la Villa la Palmeraie",
 "Romantic dinner": "Dîner romantique",
 "Classic room": "Suite Horizon Mer de la Villa la Palmeraie",
 "Family room": "Family Room de la Villa la Palmeraie",
 "white car in a tunnel": "Voiture blanche roulant dans un tunnel",
 "Garden vila": "Garden Villa de la Villa la Palmeraie",
}

EMPTY_ALT_BY_SRC = {
 "gm-05-about-hero.jpg": "Façade de la villa, piscine, transats et parasols dans le jardin",
 "7ZHZXX9xBxF0TZ9doCp9YTVhQg.jpg": "Piscine en mosaïque turquoise, transats blancs, parasols et pelouse avec palmier",
 "AyrrDhZdDav816xjyT3KhUvLVqc.jpg": "Salon lumineux avec canapés taupe, table basse en bois et coin repas",
 "PMQLDK3PwC04dzDLOTTsLfYsx4.jpg": "Chambre avec grand lit blanc, coussins bleus à motifs et fauteuils",
 "S0ZHD901odrdTPjMvEcgeFZLjY.jpg": "Terrasse ensoleillée avec tables dressées et plantes face au jardin",
 "YnircrNZxUREwfsro0NwdGoki8.jpg": "Piscine devant la façade de la villa, vue depuis le jardin sous les palmes",
 "YquqAf7Q280sNbQ9G8sKz3BZzOw.jpg": "Plage de sable doré bordée par les vagues de l’océan",
 "Jk1sOdKWUNnLUIz0CPQE9SdkCAU.jpg": "Terrasse couverte avec fauteuil face à la piscine et au jardin",
 "jQZ6t4dYqvILxSc6IczQGSqWog.jpg": "Piscine en mosaïque turquoise, transats blancs et parasols au bord du jardin",
 "mMbuUXf6I3uief7dRlzE5KmCjQ.jpg": "Plage de sable doré et vagues de l’océan Atlantique",
 "sXRjEFOgarSCaQqBTlVTYI0eRQ.jpg": "Petit-déjeuner servi : omelette, avocat, croissants, pain et jus d’orange",
}
FORCED_ALT = {
 "knxbeOZTgaB7PioYWyWeZbtj9A.jpg": "Façade de la villa et piscine avec transats et parasols",
 "F6TGMb4lxxEGl9Oe4hoKcNb31Y4.jpg": "Suite Horizon Mer de la Villa la Palmeraie",
}

def esc_attr(v): return html.escape(v, quote=True)
def set_meta(text, key_attr, key, value):
    pat = re.compile(r"<meta\b[^>]*" + key_attr + r'="' + re.escape(key) + r'"[^>]*>', re.I)
    def repl(m):
        tag = m.group(0)
        if re.search(r'\bcontent="[^"]*"', tag):
            return re.sub(r'\bcontent="[^"]*"', 'content="' + esc_attr(value) + '"', tag, count=1)
        return tag[:-1].rstrip() + ' content="' + esc_attr(value) + '">'
    new, n = pat.subn(repl, text, count=1)
    return new, n

stats = {"titres":0, "metas":0, "alts":0, "minrefs":0}
for p in pages:
    rel = p.relative_to(SITE).as_posix()
    if rel not in TITLES:
        print("PAGE SANS MAPPING:", rel); continue
    title, desc = TITLES[rel]
    text = p.read_text(encoding="utf-8", errors="ignore")
    orig = text
    text, n = re.subn(r"<title>.*?</title>", "<title>" + html.escape(title, quote=False) + "</title>", text, count=1, flags=re.S)
    if n: stats["titres"] += 1
    for kattr, key, val in [("name","description",desc), ("property","og:title",title), ("property","og:description",desc),
                            ("name","twitter:title",title), ("name","twitter:description",desc)]:
        text, n = set_meta(text, kattr, key, val)
        stats["metas"] += n
    # alt FR sur balises img
    def fix_img(m):
        tag = m.group(0)
        sm = re.search(r'\bsrc="([^"]*)"', tag)
        if not sm: return tag
        base = Path(sm.group(1).split("?")[0]).name
        am = re.search(r'\balt="([^"]*)"', tag)
        cur = am.group(1) if am else None  # None = absent, "" = vide ou alt nu gere ci-dessous
        if am is None and re.search(r'\balt(?=[\s>])', tag): cur = ""
        new = None
        if base in FORCED_ALT and cur in ("", None, "Classic room", "Suite Villa la Palmeraie"):
            new = FORCED_ALT[base]
        elif base in EMPTY_ALT_BY_SRC and cur == "":
            new = EMPTY_ALT_BY_SRC[base]
        elif cur in EN_TO_FR:
            new = EN_TO_FR[cur]
        if not new or new == cur: return tag
        stats["alts"] += 1
        if am:
            return tag[:am.start(1)] + esc_attr(new) + tag[am.end(1):]
        if cur == "":
            return re.sub(r'\balt(?=[\s>])', 'alt="' + esc_attr(new) + '"', tag, count=1)
        return tag[:-1].rstrip() + ' alt="' + esc_attr(new) + '">'
    text = re.sub(r"<img\b[^>]*>", fix_img, text, flags=re.S)
    # refs minifiees
    c1 = text.count("/framer/palmera-theme.css"); c2 = text.count("/framer/palmera-components.js")
    text = text.replace("/framer/palmera-theme.css", "/framer/palmera-theme.min.css")
    text = text.replace("/framer/palmera-components.js", "/framer/palmera-components.min.js")
    stats["minrefs"] += c1 + c2
    if text != orig: p.write_text(text, encoding="utf-8")
print("pages:", stats)

# phrases EN residuelles dans HTML (donnees serialisees) + bundles mjs/js
phrase_stats = {}
for f in SITE.rglob("*"):
    if not f.is_file() or f.suffix.lower() not in (".html", ".mjs", ".js"): continue
    if "_review" in f.parts or f.name.endswith(".min.js"): continue
    text = f.read_text(encoding="utf-8", errors="ignore")
    orig = text
    for en, fr in EN_TO_FR.items():
        n = text.count(en)
        if n:
            text = text.replace(en, fr)
            phrase_stats[en] = phrase_stats.get(en, 0) + n
    if text != orig: f.write_text(text, encoding="utf-8")
print("phrases EN remplacees (html+mjs+js):", phrase_stats)

# variantes WebP pour chaque variante JPG conservee dans opt/
opt_dir = SITE / "framer" / "images" / "opt"
webp_dir = opt_dir / "webp"; webp_dir.mkdir(parents=True, exist_ok=True)
count = total = 0
for f in sorted(opt_dir.glob("*.jpg")):
    w = int(f.name.rsplit("-", 1)[1].rsplit(".", 1)[0])
    src = f.parent.parent / (f.name.rsplit("-", 1)[0] + ".jpg")
    if not src.exists(): continue
    out = webp_dir / (f.stem + ".webp")
    if out.exists() and out.stat().st_size > 0:
        count += 1; total += out.stat().st_size; continue
    with Image.open(src) as im:
        tw = min(w, im.size[0]); th = max(1, round(im.size[1] * tw / im.size[0]))
        im.resize((tw, th), Image.LANCZOS).convert("RGB").save(out, "WEBP", quality=80, method=6)
    count += 1; total += out.stat().st_size
print(f"webp opt/: {count} fichiers, {total/1e6:.2f} Mo")
print("TERMINE P2 script")

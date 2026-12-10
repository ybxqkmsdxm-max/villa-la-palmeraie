import re, html, json
from pathlib import Path

SITE = Path(r"C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone\site")
pages = sorted(p for p in SITE.rglob("*.html") if "_review" not in p.parts)

def esc(v): return html.escape(v, quote=True)

def a_label_for(href):
    if href in ("./", "/", "."): return "Villa la Palmeraie — retour à l’accueil"
    if "instagram.com" in href: return "Instagram de la Villa la Palmeraie"
    if "facebook.com" in href: return "Facebook de la Villa la Palmeraie"
    if "wa.me/" in href: return "Discuter sur WhatsApp avec la Villa la Palmeraie"
    if href.startswith("tel:"): return "Appeler la Villa la Palmeraie"
    if href.startswith("mailto:"): return "Écrire à la Villa la Palmeraie"
    return None

ROOMS = {
 "/rooms/classic-room": ("Suite Horizon Mer", 2),
 "/rooms/deluxe-room": ("Suite Vue Piscine", 2),
 "/rooms/family-room": ("Family Room", 3),
 "/rooms/garden-villa": ("Garden Villa", 4),
 "/rooms/junior-suite": ("Junior Suite", 3),
 "/rooms/penthouse-suite": ("Penthouse Suite", None),
}
ORG = {"@type": "Organization", "name": "Villa la Palmeraie"}
LODGING = {
 "@type": "LodgingBusiness", "name": "Villa la Palmeraie",
 "telephone": "+22893022727", "email": "villalapalmeraie@yahoo.fr",
 "address": {"@type": "PostalAddress", "addressLocality": "Avépozo", "addressCountry": "TG"},
 "amenityFeature": [{"@type": "AmenityFeature", "name": n} for n in
   ["Piscine mosaïque", "Wi-Fi gratuit", "Table d’hôtes", "Transfert aéroport offert"]],
}

def jsonld_for(rel, title, desc):
    route = "/" if rel == "index.html" else "/" + rel.replace("/index.html", "").replace("index.html", "")
    route = route.rstrip("/") or "/"
    base = {"@context": "https://schema.org", "inLanguage": "fr", "name": title, "description": desc}
    if route == "/":
        return {**LODGING, "@context": "https://schema.org", "description": desc, "inLanguage": "fr"}
    if route == "/rooms":
        d = dict(LODGING); d["@context"] = "https://schema.org"; d["description"] = desc; d["inLanguage"] = "fr"
        d["containsPlace"] = [{"@type": "HotelRoom", "name": n} for n, _ in ROOMS.values()]
        return d
    if route in ROOMS:
        name, cap = ROOMS[route]
        d = {"@context": "https://schema.org", "@type": "HotelRoom", "name": name, "description": desc, "inLanguage": "fr"}
        if cap: d["occupancy"] = {"@type": "QuantitativeValue", "value": cap}
        return d
    if route.startswith("/blog-posts/"):
        return {"@context": "https://schema.org", "@type": "Article", "headline": title, "description": desc,
                "inLanguage": "fr", "author": ORG, "publisher": ORG}
    return {**base, "@type": "WebPage"}

stats = {"lang": 0, "labels": 0, "autocomplete": 0, "jsonld": 0}
for p in pages:
    rel = p.relative_to(SITE).as_posix()
    text = p.read_text(encoding="utf-8", errors="ignore")
    orig = text
    # T1 lang fr
    text, n = re.subn(r'(<html\b[^>]*\b)lang="en"', r'\1lang="fr"', text, count=1)
    stats["lang"] += n
    # T2 aria-label liens icônes (SSR)
    def fix_a(m):
        tag = m.group(0)
        if 'aria-label="' in tag: return tag
        hm = re.search(r'\bhref="([^"]*)"', tag)
        if not hm: return tag
        lab = a_label_for(hm.group(1))
        if not lab: return tag
        stats["labels"] += 1
        return tag[:-1].rstrip() + ' aria-label="' + esc(lab) + '">'
    text = re.sub(r"<a\b[^>]*>", fix_a, text, flags=re.S)
    # T4 autocomplete SSR (formulaire Framer)
    def fix_input(m):
        tag = m.group(0)
        nm = re.search(r'\bname="([^"]*)"', tag)
        if not nm: return tag
        name = nm.group(1)
        if 'autocomplete="one-time-code"' in tag:
            tag = tag.replace('autocomplete="one-time-code"', 'autocomplete="off"')
            if 'tabindex="' not in tag: tag = tag[:-1].rstrip() + ' tabindex="-1">'
            stats["autocomplete"] += 1
            return tag
        extra = ""
        if name == "Name" and 'autocomplete="' not in tag: extra += ' autocomplete="name"'
        if name == "E-mail direct":
            if 'autocomplete="' not in tag: extra += ' autocomplete="email"'
            if 'inputmode="' not in tag: extra += ' inputmode="email"'
        if extra:
            stats["autocomplete"] += 1
            return tag[:-1].rstrip() + extra + ">"
        return tag
    text = re.sub(r"<input\b[^>]*>", fix_input, text, flags=re.S)
    # T10 JSON-LD
    tm = re.search(r"<title>(.*?)</title>", text, re.S)
    dm = re.search(r'<meta[^>]+name="description"[^>]+content="([^"]*)"', text)
    title = html.unescape(tm.group(1).strip()) if tm else rel
    desc = html.unescape(dm.group(1)) if dm else ""
    data = jsonld_for(rel, title, desc)
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    script = f'<script type="application/ld+json" id="palmera-jsonld">{payload}</script>'
    text = re.sub(r'<script type="application/ld\+json" id="palmera-jsonld">.*?</script>', "", text, flags=re.S)
    if "</head>" in text:
        text = text.replace("</head>", script + "</head>", 1)
        stats["jsonld"] += 1
    if text != orig: p.write_text(text, encoding="utf-8")

print("stats:", stats)
(SITE / "robots.txt").write_text("User-agent: *\nAllow: /\nDisallow: /_review/\n", encoding="utf-8")
print("robots.txt ecrit")
print("TERMINE audit fixes HTML")

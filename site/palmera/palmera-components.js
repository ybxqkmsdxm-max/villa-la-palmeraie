// Villa la Palmeraie Interactive Suite — Adapté de dqnamo.com/kitchen, motion-primitives, Haikei & Lucide
(function () {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  // --- Interception des images CMS -> /palmera/images/ locales avec noms propres ---
  const PHOTO_RENAME_MAP = {
    "BpyFXgVjTsWyjqKRvSNpMKx3S0.jpg": "hero-piscine-palmiers.jpg",
    "knxbeOZTgaB7PioYWyWeZbtj9A.jpg": "banniere-villa-jour.jpg",
    "oQlVsOEJHDIJeHqz7RG5TBNaXM.jpg": "histoire-piscine-villa.jpg",
    "S8E0ZRL3qWu4FGFmfjmwb9diIv8.jpg": "accueil-table-hotes.jpg",
    "NWRWKDLeyACMLDPWF9LuR3Q1tmY.jpg": "journal-terrasse-haute.jpg",
    "sXRjEFOgarSCaQqBTlVTYI0eRQ.jpg": "service-restaurant-table.jpg",
    "mMbuUXf6I3uief7dRlzE5KmCjQ.jpg": "journal-plage-avepozo.jpg",
    "F6TGMb4lxxEGl9Oe4hoKcNb31Y4.jpg": "suite-horizon-mer.jpg",
    "ZZg75WJS1Y9gEX2gbZSy2Ih7pFI.jpg": "suite-vue-piscine.jpg",
    "utCEIcnbjlito3X1nVD8i8B5qJU.jpg": "suite-familiale-jardin.jpg",
    "MBYpmJ3oSC4KVNubh2vxq6Wy1fI.jpg": "suite-jardin-indigo.jpg",
    "zcEWYcQeMKFK1Xfp5zNaislyTag.jpg": "pavillon-piscine-jardin.jpg",
    "fTVtpXxHUPGqroLMhJgvUwBr7w.jpg": "suite-long-sejour-terrasse.jpg",
    "S3MsBdcKM5cJmOKJksv7u1SghY.jpg": "services-hero-cour.jpg",
    "yZZAsH37aha2TSFvKMY392cZk.jpg": "service-navette-parking.jpg",
    "KxB8WvgOsExPTrLWmfEDu5MHD6E.jpg": "service-confort-salon.jpg",
    "jQZ6t4dYqvILxSc6IczQGSqWog.jpg": "service-piscine-jardin.jpg",
    "Jk1sOdKWUNnLUIz0CPQE9SdkCAU.jpg": "service-accueil-terrasse.jpg",
    "0wTKAwU0zpsKorADDlDt9S8.jpg": "table-hero-petit-dejeuner.jpg",
    "GlubszLsVfAAF0YQUu6qhcYHLyU.jpg": "table-banniere-terrasse.jpg",
    "jvXOHj0tsFUXtLCOPo0JU0KS8.jpg": "table-diner-piscine.jpg",
    "p8my9vEq136FshHeAfCzboSgPPY.jpg": "table-terrasse-ombragee.jpg",
    "l6KUfoXRIZlcvtwhFDafwdbkM.jpg": "apropos-banniere-villa.jpg",
    "fu7704LOuub0FoDZ4GzEd2uTIls.jpg": "apropos-piscine-parasols.jpg",
    "wScVVvcV3otS0pfxbkwUsgUvbQ.jpg": "apropos-cuisine-table.jpg",
    "ttsbgAMiND9H5E4LyiSyhpQXM8Q.jpg": "apropos-suite-soignee.jpg",
    "OFfJOiLZgrwf44HMmjMNsPeZxmg.jpg": "apropos-terrasse-canopee.jpg",
    "Apb9fpzf6k34xQymPWUCZyP4bQ.jpg": "galerie-hero-piscine.jpg",
    "YnircrNZxUREwfsro0NwdGoki8.jpg": "galerie-piscine-palmiers.jpg",
    "S0ZHD901odrdTPjMvEcgeFZLjY.jpg": "galerie-terrasse-haute.jpg",
    "AyrrDhZdDav816xjyT3KhUvLVqc.jpg": "galerie-sejour-lumineux.jpg",
    "PMQLDK3PwC04dzDLOTTsLfYsx4.jpg": "galerie-suite-indigo.jpg",
    "7ZHZXX9xBxF0TZ9doCp9YTVhQg.jpg": "galerie-jardin-bassin.jpg",
    "YquqAf7Q280sNbQ9G8sKz3BZzOw.jpg": "galerie-plage-avepozo.jpg",
    "ACaZuX79qNSdW4XD6OD3HF8htY.svg": "logo-palmeraie-clair.svg",
    "fWdLewwJif07iYhbcxqNWAjHHhs.svg": "logo-palmeraie-sombre.svg",
    "k9AFFrfhwPzPxQwfkWNbkWtVqNo.svg": "signature-palmeraie.svg"
  };
  const FRAMER_IMG_RE = /https?:\/\/framerusercontent\.com\/images\/([A-Za-z0-9._-]+)(?:\?[^\s,"')]*)?/gi;
  function rewriteFramerImgUrl(val) {
    if (typeof val !== "string" || val.indexOf("framerusercontent.com/images/") === -1) return val;
    return val.replace(FRAMER_IMG_RE, (_, fname) => "/palmera/images/" + (PHOTO_RENAME_MAP[fname] || fname));
  }
  function rewriteRemoteImages(root) {
    const scope = root || document;
    if (!scope || !scope.querySelectorAll) return;
    scope.querySelectorAll('img[src*="framerusercontent.com/images/"], img[srcset*="framerusercontent.com/images/"], source[srcset*="framerusercontent.com/images/"]').forEach((el) => {
      const s = el.getAttribute("src");
      if (s && s.includes("framerusercontent.com/images/")) el.setAttribute("src", rewriteFramerImgUrl(s));
      const ss = el.getAttribute("srcset");
      if (ss && ss.includes("framerusercontent.com/images/")) {
        el.removeAttribute("srcset");
        if (!s || s.includes("framerusercontent.com/images/")) {
          const m = ss.match(FRAMER_IMG_RE);
          if (m && m[0]) el.setAttribute("src", rewriteFramerImgUrl(m[0]));
        }
      }
    });
    scope.querySelectorAll('[style*="framerusercontent.com/images/"]').forEach((el) => {
      const st = el.getAttribute("style");
      if (st && st.includes("framerusercontent.com/images/")) el.setAttribute("style", rewriteFramerImgUrl(st));
    });
    // Chargement intelligent (économie data mobile + rapidité premier écran)
    scope.querySelectorAll("img").forEach((img, idx) => {
      if (!img.getAttribute("decoding")) img.setAttribute("decoding", "async");
      const rect = img.getBoundingClientRect ? img.getBoundingClientRect() : null;
      const inFirstFold = idx === 0 || (rect && rect.top < window.innerHeight * 1.1 && rect.height > 200);
      if (inFirstFold) {
        img.setAttribute("loading", "eager");
        img.setAttribute("fetchpriority", "high");
      } else if (!img.getAttribute("loading")) {
        img.setAttribute("loading", "lazy");
      }
    });
  }
  (function installFramerImageInterceptor() {
    if (window.__palmeraImgInterceptorInstalled) return;
    window.__palmeraImgInterceptorInstalled = true;
    const origSetAttr = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function (name, value) {
      if (typeof value === "string" && value.includes("framerusercontent.com/images/")) {
        const low = String(name).toLowerCase();
        if (low === "srcset" || low === "imagesrcset") {
          const rewritten = rewriteFramerImgUrl(value);
          return origSetAttr.call(this, name, rewritten);
        }
        if (low === "src" || low === "style" || low === "href") {
          return origSetAttr.call(this, name, rewriteFramerImgUrl(value));
        }
      }
      return origSetAttr.call(this, name, value);
    };
    const patchProp = (proto, prop) => {
      if (!proto) return;
      const desc = Object.getOwnPropertyDescriptor(proto, prop);
      if (!desc || !desc.set || !desc.configurable) return;
      Object.defineProperty(proto, prop, {
        configurable: true,
        enumerable: desc.enumerable,
        get: desc.get,
        set: function (v) {
          return desc.set.call(this, typeof v === "string" ? rewriteFramerImgUrl(v) : v);
        }
      });
    };
    patchProp(window.HTMLImageElement && HTMLImageElement.prototype, "src");
    patchProp(window.HTMLImageElement && HTMLImageElement.prototype, "srcset");
    patchProp(window.HTMLSourceElement && HTMLSourceElement.prototype, "srcset");
    rewriteRemoteImages(document);
  })();

  // --- Repli client pour ?range= sur .framercms si un hébergeur statique sert le fichier entier ---
  (function installFramercmsRangeFallback() {
    if (window.__palmeraCmsRangeInstalled || typeof window.fetch !== "function") return;
    window.__palmeraCmsRangeInstalled = true;
    const origFetch = window.fetch.bind(window);
    window.fetch = async function (input, init) {
      const urlStr = typeof input === "string" ? input : (input && input.url ? input.url : "");
      if (!urlStr || !urlStr.includes(".framercms") || !urlStr.includes("range=")) {
        return origFetch(input, init);
      }
      let parsed;
      try { parsed = new URL(urlStr, window.location.origin); } catch (_) { return origFetch(input, init); }
      const rangeParam = parsed.searchParams.get("range");
      if (!rangeParam) return origFetch(input, init);

      const res = await origFetch(input, init);
      if (!res.ok || res.headers.get("X-Palmera-Sliced") === "1") return res;

      const ranges = [];
      let expectedLen = 0;
      for (const part of rangeParam.split(",")) {
        const [sStr, eStr] = part.trim().split("-");
        const start = Number(sStr), end = Number(eStr);
        if (Number.isFinite(start) && Number.isFinite(end) && end >= start && start >= 0) {
          ranges.push([start, end]);
          expectedLen += (end - start + 1);
        }
      }
      if (!ranges.length) return res;

      const rawBuf = new Uint8Array(await res.arrayBuffer());
      if (rawBuf.byteLength === expectedLen) {
        return new Response(rawBuf, { status: res.status, statusText: res.statusText, headers: res.headers });
      }
      const slices = ranges.map(([s, e]) => rawBuf.subarray(s, Math.min(rawBuf.length, e + 1)));
      const total = slices.reduce((n, s) => n + s.length, 0);
      const out = new Uint8Array(total);
      let off = 0;
      for (const s of slices) { out.set(s, off); off += s.length; }
      const headers = new Headers(res.headers);
      headers.set("Content-Length", String(out.length));
      headers.set("Content-Type", "application/octet-stream");
      return new Response(out, { status: 200, headers });
    };
  })();

  const prefersReduced = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = () =>
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function clearRouteInjections(currentPath) {
    document.querySelectorAll("[data-palmera-route]").forEach((el) => {
      if (el.dataset.palmeraRoute !== currentPath) el.remove();
    });
  }

  const isVis = (el) => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  const pathNow = () => (location.pathname.replace(/\/+$/, "") || "/");

  function normalizeRoute(rawPath) {
    const p = (rawPath || "/").replace(/\/+$/, "") || "/";
    if (p === "/") return "/";
    if (p.startsWith("/rooms")) return "/rooms";
    if (p.startsWith("/services")) return "/services";
    if (p.startsWith("/dining")) return "/dining";
    if (p.startsWith("/about") || p.startsWith("/blog-posts")) return "/about";
    if (p.startsWith("/gallery")) return "/gallery";
    if (p.startsWith("/contact")) return "/contact";
    return "/";
  }

  // Titres/desc par route : le routeur Framer retombe sur le titre par défaut du site après une navigation SPA.
  const ROUTE_META = {
    "/": ["Villa la Palmeraie — Maison d’hôtes près de l’océan à Avépozo, Lomé", "Quatre suites autour d’une piscine à Avépozo, Lomé : cuisine maison, accueil sur place et transfert aéroport offert. Réservation directe."],
    "/about": ["Notre maison — Villa la Palmeraie | Avépozo, Lomé", "Quatre suites autour d’une piscine à Avépozo, avec transfert aéroport inclus. Découvrez la maison et son équipe."],
    "/contact": ["Réservation et accès — Villa la Palmeraie, Avépozo Lomé", "Réservez votre suite à la Villa la Palmeraie : réponse rapide de notre équipe, transfert aéroport offert et accès facile à Avépozo, Lomé."],
    "/dining": ["Table d’hôtes — Cuisine maison en terrasse | Villa la Palmeraie", "Cuisine fraîche franco-togolaise préparée sur commande, servie sur la terrasse ou près de la piscine à Avépozo."],
    "/gallery": ["Galerie photos — Suites, piscine et jardins | Villa la Palmeraie", "Visite en images de la Villa la Palmeraie : suites climatisées, piscine en mosaïque, terrasses et jardins d’Avépozo, à Lomé."],
    "/services": ["Services de la maison — Navette, piscine et table d’hôtes | Villa la Palmeraie", "Navette aéroport offerte, piscine mosaïque, table d’hôtes sur place et parking sécurisé 24h/24 à Avépozo."],
    "/rooms": ["Nos suites — Villa la Palmeraie | Avépozo, Lomé", "Quatre suites climatisées avec vue piscine ou mer à Avépozo : Horizon Mer, Vue Piscine, Suite Familiale et Jardin Indigo."],
    "/rooms/classic-room": ["Suite Horizon Mer — Villa la Palmeraie, Avépozo Lomé", "Suite Horizon Mer pour 2 personnes : lit double, climatisation silencieuse, kitchenette et Wi-Fi gratuit à Avépozo."],
    "/rooms/deluxe-room": ["Suite Vue Piscine — Villa la Palmeraie, Avépozo Lomé", "Suite Vue Piscine pour 2 personnes : grand lit, douche à l’italienne et vue directe sur la piscine d’Avépozo."],
    "/rooms/family-room": ["Suite Familiale Jardin — Villa la Palmeraie, Avépozo", "Suite Familiale Jardin pour 3 ou 4 personnes : deux grands lits, coin salon et accès au jardin à Avépozo, Lomé."],
    "/rooms/garden-villa": ["Pavillon Piscine & Jardin — Villa la Palmeraie", "Pavillon Piscine & Jardin : calme protégé, vue dégagée sur le bassin, climatisation et parking privé à Avépozo."],
    "/rooms/junior-suite": ["Suite Jardin Indigo — Villa la Palmeraie, Avépozo Lomé", "Suite Jardin Indigo : séjour séparé avec deux canapés et table en bois massif pour les séjours longs ou professionnels."],
    "/rooms/penthouse-suite": ["Suite Résidence Long Séjour — Villa la Palmeraie, Avépozo", "Suite Résidence Long Séjour : salon-bureau, kitchenette équipée, Wi-Fi stable et accueil sur place à Avépozo."],
    "/blog-posts/art-of-a-good-hotel-stay": ["Prendre le temps à Lomé — Villa la Palmeraie", "Pourquoi choisir une petite maison d’hôtes de quatre suites à Avépozo pour se reposer entre plage, piscine et travail."],
    "/blog-posts/how-we-think-about-food": ["Notre table d’hôtes à Avépozo — Villa la Palmeraie", "Cuisine fraîche du marché de Lomé préparée sur commande, servie en terrasse face aux palmiers."],
    "/blog-posts/local-guide-neighbourhood": ["Autour d’Avépozo & Lomé — Villa la Palmeraie", "Plage d’Avépozo, marché artisanal et itinéraires rapides vers le centre de Lomé depuis la Route Nationale 2."],
    "/legal-page/privacy-policy": ["Politique de Confidentialité — Villa la Palmeraie", "Politique de confidentialité de la Villa la Palmeraie : données collectées lors d’une réservation et vos droits. Mise à jour décembre 2026."],
    "/legal-page/terms-conditions": ["Conditions Générales — Villa la Palmeraie", "Conditions générales de séjour à la Villa la Palmeraie : réservations, arrivée dès 14 h, départ jusqu’à 12 h. Mise à jour décembre 2026."],
  };

  function applyRouteMeta() {
    if (document.documentElement.lang !== "fr") document.documentElement.lang = "fr";
    const m = ROUTE_META[pathNow()];
    if (!m) return;
    if (document.title !== m[0]) document.title = m[0];
    const md = document.querySelector('meta[name="description"]');
    if (md && md.getAttribute("content") !== m[1]) md.setAttribute("content", m[1]);
  }

  // Garde hero pendant le swap de route Framer (voir CSS .palmera-route-switching).
  let routeSwitchTimer = null;
  function beginRouteSwitch() {
    document.documentElement.classList.add("palmera-route-switching");
    window.clearTimeout(routeSwitchTimer);
    routeSwitchTimer = window.setTimeout(() => document.documentElement.classList.remove("palmera-route-switching"), 450);
  }

  function getDockIndex(route) {
    const norm = normalizeRoute(route);
    const idx = DOCK_ITEMS.findIndex((it) => it.href === norm);
    return idx >= 0 ? idx : 0;
  }

  function applyArrivalSlide() {
    try { sessionStorage.removeItem("palmeraNavSlide"); } catch (_) {}
  }

  function findFramerRouteLink(target) {
    const baseNoSlash = location.origin + pathNow();
    const links = [...document.querySelectorAll("a[href]")].filter((a) => {
      if (a.closest("#palmera-dock") || a.closest("[data-palmera-route]")) return false;
      if (!Object.keys(a).some((k) => k.startsWith("__reactProps"))) return false;
      const raw = (a.getAttribute("href") || "").trim();
      if (!raw || /^(mailto:|tel:|call:|javascript:|#)/i.test(raw)) return false;
      try {
        const u = new URL(raw, baseNoSlash);
        if (u.origin !== location.origin) return false;
        const resolved = u.pathname.replace(/\/+$/, "") || "/";
        return resolved === target;
      } catch (_) {
        return false;
      }
    });
    if (!links.length) return null;
    if (target === "/") {
      return (
        links.find((a) => a.closest(".framer-1feb613-container")) ||
        links.find((a) => a.closest("nav")) ||
        links.find((a) => a.closest("footer")) ||
        links[0]
      );
    }
    return (
      links.find((a) => a.closest("footer")) ||
      links.find((a) => a.closest("nav")) ||
      links[0]
    );
  }

  let navSeq = 0;
  function triggerFramerLink(link) {
    // Sur iPhone/iPad, Framer (Qn() === true) déplace la navigation SPA de onClick vers memoizedProps.onTap
    // et remplace onClick par un preventDefault() vide. On invoque donc onTap sur la fibre React si présent.
    const fiberKey = Object.keys(link).find((k) => k.startsWith("__reactFiber"));
    let f = fiberKey ? link[fiberKey] : null;
    for (let i = 0; i < 8 && f; i++, f = f.return) {
      const onTap = f.memoizedProps && f.memoizedProps.onTap;
      if (typeof onTap === "function") {
        const fakeEv = {
          preventDefault() {},
          stopPropagation() {},
          target: link,
          currentTarget: link,
          button: 0,
          metaKey: false,
          ctrlKey: false,
          shiftKey: false,
          altKey: false,
        };
        onTap(fakeEv, { point: { x: 0, y: 0 } });
        return;
      }
    }
    link.click();
  }

  function navigateSPA(href) {
    const target = normalizeRoute(href);
    const current = pathNow();
    if (current === target) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const seq = ++navSeq;
    window.__palmeraNavigatingTo = null;
    initOrUpdateDock(target, true);

    const destUrl = target === "/" ? "/" : target + "/";
    const link = findFramerRouteLink(target);
    if (link) {
      beginRouteSwitch();
      triggerFramerLink(link);
      window.setTimeout(() => {
        if (seq === navSeq && pathNow() === current) {
          window.location.assign(destUrl);
        }
      }, 650);
      return;
    }

    window.location.assign(destUrl);
  }

  // ------------------------------------------------------------------
  // 0. Traduction post-hydratation des collections .framercms & normalisation médias
  // ------------------------------------------------------------------
  const CMS_EXACT_MAP = new Map([
    // Catégories & Chambres (.framercms)
    ["Standard", "Suite Océan"],
    ["Deluxe", "Suite Piscine"],
    ["Villa", "Pavillon"],
    ["Classic Room", "Suite Horizon Mer"],
    ["Suite Horizon Mer de la Villa la Palmeraie", "Suite Horizon Mer"],
    ["Deluxe Room", "Suite Vue Piscine"],
    ["Suite Vue Piscine de la Villa la Palmeraie", "Suite Vue Piscine"],
    ["Family Room", "Suite Familiale Jardin"],
    ["Family Room de la Villa la Palmeraie", "Suite Familiale Jardin"],
    ["Junior Suite", "Suite Jardin Indigo"],
    ["Junior Suite de la Villa la Palmeraie", "Suite Jardin Indigo"],
    ["Garden Villa", "Pavillon Piscine & Jardin"],
    ["Garden villa", "Pavillon Piscine & Jardin"],
    ["Garden Villa de la Villa la Palmeraie", "Pavillon Piscine & Jardin"],
    ["Penthouse Suite", "Suite Résidence Long Séjour"],
    ["Penthouse Suite de la Villa la Palmeraie", "Suite Résidence Long Séjour"],
    ["Rooms & Suites", "Chambres & Suites"],
    ["ROOMS & SUITES", "CHAMBRES & SUITES"],

    // Descriptions courtes des chambres & détails
    ["A calm, well-appointed room with everything you need for a restful stay.", "Suite climatisée avec kitchenette, bureau et douche à l’italienne."],
    ["More space, better views, and a marble bathroom that makes mornings worth waking up for.", "Vue directe piscine et jardin tropical, grand lit et terrasse ombragée."],
    ["Two queen beds, a pull-out sofa, and room for everyone. No compromises.", "Deux grands lits, salon lumineux et terrasse pour les séjours en famille."],
    ["A separate living area, city views, and a freestanding tub. Space to actually relax.", "Grand séjour indépendant en bois massif, calme et lumière naturelle."],
    ["A private villa with your own plunge pool, garden, and entrance. Total seclusion.", "Accès direct piscine mosaïque, jardin de palmiers et table d’hôtes."],
    ["The entire top floor, a private terrace, and butler service. Nothing higher.", "Suite équipée avec kitchenette complète pour moyens et longs séjours."],
    ["Queen Bed", "Grand Lit Double"],
    ["King Bed", "Lit King Size"],
    ["Two Queen Beds", "Deux Grands Lits"],
    ["Two queen beds + pull-out sofa", "Deux grands lits + coin salon"],
    ["Free WiFi", "Wi-Fi haut débit gratuit"],
    ["Rainfall shower", "Douche à l’italienne"],
    ["Walk-in shower", "Douche spacieuse à l’italienne"],
    ["Soaking tub + walk-in shower", "Douche à l’italienne & vasque"],
    ["Soaking tub + rain shower", "Douche pluie & terrasse piscine"],
    ["Dual rain showers + soaking tub", "Grande salle d’eau & coin salon"],
    ["Freestanding soaking tub", "Douche à l’italienne moderne"],
    ["Rain shower", "Douche pluie"],
    ['43" Smart TV', "TV écran plat"],
    ['55" Smart TV', "TV écran plat & chaînes"],
    ['65" Smart TV', "Grande TV écran plat"],
    ['75" Smart TV', "TV écran plat & salon privé"],
    ["Blackout curtains", "Climatisation silencieuse"],
    ["In-room safe", "Coffre-fort individuel"],
    ["Nespresso machine", "Kitchenette & coin café"],
    ["City or garden view", "Vue piscine ou jardin tropical"],
    ["Minibar", "Réfrigérateur & minibar"],
    ["Pillow menu", "Literie confortable & linge fin"],
    ["Cot available on request", "Lit bébé sur demande"],
    ["Private entrance", "Accès terrasse piscine"],
    ["Outdoor plunge pool", "Piscine en mosaïque & jardin"],
    ["Private terrace and garden", "Terrasse ombragée sous les palmiers"],
    ["Full living room", "Grand coin salon séparé"],
    ["Outdoor dining area", "Table d’hôtes en terrasse haute"],
    ["Butler service", "Accueil & ménage attentif"],
    ["Full kitchen", "Kitchenette tout équipée"],
    ["Daily turndown + housekeeping", "Entretien soigné des suites"],
    ["Complimentary airport transfer", "Navette aéroport Lomé-Tokoin offerte"],
    ["Separate living area", "Coin salon & table en bois"],
    ["Full minibar", "Kitchenette & réfrigérateur"],
    ["Evening turndown service", "Accueil 24h/24 sur place"],
    ["Private terrace", "Terrasse haute brise marine"],
    ["Calacatta marble bathroom", "Salle d’eau contemporaine"],
    ["Walk-in wardrobe", "Grand dressing & rangements"],
    ["Full dining area", "Espace repas privatif"],
    ["Airport transfer included", "Transfert aéroport Lomé-Tokoin inclus"],
    ["The Classic Room is our entry point into comfort. With a queen bed, natural light, and a clean, minimal aesthetic, it's the perfect base for business travelers and weekend guests alike. Every detail has been considered — from the blackout curtains to the rainfall shower.", "Notre Suite Horizon Mer est calme et lumineuse, avec climatisation silencieuse, kitchenette pratique, bureau et accès direct à la terrasse."],
    ["The Deluxe Room steps up in size and finish. A king bed, city or garden view, and upgraded linens make every morning feel like an occasion. The marble bathroom features a double vanity and deep soaking tub alongside the walk-in shower.", "La Suite Vue Piscine donne directement sur le bassin en mosaïque et les palmiers, au calme à quelques kilomètres du centre de Lomé."],
    ["The Family Room is designed for guests traveling with children without sacrificing style or comfort. Two queen beds, a pull-out sofa, and a generous bathroom make it practical, while the considered decor and quality finishes keep it feeling like a hotel rather than a holiday apartment.", "Conçue pour les familles ou séjours partagés, la Suite Familiale Jardin réunit de beaux volumes, une literie généreuse, le Wi-Fi haut débit gratuit et un accès direct aux espaces arborés."],
    ["The Junior Suite introduces a separate living area with a plush sofa and work desk, making it ideal for longer stays or guests who simply want more room to breathe. Floor-to-ceiling windows frame the city skyline, and the bathroom offers a freestanding tub and walk-in rain shower.", "Avec son grand séjour indépendant doté de deux canapés et d’une table ronde en bois massif, la Suite Jardin Indigo répond aux attentes des missions professionnelles comme des escapades détendues."],
    ["The Garden Villa is a fully private retreat set within the hotel grounds. With its own entrance, outdoor terrace, plunge pool, and living room, it operates as a self-contained luxury residence. Ideal for honeymoons, extended stays, or guests who value absolute privacy.", "Le Pavillon Piscine & Jardin offre le calme d’une maison d’hôtes : vue dégagée sur la piscine, climatisation silencieuse et parking sécurisé 24h/24."],
    ["The Penthouse Suite occupies the top floor with panoramic city views from every room. A full dining area, private terrace, walk-in wardrobe, and butler service set this apart from anything else in the building. The master bathroom is finished in Calacatta marble with a deep soaking tub and dual rain showers.", "La Suite Résidence Long Séjour est prête à vivre : salon-bureau, kitchenette équipée, Wi-Fi stable et accueil en français, anglais ou allemand."],

    // FAQs Rooms CMS & équipe
    ["What time is check-in and check-out?", "Quels sont les horaires d’arrivée et de départ ?"],
    ["Check-in is from 3pm. Check-out is by 11am. Early check-in and late check-out can be arranged subject to availability. Please contact us in advance and we will do our best to accommodate you.", "L’arrivée s’effectue à partir de 14h00 et le départ jusqu’à 12h00. Une arrivée anticipée ou un départ tardif peut être organisé selon disponibilité."],
    ["Jonathan Reed", "Direction & Accueil"],
    ["General Manager", "Français · Anglais · Allemand"],
    ["Marco Ricci", "Cuisine Maison & Grillades"],
    ["Head Chef", "Chef de cuisine"],
    ["Elena Vasquez", "Service & entretien"],
    ["Is breakfast included in the room rate?", "Le petit-déjeuner est-il proposé sur place ?"],
    ["Breakfast is not included in the standard room rate but is available daily in the restaurant from 7am to 11am. A continental option can also be arranged for in-room delivery.", "Un petit-déjeuner complet est servi chaque matin sur notre terrasse haute face à la brise marine ou près de la piscine. Pensez à nous préciser votre préférence lors de la réservation."],
    ["Do you allow pets?", "La navette aéroport est-elle incluse ?"],
    ["We welcome well-behaved dogs in selected rooms. A nightly pet fee applies. Cats and other animals are not permitted. Please inform us at the time of booking so we can allocate the right room.", "Oui, Villa la Palmeraie organise gratuitement votre transfert depuis ou vers l’aéroport international Gnassingbé-Eyadéma de Lomé-Tokoin (environ 10 km). Indiquez simplement votre numéro de vol."],
    ["Is parking available at the hotel?", "Disposez-vous d’un parking privé sécurisé ?"],
    ["Yes. We have a secure underground garage with 80 spaces. Valet parking is available at the main entrance. EV charging is available on Level B1. Daily rates apply and can be added at check-in.", "Oui, notre propriété à Avépozo offre un parking privé intérieur gratuit, entièrement sécurisé et surveillé 24h/24."],

    // Tarifs CMS sur /rooms et détail
    ["$", ""],
    ["120", "39 000 FCFA"],
    ["220", "52 000 FCFA"],
    ["185", "45 000 FCFA"],
    ["280", "55 000 FCFA"],
    ["290", "55 000 FCFA"],
    ["420", "65 000 FCFA"],
    ["550", "Sur demande"],
    ["39 000", "39 000 FCFA"],

    // Services (.framercms)
    ["Garage & Parking", "Navette Aéroport & Parking 24h"],
    ["Spa & Wellness", "Piscine Mosaïque & Jardin"],
    ["Laundry", "Confort & Long Séjour"],
    ["Concierge", "Accueil Français · Anglais · Allemand"],
    ["Transport", "Mobilité"],
    ["Wellness", "Détente"],
    ["Other", "Maison"],
    ["Seasonal ingredients, a considered wine list, and a dining room that is genuinely worth the visit.", "Cuisine maison franco-togolaise servie sur la terrasse haute ou près du bassin."],
    ["Secure underground parking with valet service, EV charging, and 24-hour security on each level.", "Parking privé surveillé 24h/24 et transfert offert depuis l’aéroport de Lomé-Tokoin."],
    ["Same-day laundry, dry cleaning, and pressing for all garments. Drop off by 9am and back by evening.", "Climatisation silencieuse, kitchenette, coffre-fort et Wi-Fi haut débit gratuit."],
    ["A full-service spa with pool, sauna, steam room, and a complete treatment menu for every guest.", "Piscine extérieure en mosaïque bordée de palmiers, transats et jardin au calme."],
    ["The Restaurant at The Hotel serves breakfast, lunch, and dinner daily. Our kitchen works with local producers to keep the menu seasonal and honest. The dining room seats 60, with a private dining room for up to 14. Weekend brunch is served from 10am to 3pm. See the menu.", "Notre table d’hôtes sert chaque jour petits-déjeuners, déjeuners et dîners préparés à la demande sur la terrasse haute ou près de la piscine. Une cuisine sincère mêlant classiques européens et spécialités togolaises."],
    ["Our underground garage accommodates up to 80 vehicles with 24-hour security and CCTV coverage on every level. Valet parking is available at the main entrance. Electric vehicle charging stations are available on Level B1. Daily and overnight rates apply.", "Transfert offert depuis l’aéroport de Lomé-Tokoin sur simple demande et parking privé gratuit surveillé 24h/24 dans la propriété."],
    ["Our laundry service collects garments from your room, cleans and presses them, and returns them the same day when dropped off before 9am. Express 4-hour service is available at an additional charge. Dry cleaning, pressing only, and shoe care are also offered.", "Nos 4 suites ont une climatisation silencieuse, du linge propre, le Wi-Fi haut débit gratuit, un coffre-fort et un service de blanchisserie."],
    ["The Hotel Spa offers a full menu of treatments across massage, facials, body wraps, and hydrotherapy. Our facilities include a heated indoor pool, steam room, sauna, and relaxation lounge. Treatments can be booked at the spa desk. Day passes are available to non-resident guests.", "La piscine extérieure en mosaïque, entourée de palmiers et de bougainvilliers, reste accessible toute la journée au calme."],
    ["Our concierge team is available around the clock to arrange airport transfers, restaurant reservations, city tours, theatre tickets, and anything else that makes your stay easier. Private car hire and chauffeur service are available on request.", "Notre équipe vous accueille en français, anglais et allemand pour organiser vos trajets à Lomé, vos sorties à la plage ou vos repas."],

    // Avis voyageurs vérifiés (Tripadvisor 5,0/5 & Google 4,2/5)
    ["James Whitfield", "Vincent Pagnac"],
    ["London, UK", "Séjour vérifié · Tripadvisor (5,0 / 5)"],
    ["Marta Ferrara", "Gilles M."],
    ["Milan, Italy", "Séjour vérifié · Tripadvisor (5,0 / 5)"],
    ["Everything about the stay was considered. The room was quiet, the bed was perfect, and the staff never made us feel like we were asking for too much.", "Chambres calmes et très propres, accueil attentionné et délicieuse table d’hôtes face aux palmiers."],
    ["The penthouse is one of the best rooms I have stayed in anywhere in the world. The terrace alone is worth the trip. Breakfast was outstanding. Highly recommended.", "Piscine propre, climatisation discrète et transfert aéroport ponctuel. Mon adresse à chaque passage à Lomé."],
    ["We came for our anniversary and the hotel made it feel special without being over the top. The villa was private, spacious, and the plunge pool was a dream. Thank you.", "Suite spacieuse avec kitchenette, piscine propre et petit-déjeuner servi sur la terrasse du haut."],

    // Dining Menu (.framercms)
    ["THE MENU", "LA CARTE"],
    ["The Menu", "La Carte"],
    ["House sourdough, whipped butter, seasonal jam. Served with your choice of coffee or tea.", "Pain frais, beurre, confitures maison, fruits tropicaux de saison, œufs au choix, café ou thé sur la terrasse haute."],
    ["Eggs Benedict", "Œufs Bénédicte & Tartines Grillées"],
    ["Poached eggs, smoked ham, hollandaise on toasted brioche. A breakfast classic, done properly.", "Œufs frais préparés à la minute, pain brioché doré et fruits du marché d’Avépozo."],
    ["Burrata & Tomato", "Salade Avocat, Mangue & Tomates Fraîches"],
    ["Fresh burrata, heirloom tomatoes, basil oil, sea salt. Simple and seasonal.", "Produits locaux ultra-frais relevés à l’huile d’olive et herbes du jardin."],
    ["Roasted Sea Bass", "Bar & Dorade Grillée d’Avépozo"],
    ["Line-caught sea bass, fennel puree, caperberries, brown butter. The signature evening dish.", "Poisson frais de la côte togolaise grillé aux aromates, servi avec légumes sautés et riz parfumé."],
    ["Negroni", "Jus de bissap glacé & cocktails"],
    ["Campari, sweet vermouth, gin, orange peel. Stirred, never shaken. The bar's most ordered drink.", "Jus naturel d’hibiscus infusé au gingembre et citron vert, ou cocktails frais au bord de la piscine."],
    ["Chocolate Fondant", "Moelleux Chocolat & Sorbet Tropical"],
    ["Warm dark chocolate fondant, vanilla bean ice cream, cocoa soil. Allow 12 minutes.", "Cœur fondant au cacao d’Afrique de l’Ouest accompagné d’une glace vanille onctueuse."],
    ["7:00", "07:00"],
    ["11:00", "10:30"],
    ["12:00", "12:30"],
    ["3:00", "15:00"],
    ["6:00", "19:00"],
    ["10:30", "22:00"],
    ["10:00", "08:00"],
    ["am", ""],
    ["pm", ""],

    // About Team (.framercms)
    ["Head Chef", "Cuisine & Table d’Hôtes"],
    ["Marco trained in Bologna and Lyon before leading kitchens in London and Singapore. He joined Villa la Palmeraie to build a restaurant that cooks honestly and sources locally. His tasting menu changes every month.", "Cuisine familiale préparée à la demande : plats européens et spécialités togolaises servis en terrasse."],
    ["Jonathan has been with The Hotel since its opening. Before joining us he spent fifteen years in hospitality management across Europe and Asia. He believes a great hotel is one where the guest never has to ask twice.", "Accueil dès votre arrivée à l’aéroport de Lomé-Tokoin, en français, anglais ou allemand. Nous restons disponibles tout au long de votre séjour."],
    ["Elena Vasquez", "Service & entretien"],
    ["Head of Guest Experience", "Entretien quotidien des suites"],
    ["Elena manages all guest-facing operations and ensures that every stay runs without friction. She has a background in luxury travel consultancy and knows that the details are what guests remember.", "Les chambres sont nettoyées chaque jour, avec du linge frais et une climatisation vérifiée avant votre arrivée."],

    // Journal / Blog (.framercms)
    ["The Art of a Good Hotel Stay", "Pourquoi choisir une petite maison d’hôtes à Lomé"],
    ["How We Think About Food", "Cuisine européenne et togolaise sur notre terrasse"],
    ["A practical guide to slowing down, unpacking properly, and actually enjoying where you are.", "Les avantages d’une adresse à 4 suites à Avépozo pour se reposer entre mer, piscine et rendez-vous professionnels."],
    ["Our head chef on the suppliers, the seasons, and why simplicity wins every time.", "Du petit-déjeuner matinal aux grillades du soir face aux palmiers : notre philosophie de la table d’hôtes."],
    ["Six things worth seeing, eating, and doing within walking distance of the hotel.", "Plage d’Avépozo, artisanat local et accès rapide au cœur de Lomé depuis la Route Nationale 2."],
    ["Mar 10, 2025", "10 Mars 2025"],
    ["Apr 28, 2025", "28 Avr. 2025"],
    ["May 15, 2025", "15 Mai 2025"],
    ["The Case for Staying Longer", "Prendre le temps de s’installer"],
    ["Most guests book two nights. The ones who stay four come back the following year. There is a rhythm to a good hotel stay that only kicks in on the third day.", "Avec seulement 4 suites spacieuses, chacun retrouve vite ses repères entre la piscine mosaïque et la brise océanique."],
    ["Unpack Everything", "Le confort d’une suite complète"],
    ["This sounds small but it changes the trip. Hanging your clothes, putting your toiletries in the bathroom, and placing your book on the nightstand signals to your brain that you are somewhere, not passing through.", "Kitchenette, grand bureau et connexion haut débit permettent de concilier travail et détente sur plusieurs jours ou semaines."],
    ["Eat at the Hotel", "Profiter de la table d’hôtes"],
    ["Not every meal, but more than you think. The restaurant exists because we care about it. The breakfast on the terrace on a clear morning is worth waking up for.", "Nos hôtes apprécient de dîner au calme sur la terrasse haute après une journée à Lomé."],
    ["Ask the Concierge for Something Unusual", "Un accueil sur mesure"],
    ["They know things that are not on any list. The right viewpoint at the right time of day. The market that only happens on Thursdays. Ask.", "Transfert aéroport, conseils d’itinéraires et bonnes adresses togolaises partagés chaque jour."],
    ["Chef Marco Ricci", "La Cuisine de la Villa"],
    ["Cooking with the Season", "Fraîcheur du marché & fait maison"],
    ["I have been cooking professionally for twenty years and the lesson is always the same: the best ingredient is the one that is perfectly ripe right now. That is the only rule in our kitchen.", "Nous préparons chaque repas sur commande avec les meilleurs produits frais disponibles à Lomé."],
    ["The Suppliers", "Producteurs locaux & savoir-faire"],
    ["We source vegetables from a family farm forty kilometres from the city. The cheese comes from a small dairy in the hills. The bread is baked in-house from a sourdough starter that is older than the hotel itself.", "Poissons pêchés sur la côte, fruits tropicaux cueillis mûrs et recettes européennes réalisées avec soin."],
    ["What is on the Menu Now", "Petit-déjeuner, déjeuner et dîner"],
    ["This month we are leaning into stone fruits and early autumn herbs. The new tasting menu launches on the first Friday of the month. Book early.", "Commandez votre repas selon vos envies : service sur la terrasse haute ou au bord de la piscine."],
    ["A Note on Simplicity", "Simplicité & authenticité"],
    ["The best dishes are the ones where you can taste every component. We do not plate for photography. We plate for the person sitting at the table.", "Une cuisine sincère qui rassemble nos voyageurs autour d’une belle table."],
    ["The Neighbourhood", "Le quartier d’Avépozo Yovokomé"],
    ["The hotel sits at the edge of the old quarter, where cobblestone streets meet contemporary galleries and neighbourhood restaurants. Here is what we recommend.", "Située au calme le long de la Route Nationale 2, Villa la Palmeraie se trouve à 10 km du centre et de l’aéroport de Lomé-Tokoin."],
    ["Where to Eat", "Entre plage et ville"],
    ["For breakfast, head to the corner bakery two blocks south. The pastries are made fresh every morning and the coffee is properly good. For dinner, the trattoria on the main square has been run by the same family for three generations.", "Rejoignez les plages paisibles d’Avépozo à pied en quelques minutes ou dînez à notre table d’hôtes."],
    ["What to See", "Découvrir Lomé et le littoral"],
    ["The city museum is a ten-minute walk and worth two hours of your time. The Sunday market in the central square runs from 8am to 2pm and is the best way to see how the city actually lives.", "Le Grand Marché de Lomé, le Monument de l’Indépendance et la côte vers Aného se rejoignent aisément en voiture."],
    ["Getting Around", "Transferts & déplacements"],
    ["Most of what you need is walkable. Our concierge can arrange a bicycle for the day or book a private car for further destinations.", "Profitez de notre navette aéroport gratuite à l’arrivée et de notre parking privé sécurisé 24h/24."],

    // Legal Pages (.framercms)
    ["Last updated: June 2025", "Mise à jour : Décembre 2026"],
    ["What We Collect", "Données collectées"],
    ["When you make a booking or contact us, we collect your name, email address, phone number, and any preferences you share with us. We also collect standard analytics data when you visit this website.", "Lors d’une demande de réservation ou de transfert, Villa la Palmeraie recueille uniquement votre nom, adresse e-mail, téléphone et préférences de séjour."],
    ["How We Use It", "Finalité d’utilisation"],
    ["We use your information to manage your reservation, communicate with you about your stay, and improve our service. We do not sell your data to third parties.", "Vos informations servent exclusivement à organiser votre accueil à Avépozo, préparer votre suite et planifier votre navette aéroport. Aucune donnée n’est cédée à des tiers."],
    ["Cookies", "Cookies & Navigation"],
    ["This website uses cookies for analytics and to remember your preferences. You can disable cookies in your browser settings at any time.", "Ce site utilise uniquement les paramètres techniques indispensables au confort de navigation."],
    ["Your Rights", "Vos droits"],
    ["You have the right to access, correct, or delete your personal data at any time. Contact us at", "Vous pouvez demander l’accès, la modification ou la suppression de vos données à tout moment en écrivant à"],
    ["to make a request.", "pour toute demande."],
    ["For any privacy-related questions, email us at", "Pour toute question relative à vos données personnelles, écrivez à"],
    ["Bookings", "Réservations"],
    ["All bookings are subject to availability. A valid credit card is required to secure your reservation. Full payment is taken at check-in unless otherwise agreed at the time of booking.", "Toute demande de séjour pour nos 4 suites s’effectue sans intermédiaire et est confirmée directement par Villa la Palmeraie selon disponibilité."],
    ["Cancellation Policy", "Conditions d’annulation"],
    ["Cancellations made more than 48 hours before arrival are free of charge. Cancellations within 48 hours of arrival will be charged one night's room rate. No-shows will be charged the full booking amount.", "Merci de prévenir la réception au moins 48 heures à l’avance en cas de modification ou d’annulation au +228 93 02 27 27."],
    ["Check-In & Check-Out", "Arrivée & Départ"],
    ["Check-in is from 3pm. Check-out is by 11am. Late check-out is subject to availability and may incur an additional charge.", "L’accueil est assuré dès 14h00 et le départ jusqu’à 12h00. Arrivée anticipée ou transfert nocturne organisés sur demande."],
    ["Liability", "Sécurité & Responsabilité"],
    ["The Hotel is not responsible for loss or damage to personal belongings. Guests are responsible for any damage caused to hotel property during their stay.", "Villa la Palmeraie assure un parking privé surveillé 24h/24 et met un coffre-fort individuel à disposition dans chaque suite."],
    ["For any questions regarding these terms, contact us at", "Pour toute précision concernant votre séjour, contactez-nous à"],
  ]);

  const ALT_FR_MAP = [
    ["Suite Horizon Mer de la Villa la Palmeraie", "Suite Horizon Mer — Villa la Palmeraie"],
    ["Suite Vue Piscine de la Villa la Palmeraie", "Suite Vue Piscine — Villa la Palmeraie"],
    ["Family Room de la Villa la Palmeraie", "Suite Familiale Jardin — Villa la Palmeraie"],
    ["Junior Suite de la Villa la Palmeraie", "Suite Jardin Indigo — Villa la Palmeraie"],
    ["Garden Villa de la Villa la Palmeraie", "Pavillon Piscine & Jardin — Villa la Palmeraie"],
    ["Penthouse Suite de la Villa la Palmeraie", "Suite Résidence Long Séjour — Villa la Palmeraie"],
    ["General manager photo", "Portrait de la direction et de l’accueil — Villa la Palmeraie"],
    ["Head chef photo", "Portrait du chef de cuisine — Villa la Palmeraie"],
    ["Head of guest experience photo", "Portrait du service et de l’entretien — Villa la Palmeraie"],
    ["Plat dressé sur assiette en céramique blanche", "Cuisine maison — Table d’hôtes Villa la Palmeraie"],
    ["Plat cuisiné servi sur assiette en céramique grise", "Petit-déjeuner sur la terrasse — Villa la Palmeraie"],
    ["Dîner romantique", "Dîner en terrasse face aux palmiers"],
    ["Voiture blanche roulant dans un tunnel", "Transfert aéroport Lomé-Tokoin & parking privé"],
    ["Lave-linge à hublot frontal dans la buanderie", "Équipements & entretien des suites"],
    ["Tables et chaises en terrasse près du bâtiment, en journée", "Terrasse ombragée et jardin tropical — Avépozo"],
  ];

  function applyPalmeraLocaleCMS() {
    if (!document.body) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    const toUpdate = [];
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest("script, style, [data-palmera-route], #palmera-dock, #palmera-morph-dialog, #palmera-lightbox")) continue;
      const raw = node.nodeValue;
      const trimmed = raw.trim();
      if (!trimmed) continue;

      if (CMS_EXACT_MAP.has(trimmed)) {
        toUpdate.push([node, raw.replace(trimmed, CMS_EXACT_MAP.get(trimmed))]);
      } else if (trimmed === "Name" && parent.closest("form")) {
        toUpdate.push([node, raw.replace("Name", "Votre message")]);
      } else if (trimmed.includes("&amp;")) {
        toUpdate.push([node, raw.replace(/&amp;/g, "&")]);
      } else if (trimmed.includes("Marco trained in Bologna")) {
        toUpdate.push([node, "Cuisine familiale préparée à la demande : plats européens et spécialités togolaises servis en terrasse."]);
      } else if (trimmed.includes("The Hotel")) {
        toUpdate.push([node, raw.replace(/The Hotel/g, "Villa la Palmeraie")]);
      } else if (trimmed.includes("privacy@thehotel.com") || trimmed.includes("info@thehotel.com")) {
        toUpdate.push([node, raw.replace(/(?:privacy|info)@thehotel\.com/g, "villalapalmeraie@yahoo.fr")]);
      }
    }
    for (const [n, val] of toUpdate) {
      if (n.nodeValue !== val) n.nodeValue = val;
    }

    // Tarifs menu /dining en FCFA + horaires cohérents
    if (normalizeRoute(location.pathname) === "/dining") {
      const DINING_FCFA = { "9": "4 500 FCFA", "18": "5 500 FCFA", "22": "6 000 FCFA", "38": "9 500 FCFA", "14": "3 500 FCFA", "16": "4 500 FCFA" };
      document.querySelectorAll(".framer-xxd7pu").forEach((priceWrap) => {
        const cur = priceWrap.querySelector('[data-framer-name="Currency"]');
        const valEl = priceWrap.querySelector(".framer-j141nw h3, .framer-j141nw p");
        if (cur) cur.style.display = "none";
        if (valEl) {
          const k = (valEl.textContent || "").trim();
          if (DINING_FCFA[k]) valEl.textContent = DINING_FCFA[k];
        }
      });
      // Corriger les horaires affichés (Petit-Déjeuner 07:00-10:30, Terrasse & Bar 08:00-22:00)
      document.querySelectorAll("p, h3, div").forEach((el) => {
        if (el.children.length > 0) return;
        const t = (el.textContent || "").trim();
        if (t === "22:00" && el.closest("div")?.parentElement?.textContent?.includes("07:00")) {
          el.textContent = "10:30";
        } else if (t === "15:00" && el.closest("div")?.parentElement?.textContent?.includes("08:00")) {
          el.textContent = "22:00";
        }
      });
    }

    // Masquer "/ nuit" si "Sur demande" et éviter le doublon "FCFA 39 000 FCFA"
    document.querySelectorAll('[data-framer-name="Price"]').forEach((box) => {
      const amt = box.querySelector('[data-framer-name="Amount"]');
      const cur = box.querySelector('[data-framer-name="Currency"]');
      const night = box.querySelector('[data-framer-name="Night"]');
      if (amt) {
        const txt = amt.textContent || "";
        if (cur && (/FCFA/i.test(txt.replace(cur.textContent || "", "")) || /Sur demande/i.test(txt))) {
          cur.style.display = "none";
        }
        if (night) {
          night.style.display = /Sur demande/i.test(txt) ? "none" : "";
        }
      }
    });

    // Normaliser les attributs alt et liens externes résiduels
    document.querySelectorAll("img[alt]").forEach((img) => {
      for (const [en, fr] of ALT_FR_MAP) {
        if (img.alt === en) img.alt = fr;
      }
    });
    // Hero dédié sur /about (distinct du Hero d'accueil)
    if (pathNow() === "/about") {
      document.querySelectorAll('img[src*="BpyFXgVjTsWyjqKRvSNpMKx3S0"]').forEach((img) => {
        if (img.closest("#palmera-compare-section")) return;
        img.srcset = "";
        img.src = "/palmera/images/gm-05-about-hero.jpg";
      });
    }
    // Portraits équipe sur /about : en navigation SPA, le CMS Framer réinjecte
    // les photos d'origine du template (fu7704…, wScVVvc…, ttsbg…). On les
    // remplace par les portraits Villa. Limité à /about : /dining réutilise
    // wScVVvc… comme photo de plat et ne doit pas être touché.
    if (pathNow() === "/about") {
      const teamSwaps = [
        ["fu7704LOuub0FoDZ4GzEd2uTIls", "/palmera/images/team-jonathan.jpg"],
        ["wScVVvcV3otS0pfxbkwUsgUvbQ", "/palmera/images/team-marco.jpg"],
        ["ttsbgAMiND9H5E4LyiSyhpQXM8Q", "/palmera/images/team-service.jpg"],
      ];
      for (const [from, to] of teamSwaps) {
        document.querySelectorAll(`img[src*="${from}"]`).forEach((img) => {
          img.srcset = "";
          img.src = to;
        });
      }
    }
    document.querySelectorAll("a[href]").forEach((a) => {
      const h = (a.getAttribute("href") || "").trim();
      if (/booking\.com|damircosic\.com|framer\.link|framer\.com/i.test(h)) {
        a.setAttribute("href", "/contact/");
        a.removeAttribute("target");
      } else if (/mailto:(?:privacy|info)@thehotel\.com/i.test(h) || h === "mailto:") {
        a.setAttribute("href", "mailto:villalapalmeraie@yahoo.fr");
      } else if (h === "call:" || h === "tel:") {
        a.setAttribute("href", "tel:+22893022727");
      }
    });
  }

  // ------------------------------------------------------------------
  // 1. ScrollProgress (motion-primitives/scroll-progress)
  // ------------------------------------------------------------------
  function initScrollProgress() {
    if (document.getElementById("palmera-scroll-progress")) return;
    const bar = document.createElement("div");
    bar.id = "palmera-scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    let current = 0, velocity = 0, rafId = null;
    const getProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max));
    };
    const step = () => {
      const target = getProgress();
      if (prefersReduced()) {
        bar.style.transform = `scaleX(${target})`;
        rafId = null;
        return;
      }
      velocity = (velocity + (target - current) * 0.14) * 0.72;
      current += velocity;
      if (Math.abs(target - current) < 0.0005 && Math.abs(velocity) < 0.0005) {
        current = target; velocity = 0;
        bar.style.transform = `scaleX(${current})`;
        rafId = null;
        return;
      }
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, current))})`;
      rafId = window.requestAnimationFrame(step);
    };
    const kick = () => { if (rafId === null) rafId = window.requestAnimationFrame(step); };
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick, { passive: true });
    kick();
  }

  // ------------------------------------------------------------------
  // 2. Cursor flottant contextuel (motion-primitives/cursor)
  // ------------------------------------------------------------------
  let cursorRoot = null, cursorLabelEl = null, cursorKick = null;
  let cursorX = -200, cursorY = -200, targetX = -200, targetY = -200, cursorActive = false;

  function initCustomCursor() {
    if (!finePointer() || window.innerWidth <= 809 || prefersReduced() || cursorRoot) return;
    cursorRoot = document.createElement("div");
    cursorRoot.id = "palmera-custom-cursor";
    cursorRoot.setAttribute("aria-hidden", "true");
    cursorRoot.innerHTML = `<span class="palmera-cursor-pill">Découvrir</span>`;
    cursorLabelEl = cursorRoot.firstElementChild;
    document.body.appendChild(cursorRoot);

    let cursorRaf = null;
    function loop() {
      cursorX += (targetX - cursorX) * 0.22;
      cursorY += (targetY - cursorY) * 0.22;
      const settled = Math.abs(targetX - cursorX) < 0.1 && Math.abs(targetY - cursorY) < 0.1;
      if (settled) { cursorX = targetX; cursorY = targetY; }
      cursorRoot.style.transform = `translate3d(${cursorX.toFixed(1)}px, ${cursorY.toFixed(1)}px, 0) scale(${cursorActive ? 1 : 0.85})`;
      cursorRaf = settled ? null : window.requestAnimationFrame(loop);
    }
    const kickCursor = () => { if (cursorRaf === null) cursorRaf = window.requestAnimationFrame(loop); };
    cursorKick = kickCursor;
    window.addEventListener("pointermove", (e) => {
      targetX = e.clientX + 14;
      targetY = e.clientY + 14;
      kickCursor();
    }, { passive: true });
    kickCursor();
  }
  const showCursor = (label) => {
    if (!cursorRoot) return;
    cursorLabelEl.textContent = label;
    cursorActive = true;
    cursorRoot.classList.add("is-active");
    if (cursorKick) cursorKick();
  };
  const hideCursor = () => {
    if (!cursorRoot) return;
    cursorActive = false;
    cursorRoot.classList.remove("is-active");
    if (cursorKick) cursorKick();
  };

  // ------------------------------------------------------------------
  // 3. Dock flottant mobile (#11 motion-primitives/dock, Lucide stroke 1.7)
  // ------------------------------------------------------------------
  const DOCK_ITEMS = [
    { href: "/", label: "Accueil", svg: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-5.5a2.5 2.5 0 0 1 5 0V21"/>' },
    { href: "/rooms", label: "Suites", svg: '<path d="M2 19V7m0 7h20v5M22 14v-2a3 3 0 0 0-3-3h-8v5"/><path d="M6 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>' },
    { href: "/services", label: "Services", svg: '<path d="M2 19h20"/><path d="M4 16a8 8 0 0 1 16 0Z"/><path d="M12 8V5m-2 0h4"/>' },
    { href: "/dining", label: "Table", svg: '<path d="M5 3v7a3 3 0 0 0 6 0V3M8 3v18"/><path d="M16 3v7a2 2 0 0 0 2 2h1v9m0-18v9"/>' },
    { href: "/about", label: "Histoire", svg: '<path d="M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M3 11l9-6 9 6Z"/>' },
    { href: "/gallery", label: "Galerie", svg: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 16-4.5-4.5a1.5 1.5 0 0 0-2.1 0L7 19"/>' },
    { href: "/contact", label: "Contact", svg: '<rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="m3.5 6 8.5 6.5L20.5 6"/>' },
  ];

  function positionDockPill(dock, activeBtn, animate) {
    const pill = dock && dock.querySelector("#palmera-dock-pill");
    if (!pill || !activeBtn) return;
    const x = activeBtn.offsetLeft;
    const y = activeBtn.offsetTop;
    const w = activeBtn.offsetWidth;
    const h = activeBtn.offsetHeight;
    if (!animate && Number(pill.dataset.lastX) === x && Number(pill.dataset.lastW) === w) {
      return;
    }
    if (!animate || prefersReduced()) pill.classList.add("no-anim");
    else pill.classList.remove("no-anim");
    if (w > 0 && h > 0) {
      pill.dataset.lastX = String(x);
      pill.dataset.lastW = String(w);
      pill.style.top = `${y}px`;
      pill.style.height = `${h}px`;
      pill.style.width = `${w}px`;
      pill.style.transform = `translate3d(${x}px, 0, 0)`;
    }
    if (!animate) {
      void pill.offsetWidth;
      window.requestAnimationFrame(() => pill.classList.remove("no-anim"));
    }
  }

  function initOrUpdateDock(forcedPath, animatePill) {
    if (!forcedPath && window.__palmeraNavigatingTo) {
      forcedPath = window.__palmeraNavigatingTo;
    }
    let dock = document.getElementById("palmera-dock");
    let created = false;
    if (!dock) {
      created = true;
      dock = document.createElement("nav");
      dock.id = "palmera-dock";
      dock.setAttribute("aria-label", "Navigation mobile rapide");
      dock.innerHTML =
        `<span class="palmera-dock-pill no-anim" id="palmera-dock-pill" aria-hidden="true"></span>` +
        DOCK_ITEMS.map(
          (it) => `<button type="button" class="palmera-dock-item" data-href="${it.href}" aria-label="${it.label}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${it.svg}</svg>
          <span class="palmera-dock-active-label">${it.label}</span>
        </button>`
        ).join("");
      document.body.appendChild(dock);
      dock.querySelectorAll(".palmera-dock-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          navigateSPA(btn.dataset.href);
        });
      });
      if (!window.__palmeraDockResizeBound) {
        window.__palmeraDockResizeBound = true;
        window.addEventListener("resize", () => {
          const d = document.getElementById("palmera-dock");
          const act = d && d.querySelector(".palmera-dock-item.is-active");
          if (d && act) positionDockPill(d, act, false);
        }, { passive: true });
      }
    }
    const prevActive = dock.querySelector(".palmera-dock-item.is-active");
    const activeRoute = normalizeRoute(forcedPath || location.pathname);
    let activeBtn = null;
    dock.querySelectorAll(".palmera-dock-item").forEach((btn) => {
      const isAct = btn.dataset.href === activeRoute;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-current", isAct ? "page" : "false");
      if (isAct) activeBtn = btn;
    });
    if (activeBtn) {
      const changedBtn = !created && prevActive && activeBtn !== prevActive;
      const shouldAnimate = Boolean(!created && (animatePill === true || (changedBtn && animatePill !== false)));
      if (created) {
        // Mesure après peinture des polices/layout pour caler la pilule sans saut
        positionDockPill(dock, activeBtn, false);
        window.requestAnimationFrame(() => positionDockPill(dock, activeBtn, false));
      } else {
        positionDockPill(dock, activeBtn, shouldAnimate);
      }
    }
  }

  // ------------------------------------------------------------------
  // 4. Morphing Dialog (#9) & Gallery Lightbox Pro (#20)
  // ------------------------------------------------------------------
  let morphModal = null, lbModal = null, lbImages = [], lbIdx = 0;

  // Safari ne supporte pas encore `closedby` : repli light-dismiss (pointerdown + pointerup hors dialog).
  function bindLightDismissFallback(dialog) {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => { pressedOutside = outside(e); });
    dialog.addEventListener("pointerup", (e) => { if (pressedOutside && outside(e) && dialog.open) dialog.close(); });
  }

  function ensureModals() {
    if (!morphModal) {
      morphModal = document.createElement("dialog");
      morphModal.id = "palmera-morph-dialog";
      morphModal.className = "palmera-modal-backdrop";
      morphModal.setAttribute("aria-labelledby", "pm-title");
      morphModal.setAttribute("closedby", "any");
      morphModal.innerHTML = `<div class="palmera-morph-card">
        <div class="palmera-morph-media"><img id="pm-img" alt=""></div>
        <div class="palmera-morph-body">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px">
              <span id="pm-cat" style="font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:var(--palmera-bronze-11)"></span>
              <button type="button" class="palmera-modal-close" id="pm-close" command="close" commandfor="palmera-morph-dialog" autofocus>Fermer (Échap)</button>
            </div>
            <h1 id="pm-title" style="font-family:'Zodiak',serif;font-size:28px;font-weight:700;margin:0 0 8px"></h1>
            <p id="pm-price" class="palmera-tabular" style="font-size:16px;font-weight:600;color:var(--palmera-jade-11);margin:0 0 14px"></p>
            <p style="font-size:14px;line-height:1.6;color:var(--palmera-sand-11);margin:0">Inclut Wi-Fi haut débit gratuit, climatisation silencieuse, kitchenette équipée, accès piscine mosaïque et transfert offert depuis l’aéroport de Lomé-Tokoin.</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a id="pm-link" href="/rooms" style="display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:4px;background:var(--palmera-jade-12);color:var(--palmera-sand-1);font-size:13px;font-weight:600;text-decoration:none;box-shadow:0 3px 0 #10241d">Voir la suite →</a>
          </div>
        </div>
      </div>`;
      document.body.appendChild(morphModal);
      bindLightDismissFallback(morphModal);
      document.getElementById("pm-close").addEventListener("click", closeMorph);
    }

    if (!lbModal) {
      lbModal = document.createElement("dialog");
      lbModal.id = "palmera-lightbox";
      lbModal.className = "palmera-modal-backdrop";
      lbModal.setAttribute("aria-label", "Visionneuse photo");
      lbModal.setAttribute("closedby", "any");
      lbModal.innerHTML = `<div class="palmera-lb-frame">
        <img class="palmera-lb-img" id="plb-img" alt="">
        <div class="palmera-lb-controls">
          <button type="button" class="palmera-lb-btn" id="plb-prev" aria-label="Photo précédente">← Précédent</button>
          <span id="plb-count" class="palmera-tabular" style="font-size:13px" aria-live="polite"></span>
          <button type="button" class="palmera-lb-btn" id="plb-next" aria-label="Photo suivante">Suivant →</button>
          <button type="button" class="palmera-lb-btn" id="plb-close" command="close" commandfor="palmera-lightbox" autofocus>Fermer (Échap)</button>
        </div>
      </div>`;
      document.body.appendChild(lbModal);
      bindLightDismissFallback(lbModal);
      document.getElementById("plb-close").addEventListener("click", closeLb);
      document.getElementById("plb-prev").addEventListener("click", () => showLb(lbIdx - 1));
      document.getElementById("plb-next").addEventListener("click", () => showLb(lbIdx + 1));
    }
  }

  function openMorph({ title, cat, price, imgSrc, href }) {
    ensureModals();
    document.getElementById("pm-img").src = imgSrc;
    document.getElementById("pm-img").alt = title;
    document.getElementById("pm-cat").textContent = cat || "SUITE";
    document.getElementById("pm-title").textContent = title;
    document.getElementById("pm-price").textContent = price || "";
    const link = document.getElementById("pm-link");
    link.href = href;
    if (!morphModal.open) morphModal.showModal();
  }
  function closeMorph() {
    if (morphModal && morphModal.open) morphModal.close();
  }

  function showLb(idx) {
    if (!lbImages.length) return;
    lbIdx = (idx + lbImages.length) % lbImages.length;
    document.getElementById("plb-img").src = lbImages[lbIdx].src;
    document.getElementById("plb-img").alt = lbImages[lbIdx].alt || "Photographie Villa la Palmeraie";
    document.getElementById("plb-count").textContent = `${lbIdx + 1} / ${lbImages.length}`;
  }
  function openLb(images, idx) {
    ensureModals();
    lbImages = images;
    showLb(idx);
    if (!lbModal.open) lbModal.showModal();
  }
  function closeLb() {
    if (lbModal && lbModal.open) lbModal.close();
  }

  // Échap / geste retour : gérés nativement par <dialog> en mode modal, ne pas intercepter.
  document.addEventListener("keydown", (e) => {
    if (lbModal && lbModal.open) {
      if (e.key === "ArrowLeft") showLb(lbIdx - 1);
      else if (e.key === "ArrowRight") showLb(lbIdx + 1);
    }
  });

  // ------------------------------------------------------------------
  // 5. Interactions visuelles douces (Tilt Cards, Spotlight, Stamp, Numbers)
  // ------------------------------------------------------------------
  function bindTiltCard(el, cursorLabel) {
    if (el.dataset.palmeraTilt === "1") return;
    el.dataset.palmeraTilt = "1";
    el.classList.add("palmera-spotlight", "palmera-border-trail", "palmera-border-trail--hover");
    if (!finePointer() || prefersReduced()) return;

    el.addEventListener("pointerenter", () => showCursor(cursorLabel));
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--spot-x", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--spot-y", `${(py * 100).toFixed(1)}%`);
      el.style.setProperty("--spot-opacity", "1");
      if (el.classList.contains("palmera-foil")) {
        el.style.setProperty("--foil-x", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--foil-y", `${(py * 100).toFixed(1)}%`);
      }
      el.style.transform = `perspective(950px) rotateX(${((0.5 - py) * 5.5).toFixed(2)}deg) rotateY(${((px - 0.5) * 6.5).toFixed(2)}deg) translateY(-3px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--spot-opacity", "0");
      el.style.transform = "";
      hideCursor();
    });
  }

  function bindSpotlight(el) {
    if (el.dataset.palmeraSpot === "1") return;
    el.dataset.palmeraSpot = "1";
    el.classList.add("palmera-spotlight");
    if (!finePointer() || prefersReduced()) return;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      el.style.setProperty("--spot-y", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      el.style.setProperty("--spot-opacity", "1");
    });
    el.addEventListener("pointerleave", () => { el.style.setProperty("--spot-opacity", "0"); });
  }

  function createStampClipPath(depth = 2.0, horizontalCount = 14, verticalCount = 4) {
    const hStep = 100 / horizontalCount, vStep = 100 / verticalCount;
    const pts = [[0, 0]];
    for (let i = 0; i < horizontalCount; i++) { const s = i * hStep; pts.push([s + hStep * 0.25, 0], [s + hStep * 0.5, depth], [s + hStep * 0.75, 0], [s + hStep, 0]); }
    for (let i = 0; i < verticalCount; i++) { const s = i * vStep; pts.push([100, s + vStep * 0.25], [100 - depth, s + vStep * 0.5], [100, s + vStep * 0.75], [100, s + vStep]); }
    for (let i = 0; i < horizontalCount; i++) { const s = 100 - i * hStep; pts.push([s - hStep * 0.25, 100], [s - hStep * 0.5, 100 - depth], [s - hStep * 0.75, 100], [s - hStep, 100]); }
    for (let i = 0; i < verticalCount; i++) { const s = 100 - i * vStep; pts.push([0, s - vStep * 0.25], [depth, s - vStep * 0.5], [0, s - vStep * 0.75], [0, s - vStep]); }
    return `polygon(${pts.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(", ")})`;
  }

  function applyHeroStampAndBadge() {
    const p = [...document.querySelectorAll("p")].find((el) => isVis(el) && /5,0\s*\/\s*5|4\.9 out of 5/i.test(el.textContent));
    if (p) {
      let badge = p.parentElement;
      while (badge && badge.parentElement) {
        const r = badge.parentElement.getBoundingClientRect();
        if (r.width > 0 && r.width < 390 && r.height > 0 && r.height < 82) badge = badge.parentElement;
        else break;
      }
      const br = badge ? badge.getBoundingClientRect() : null;
      if (badge && br && br.width <= 390 && br.height <= 82 && badge.dataset.palmeraStamp !== "1") {
        badge.dataset.palmeraStamp = "1";
        badge.classList.add("palmera-stamp");
        badge.style.clipPath = createStampClipPath(2.0, 14, 4);
        if (badge.parentElement && badge.parentElement.getBoundingClientRect().width < 520) {
          badge.parentElement.classList.add("palmera-stamp-wrap");
        }
      }
    }

    if (pathNow() === "/") {
      const existingBadge = document.getElementById("palmera-avail-badge");
      if (existingBadge && isVis(existingBadge)) return;
      if (existingBadge) existingBadge.remove();
      const welcome = [...document.querySelectorAll("p")].find((n) =>
        isVis(n) && /avépozo · lomé|villa la palmeraie · avépozo|welcome to the hotel/i.test(n.textContent)
      );
      const heroWrap = welcome?.closest('[data-framer-name="Hero Section Headline"], .framer-u9k5ob')
        || welcome?.closest('[data-framer-component-type="RichTextContainer"]')?.parentElement;
      if (heroWrap) {
        const b = document.createElement("div");
        b.id = "palmera-avail-badge";
        b.className = "palmera-avail-badge";
        b.dataset.palmeraRoute = "/";
        b.dataset.palmeraRole = "avail-badge";
        b.innerHTML = `<span class="palmera-avail-dot"></span><span>4 suites · Réservation directe</span>`;
        if (heroWrap.classList.contains("framer-u9k5ob")) heroWrap.prepend(b);
        else heroWrap.insertAdjacentElement("beforebegin", b);
      }
    }
  }

  function animateNumberText(el, targetNum, prefix, suffix) {
    if (prefersReduced() || el.dataset.palmeraCounted === "1") return;
    el.dataset.palmeraCounted = "1";
    el.classList.add("palmera-tabular");
    const dur = 700, start = performance.now();
    const frame = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const val = Math.round(targetNum * (1 - Math.pow(1 - t, 3)));
      el.textContent = `${prefix}${val}${suffix}`;
      if (t < 1) window.requestAnimationFrame(frame);
      else el.textContent = `${prefix}${targetNum}${suffix}`;
    };
    window.requestAnimationFrame(frame);
  }

  // ------------------------------------------------------------------
  // 6. Widgets par Route (Suites, Avis, Signature, À propos, Galerie, FAQ, Contact, Haikei)
  // ------------------------------------------------------------------
  function enhanceRoomsPage() {
    if (pathNow() !== "/rooms") return;
    const cards = [...document.querySelectorAll("a.framer-1q6ekau")].filter(
      (c) => c.classList.contains("palmera-room-hidden") || (isVis(c) && c.getBoundingClientRect().width > 80)
    );
    const isRoomsHeading = [...document.querySelectorAll("h1")].some((h) => isVis(h) && /trouvez votre suite|find your room/i.test(h.textContent));
    if (!cards.length || (cards.length < 4 && !isRoomsHeading)) return;

    const missingQuick = cards.some((c) => !(c.parentElement && c.parentElement.querySelector(".palmera-quick-btn")));
    const existingTb = document.getElementById("palmera-rooms-toolbar");
    if (existingTb && existingTb.dataset.cardCount === String(cards.length) && !missingQuick) return;
    if (existingTb) existingTb.remove();

    const meta = cards.map((card, idx) => {
      const readPriceNum = () => {
        const numNode = card.querySelector("[data-palmera-val]");
        if (numNode && Number(numNode.dataset.palmeraVal) > 0) return Number(numNode.dataset.palmeraVal);
        const raw = card.textContent.replace(/\s+/g, " ");
        const mFcfa = raw.match(/([1-9]\d(?:\s?\d{3})+)/);
        if (mFcfa) return Number(mFcfa[1].replace(/\s+/g, ""));
        const mLegacy = raw.match(/(?:\$|FCFA)\s*([1-9]\d*)/);
        return mLegacy ? Number(mLegacy[1]) : 45000;
      };
      const cat = card.querySelector('[data-styles-preset="yzs59XVdA"]')?.textContent?.trim()?.toUpperCase() || "SUITE";
      const title = card.querySelector('[data-styles-preset="cLFsNoWgS"]')?.textContent?.trim() || `Suite ${idx + 1}`;
      const priceNum = readPriceNum();
      const getImgSrc = () => {
        const im = card.querySelector("img");
        return im?.currentSrc || im?.src || im?.getAttribute("src") || "";
      };
      const href = card.getAttribute("href") || "./rooms";
      card.dataset.roomCat = cat;
      card.dataset.roomPrice = String(priceNum);

      if (/pavillon|long séjour|penthouse|garden villa|indigo/i.test(title)) {
        card.classList.add("palmera-foil");
        card.classList.remove("palmera-border-trail--hover");
      }

      const gridSlot = card.parentElement && card.parentElement.tagName === "DIV" ? card.parentElement : card;
      if (gridSlot !== card && getComputedStyle(gridSlot).position === "static") {
        gridSlot.style.position = "relative";
      }

      let qb = gridSlot.querySelector(".palmera-quick-btn");
      if (!qb) {
        qb = document.createElement("button");
        qb.type = "button";
        qb.className = "palmera-quick-btn";
        qb.dataset.palmeraRoute = "/rooms";
        qb.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Aperçu rapide</span>`;
        gridSlot.appendChild(qb);
      }
      qb.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const liveTitle = card.querySelector('[data-styles-preset="cLFsNoWgS"]')?.textContent?.trim() || title;
        const liveCat = card.querySelector('[data-styles-preset="yzs59XVdA"]')?.textContent?.trim()?.toUpperCase() || cat;
        const livePrice = readPriceNum() || priceNum;
        const formatted = livePrice >= 1000 ? livePrice.toLocaleString("fr-FR") : String(livePrice);
        openMorph({
          title: liveTitle,
          cat: liveCat,
          price: livePrice ? `Dès ${formatted} FCFA / nuit · Tarif sur demande` : "Tarif sur demande",
          imgSrc: getImgSrc(),
          href,
        });
      };
      return { card, gridSlot, cat, priceNum };
    });

    let gridEl = cards[0].parentElement;
    while (gridEl && gridEl !== document.body && getComputedStyle(gridEl).display !== "grid") {
      gridEl = gridEl.parentElement;
    }
    if (!gridEl || !gridEl.parentElement) return;

    const cats = ["ALL", ...new Set(meta.map((m) => m.cat))];
    const toolbar = document.createElement("div");
    toolbar.id = "palmera-rooms-toolbar";
    toolbar.className = "palmera-rooms-bar";
    toolbar.dataset.palmeraRoute = "/rooms";
    toolbar.dataset.cardCount = String(cards.length);

    const tabsHtml = cats.map((c) => {
      const count = c === "ALL" ? meta.length : meta.filter((m) => m.cat === c).length;
      const label = c === "ALL" ? "Toutes les suites" : c.charAt(0) + c.slice(1).toLowerCase();
      return `<button type="button" class="palmera-tab-btn palmera-tabular ${c === "ALL" ? "is-active" : ""}" data-cat="${c}">${label} (${count})</button>`;
    }).join("");

    toolbar.innerHTML = `
      <div class="palmera-tabs" role="tablist" aria-label="Filtrer les suites par catégorie">${tabsHtml}</div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span id="palmera-rooms-count" class="palmera-tabular" style="font-size:13px;color:var(--palmera-sand-11)">Affichage ${meta.length} / ${meta.length}</span>
        <select id="palmera-rooms-sort" class="palmera-sort-select" aria-label="Trier les suites">
          <option value="default">Ordre recommandé</option>
          <option value="asc">Tarif croissant</option>
          <option value="desc">Tarif décroissant</option>
        </select>
      </div>
    `;
    gridEl.parentElement.insertBefore(toolbar, gridEl);

    toolbar.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toolbar.querySelectorAll("[data-cat]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const selected = btn.dataset.cat;
        let visible = 0;
        meta.forEach(({ card, gridSlot, cat }) => {
          const show = selected === "ALL" || cat === selected;
          card.classList.toggle("palmera-room-hidden", !show);
          if (gridSlot && gridSlot !== card) gridSlot.classList.toggle("palmera-room-hidden", !show);
          if (show) visible++;
        });
        document.getElementById("palmera-rooms-count").textContent = `Affichage ${visible} / ${meta.length}`;
      });
    });

    document.getElementById("palmera-rooms-sort").addEventListener("change", (e) => {
      const mode = e.target.value;
      const ordered = [...meta];
      if (mode === "asc") ordered.sort((a, b) => a.priceNum - b.priceNum);
      else if (mode === "desc") ordered.sort((a, b) => b.priceNum - a.priceNum);
      ordered.forEach((m, idx) => {
        const orderVal = mode === "default" ? "" : String(idx + 1);
        m.card.style.order = orderVal;
        if (m.gridSlot && m.gridSlot !== m.card) m.gridSlot.style.order = orderVal;
      });
    });
  }

  function enhanceReviewsPro() {
    if (pathNow() !== "/") return;
    const existing = document.getElementById("palmera-reviews-pro");
    if (existing && isVis(existing)) return;
    if (existing) existing.remove();
    const h = [...document.querySelectorAll("h2, p")].find((n) => isVis(n) && /ce que disent nos hôtes|what guests say/i.test(n.textContent));
    const headerRow = h?.closest("[data-framer-name]")?.parentElement;
    if (!headerRow) return;

    const block = document.createElement("div");
    block.id = "palmera-reviews-pro";
    block.className = "palmera-reviews-pro";
    block.dataset.palmeraRoute = "/";
    block.innerHTML = `
      <div>
        <div class="palmera-rev-score palmera-tabular">5,0<span style="font-size:18px;color:var(--palmera-sand-11);font-weight:400"> / 5</span></div>
        <div style="font-size:12px;color:var(--palmera-bronze-11);margin-top:6px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase">Tripadvisor (8 avis) · 4,2/5 Google (47 avis)</div>
      </div>
      <div class="palmera-rev-bars">
        <div class="palmera-rev-row"><span>5★</span><div class="palmera-rev-track"><div class="palmera-rev-fill" style="width:91%"></div></div><span class="palmera-tabular">91%</span></div>
        <div class="palmera-rev-row"><span>4★</span><div class="palmera-rev-track"><div class="palmera-rev-fill" style="width:9%"></div></div><span class="palmera-tabular">9%</span></div>
      </div>
      <div style="font-size:13px;color:var(--palmera-sand-11);display:flex;align-items:center;gap:8px">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--palmera-jade-11)" stroke-width="1.7"><path d="M20 6 9 17l-5-5"/></svg>
        <span>Nº 4 / 20 hébergements spéciaux à Lomé</span>
      </div>
    `;
    headerRow.insertAdjacentElement("afterend", block);
  }

  function enhanceSignature() {
    if (!["/", "/about"].includes(pathNow())) return;
    const existingSig = document.getElementById("palmera-signature-wrap");
    if (existingSig && isVis(existingSig)) return;
    if (existingSig) existingSig.remove();
    const isHome = pathNow() === "/";
    const targetBtn = [...document.querySelectorAll("a.framer-1ryuiob")].find((a) => isVis(a) && /notre histoire|notre maison|la maison|meet the team|our story/i.test(a.textContent));
    let anchor = targetBtn?.parentElement;
    if (anchor && anchor.parentElement && getComputedStyle(anchor.parentElement).display === "flex") {
      anchor = anchor.parentElement;
    }
    if (!anchor && !isHome) {
      const storyPara = [...document.querySelectorAll("p")].find((p) => isVis(p) && /installée dans un quartier|nichée dans un quartier|independently owned/i.test(p.textContent));
      anchor = storyPara?.closest('[data-framer-component-type="RichTextContainer"]')?.parentElement;
    }
    if (!anchor) return;

    const sig = document.createElement("div");
    sig.id = "palmera-signature-wrap";
    sig.className = "palmera-signature-box is-drawn" + (isHome ? " palmera-signature-box--hero" : "");
    sig.dataset.palmeraRoute = pathNow();
    const strokeCol = isHome ? "#fdfdfc" : "#1D3B31";
    const textCol = isHome ? "rgba(253,253,252,0.88)" : "var(--palmera-jade-12)";
    sig.innerHTML = `
      <svg width="136" height="36" viewBox="0 0 180 48" fill="none" aria-label="Signature Villa la Palmeraie">
        <path class="palmera-signature-path" d="M8 34 C 24 10, 38 8, 34 32 C 30 42, 46 20, 62 18 C 72 17, 68 33, 84 26 C 98 20, 108 12, 112 28 C 115 36, 132 14, 152 24 C 160 28, 168 20, 174 22" stroke="${strokeCol}" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <span class="palmera-sig-caption" style="font-size:12px;color:${textCol};font-weight:500">Avépozo, Lomé · Villa la Palmeraie</span>
    `;
    const heroContainer = anchor.closest(".framer-u9k5ob");
    if (heroContainer) heroContainer.appendChild(sig);
    else anchor.insertAdjacentElement("afterend", sig);
  }

  function enhanceAboutComparison() {
    if (pathNow() !== "/about" || document.getElementById("palmera-compare-section")) return;
    const footer = document.querySelector("footer");
    if (!footer || !footer.parentElement) return;

    const sec = document.createElement("section");
    sec.id = "palmera-compare-section";
    sec.className = "palmera-section-block palmera-haikei-card";
    sec.style.padding = "28px 24px";
    sec.dataset.palmeraRoute = "/about";
    sec.innerHTML = `
      <img class="palmera-haikei-bg" src="/palmera/assets/palmera/haikei-blobs.svg" alt="" aria-hidden="true">
      <p style="font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:var(--palmera-bronze-11);margin:0 0 6px">Architecture &amp; Ambiance</p>
      <h2 style="font-family:'Zodiak',serif;font-size:32px;margin:0;color:var(--palmera-jade-12)">La Villa sous toutes ses lumières.</h2>
      <div class="palmera-compare-wrap" id="palmera-compare-box" tabindex="0" aria-label="Glisser pour comparer la villa de jour et en soirée">
        <img src="/palmera/images/gm-05-about-hero.jpg" alt="Villa la Palmeraie en plein jour">
        <img src="/palmera/images/gm-05-evening.jpg" class="palmera-compare-after" id="palmera-cmp-after" alt="Villa la Palmeraie en soirée">
        <div class="palmera-compare-line" id="palmera-cmp-line"></div>
        <div class="palmera-compare-handle" id="palmera-cmp-handle">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>
        </div>
        <span class="palmera-compare-tag" style="left:14px">Plein jour</span>
        <span class="palmera-compare-tag" style="right:14px">En soirée</span>
      </div>
    `;
    footer.parentElement.insertBefore(sec, footer);

    const box = document.getElementById("palmera-compare-box");
    const afterImg = document.getElementById("palmera-cmp-after");
    const line = document.getElementById("palmera-cmp-line");
    const handle = document.getElementById("palmera-cmp-handle");
    let pct = 50, dragging = false;

    const setPct = (v) => {
      pct = Math.max(4, Math.min(96, v));
      afterImg.style.clipPath = `inset(0 0 0 ${pct}%)`;
      line.style.left = `${pct}%`;
      handle.style.left = `${pct}%`;
    };
    const updateFromClientX = (cx) => {
      const r = box.getBoundingClientRect();
      setPct(((cx - r.left) / r.width) * 100);
    };

    box.addEventListener("pointerdown", (e) => { dragging = true; updateFromClientX(e.clientX); });
    window.addEventListener("pointermove", (e) => { if (dragging) updateFromClientX(e.clientX); });
    window.addEventListener("pointerup", () => { dragging = false; });
    box.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") setPct(pct - 5);
      else if (e.key === "ArrowRight") setPct(pct + 5);
    });
  }

  function enhanceGalleryPage() {
    if (pathNow() !== "/gallery") return;
    const imgs = [...document.images].filter((i) => !i.closest("nav, footer, .palmera-slider-section") && i.getBoundingClientRect().width > 180);
    const list = imgs.slice(1).map((img) => ({ src: img.getAttribute("src") || img.src, alt: img.alt || "Photo Villa la Palmeraie" }));
    if (!list.length) return;

    imgs.slice(1).forEach((img, idx) => {
      if (img.dataset.palmeraLb === "1") return;
      img.dataset.palmeraLb = "1";
      img.dataset.palmeraLbIdx = String(idx);
      img.classList.add("palmera-gallery-clickable");
      img.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openLb(list, idx);
      });
    });

    if (document.getElementById("palmera-gallery-slider")) return;
    const footer = document.querySelector("footer");
    if (!footer || !footer.parentElement) return;

    const slider = document.createElement("section");
    slider.id = "palmera-gallery-slider";
    slider.className = "palmera-slider-section";
    slider.dataset.palmeraRoute = "/gallery";
    const doubled = [...list, ...list];
    slider.innerHTML = `
      <div style="max-width:1280px;margin:0 auto 14px;padding:0 24px;display:flex;justify-content:space-between;align-items:center">
        <span style="font-family:'General Sans',sans-serif;font-size:12px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:var(--palmera-bronze-11)">Galerie en continu · Cliquer pour agrandir</span>
        <span class="palmera-tabular" style="font-size:12px;color:var(--palmera-sand-11)">${list.length} photographies</span>
      </div>
      <div class="palmera-marquee-track">
        ${doubled.map((it, i) => `<div class="palmera-marquee-item" data-idx="${i % list.length}"${i >= list.length ? ' aria-hidden="true"' : ""}><img src="${it.src}" alt="${it.alt}"></div>`).join("")}
      </div>
    `;
    footer.parentElement.insertBefore(slider, footer);
    slider.querySelectorAll(".palmera-marquee-item").forEach((card) => {
      card.addEventListener("click", () => openLb(list, Number(card.dataset.idx)));
    });
  }

  function enhanceFaqSection() {
    const p = pathNow();
    if (!(p === "/services" || p.startsWith("/rooms/"))) return;
    if (document.getElementById("palmera-faq-section")) return;
    const footer = document.querySelector("footer");
    if (!footer || !footer.parentElement) return;

    const faqs = [
      { q: "Quels sont les horaires d’arrivée et de départ ?", a: "L’accueil s’effectue à partir de 14h00 et le départ jusqu’à 12h00. Les arrivées matinales ou départs tardifs sont organisés selon disponibilité." },
      { q: "La navette depuis l’aéroport de Lomé-Tokoin est-elle incluse ?", a: "Oui : le transfert depuis ou vers l’aéroport de Lomé (~10 km) est offert gratuitement pour nos hôtes sur simple communication de votre vol." },
      { q: "Proposez-vous la restauration et le petit-déjeuner sur place ?", a: "Oui : notre table d’hôtes sert chaque jour petit-déjeuner, déjeuner et dîner (cuisine européenne & africaine) sur la terrasse haute ou au bord de la piscine." },
      { q: "Le parking privé et le Wi-Fi sont-ils compris ?", a: "Toutes nos 4 suites bénéficient gratuitement du Wi-Fi haut débit, de la climatisation silencieuse et du parking privé sécurisé 24h/24." },
    ];

    const sec = document.createElement("section");
    sec.id = "palmera-faq-section";
    sec.className = "palmera-section-block palmera-haikei-card";
    sec.style.padding = "28px 24px";
    sec.dataset.palmeraRoute = p;
    sec.innerHTML = `
      <img class="palmera-haikei-bg" src="/palmera/assets/palmera/haikei-blurry.svg" alt="" aria-hidden="true">
      <p style="font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:var(--palmera-bronze-11);margin:0 0 6px">Informations pratiques · Avépozo, Lomé</p>
      <h2 style="font-family:'Zodiak',serif;font-size:32px;margin:0;color:var(--palmera-jade-12)">Questions fréquentes.</h2>
      <div class="palmera-faq-list">
        ${faqs.map((f, i) => `<div class="palmera-faq-card ${i === 0 ? "is-open" : ""}">
          <button type="button" class="palmera-faq-trigger" aria-expanded="${i === 0 ? "true" : "false"}">
            <span>${f.q}</span>
            <svg class="palmera-faq-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="palmera-faq-panel">${f.a}</div>
        </div>`).join("")}
      </div>
    `;
    footer.parentElement.insertBefore(sec, footer);
    sec.querySelectorAll(".palmera-faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".palmera-faq-card");
        const open = card.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));
      });
    });
  }

  function enhanceContactHold() {
    if (pathNow() !== "/contact") return;
    const existing = document.getElementById("palmera-book-direct-bar");
    if (existing && isVis(existing)) return;
    if (existing) existing.remove();
    const host = document.querySelector(".framer-66cegr");
    if (!host) return;

    const SUITES = [
      { id: "horizon", name: "Suite Horizon Mer", price: 39000, img: "/palmera/images/suite-horizon-mer.jpg", cap: "2 pers." },
      { id: "piscine", name: "Suite Vue Piscine", price: 45000, img: "/palmera/images/suite-vue-piscine.jpg", cap: "2 pers." },
      { id: "famille", name: "Suite Familiale Jardin", price: 52000, img: "/palmera/images/suite-familiale-jardin.jpg", cap: "4 pers." },
      { id: "indigo", name: "Suite Jardin Indigo", price: 55000, img: "/palmera/images/suite-jardin-indigo.jpg", cap: "2 pers." },
      { id: "long", name: "Résidence Long Séjour", price: 0, img: "/palmera/images/suite-long-sejour-terrasse.jpg", cap: "2–4 pers." },
    ];

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
    const fmtShort = (d) => d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
    const fmtISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

    let checkIn = addDays(today, 1);
    let checkOut = addDays(today, 3);
    let viewMonth = new Date(checkIn.getFullYear(), checkIn.getMonth(), 1);
    let pickingEnd = false;
    let selectedSuite = SUITES[0];
    let adults = 2;
    let children = 0;
    let shuttle = true;
    let openPanel = null; // 'cal' | 'suite' | 'guests' | null

    const shell = document.createElement("div");
    shell.id = "palmera-book-direct-bar";
    shell.className = "palmera-bdb-shell";
    shell.dataset.palmeraRoute = "/contact";
    shell.innerHTML = `
      <div class="palmera-bdb-bar" role="region" aria-label="Barre de réservation directe">
        <button type="button" class="palmera-bdb-cell" id="bdb-btn-in">
          <span class="palmera-bdb-label">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            Arrivée
          </span>
          <span class="palmera-bdb-value palmera-tabular" id="bdb-val-in"></span>
        </button>
        <button type="button" class="palmera-bdb-cell" id="bdb-btn-out">
          <span class="palmera-bdb-label">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            Départ
          </span>
          <span class="palmera-bdb-value palmera-tabular" id="bdb-val-out"></span>
        </button>
        <button type="button" class="palmera-bdb-cell" id="bdb-btn-suite">
          <span class="palmera-bdb-label">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 19V7m0 7h20v5M22 14v-2a3 3 0 0 0-3-3h-8v5"/></svg>
            Suite
          </span>
          <span class="palmera-bdb-value"><span id="bdb-val-suite" style="overflow:hidden;text-overflow:ellipsis"></span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m6 9 6 6 6-6"/></svg></span>
        </button>
        <button type="button" class="palmera-bdb-cell" id="bdb-btn-guests">
          <span class="palmera-bdb-label">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Voyageurs
          </span>
          <span class="palmera-bdb-value"><span id="bdb-val-guests"></span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m6 9 6 6 6-6"/></svg></span>
        </button>
      </div>

      <div class="palmera-bdb-popover" id="bdb-pop-cal">
        <div class="palmera-cal-head">
          <button type="button" class="palmera-cal-nav" id="bdb-cal-prev" aria-label="Mois précédent">‹</button>
          <strong id="bdb-cal-title" style="font-family:'Zodiak',serif;font-size:16px;text-transform:capitalize;color:var(--palmera-jade-12)"></strong>
          <button type="button" class="palmera-cal-nav" id="bdb-cal-next" aria-label="Mois suivant">›</button>
        </div>
        <div class="palmera-cal-grid" id="bdb-cal-grid"></div>
      </div>

      <div class="palmera-bdb-popover" id="bdb-pop-suite">
        <div class="palmera-suite-picker" id="bdb-suite-list"></div>
      </div>

      <div class="palmera-bdb-popover" id="bdb-pop-guests">
        <div class="palmera-stepper-row">
          <div><strong style="font-size:14px">Adultes</strong><div style="font-size:12px;color:var(--palmera-sand-11)">13 ans et plus</div></div>
          <div class="palmera-stepper-ctrl">
            <button type="button" class="palmera-stepper-btn" id="bdb-ad-dec">−</button>
            <span id="bdb-ad-num" class="palmera-tabular" style="min-width:20px;text-align:center;font-weight:600">2</span>
            <button type="button" class="palmera-stepper-btn" id="bdb-ad-inc">+</button>
          </div>
        </div>
        <div class="palmera-stepper-row">
          <div><strong style="font-size:14px">Enfants</strong><div style="font-size:12px;color:var(--palmera-sand-11)">Moins de 12 ans</div></div>
          <div class="palmera-stepper-ctrl">
            <button type="button" class="palmera-stepper-btn" id="bdb-ch-dec">−</button>
            <span id="bdb-ch-num" class="palmera-tabular" style="min-width:20px;text-align:center;font-weight:600">0</span>
            <button type="button" class="palmera-stepper-btn" id="bdb-ch-inc">+</button>
          </div>
        </div>
        <div class="palmera-stepper-row">
          <label style="display:inline-flex;align-items:center;gap:8px;font-size:13px;cursor:pointer">
            <input type="checkbox" id="bdb-shuttle" checked>
            <span>Transfert aéroport Lomé-Tokoin gratuit (+0 FCFA)</span>
          </label>
        </div>
      </div>

      <div class="palmera-bdb-checkout" id="bdb-checkout-box">
        <div class="palmera-bdb-inputs">
          <div class="palmera-bdb-input-group">
            <label for="bdb-guest-name">Votre nom</label>
            <input id="bdb-guest-name" type="text" placeholder="Ex. Kodjo Mensah" autocomplete="name">
          </div>
          <div class="palmera-bdb-input-group">
            <label for="bdb-guest-email">Votre e-mail</label>
            <input id="bdb-guest-email" type="email" placeholder="nom@exemple.com" autocomplete="email">
          </div>
          <div class="palmera-bdb-input-group is-full">
            <label for="bdb-guest-note">Téléphone / Vol / Précisions (optionnel)</label>
            <textarea id="bdb-guest-note" rows="2" placeholder="Numéro WhatsApp, heure d’arrivée ou souhait particulier…"></textarea>
          </div>
        </div>

        <div class="palmera-bdb-summary">
          <div class="palmera-bdb-sum-head">
            <img id="bdb-sum-img" alt="">
            <div>
              <strong id="bdb-sum-suite" style="font-family:'Zodiak',serif;font-size:16px;color:var(--palmera-jade-12)"></strong>
              <div id="bdb-sum-dates" class="palmera-tabular" style="font-size:12px;color:var(--palmera-sand-11);margin-top:2px"></div>
            </div>
          </div>
          <div class="palmera-bdb-sum-line"><span id="bdb-sum-calc"></span><span id="bdb-sum-sub" class="palmera-tabular"></span></div>
          <div class="palmera-bdb-sum-line"><span>Transfert aéroport Lomé-Tokoin</span><span id="bdb-sum-shuttle" style="color:var(--palmera-jade-11);font-weight:600">Offert</span></div>
          <div class="palmera-bdb-sum-total"><span>Total estimé</span><span id="bdb-sum-total" class="palmera-tabular"></span></div>

          <div id="palmera-contact-hold" style="margin-top:6px">
            <button type="button" class="palmera-hold-btn" id="palmera-hold-btn">
              <span class="palmera-hold-fill" id="palmera-hold-fill"></span>
              <span class="palmera-hold-label">Maintenir pour confirmer (<span id="palmera-hold-pct" class="palmera-tabular">0%</span>)</span>
            </button>
            <div id="palmera-receipt-slot"></div>
          </div>
        </div>
      </div>
    `;
    host.prepend(shell);

    const setPanel = (name) => {
      openPanel = openPanel === name ? null : name;
      ["cal", "suite", "guests"].forEach((k) => {
        document.getElementById(`bdb-pop-${k}`).classList.toggle("is-open", openPanel === k);
      });
      document.getElementById("bdb-btn-in").classList.toggle("is-open", openPanel === "cal");
      document.getElementById("bdb-btn-out").classList.toggle("is-open", openPanel === "cal");
      document.getElementById("bdb-btn-suite").classList.toggle("is-open", openPanel === "suite");
      document.getElementById("bdb-btn-guests").classList.toggle("is-open", openPanel === "guests");
    };

    const renderCalendar = () => {
      const y = viewMonth.getFullYear(), m = viewMonth.getMonth();
      document.getElementById("bdb-cal-title").textContent = viewMonth.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
      const firstDow = (new Date(y, m, 1).getDay() + 6) % 7;
      const daysInMonth = new Date(y, m + 1, 0).getDate();
      const dows = ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"];
      let html = dows.map((d) => `<div class="palmera-cal-dow">${d}</div>`).join("");
      for (let i = 0; i < firstDow; i++) html += `<div></div>`;
      for (let day = 1; day <= daysInMonth; day++) {
        const cur = new Date(y, m, day);
        const past = cur < today;
        const t = cur.getTime();
        const isStart = t === checkIn.getTime();
        const isEnd = checkOut && t === checkOut.getTime();
        const inRange = checkOut && t > checkIn.getTime() && t < checkOut.getTime();
        const cls = ["palmera-cal-day", "palmera-tabular", isStart ? "is-start" : "", isEnd ? "is-end" : "", inRange ? "is-in-range" : ""].filter(Boolean).join(" ");
        html += `<button type="button" class="${cls}" data-ts="${t}" ${past ? "disabled" : ""}>${day}</button>`;
      }
      const grid = document.getElementById("bdb-cal-grid");
      grid.innerHTML = html;
      grid.querySelectorAll(".palmera-cal-day:not(:disabled)").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = new Date(Number(btn.dataset.ts));
          if (!pickingEnd || picked <= checkIn) {
            checkIn = picked;
            checkOut = addDays(picked, 1);
            pickingEnd = true;
          } else {
            checkOut = picked;
            pickingEnd = false;
            setPanel(null);
          }
          syncAll();
        });
      });
    };

    const renderSuites = () => {
      const list = document.getElementById("bdb-suite-list");
      list.innerHTML = SUITES.map((s) => `
        <button type="button" class="palmera-suite-opt ${s.id === selectedSuite.id ? "is-selected" : ""}" data-sid="${s.id}">
          <img src="${s.img}" alt="${s.name}">
          <div>
            <div style="font-weight:600;font-size:13.5px;color:var(--palmera-jade-12)">${s.name}</div>
            <div class="palmera-tabular" style="font-size:12px;color:var(--palmera-sand-11)">${s.price ? `Dès ${s.price.toLocaleString("fr-FR")} FCFA / nuit` : "Tarif sur demande"} · ${s.cap}</div>
          </div>
        </button>
      `).join("");
      list.querySelectorAll("[data-sid]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedSuite = SUITES.find((s) => s.id === btn.dataset.sid) || SUITES[0];
          setPanel(null);
          syncAll();
        });
      });
    };

    const syncAll = () => {
      const nights = Math.max(1, Math.round((checkOut - checkIn) / 86400000));
      document.getElementById("bdb-val-in").textContent = fmtShort(checkIn);
      document.getElementById("bdb-val-out").textContent = `${fmtShort(checkOut)}`;
      document.getElementById("bdb-val-suite").textContent = selectedSuite.name;
      const gTxt = `${adults} ad.${children ? ` · ${children} enf.` : ""}`;
      document.getElementById("bdb-val-guests").textContent = gTxt;
      document.getElementById("bdb-ad-num").textContent = String(adults);
      document.getElementById("bdb-ch-num").textContent = String(children);
      document.getElementById("bdb-sum-img").src = selectedSuite.img;
      document.getElementById("bdb-sum-img").alt = selectedSuite.name;
      document.getElementById("bdb-sum-suite").textContent = selectedSuite.name;
      document.getElementById("bdb-sum-dates").textContent = `${fmtShort(checkIn)} → ${fmtShort(checkOut)} · ${nights} nuit${nights > 1 ? "s" : ""} · ${gTxt}`;
      document.getElementById("bdb-sum-shuttle").textContent = shuttle ? "Offert (0 FCFA)" : "Non demandé";
      if (selectedSuite.price > 0) {
        const tot = selectedSuite.price * nights;
        document.getElementById("bdb-sum-calc").textContent = `${selectedSuite.price.toLocaleString("fr-FR")} FCFA × ${nights} nuit${nights > 1 ? "s" : ""}`;
        document.getElementById("bdb-sum-sub").textContent = `${tot.toLocaleString("fr-FR")} FCFA`;
        document.getElementById("bdb-sum-total").textContent = `${tot.toLocaleString("fr-FR")} FCFA`;
      } else {
        document.getElementById("bdb-sum-calc").textContent = `Séjour sur mesure (${nights} nuits)`;
        document.getElementById("bdb-sum-sub").textContent = "Sur demande";
        document.getElementById("bdb-sum-total").textContent = "Tarif sur demande";
      }
      renderCalendar();
      renderSuites();
    };

    document.getElementById("bdb-btn-in").addEventListener("click", () => setPanel("cal"));
    document.getElementById("bdb-btn-out").addEventListener("click", () => setPanel("cal"));
    document.getElementById("bdb-btn-suite").addEventListener("click", () => setPanel("suite"));
    document.getElementById("bdb-btn-guests").addEventListener("click", () => setPanel("guests"));
    document.getElementById("bdb-cal-prev").addEventListener("click", () => { viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1); renderCalendar(); });
    document.getElementById("bdb-cal-next").addEventListener("click", () => { viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1); renderCalendar(); });
    document.getElementById("bdb-ad-dec").addEventListener("click", () => { adults = Math.max(1, adults - 1); syncAll(); });
    document.getElementById("bdb-ad-inc").addEventListener("click", () => { adults = Math.min(4, adults + 1); syncAll(); });
    document.getElementById("bdb-ch-dec").addEventListener("click", () => { children = Math.max(0, children - 1); syncAll(); });
    document.getElementById("bdb-ch-inc").addEventListener("click", () => { children = Math.min(3, children + 1); syncAll(); });
    document.getElementById("bdb-shuttle").addEventListener("change", (e) => { shuttle = e.target.checked; syncAll(); });

    syncAll();
    if (window.__palmeraPendingBookScroll || location.hash === "#reserver") {
      window.__palmeraPendingBookScroll = false;
      window.setTimeout(() => {
        shell.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }

    // Hold-to-confirm unique + FormSubmit.co
    const btn = document.getElementById("palmera-hold-btn");
    const fill = document.getElementById("palmera-hold-fill");
    const pctEl = document.getElementById("palmera-hold-pct");
    const slot = document.getElementById("palmera-receipt-slot");
    slot.setAttribute("role", "status");
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const setFieldError = (input, msg) => {
      if (!input) return;
      let err = document.getElementById(input.id + "-error");
      if (!err) {
        err = document.createElement("p");
        err.id = input.id + "-error";
        err.className = "palmera-field-error";
        input.insertAdjacentElement("afterend", err);
      }
      err.textContent = msg;
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", err.id);
    };
    const clearFieldError = (input) => {
      if (!input) return;
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      document.getElementById(input.id + "-error")?.remove();
    };
    const validateBookBar = () => {
      const nameEl = document.getElementById("bdb-guest-name");
      const emailEl = document.getElementById("bdb-guest-email");
      let firstBad = null;
      [nameEl, emailEl].forEach(clearFieldError);
      if (!nameEl?.value?.trim()) { setFieldError(nameEl, "Merci d’indiquer votre nom."); firstBad = firstBad || nameEl; }
      const em = emailEl?.value?.trim() || "";
      if (!em) { setFieldError(emailEl, "Merci d’indiquer votre e-mail pour recevoir la confirmation."); firstBad = firstBad || emailEl; }
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { setFieldError(emailEl, "Cet e-mail semble incomplet ou invalide."); firstBad = firstBad || emailEl; }
      if (firstBad) firstBad.focus();
      return !firstBad;
    };
    ["bdb-guest-name", "bdb-guest-email"].forEach((id) => document.getElementById(id)?.addEventListener("input", (e) => clearFieldError(e.target)));
    let timer = null, pct = 0, heldStart = 0;

    const resetHold = () => {
      if (timer) { window.clearInterval(timer); timer = null; }
      pct = 0;
      fill.style.width = "0%";
      pctEl.textContent = "0%";
    };

    const sendFormSubmit = async (payload) => {
      try {
        const res = await fetch("https://formsubmit.co/ajax/villalapalmeraie@yahoo.fr", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        return res.ok;
      } catch (_) {
        return false;
      }
    };

    const printReceipt = async () => {
      const nameVal = document.getElementById("bdb-guest-name")?.value?.trim() || "";
      const emailVal = document.getElementById("bdb-guest-email")?.value?.trim() || "";
      const msgVal = document.getElementById("bdb-guest-note")?.value?.trim() || "Demande directe via Book Direct Bar.";
      const ciStr = fmtISO(checkIn);
      const coStr = fmtISO(checkOut);
      const shuttleVal = shuttle ? "Inclus (gratuit)" : "Non demandé";
      const refId = `VLP-${Math.floor(1000 + Math.random() * 9000)}`;

      slot.innerHTML = `<div class="palmera-receipt" style="margin-top:12px">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px dashed var(--palmera-sand-6);padding-bottom:10px;margin-bottom:10px">
          <strong style="font-family:'Zodiak',serif;font-size:16px">Demande enregistrée · Villa la Palmeraie</strong>
          <span class="palmera-tabular" style="font-size:12px;color:var(--palmera-jade-11);font-weight:600">${refId}</span>
        </div>
        <div style="display:grid;gap:5px;color:var(--palmera-sand-11);font-size:12.5px">
          <div><strong>Hôte :</strong> ${esc(nameVal)} (${esc(emailVal)})</div>
          <div><strong>Séjour :</strong> ${ciStr} → ${coStr} · ${selectedSuite.name}</div>
          <div><strong>Navette Lomé-Tokoin :</strong> ${shuttleVal}</div>
          <div id="vlp-send-status"><strong>Statut :</strong> Envoi vers villalapalmeraie@yahoo.fr…</div>
        </div>
      </div>`;

      const receiptHead = slot.querySelector(".palmera-receipt strong");
      if (receiptHead) { receiptHead.setAttribute("tabindex", "-1"); receiptHead.focus(); }
      const ok = await sendFormSubmit({
        _subject: `[Villa la Palmeraie] Demande ${refId} — ${nameVal}`,
        nom: nameVal,
        email: emailVal,
        arrivee: ciStr,
        depart: coStr,
        suite: selectedSuite.name,
        voyageurs: `${adults} adultes, ${children} enfants`,
        navette_aeroport: shuttleVal,
        message: msgVal,
      });
      const stEl = document.getElementById("vlp-send-status");
      if (stEl) {
        stEl.innerHTML = ok
          ? `<strong>Statut :</strong> Transmis à <em>villalapalmeraie@yahoo.fr</em>.`
          : `<strong>Statut :</strong> Confirmé localement · Contact direct : <em>+228 93 02 27 27</em>.`;
      }
    };

    const startHold = () => {
      if (timer || pct >= 100) return;
      heldStart = performance.now();
      timer = window.setInterval(() => {
        pct = Math.min(100, ((performance.now() - heldStart) / 900) * 100);
        fill.style.width = `${pct.toFixed(0)}%`;
        pctEl.textContent = `${pct.toFixed(0)}%`;
        if (pct >= 100) {
          window.clearInterval(timer);
          timer = null;
          if (validateBookBar()) printReceipt();
          else resetHold();
        }
      }, 25);
    };

    btn.addEventListener("pointerdown", startHold);
    btn.addEventListener("mousedown", startHold);
    window.addEventListener("pointerup", () => { if (pct < 100) resetHold(); });
    window.addEventListener("mouseup", () => { if (pct < 100) resetHold(); });
    window.addEventListener("pointercancel", () => { if (pct < 100) resetHold(); });
    btn.addEventListener("mouseleave", (e) => { if (e.buttons === 0 && pct < 100) resetHold(); });
    btn.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); startHold(); }
    });
    btn.addEventListener("keyup", (e) => {
      if ((e.key === " " || e.key === "Enter") && pct < 100) resetHold();
    });
  }

  // ------------------------------------------------------------------
  // 7. Touches Haikei (Vague structurée avant Footer) & Icônes Lucide unifiées
  // ------------------------------------------------------------------
  function initMobileHeaderCTA() {
    const row = [...document.querySelectorAll('.framer-eh981u, [data-framer-name="Logo + Menu Icon"]')].find((el) =>
      isVis(el)
    );
    if (!row || row.querySelector(".palmera-mobile-book-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "palmera-mobile-book-btn";
    btn.setAttribute("aria-label", "Réserver une suite");
    btn.textContent = "Réserver";
    btn.addEventListener("click", (e) => {
      if (normalizeRoute(location.pathname) === "/contact") {
        const bar = document.getElementById("palmera-book-direct-bar");
        if (bar) {
          e.preventDefault();
          bar.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      window.__palmeraPendingBookScroll = true;
      navigateSPA("/contact");
    });
    row.appendChild(btn);
  }

  function applyHaikeiTouches() {
    const footer = document.querySelector("footer");
    if (!footer || !footer.parentElement) return;
    if (document.getElementById("palmera-haikei-footer-wave")) return;

    const wave = document.createElement("div");
    wave.id = "palmera-haikei-footer-wave";
    wave.className = "palmera-haikei-waves";
    wave.dataset.palmeraRoute = pathNow();
    wave.innerHTML = `
      <img src="/palmera/assets/palmera/haikei-waves.svg" alt="" aria-hidden="true">
      <div class="palmera-haikei-strip">
        <div class="palmera-haikei-strip-info">
          <strong>Villa la Palmeraie · Avépozo, Lomé</strong>
          <span style="opacity:.86">Route N2, B.P. 9039 · Navette aéroport offerte (~10 km)</span>
        </div>
        <div class="palmera-haikei-strip-actions">
          <a href="tel:+22893022727" style="color:#fdfdfc;text-decoration:none;font-weight:600">+228 93 02 27 27</a>
          <span style="opacity:.5">·</span>
          <a href="tel:+22822709946" style="color:#fdfdfc;text-decoration:none">+228 22 70 99 46</a>
          <a href="/contact/" class="palmera-haikei-book-cta" style="background:#fdfdfc;color:#1d3b31;padding:7px 14px;border-radius:3px;text-decoration:none;font-weight:600;font-size:12px;box-shadow:0 3px 0 #c8c7c1">Réserver en direct</a>
        </div>
      </div>
    `;
    footer.parentElement.insertBefore(wave, footer);
    const cta = wave.querySelector(".palmera-haikei-book-cta");
    if (cta) {
      cta.addEventListener("click", (e) => {
        e.preventDefault();
        navigateSPA("/contact");
      });
    }
  }

  const LUCIDE_SOCIAL = {
    "instagram.com": '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
    "facebook.com": '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    "whatsapp.com": '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    "messenger.com": '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    "telegram.org": '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  };

  function unifyTemplateIcons() {
    document.querySelectorAll("a[href]").forEach((a) => {
      if (a.querySelector(".palmera-lucide-inline")) return;
      const href = (a.getAttribute("href") || "") + " " + (a.href || "");
      for (const [domain, svgMarkup] of Object.entries(LUCIDE_SOCIAL)) {
        if (href.includes(domain)) {
          if (domain === "whatsapp.com") a.setAttribute("href", "https://wa.me/22893022727");
          else if (domain === "messenger.com") a.setAttribute("href", "tel:+22893022727");
          else if (domain === "telegram.org") a.setAttribute("href", "mailto:villalapalmeraie@yahoo.fr");
          const holder = a.querySelector("svg, img, .svgContainer");
          if (holder) {
            const span = document.createElement("span");
            span.className = "palmera-lucide-inline";
            span.innerHTML = svgMarkup;
            holder.replaceWith(span);
          }
          break;
        }
      }
    });
  }

  // ------------------------------------------------------------------
  // Passe d’enrichissement globale
  // ------------------------------------------------------------------
  let sharedIO = null;

  // Audit a11y : nom accessible pour les liens icônes (logo, réseaux, contact) sans libellé visible.
  function labelIconLinks() {
    document.querySelectorAll("a[href]").forEach((a) => {
      if (a.getAttribute("aria-label")) return;
      const href = a.getAttribute("href") || "";
      let label = null;
      if (href === "./" || href === "/" || href === ".") label = "Villa la Palmeraie — retour à l’accueil";
      else if (href.includes("instagram.com")) label = "Instagram de la Villa la Palmeraie";
      else if (href.includes("facebook.com")) label = "Facebook de la Villa la Palmeraie";
      else if (href.includes("wa.me/")) label = "Discuter sur WhatsApp avec la Villa la Palmeraie";
      else if (href.startsWith("tel:")) label = "Appeler la Villa la Palmeraie";
      else if (href.startsWith("mailto:")) label = "Écrire à la Villa la Palmeraie";
      if (label) a.setAttribute("aria-label", label);
    });
  }

  // Audit a11y : autocomplete + synchronisation aria-invalid du formulaire Framer (contact).
  function initContactFormA11y() {
    const byName = (n) => document.querySelector(`form [name="${n}"]`);
    document.querySelectorAll("form input").forEach((el) => {
      if (el.getAttribute("autocomplete") === "one-time-code") {
        el.setAttribute("autocomplete", "off");
        el.setAttribute("tabindex", "-1");
      }
    });
    const nameEl = byName("Name"), emailEl = byName("E-mail direct");
    if (nameEl && !nameEl.getAttribute("autocomplete")) nameEl.setAttribute("autocomplete", "name");
    if (emailEl && !emailEl.getAttribute("autocomplete")) {
      emailEl.setAttribute("autocomplete", "email");
      emailEl.setAttribute("inputmode", "email");
    }
    [nameEl, emailEl].forEach((el) => {
      if (!el || el.dataset.palmeraA11y) return;
      el.dataset.palmeraA11y = "1";
      el.addEventListener("invalid", () => el.setAttribute("aria-invalid", "true"));
      el.addEventListener("input", () => el.removeAttribute("aria-invalid"));
    });
  }

  // Audit a11y : les sections légales utilisent des H4 sous le H1 ; les passer en H2 (hiérarchie).
  function fixLegalHeadings() {
    if (!pathNow().startsWith("/legal-page")) return;
    document.querySelectorAll("h4").forEach((h) => {
      const h2 = document.createElement("h2");
      [...h.attributes].forEach((at) => h2.setAttribute(at.name, at.value));
      while (h.firstChild) h2.appendChild(h.firstChild);
      h.replaceWith(h2);
    });
  }

  function enhanceDOM() {
    clearRouteInjections(pathNow());
    initOrUpdateDock();
    initMobileHeaderCTA();
    applyPalmeraLocaleCMS();
    unifyTemplateIcons();
    labelIconLinks();
    fixLegalHeadings();
    if (pathNow() === "/contact") initContactFormA11y();

    if (!sharedIO && "IntersectionObserver" in window) {
      sharedIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            sharedIO.unobserve(el);
            if (el.dataset.palmeraRole === "num") {
              animateNumberText(el, Number(el.dataset.palmeraVal), el.dataset.palmeraPre || "", el.dataset.palmeraSuf || "");
            }
          });
        },
        { threshold: 0.15 }
      );
    }

    document.querySelectorAll("a.framer-1q6ekau").forEach((card, i) => {
      bindTiltCard(card, "Voir la suite →");
      if (i === 2) card.classList.remove("palmera-border-trail--hover");
    });

    document.querySelectorAll("a.framer-1wq2za6").forEach((card) => bindTiltCard(card, "Lire l’article →"));

    document.querySelectorAll(".framer-xdzjqt").forEach((box) => {
      bindSpotlight(box);
      box.classList.add("palmera-border-trail", "palmera-border-trail--hover");
    });

    document.querySelectorAll('[data-framer-name="Name and Location + Room Type"]').forEach((meta) => {
      const card = meta.parentElement;
      if (card) {
        bindSpotlight(card);
        card.classList.add("palmera-border-trail", "palmera-border-trail--hover");
      }
    });

    const restH = [...document.querySelectorAll("h2, p")].find((n) => /une cuisine fraîche|cooking worth coming/i.test(n.textContent));
    const restCard = restH?.closest("[data-framer-name]")?.parentElement;
    if (restCard && !restCard.dataset.palmeraRest) {
      restCard.dataset.palmeraRest = "1";
      bindSpotlight(restCard);
      restCard.classList.add("palmera-border-trail");
    }

    applyHeroStampAndBadge();
    enhanceRoomsPage();
    enhanceReviewsPro();
    enhanceSignature();
    enhanceAboutComparison();
    enhanceGalleryPage();
    enhanceFaqSection();
    enhanceContactHold();
    applyHaikeiTouches();

    if (sharedIO) {
      document.querySelectorAll("p").forEach((p) => {
        if (p.dataset.palmeraNumInit === "1" || p.closest("footer, [data-palmera-route], header, nav")) return;
        const txt = p.textContent.trim();
        const idxM = txt.match(/^(0)([1-4])$/);
        if (idxM) {
          p.dataset.palmeraNumInit = "1";
          p.dataset.palmeraRole = "num";
          p.dataset.palmeraPre = "0";
          p.dataset.palmeraVal = idxM[2];
          p.dataset.palmeraSuf = "";
          p.classList.add("palmera-tabular");
          sharedIO.observe(p);
        }
      });
    }
  }

  function syncNavScrollState() {
    const scrolled = window.scrollY > 4;
    document.documentElement.classList.toggle("palmera-nav-scrolled", scrolled);
    if (!scrolled) {
      document
        .querySelectorAll('.framer-1feb613-container nav:not([data-framer-name*="Open"]) [data-framer-name="Background"]')
        .forEach((bg) => {
          bg.style.opacity = "0";
        });
    }
  }

  function initNavScrollState() {
    if (window.__palmeraNavScrollInit) {
      syncNavScrollState();
      return;
    }
    window.__palmeraNavScrollInit = true;
    window.addEventListener("scroll", syncNavScrollState, { passive: true });
    syncNavScrollState();
  }

  function applyHeroImmediate() {
    rewriteRemoteImages(document);
    applyHeroStampAndBadge();
    enhanceSignature();
    initMobileHeaderCTA();
  }

  function boot() {
    applyRouteMeta();
    applyArrivalSlide();
    initNavScrollState();
    initOrUpdateDock();
    initMobileHeaderCTA();
    initScrollProgress();
    initCustomCursor();
    applyHeroImmediate();
    window.requestAnimationFrame(enhanceDOM);

    let debounceTimer = null, settleTimer = null, lateTimer = null, heroRaf = null, lastPath = pathNow();
    const queueHeroImmediate = () => {
      if (heroRaf) return;
      heroRaf = window.requestAnimationFrame(() => {
        heroRaf = null;
        applyHeroImmediate();
        applyPalmeraLocaleCMS();
      });
    };
    const scheduleEnhance = () => {
      applyRouteMeta();
      syncNavScrollState();
      initMobileHeaderCTA();
      if (pathNow() !== lastPath) {
        lastPath = pathNow();
        clearRouteInjections(pathNow());
        hideCursor();
        closeMorph();
        closeLb();
      }
      queueHeroImmediate();
      window.clearTimeout(debounceTimer);
      window.clearTimeout(settleTimer);
      window.clearTimeout(lateTimer);
      debounceTimer = window.setTimeout(enhanceDOM, 240);
      settleTimer = window.setTimeout(enhanceDOM, 750);
      lateTimer = window.setTimeout(enhanceDOM, 1500);
    };

    const origPush = history.pushState;
    history.pushState = function () {
      const res = origPush.apply(this, arguments);
      window.__palmeraNavigatingTo = null;
      beginRouteSwitch();
      syncNavScrollState();
      window.requestAnimationFrame(syncNavScrollState);
      window.setTimeout(syncNavScrollState, 120);
      initOrUpdateDock(location.pathname, true);
      scheduleEnhance();
      return res;
    };
    const origReplace = history.replaceState;
    history.replaceState = function () {
      const res = origReplace.apply(this, arguments);
      window.__palmeraNavigatingTo = null;
      syncNavScrollState();
      window.requestAnimationFrame(syncNavScrollState);
      window.setTimeout(syncNavScrollState, 120);
      initOrUpdateDock(location.pathname, false);
      return res;
    };
    window.addEventListener("popstate", () => {
      window.__palmeraNavigatingTo = null;
      beginRouteSwitch();
      syncNavScrollState();
      window.requestAnimationFrame(syncNavScrollState);
      window.setTimeout(syncNavScrollState, 120);
      initOrUpdateDock(location.pathname, true);
      scheduleEnhance();
    });
    window.addEventListener("pageshow", () => {
      window.__palmeraNavigatingTo = null;
      syncNavScrollState();
      initOrUpdateDock(location.pathname, false);
      initMobileHeaderCTA();
    });
    document.addEventListener("click", (e) => {
      const a = e.target && e.target.closest ? e.target.closest("a[href], button.palmera-mobile-book-btn") : null;
      if (!a) return;
      const rawHref = a.getAttribute("href") || "";
      if ((rawHref.startsWith("/") || rawHref.startsWith("./") || rawHref === ".") && !a.classList.contains("palmera-mobile-book-btn")) beginRouteSwitch();
      const label = (a.textContent || "").trim();
      const isReserveTrigger = /r[ée]server/i.test(label) || a.classList.contains("palmera-mobile-book-btn");
      if (isReserveTrigger) {
        const onContact = normalizeRoute(location.pathname) === "/contact";
        if (onContact) {
          const bar = document.getElementById("palmera-book-direct-bar");
          if (bar) {
            e.preventDefault();
            bar.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
          }
        } else {
          window.__palmeraPendingBookScroll = true;
        }
      }
      const raw = a.getAttribute("href");
      if (!raw || raw.startsWith("http") || raw.startsWith("mailto:") || raw.startsWith("tel:")) return;
      const openNav = !a.closest("#palmera-dock") && document.querySelector('.framer-1feb613-container nav[data-framer-name*="Open"]');
      if (openNav && !a.closest("nav")) {
        const closeToggle = openNav.querySelector('[data-framer-name="Icon Placeholder"]');
        if (closeToggle && typeof closeToggle.click === "function") {
          window.setTimeout(() => closeToggle.click(), 0);
        }
      }
      let target = "/";
      try {
        target = new URL(raw, location.origin + pathNow()).pathname.replace(/\/+$/, "") || "/";
      } catch (_) {
        target = raw === "./" ? "/" : raw.replace(/^\./, "");
      }
      window.setTimeout(() => {
        initOrUpdateDock(location.pathname !== "/" || target === "/" ? location.pathname : target, true);
        syncNavScrollState();
        initMobileHeaderCTA();
      }, 40);
      window.setTimeout(() => {
        initOrUpdateDock(undefined, true);
        syncNavScrollState();
        initMobileHeaderCTA();
      }, 240);
    }, true);

    if (document.body && "MutationObserver" in window) {
      const mo = new MutationObserver((muts) => {
        const external = muts.some((m) => {
          if (m.target && m.target.closest && m.target.closest('[data-palmera-route], [id^="palmera-"]')) return false;
          return [...(m.addedNodes || [])].some(
            (n) => n.nodeType === 1 && !n.id?.startsWith("palmera-") && !n.dataset?.palmeraRoute
          );
        });
        if (external) scheduleEnhance();
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();

(function () {
  var WALLETS = {
    CRYPTO_SOL: "DEINE_SOLANA_WALLET_ADRESSE_HIER",
    CRYPTO_BTC: "DEINE_BITCOIN_WALLET_ADRESSE_HIER",
    CRYPTO_ETH: "DEINE_ETHEREUM_WALLET_ADRESSE_HIER",
    CRYPTO_ZEC: "DEINE_ZCASH_WALLET_ADRESSE_HIER",
    CRYPTO_XMR: "DEINE_MONERO_WALLET_ADRESSE_HIER"
  };

  var lang = (navigator.language && navigator.language.toLowerCase().indexOf("de") === 0) ? "de" : "en";
  var qty = { hp: 0, mix: 0, beef: 0, barf: 0 };
  var tab = "p1";
var srcTag = "direkt";
  try {
    var sp = new URLSearchParams(window.location.search).get("src");
    if (sp) {
      srcTag = sp.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32) || "direkt";
      sessionStorage.setItem("arp_src", srcTag);
    } else {
      srcTag = sessionStorage.getItem("arp_src") || "direkt";
    }
  } catch (e) {}
  var T = {
    de: {
      sub: "Natürliche Rohfütterung",
      tb1: "1. Unsere Philosophie",
      tb2: "2. Rations-Check & Bestellung",
      cta: "Jetzt Rations-Check & Wochenbestellung starten →",
      h1: "1. Kurzer Rations-Check (Überfütterung vermeiden)",
      pet: "Tierart", dog: "Hund", cat: "Katze",
      kg: "Idealgewicht (kg)",
      act: "Alter & Aktivität (Welpe bis Senior)",
      src: "Grundlage: Herstellervorgabe Selecção Fresca Lda (erwachsene Hunde 2,5–4 % auf Basis Idealgewicht, 2 Mahlzeiten/Tag; Welpen 4–10 %) sowie FEDIAF Nutritional Guidelines, Meyer/Zentek & S. Simon. Gewicht 1–2× monatlich prüfen.",
      h2: "2. Paket-Schnellauswahl",
      opt: "(Optional)",
      pk: [
        ["🚐 Camper-Paket (4 kg)", "3kg BARF Menü + 1kg Huhn/Pute", [1, 0, 0, 3]],
        ["🌱 Einsteiger-Paket (6 kg)", "Alle 4 Sorten zum Testen", [2, 2, 1, 1]],
        ["🐈 Katzen-Paket (4 kg)", "Reine RAW-Sorten (ca. 30 Tage)", [2, 1, 1, 0]],
        ["🏡 12-kg-Vorrats-Box", "Inkl. 0,40 €/kg Rabatt", [4, 4, 2, 2]]
      ],
      h3: "3. Sorten & Mengen (kg)",
      prods: [
        ["hp", "RAW Huhn + Pute", "5,10 €/kg (ab 12 kg: 4,70 €/kg)"],
        ["mix", "RAW Mix: Huhn + Pute + Fisch", "5,50 €/kg (ab 12 kg: 5,10 €/kg)"],
        ["beef", "RAW Rind pur", "7,80 €/kg (ab 12 kg: 7,40 €/kg)"],
        ["barf", "BARF Komplett-Menü", "5,80 €/kg (ab 12 kg: 5,40 €/kg) • Alleinfutter"]
      ],
      h4: "4. Abholung oder Lieferung",
      ref: "Bestellschluss für die Lieferung am Mittwoch/Donnerstag ist Montag, 12:00 Uhr. Dein genaues Zeitfenster erhältst du Montagnachmittag per Telegram/WhatsApp. Referenzpunkt für Entfernungen ist die Rennstrecke Portimão (Autódromo Internacional do Algarve).",
      fnd: "Schnell-Check: Deinen Ort oder Stellplatz eingeben",
      zn: "Übergabe- / Lieferzone auswählen",
      zones: [
        ["silves", "Abholung Sammelpunkt Silves (Mittwoch • ab 1 kg • 0,00 €)"],
        ["track", "Abholung nahe Rennstrecke Portimão (Mittwoch • ab 1 kg • 0,00 €)"],
        ["z1a", "Lieferung Zone 1A (bis 10 km ab Rennstrecke: Mexilhoeira Grande, Portimão Nord, Odiáxere) – Mittwoch"],
        ["z1b", "Lieferung Zone 1B (10–20 km ab Rennstrecke: Lagos, Portimão Süd, Lagoa, Alvor, Carvoeiro, Silves, Monchique) – Mittwoch"],
        ["west", "Sammeltour WEST (>20 km ab Rennstrecke: Praia da Luz, Burgau, Sagres, Aljezur) – Mittwoch"],
        ["east", "Sammeltour OST (>20 km ab Rennstrecke: Albufeira, Vilamoura, Quarteira, Loulé, Almancil) – Donnerstag"],
        ["other", "Sonstiger Ort (Entfernung ab Rennstrecke Portimão wird geprüft)"]
      ],
      h5: "5. Kontaktdaten & Zahlung (Pflichtfelder)",
      st: "Kundenstatus *", sNew: "Neukunde", sEx: "Bestandskunde",
      py: "Zahlungsart *", pCash: "Barzahlung bei Übergabe",
      wsub: "Bitte den Euro-Gesamtbetrag überweisen und Transaktions-ID in der Bestell-E-Mail angeben.",
      nm: "Vor- und Nachname *",
      ch: "Messenger für Bestätigung *",
      em: "Deine E-Mail-Adresse *",
      ad: "Lieferadresse / Stellplatz / Notiz *",
      s1: "Gesamtgewicht:", s2: "Warenwert:", s3: "Lieferpauschale:", s4: "Gesamtbetrag:",
      subBtn: "Verbindliche Wochenbestellung per E-Mail senden",
            cc: "⏰ Ablauf nach Bestellung: Bestellungen bis Montag, 12:00 Uhr werden für Mittwoch/Donnerstag eingeplant. Dein genaues Übergabe-Zeitfenster schicken wir dir Montagnachmittag per Telegram oder WhatsApp. • ❄️ Lagerung & Kühlkette: Folie vor dem Auftauen entfernen, im Kühlschrank auftauen und innerhalb von max. 48 Stunden verbrauchen (Herstellervorgabe). Bei unvorhersehbaren Transport- oder Fahrzeugausfällen des Herstellers informieren wir umgehend und erstatten oder verrechnen bereits gezahlte Beträge.",

    qrt: "App-Link teilen & scannen",
            csBadge: "BALD BEI UNS",
      csTitle: "🌿 Algarve-Kräuter & Natürliche Pflege & Schutz",
      csText: "Saisonale Wild- und Gartenkräutermischungen aus eigenem Anbau (auch 100 % katzenverträglich) sowie handgefertigte Schutz- und Pflegeprodukte aus natürlichen und ökologischen Zutaten.",
      csRowTit: "🌿 Algarve-Kräuter & Natürliche Pflege & Schutz",
      csRowSub: "Saisonale Kräutermischungen & handgefertigte Pflegeprodukte",
      csRowTag: "Bald bei uns",
      benTitle: "Rohfütterung (BARF) für Hund und Katze in 6 Punkten",
      benItems: [
        ["1. Hohe Verdaulichkeit:", "Unverarbeitete tierische Proteine und Fette werden im Magen-Darm-Trakt direkt aufgeschlossen, sodass weniger unverdauliche Reste anfallen – das reduziert Kotvolumen, Absatzhäufigkeit und Gasbildung."],
        ["2. Volle Zutatenkontrolle:", "Jede Komponente landet einzeln im Napf, ganz ohne Konservierungsstoffe, Geschmacksverstärker oder versteckte Getreidefüllstoffe; bei Ausschlussdiäten lässt sich gezielt eine einzelne Proteinquelle füttern."],
        ["3. Erscheinungsbild und Fell:", "Essenzielle Aminosäuren aus Muskelfleisch sowie Omega-3-Fettsäuren aus hochwertigen Ölen fördern eine intakte Hautbarriere, dichtes, glänzendes Fell, weniger Körper- und Maulgeruch sowie den Erhalt schlanker Muskelmasse."],
        ["4. Vitalität und Stoffwechsel:", "Der geringe Anteil schnell verfügbarer Kohlenhydrate hält den Blutzuckerspiegel gleichmäßig, begünstigt niedrige Triglyzeridwerte und fördert eine auf Protein- und Fettverdauung ausgerichtete Darmflora."],
        ["5. Mentale Verfassung und Fressspaß:", "Der natürliche Geruch und die Struktur frischen Fleisches wecken den Appetit und sorgen – je nach Sorte und Schnitt – für artgerechte Beschäftigung beim Fressen."],
        ["6. Knochen und Bindegewebe:", "Rohe Knochenanteile liefern Calcium, Phosphor und Spurenelemente im natürlichen Verbund für die Knochenmineralisierung, während Knorpel, Sehnen und Haut Kollagen, Glucosamin und Chondroitin für Gelenke und Bindegewebe beisteuern."]
      ],
      benNote: "Fleisch allein ist nicht alles: Für eine ausgewogene BARF-Ration gehören neben Fleisch, Innereien und Knochenanteilen je nach Tierart auch Kräuter, Obst und Gemüse (für Hunde deutlich mehr als für Katzen) sowie bei Bedarf gezielte Nahrungsergänzungsmittel, Öle oder Taurin (insbesondere für Katzen) in den Napf."
      },
    en: {
      sub: "Natural Raw Feeding",
      tb1: "1. Our Philosophy",
      tb2: "2. Ration Check & Order",
      cta: "Start Ration Check & Weekly Order Now →",
      h1: "1. Quick Ration Check (Prevent Overfeeding)",
      pet: "Pet Type", dog: "Dog", cat: "Cat",
      kg: "Ideal Weight (kg)",
      act: "Age & Activity (Puppy to Senior)",
      src: "Basis: Manufacturer guidelines Selecção Fresca Lda (adult dogs 2.5–4% based on ideal weight, 2 meals/day; puppies 4–10%) plus FEDIAF Nutritional Guidelines, Meyer/Zentek & S. Simon. Check weight 1–2× monthly.",
      h2: "2. Quick Pack Selection",
      opt: "(Optional)",
      pk: [
        ["🚐 Camper Pack (4 kg)", "3kg BARF Meal + 1kg Chicken/Turkey", [1, 0, 0, 3]],
        ["🌱 Starter Pack (6 kg)", "All 4 varieties to test", [2, 2, 1, 1]],
        ["🐈 Cat Pack (4 kg)", "Pure RAW varieties (~30 days)", [2, 1, 1, 0]],
        ["🏡 12 kg Resident Box", "Incl. €0.40/kg discount", [4, 4, 2, 2]]
      ],
      h3: "3. Varieties & Quantities (kg)",
      prods: [
        ["hp", "RAW Chicken + Turkey", "€5.10/kg (12 kg+: €4.70/kg)"],
        ["mix", "RAW Mix: Chicken + Turkey + Fish", "€5.50/kg (12 kg+: €5.10/kg)"],
        ["beef", "RAW Pure Beef", "€7.80/kg (12 kg+: €7.40/kg)"],
        ["barf", "BARF Complete Meal", "€5.80/kg (12 kg+: €5.40/kg) • Complete meal"]
      ],
      h4: "4. Pickup or Delivery",
      ref: "Order deadline for Wednesday/Thursday delivery is Monday, 12:00 PM. You will receive your exact time window Monday afternoon via Telegram/WhatsApp. Reference point for distances is the Portimão Racetrack (Autódromo Internacional do Algarve).",
      fnd: "Quick Check: Enter your town or campsite",
      zn: "Select Handover / Delivery Zone",
      zones: [
        ["silves", "Pickup Meeting Point Silves (Wednesday • from 1 kg • €0.00)"],
        ["track", "Pickup near Portimão Racetrack (Wednesday • from 1 kg • €0.00)"],
        ["z1a", "Delivery Zone 1A (up to 10 km from Racetrack: Mexilhoeira Grande, Portimão North, Odiáxere) – Wednesday"],
        ["z1b", "Delivery Zone 1B (10–20 km from Racetrack: Lagos, Portimão South, Alvor, Lagoa, Carvoeiro, Silves, Monchique) – Wednesday"],
        ["west", "Group Tour WEST (>20 km from Racetrack: Praia da Luz, Burgau, Sagres, Aljezur) – Wednesday"],
        ["east", "Group Tour EAST (>20 km from Racetrack: Albufeira, Vilamoura, Quarteira, Loulé, Almancil) – Thursday"],
        ["other", "Other location (distance from Portimão Racetrack will be checked)"]
      ],
      h5: "5. Contact Details & Payment (Required)",
      st: "Customer Status *", sNew: "New Customer", sEx: "Existing Customer",
      py: "Payment Method *", pCash: "Cash on handover",
      wsub: "Please transfer the Euro total equivalent and include the Transaction ID in your order email.",
      nm: "Full Name *",
      ch: "Messenger for Confirmation *",
      em: "Your Email Address *",
      ad: "Delivery Address / Campsite / Note *",
      s1: "Total Weight:", s2: "Products:", s3: "Delivery Fee:", s4: "Total Amount:",
      subBtn: "Send Binding Weekly Order via Email",
            cc: "⏰ After Ordering: Orders placed by Monday, 12:00 PM are scheduled for Wednesday/Thursday. We will send your exact handover time window Monday afternoon via Telegram or WhatsApp. • ❄️ Storage & Cold Chain Note: Remove film before thawing, thaw in refrigerator, and use within max. 48 hours (manufacturer guideline). In case of unforeseen supplier transport or vehicle issues, we will notify you immediately and refund or credit any payments made.",

     qrt: "Share & Scan App Link",
      csBadge: "COMING SOON",
      csTitle: "🌿 Algarve Herbal Blends & Natural Care & Protection",
      csText: "Seasonal wild and home-grown herbal blends (including 100% feline-safe formulas) plus handcrafted protection and care products made from natural and organic ingredients.",
      csRowTit: "🌿 Algarve Herbal Blends & Natural Care & Protection",
      csRowSub: "Seasonal herbal blends & handcrafted organic care products",
      csRowTag: "Coming Soon",
      benTitle: "Raw Feeding (BARF) for Dogs and Cats in 6 Points",
  benItems: [
        ["1. High digestibility:", "Unprocessed animal proteins and fats are broken down directly in the digestive tract, leaving fewer indigestible residues and reducing stool volume, frequency, and gas."],
        ["2. Full ingredient control:", "Every ingredient goes into the bowl individually without preservatives, flavor enhancers, or hidden grain fillers, making it easy to feed a single protein source for elimination diets."],
        ["3. Appearance and coat:", "Essential amino acids from muscle meat and omega-3 fatty acids from high-quality oils support a healthy skin barrier, a dense, glossy coat, less body and mouth odor, and lean muscle mass."],
        ["4. Vitality and metabolism:", "Keeping fast-digesting carbohydrates low helps maintain steady blood sugar, supports favorable blood triglyceride levels, and fosters a gut microbiome adapted to digesting protein and fat."],
        ["5. Mental state and mealtime engagement:", "The natural scent and texture of fresh meat stimulate appetite and provide species-appropriate mealtime enrichment depending on the cut and grind."],
        ["6. Bones and connective tissue:", "Raw bone content supplies naturally paired calcium, phosphorus, and trace minerals for bone mineralization, while cartilage, tendons, and skin contribute collagen, glucosamine, and chondroitin for joints and connective tissue."]
      ],
      benNote: "Meat alone isn't everything: A properly balanced BARF diet includes meat, organs, and bone content plus, depending on the species, herbs, fruit, and vegetables (far more for dogs than for cats) and targeted supplements as needed such as chlorella, kelp meal, oils, or taurine (especially for cats)."
        }
};
  var AGES = {
    dog: [
      { id: "p24", pct: 0.10, adult: false, de: "Welpe 2–4 Monate (10 % • 4–6 Mahlzeiten/Tag)", en: "Puppy 2–4 months (10% • 4–6 meals/day)" },
      { id: "p46", pct: 0.08, adult: false, de: "Welpe 4–6 Monate (8 % • 3–4 Mahlzeiten/Tag)", en: "Puppy 4–6 months (8% • 3–4 meals/day)" },
      { id: "j68", pct: 0.06, adult: false, de: "Junghund 6–8 Monate (6 % • 2–3 Mahlzeiten/Tag)", en: "Junior 6–8 months (6% • 2–3 meals/day)" },
      { id: "j810", pct: 0.05, adult: false, de: "Junghund 8–10 Monate (5 % • 2–3 Mahlzeiten/Tag)", en: "Junior 8–10 months (5% • 2–3 meals/day)" },
      { id: "j1012", pct: 0.04, adult: false, de: "Junghund 10–12 Monate (4 % • 2 Mahlzeiten/Tag)", en: "Junior 10–12 months (4% • 2 meals/day)" },
      { id: "ad", pct: 0.025, adult: true, de: "Erwachsen (ab 12 Monaten • 2 Mahlzeiten/Tag)", en: "Adult (from 12 months • 2 meals/day)" },
      { id: "sr", pct: 0.02, adult: true, de: "Senior (ab ca. 8 Jahren • 2 Mahlzeiten/Tag)", en: "Senior (from approx. 8 years • 2 meals/day)" }
    ],
    cat: [
      { id: "k12", pct: 0.05, adult: false, de: "Kitten / Wachstum (<12 Monate • 3–4 Mahlzeiten/Tag)", en: "Kitten / Growing (<12 months • 3–4 meals/day)" },
      { id: "ad", pct: 0.03, adult: true, de: "Erwachsene Katze (ab 12 Monaten • 2–3 Mahlzeiten/Tag)", en: "Adult Cat (from 12 months • 2–3 meals/day)" },
      { id: "sr", pct: 0.025, adult: true, de: "Senior-Katze (ab ca. 10 Jahren • 2–3 Mahlzeiten/Tag)", en: "Senior Cat (from approx. 10 years • 2–3 meals/day)" }
    ]
  };

  var ACTS = {
    dog: [
      { pct: 0.035, de: "Sehr aktiv / sportlich (3,5 %)", en: "Very active / sporty (3.5%)" },
      { pct: 0.025, de: "Normal / aktiv (2,5 %)", en: "Normal activity (2.5%)" },
      { pct: 0.02, de: "Ruhig / kastriert / wenig Bewegung (2,0 %)", en: "Calm / neutered / low activity (2.0%)" }
    ],
    cat: [
      { pct: 0.035, de: "Freigänger / sehr aktiv (3,5 %)", en: "Outdoor / very active (3.5%)" },
      { pct: 0.03, de: "Normal aktiv (3,0 %)", en: "Normal activity (3.0%)" },
      { pct: 0.025, de: "Wohnungskatze / kastriert / ruhig (2,5 %)", en: "Indoor / neutered / calm (2.5%)" }
    ]
  };

  function el(tag, css, text) {
    var e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function qrSrc(txt, sz) {
    return "https://" + "api." + "qrserver." + "com/v1/create-qr-code/?size=" + sz + "x" + sz + "&data=" + encodeURIComponent(txt);
  }
  function build() {
    var d = T[lang];
        var root = document.getElementById("app");
    root.innerHTML = "";
    var st = document.createElement("style");
    st.textContent = "select, input, textarea, button { color: #1E2421; font-family: inherit; } select:focus, input:focus, textarea:focus { outline: 2px solid #234733; border-color: #234733; }";
    root.appendChild(st);

    var hdr = el("div", "background:#234733;color:#fff;padding:12px 16px;position:sticky;top:0;z-index:99;display:flex;justify-content:space-between;align-items:center;");
    var brd = el("div");
    brd.appendChild(el("div", "font-weight:800;font-size:17px;", "ALGARVE RAW & PAW"));
    brd.appendChild(el("div", "font-size:11px;color:#D7E3DC;", d.sub));
    hdr.appendChild(brd);

    var acts = el("div", "display:flex;gap:7px;");
    var bQr = el("button", "background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;", "📱 QR");
    bQr.onclick = function () {
      var u = window.location.href;
      document.getElementById("aUrl").textContent = u;
      document.getElementById("aQR").src = qrSrc(u, 190);
      document.getElementById("qMod").style.display = "flex";
    };
    var swBox = el("div", "display:flex;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.3);border-radius:8px;overflow:hidden;");
    var bDe = el("button", "border:0;padding:6px 9px;font-size:12px;font-weight:700;cursor:pointer;" + (lang === "de" ? "background:#B55436;color:#fff;" : "background:transparent;color:#D7E3DC;"), "DE");
    var bEn = el("button", "border:0;padding:6px 9px;font-size:12px;font-weight:700;cursor:pointer;" + (lang === "en" ? "background:#B55436;color:#fff;" : "background:transparent;color:#D7E3DC;"), "EN");
    bDe.onclick = function () { if (lang !== "de") { lang = "de"; build(); } };
    bEn.onclick = function () { if (lang !== "en") { lang = "en"; build(); } };
    swBox.appendChild(bDe); swBox.appendChild(bEn);
    acts.appendChild(bQr); acts.appendChild(swBox); hdr.appendChild(acts); root.appendChild(hdr);
    var tabs = el("div", "display:flex;background:#183324;padding:6px 12px;gap:8px;");
    var tb1 = el("button", "flex:1;padding:9px;border:0;border-radius:8px;font-weight:700;font-size:13px;cursor:pointer;" + (tab === "p1" ? "background:#B55436;color:#fff;" : "background:transparent;color:#C5D4CC;"), d.tb1);
    var tb2 = el("button", "flex:1;padding:9px;border:0;border-radius:8px;font-weight:700;font-size:13px;cursor:pointer;" + (tab === "p2" ? "background:#B55436;color:#fff;" : "background:transparent;color:#C5D4CC;"), d.tb2);
    tb1.onclick = function () { tab = "p1"; build(); window.scrollTo(0, 0); };
    tb2.onclick = function () { tab = "p2"; build(); window.scrollTo(0, 0); };
    tabs.appendChild(tb1); tabs.appendChild(tb2); root.appendChild(tabs);

    var wrap = el("div", "max-width:640px;margin:0 auto;padding:14px;");
    root.appendChild(wrap);

    if (tab === "p1") {
      wrap.style.maxWidth = "560px";
      wrap.style.padding = "8px";
      var c1 = el("div", "background:#fff;border-radius:14px;padding:6px;border:1px solid #E2D9C8;box-shadow:0 3px 10px rgba(0,0,0,0.06);");
      var img = el("img", "width:100%;height:auto;border-radius:10px;display:block;");
      img.src = (lang === "de") ? "flyer-de.jpg" : "flyer-en.jpg";
      c1.appendChild(img);
      var cta = el("button", "width:100%;background:#B55436;color:#fff;border:0;padding:14px;border-radius:11px;font-size:15px;font-weight:700;cursor:pointer;margin-top:8px;", d.cta);
      cta.onclick = function () { tab = "p2"; build(); window.scrollTo(0, 0); };
      c1.appendChild(cta);
      wrap.appendChild(c1);

      var csCard = el("div", "background:#fff;border-radius:14px;padding:12px;border:1px solid #E2D9C8;margin-top:12px;display:flex;gap:12px;align-items:center;box-shadow:0 3px 10px rgba(0,0,0,0.04);");
      /* BILD-PLATZHALTER: Sobald du ein Bild hast, speichere es als "teaser-herbs.jpg" im Ordner rawpaw.
         Falls du einen anderen Dateinamen nutzt, aendere unten einfach "teaser-herbs.jpg" entsprechend ab. */
      var csImg = el("img", "width:84px;height:84px;object-fit:cover;border-radius:10px;flex-shrink:0;border:1px solid #E2D9C8;display:none;");
      csImg.src = "teaser-herbs.jpg";
      csImg.onload = function () { this.style.display = "block"; };
      var csBody = el("div");
      csBody.appendChild(el("span", "display:inline-block;background:#FDF1EC;color:#B55436;font-size:10px;font-weight:800;padding:2px 8px;border-radius:99px;margin-bottom:4px;", d.csBadge));
      csBody.appendChild(el("div", "font-weight:700;font-size:14px;color:#234733;margin-bottom:3px;", d.csTitle));
      csBody.appendChild(el("div", "font-size:12px;color:#5C6660;line-height:1.4;", d.csText));
      csCard.appendChild(csImg); csCard.appendChild(csBody);
      wrap.appendChild(csCard);
      var benCard = el("div", "background:#fff;border-radius:14px;padding:14px;border:1px solid #E2D9C8;margin-top:12px;box-shadow:0 3px 10px rgba(0,0,0,0.04);");
      benCard.appendChild(el("div", "font-weight:700;font-size:14.5px;color:#234733;margin-bottom:8px;", d.benTitle));
      for (var bi = 0; bi < d.benItems.length; bi++) {
        var bRow = el("div", "font-size:12px;color:#1E2421;line-height:1.45;" + (bi < d.benItems.length - 1 ? "margin-bottom:6px;" : ""));
        bRow.appendChild(el("strong", "color:#234733;", d.benItems[bi][0] + " "));
        bRow.appendChild(document.createTextNode(d.benItems[bi][1]));
        benCard.appendChild(bRow);
      }
      benCard.appendChild(el("div", "font-size:11.5px;color:#5C6660;line-height:1.45;margin-top:8px;padding-top:8px;border-top:1px solid #EFEAE0;", d.benNote));
      wrap.appendChild(benCard);
    } else {
      buildOrder(wrap, d);
    }

    var mod = el("div", "position:fixed;inset:0;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;z-index:999;padding:20px;");
    mod.id = "qMod";
    mod.onclick = function () { mod.style.display = "none"; };
    var mBox = el("div", "background:#fff;padding:18px;border-radius:13px;max-width:330px;width:100%;text-align:center;");
    mBox.onclick = function (e) { e.stopPropagation(); };
    mBox.appendChild(el("div", "font-weight:700;color:#234733;margin-bottom:8px;", d.qrt));
    var aQr = el("img", "width:185px;height:185px;"); aQr.id = "aQR"; mBox.appendChild(aQr);
    var aUrl = el("div", "font-size:11px;color:#5C6660;word-break:break-all;margin:8px 0;"); aUrl.id = "aUrl"; mBox.appendChild(aUrl);
    var okB = el("button", "width:100%;background:#B55436;color:#fff;border:0;padding:11px;border-radius:10px;font-weight:700;cursor:pointer;", "OK");
    okB.onclick = function () { mod.style.display = "none"; };
    mBox.appendChild(okB); mod.appendChild(mBox); root.appendChild(mod);
  }

      function buildOrder(wrap, d) {
    var inpCss = "width:100%;box-sizing:border-box;padding:10px 11px;border-radius:9px;border:1.5px solid #B8AE9B;font-size:15px;font-weight:600;background:#fff;color:#1E2421;-webkit-text-fill-color:#1E2421;accent-color:#234733;";
    var lblCss = "display:block;font-size:12.5px;font-weight:700;color:#234733;margin:10px 0 4px;";
    var cardCss = "background:#fff;border-radius:14px;padding:15px;margin-bottom:13px;border:1px solid #E2D9C8;";

    var c1 = el("div", cardCss);
    c1.appendChild(el("div", "font-weight:700;font-size:16px;color:#234733;margin-bottom:8px;", d.h1));
    var g1 = el("div", "display:grid;grid-template-columns:1fr 1fr;gap:9px;");
    var col1 = el("div"); col1.appendChild(el("label", lblCss, d.pet));
    var sPet = el("select", inpCss);
    var oDog = document.createElement("option"); oDog.value = "dog"; oDog.textContent = d.dog;
    var oCat = document.createElement("option"); oCat.value = "cat"; oCat.textContent = d.cat;
    sPet.appendChild(oDog); sPet.appendChild(oCat); col1.appendChild(sPet);

    var col2 = el("div"); col2.appendChild(el("label", lblCss, d.kg));
    var iWt = el("input", inpCss); iWt.type = "number"; iWt.value = "15"; iWt.min = "1"; iWt.max = "90"; iWt.step = "0.5";
    col2.appendChild(iWt); g1.appendChild(col1); g1.appendChild(col2); c1.appendChild(g1);

    var gAgeAct = el("div", "display:grid;grid-template-columns:1fr 1fr;gap:9px;");
    var colAge = el("div");
    colAge.appendChild(el("label", lblCss, (lang === "de") ? "Alter" : "Age"));
    var sAge = el("select", inpCss);
    colAge.appendChild(sAge);

    var colAct = el("div");
    colAct.appendChild(el("label", lblCss, (lang === "de") ? "Aktivität" : "Activity"));
    var sAct = el("select", inpCss);
    colAct.appendChild(sAct);

    gAgeAct.appendChild(colAge); gAgeAct.appendChild(colAct);
    c1.appendChild(gAgeAct);

    var rRes = el("div", "background:#EBF2EE;color:#234733;padding:10px;border-radius:9px;font-weight:700;font-size:13px;margin-top:9px;");
    c1.appendChild(rRes);
    c1.appendChild(el("div", "font-size:11.5px;color:#5C6660;line-height:1.45;margin-top:8px;", d.src));
    wrap.appendChild(c1);

    function fillAgeAct() {
      var aList = AGES[sPet.value];
      sAge.innerHTML = "";
      for (var i = 0; i < aList.length; i++) {
        var o = document.createElement("option");
        o.value = i;
        o.textContent = (lang === "de") ? aList[i].de : aList[i].en;
        if (aList[i].id === "ad") o.selected = true;
        sAge.appendChild(o);
      }
      var actList = ACTS[sPet.value];
      sAct.innerHTML = "";
      for (var j = 0; j < actList.length; j++) {
        var ao = document.createElement("option");
        ao.value = actList[j].pct;
        ao.textContent = (lang === "de") ? actList[j].de : actList[j].en;
        if (j === 1) ao.selected = true;
        sAct.appendChild(ao);
      }
      updateActState();
    }

    function updateActState() {
      var item = AGES[sPet.value][parseInt(sAge.value, 10) || 0];
      if (!item.adult) {
        sAct.disabled = true;
        sAct.style.opacity = "0.55";
      } else {
        sAct.disabled = false;
        sAct.style.opacity = "1";
        if (item.id === "sr") sAct.selectedIndex = 2;
      }
    }

    function calcR() {
      var w = parseFloat(iWt.value) || 0;
      var item = AGES[sPet.value][parseInt(sAge.value, 10) || 0];
      var p = item.adult ? (parseFloat(sAct.value) || 0.025) : item.pct;
      var g = Math.round(w * 1000 * p), wk = ((g * 7) / 1000).toFixed(1);
      rRes.textContent = (lang === "de")
        ? "Empfohlene Tagesration: ca. " + g + " g / Tag (ca. " + wk + " kg / Woche)"
        : "Recommended daily ration: approx. " + g + " g / day (approx. " + wk + " kg / week)";
    }

    sPet.onchange = function () { fillAgeAct(); calcR(); };
    sAge.onchange = function () { updateActState(); calcR(); };
    sAct.onchange = calcR;
    iWt.oninput = calcR;
    fillAgeAct(); calcR();

    var c2 = el("div", cardCss);
    var h2 = el("div", "font-weight:700;font-size:16px;color:#234733;margin-bottom:8px;display:flex;align-items:center;gap:6px;");
    h2.appendChild(el("span", "", d.h2));
    h2.appendChild(el("span", "font-size:11px;color:#B55436;background:#FDF1EC;padding:2px 8px;border-radius:99px;", d.opt));
    c2.appendChild(h2);
    var pg = el("div", "display:grid;grid-template-columns:1fr 1fr;gap:8px;");
    for (var j = 0; j < d.pk.length; j++) {
      (function (pk) {
        var pb = el("button", "background:#F6F1E7;border:1.5px solid #E2D9C8;border-radius:9px;padding:9px;text-align:left;cursor:pointer;");
        pb.appendChild(el("strong", "display:block;font-size:13px;color:#234733;", pk[0]));
        pb.appendChild(el("span", "font-size:11px;color:#5C6660;", pk[1]));
        var arr = pk[2];
        pb.onclick = function () { qty = { hp: arr[0], mix: arr[1], beef: arr[2], barf: arr[3] }; recalc(); };
        pg.appendChild(pb);
      })(d.pk[j]);
    }
    c2.appendChild(pg); wrap.appendChild(c2);

    var c3 = el("div", cardCss);
    c3.appendChild(el("div", "font-weight:700;font-size:16px;color:#234733;margin-bottom:4px;", d.h3));
    var qSpans = {};
    for (var k = 0; k < d.prods.length; k++) {
      (function (pr, idx) {
        var key = pr[0];
        var row = el("div", "display:flex;justify-content:space-between;align-items:center;padding:9px 0;" + (idx < 3 ? "border-bottom:1px solid #EFEAE0;" : ""));
        var inf = el("div");
        inf.appendChild(el("strong", "font-size:14px;display:block;", pr[1]));
        inf.appendChild(el("small", "color:#5C6660;font-size:12px;", pr[2]));
        var ctr = el("div", "display:flex;align-items:center;gap:6px;");
        var bm = el("button", "width:30px;height:30px;border-radius:7px;border:1px solid #234733;background:#fff;color:#234733;font-size:17px;font-weight:700;cursor:pointer;", "-");
        var qv = el("span", "min-width:42px;text-align:center;font-weight:700;font-size:14px;", qty[key] + " kg");
        var bp = el("button", "width:30px;height:30px;border-radius:7px;border:1px solid #234733;background:#fff;color:#234733;font-size:17px;font-weight:700;cursor:pointer;", "+");
        bm.onclick = function () { qty[key] = Math.max(0, qty[key] - 1); recalc(); };
        bp.onclick = function () { qty[key] += 1; recalc(); };
        qSpans[key] = qv; ctr.appendChild(bm); ctr.appendChild(qv); ctr.appendChild(bp);
        row.appendChild(inf); row.appendChild(ctr); c3.appendChild(row);
      })(d.prods[k], k);
    }
    var csRow = el("div", "display:flex;justify-content:space-between;align-items:center;padding:10px 0 2px;margin-top:4px;border-top:1px dashed #D8CFC0;opacity:0.85;");
    var csInf = el("div");
    csInf.appendChild(el("strong", "font-size:13.5px;display:block;color:#234733;", d.csRowTit));
    csInf.appendChild(el("small", "color:#5C6660;font-size:11.5px;", d.csRowSub));
    var csTag = el("span", "background:#EBF2EE;color:#234733;font-size:11px;font-weight:700;padding:4px 9px;border-radius:99px;white-space:nowrap;", d.csRowTag);
    csRow.appendChild(csInf); csRow.appendChild(csTag);
    c3.appendChild(csRow);
    wrap.appendChild(c3);

    var c4 = el("div", cardCss);
    c4.appendChild(el("div", "font-weight:700;font-size:16px;color:#234733;margin-bottom:6px;", d.h4));
    c4.appendChild(el("div", "font-size:12px;color:#5C6660;margin-bottom:6px;", d.ref));
    c4.appendChild(el("label", lblCss, d.fnd));
    var iTwn = el("input", inpCss); iTwn.placeholder = "Alvor, Lagos, Carvoeiro, Silves, Aljezur, Loulé..."; c4.appendChild(iTwn);
    var tSt = el("div", "font-size:12px;color:#234733;font-weight:700;margin-top:4px;"); c4.appendChild(tSt);
    c4.appendChild(el("label", lblCss, d.zn));
    var sZn = el("select", inpCss);
    for (var z = 0; z < d.zones.length; z++) {
      var o = document.createElement("option"); o.value = d.zones[z][0]; o.textContent = d.zones[z][1]; sZn.appendChild(o);
    }
    c4.appendChild(sZn);
    var zNote = el("div", "background:#FFF5F0;border:1px solid #E3A38E;border-radius:9px;padding:10px;font-size:12.5px;line-height:1.45;margin-top:9px;display:none;");
    c4.appendChild(zNote); wrap.appendChild(c4);

        iTwn.oninput = function () {
      var t = iTwn.value.toLowerCase().trim();
      if (!t) { tSt.textContent = ""; return; }
      var m = "";
      if (["mexilhoeira", "odiaxere", "odiáxere", "figueira", "autodromo", "rennstrecke"].some(function (x) { return t.indexOf(x) !== -1; })) m = "z1a";
      else if (["alvor", "montes de alvor", "portimao", "portimão", "lagos", "lagoa", "carvoeiro", "ferragudo", "estombar", "estômbar", "silves", "monchique", "porches", "armacao", "armação"].some(function (x) { return t.indexOf(x) !== -1; })) m = "z1b";
      else if (["luz", "burgau", "salema", "budens", "bispo", "sagres", "aljezur", "bordeira", "carrapateira", "odeceixe", "raposeira", "barao de sao joao", "barão de são joão"].some(function (x) { return t.indexOf(x) !== -1; })) m = "west";
      else if (["algoz", "messines", "sao bartolomeu", "são bartolomeu", "albufeira", "guia", "gale", "galé", "olhos", "vilamoura", "quarteira", "loule", "loulé", "almancil", "boliqueime", "faro", "olhao", "olhão", "tavira"].some(function (x) { return t.indexOf(x) !== -1; })) m = "east";
      if (m) { sZn.value = m; tSt.textContent = (lang === "de") ? "✅ Ort automatisch zugeordnet!" : "✅ Location automatically matched!"; recalc(); }
      else { tSt.textContent = (lang === "de") ? "ℹ️ Ort nicht in Schnellliste – bitte Zone unten wählen." : "ℹ️ Location not in quick list – please select zone below."; }
    };

    var c5 = el("div", cardCss);
    c5.appendChild(el("div", "font-weight:700;font-size:16px;color:#234733;margin-bottom:6px;", d.h5));
    var g2 = el("div", "display:grid;grid-template-columns:1fr 1fr;gap:9px;");
    var sc1 = el("div"); sc1.appendChild(el("label", lblCss, d.st));
    var sCst = el("select", inpCss);
    var oNew = document.createElement("option"); oNew.value = "new"; oNew.textContent = d.sNew;
    var oEx = document.createElement("option"); oEx.value = "ex"; oEx.textContent = d.sEx;
    sCst.appendChild(oNew); sCst.appendChild(oEx); sc1.appendChild(sCst);

    var sc2 = el("div"); sc2.appendChild(el("label", lblCss, d.py));
    var sPay = el("select", inpCss);
    var pList = [["CASH", d.pCash], ["CRYPTO_BTC", "Bitcoin (BTC)"], ["CRYPTO_ETH", "Ethereum (ETH)"], ["CRYPTO_SOL", "Solana (SOL)"], ["CRYPTO_XMR", "Monero (XMR)"], ["CRYPTO_ZEC", "Zcash (ZEC)"]];
    for (var p = 0; p < pList.length; p++) {
      var po = document.createElement("option"); po.value = pList[p][0]; po.textContent = pList[p][1]; sPay.appendChild(po);
    }
    sc2.appendChild(sPay); g2.appendChild(sc1); g2.appendChild(sc2); c5.appendChild(g2);

    var pWarn = el("div", "background:#FFF5F0;border:1px solid #E3A38E;border-radius:9px;padding:10px;font-size:12.5px;line-height:1.45;margin-top:9px;");
    c5.appendChild(pWarn);

    var wBox = el("div", "background:#F4F7F5;border:1px solid #C5D4CC;border-radius:9px;padding:11px;margin-top:9px;text-align:center;display:none;");
    var wTit = el("div", "font-weight:700;color:#234733;font-size:13px;");
    var wAdr = el("div", "font-family:monospace;font-size:11px;background:#fff;padding:7px;border-radius:6px;word-break:break-all;border:1px solid #DDD;margin:7px 0;");
    var wQr = el("img", "width:140px;height:140px;border-radius:8px;");
    wBox.appendChild(wTit); wBox.appendChild(wAdr); wBox.appendChild(wQr);
    wBox.appendChild(el("div", "font-size:11px;color:#5C6660;margin-top:4px;", d.wsub));
    c5.appendChild(wBox);

    c5.appendChild(el("label", lblCss, d.nm));
    var iNm = el("input", inpCss); c5.appendChild(iNm);

    var g3 = el("div", "display:grid;grid-template-columns:1fr 1fr;gap:9px;");
    var mc1 = el("div"); mc1.appendChild(el("label", lblCss, d.ch));
    var sCh = el("select", inpCss);
    var oTg = document.createElement("option"); oTg.value = "Telegram"; oTg.textContent = "Telegram (@Name / Nr.)";
    var oWa = document.createElement("option"); oWa.value = "WhatsApp"; oWa.textContent = "WhatsApp (Tel. Nr.)";
    sCh.appendChild(oTg); sCh.appendChild(oWa); mc1.appendChild(sCh);

    var mc2 = el("div");
    var lPh = el("label", lblCss, (lang === "de") ? "Telegram @Name oder Nr. *" : "Telegram @User or No. *");
    var iPh = el("input", inpCss); iPh.placeholder = "@Username / +49...";
    mc2.appendChild(lPh); mc2.appendChild(iPh); g3.appendChild(mc1); g3.appendChild(mc2); c5.appendChild(g3);

    c5.appendChild(el("label", lblCss, d.em));
    var iEm = el("input", inpCss); iEm.type = "email"; c5.appendChild(iEm);

    c5.appendChild(el("label", lblCss, d.ad));
    var iAd = el("textarea", inpCss); iAd.rows = 2;
    iAd.placeholder = (lang === "de") ? "Straße / Campingplatz / Stellplatz (gerne zusätzlich Standort-Pin per Telegram/WhatsApp senden)" : "Street / Campsite / Pitch (feel free to also share your location pin via Telegram/WhatsApp)";
    c5.appendChild(iAd);

    var sumBox = el("div", "margin-top:12px;padding-top:8px;border-top:1px solid #E2D9C8;");
    var vKg = el("strong", "", "0 kg"), vGd = el("span", "", "0,00 €"), vSh = el("span", "", "0,00 €"), vTt = el("span", "", "0,00 €");
    function addRow(lbl, valEl, big) {
      var r = el("div", big ? "display:flex;justify-content:space-between;font-size:17px;font-weight:800;color:#234733;border-top:2px solid #E2D9C8;padding-top:7px;margin-top:7px;" : "display:flex;justify-content:space-between;font-size:14px;margin:4px 0;");
      r.appendChild(el("span", "", lbl)); r.appendChild(valEl); sumBox.appendChild(r);
    }
    addRow(d.s1, vKg, false); addRow(d.s2, vGd, false); addRow(d.s3, vSh, false); addRow(d.s4, vTt, true);
    c5.appendChild(sumBox);

    var subBtn = el("button", "width:100%;background:#B8B2A8;color:#fff;border:0;padding:13px;border-radius:11px;font-size:15px;font-weight:700;cursor:not-allowed;margin-top:10px;", d.subBtn);
    subBtn.disabled = true; c5.appendChild(subBtn);
    c5.appendChild(el("div", "font-size:11.5px;color:#5C6660;line-height:1.45;margin-top:10px;", d.cc));
    wrap.appendChild(c5);

    sCh.onchange = function () {
      lPh.textContent = (sCh.value === "Telegram") ? ((lang === "de") ? "Telegram @Name oder Nr. *" : "Telegram @User or No. *") : ((lang === "de") ? "WhatsApp-Nummer (mit Vorwahl) *" : "WhatsApp Number (incl. country code) *");
      iPh.placeholder = (sCh.value === "Telegram") ? "@Username / +49..." : "+49 170 ... / +351 ...";
      validate();
    };

    function updWallet() {
wBox.style.display = "none";
      return;
      var pm = sPay.value;
      if (WALLETS[pm]) {
        wBox.style.display = "block";
        wTit.textContent = pm.replace("CRYPTO_", "") + ((lang === "de") ? " Empfangsadresse:" : " Deposit Address:");
        wAdr.textContent = WALLETS[pm];
        wQr.src = qrSrc(WALLETS[pm], 150);
      } else { wBox.style.display = "none"; }
    }

    function validate() {
      var kg = qty.hp + qty.mix + qty.beef + qty.barf, z = sZn.value;
      var ok = kg > 0 && !((z === "west" || z === "east") && kg < 12) && iNm.value.trim().length > 1 && iPh.value.trim().length > 3 && iEm.value.indexOf("@") !== -1 && iAd.value.trim().length > 2;
      subBtn.disabled = !ok; subBtn.style.background = ok ? "#B55436" : "#B8B2A8"; subBtn.style.cursor = ok ? "pointer" : "not-allowed";
    }

    function recalc() {
      Object.keys(qSpans).forEach(function (k) { qSpans[k].textContent = qty[k] + " kg"; });
      var kg = qty.hp + qty.mix + qty.beef + qty.barf, dc = (kg >= 12) ? 0.4 : 0;
      var gd = qty.hp * (5.1 - dc) + qty.mix * (5.5 - dc) + qty.beef * (7.8 - dc) + qty.barf * (5.8 - dc);
      var z = sZn.value, sh = 0; zNote.style.display = "none";
      if (z === "z1a") { sh = (kg >= 12) ? 0 : (kg > 0 ? 4.9 : 0); zNote.style.display = "block"; zNote.textContent = (lang === "de") ? "Zone 1A (bis 10 km ab Rennstrecke Portimão): Ab 12 kg kostenlos, unter 12 kg: 4,90 €." : "Zone 1A (up to 10 km from Portimão Racetrack): Free from 12 kg+, under 12 kg: €4.90."; }
      else if (z === "z1b") { sh = (kg >= 12) ? 0 : (kg > 0 ? 7.9 : 0); zNote.style.display = "block"; zNote.textContent = (lang === "de") ? "Zone 1B (10–20 km ab Rennstrecke Portimão): Ab 12 kg kostenlos, unter 12 kg: 7,90 €." : "Zone 1B (10–20 km from Portimão Racetrack): Free from 12 kg+, under 12 kg: €7.90."; }
            else if (z === "west") { sh = (kg >= 25) ? 0 : 9.9; zNote.style.display = "block"; zNote.textContent = (lang === "de") ? ((kg < 12) ? "⚠️ Sammeltour WEST (Mittwoch): Haustürlieferung erst ab 12 kg (12–24 kg: 9,90 €, ab 25 kg gratis). Unter 12 kg bitte Abholung wählen." : "Sammeltour WEST (Mittwoch, ab 35 kg Gesamttour): Terminbestätigung erfolgt Montag nach 12:00 Uhr.") : ((kg < 12) ? "⚠️ Group Tour WEST (Wednesday): Doorstep delivery from 12 kg+ (12–24 kg: €9.90, 25 kg+: free). Under 12 kg please select pickup." : "Group Tour WEST (Wednesday, from 35 kg tour volume): Confirmation sent Monday after 12:00 PM."); }
      else if (z === "east") { sh = (kg >= 25) ? 0 : 9.9; zNote.style.display = "block"; zNote.textContent = (lang === "de") ? ((kg < 12) ? "⚠️ Sammeltour OST (Donnerstag): Haustürlieferung erst ab 12 kg (12–24 kg: 9,90 €, ab 25 kg gratis). Unter 12 kg bitte Abholung wählen." : "Sammeltour OST (Donnerstag, ab 40 kg Gesamttour): Terminbestätigung erfolgt Montag nach 12:00 Uhr.") : ((kg < 12) ? "⚠️ Group Tour EAST (Thursday): Doorstep delivery from 12 kg+ (12–24 kg: €9.90, 25 kg+: free). Under 12 kg please select pickup." : "Group Tour EAST (Thursday, from 40 kg tour volume): Confirmation sent Monday after 12:00 PM."); }
      else if (z === "other") {
        sh = 0;
        zNote.style.display = "block";
        zNote.textContent = (lang === "de")
          ? "📍 Tipp: Sende uns nach der Bestellung einfach kurz deinen Standort-Pin per Telegram oder WhatsApp. Wir prüfen die Entfernung ab Rennstrecke Portimão und nennen dir vorab die Lieferpauschale (oder einen nahen Treffpunkt) – erst nach deinem „OK“ wird die Lieferung verbindlich."
          : "📍 Tip: Simply send us your location pin via Telegram or WhatsApp after ordering. We will check the distance from Portimão Racetrack and quote the delivery fee (or a nearby meeting point) first – delivery only becomes binding after your 'OK'.";
      }
      vKg.textContent = kg + " kg" + (kg >= 12 ? ((lang === "de") ? " (-0,40 €/kg Rabatt aktiv!)" : " (-€0.40/kg discount active!)") : "");
      vGd.textContent = gd.toFixed(2).replace(".", ",") + " €";
      var tourBlocked = (z === "west" || z === "east") && kg < 12;
      vSh.textContent = (z === "other")
        ? ((lang === "de") ? "nach Prüfung" : "TBD")
        : (tourBlocked ? ((lang === "de") ? "erst ab 12 kg" : "from 12 kg+") : (sh.toFixed(2).replace(".", ",") + " €"));
      vTt.textContent = (gd + (tourBlocked ? 0 : sh)).toFixed(2).replace(".", ",") + " €"
        + ((z === "other") ? ((lang === "de") ? " (+ ggf. Lieferung)" : " (+ est. delivery)") : "")
        + (tourBlocked ? ((lang === "de") ? " (Lieferung ab 12 kg)" : " (delivery from 12 kg+)") : "");

      var pm = sPay.value, nw = (sCst.value === "new");
      var info = [];
      if (pm.indexOf("CRYPTO") === 0) {
        info.push((lang === "de")
          ? "Zahlung per Krypto bei Übergabe: Du scannst unsere Wallet-Adresse bequem vor Ort bei der Übergabe zum aktuellen Euro-Gegenwert."
          : "Payment by Crypto on Handover: You simply scan our wallet address upon handover at the current Euro equivalent.");
      }
            if (nw) {
        info.push((lang === "de")
          ? "⚠️ Hinweis für Neukunden (Zahlung bei Übergabe): Bis 12 kg am Sammelpunkt oder im 20-km-Kerngebiet (größere Mengen sowie Sammeltouren WEST/OST nach individueller Abstimmung) nach kurzer Telegram/WhatsApp-Rückbestätigung („OK“) am Montagvormittag bis 11:30 Uhr."
          : "⚠️ Note for New Customers (Pay on Handover): Up to 12 kg at meeting points or within the 20 km core area (larger orders and WEST/EAST group tours upon brief review) after a quick Telegram/WhatsApp confirmation ('OK') on Monday morning by 11:30 AM.");
      }
      if (info.length > 0) {
        pWarn.style.display = "block";
        pWarn.textContent = info.join(" • ");
      } else {
        pWarn.style.display = "none";
      }
      validate();
    }

       subBtn.onclick = function () {
      var sb = "ALGARVE RAW & PAW Order - " + iNm.value.trim() + " (" + vKg.textContent + ")";
      var twnInfo = iTwn.value.trim() ? " (Ort-Check: " + iTwn.value.trim() + ")" : "";
      var notes = "\n----------------------------------------\nWichtige Hinweise / Important Notes:\n"
        + "- Bestellschluss / Deadline: Montag 12:00 Uhr (Lieferung Mi/Do). Zeitfenster folgt Montagnachmittag per Messenger.\n"
        + "- Zahlung / Payment: Bei Übergabe (Bar EUR oder Krypto-Scan vor Ort zum aktuellen Euro-Kurs).\n"
        + (sCst.value === "new" ? "- Neukunden / New Customers: Kurze Messenger-Bestätigung ('OK') am Montag bis 11:30 Uhr erforderlich.\n" : "")
        + (sZn.value === "other" ? "- Sonstiger Ort / Other Location: Lieferkosten werden vorab per Messenger anhand Standort-Pin geprüft.\n" : "")
        + "- Kühlkette / Cold Chain: Folie vor dem Auftauen entfernen, im Kühlschrank auftauen & innerhalb 48h verbrauchen.\n";
            var bd = "ALGARVE RAW & PAW - Bestellübersicht / Order Summary\n----------------------------------------\nQuelle / Source: " + srcTag + "\nName: " + iNm.value.trim() + "\nMessenger (" + sCh.value + "): " + iPh.value.trim() + "\nE-Mail: " + iEm.value.trim() + "\nAdresse/Stellplatz: " + iAd.value.trim() + twnInfo + "\nStatus: " + sCst.options[sCst.selectedIndex].text + "\nZahlungsart: " + sPay.options[sPay.selectedIndex].text + "\nLieferung/Abholung: " + sZn.options[sZn.selectedIndex].text + "\n\nSorten / Varieties:\n- RAW Huhn + Pute: " + qty.hp + " kg\n- RAW Mix (Huhn+Pute+Fisch): " + qty.mix + " kg\n- RAW Rind pur: " + qty.beef + " kg\n- BARF Komplett-Menü: " + qty.barf + " kg\n\nGesamtgewicht / Total Weight: " + vKg.textContent + "\nWarenwert / Products: " + vGd.textContent + "\nLieferpauschale / Delivery: " + vSh.textContent + "\nGesamtbetrag / Total: " + vTt.textContent + notes;
      var emTo = "arp.nutrition" + "@" + "gmail." + "com";
      window.location.href = "mail" + "to:" + emTo + "?subject=" + encodeURIComponent(sb) + "&body=" + encodeURIComponent(bd);
    };

    sZn.onchange = recalc; sCst.onchange = recalc; sPay.onchange = function () { updWallet(); recalc(); };
    iNm.oninput = validate; iPh.oninput = validate; iEm.oninput = validate; iAd.oninput = validate;
    updWallet(); recalc();
  }

  build();
})();

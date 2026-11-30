// Liste mit 30 Orten für das Spiel
// Koordinaten in LV95 (Schweizer Koordinatensystem, in Metern)
// Quelle: Ortssuche von swisstopo (geo.admin.ch), Punkt = Ortszentrum
const orte = [
  { name: "Zürich", e: 2682421, n: 1248697 },
  { name: "Genève", e: 2499934, n: 1117986 },
  { name: "Basel", e: 2611573, n: 1267443 },
  { name: "Bern", e: 2599886, n: 1199768 },
  { name: "Lausanne", e: 2537661, n: 1152937 },
  { name: "Luzern", e: 2665513, n: 1211883 },
  { name: "St. Gallen", e: 2745460, n: 1254297 },
  { name: "Lugano", e: 2717245, n: 1096298 },
  { name: "Locarno", e: 2704585, n: 1113724 },
  { name: "Bellinzona", e: 2722437, n: 1117178 },
  { name: "Biel/Bienne", e: 2586653, n: 1221366 },
  { name: "Chur", e: 2759074, n: 1191520 },
  { name: "Sion", e: 2593458, n: 1119464 },
  { name: "Fribourg", e: 2578545, n: 1183859 },
  { name: "Neuchâtel", e: 2561277, n: 1205023 },
  { name: "Schaffhausen", e: 2690328, n: 1284817 },
  { name: "Winterthur", e: 2697497, n: 1261849 },
  { name: "Zermatt", e: 2623848, n: 1096268 },
  { name: "Davos", e: 2781849, n: 1185179 },
  // Riibi Chilbi (Hofstetten bei Brienz): Punkt selbst auf map.geo.admin.ch gewählt.
  // radius: nur hier gibt es die vollen Punkte erst innerhalb von 200 m (sonst 5 km)
  { name: "Riibi Chilbi", e: 2649114, n: 1178823, radius: 200 },
  { name: "Thun", e: 2613677, n: 1177777 },
  { name: "Aarau", e: 2646157, n: 1249125 },
  { name: "Solothurn", e: 2607140, n: 1228675 },
  { name: "Zug", e: 2681453, n: 1225207 },
  { name: "Klingnau", e: 2660826, n: 1270587 },
  { name: "Montreux", e: 2559488, n: 1143062 },
  { name: "Brig", e: 2642791, n: 1129663 },
  { name: "Grono", e: 2731772, n: 1123312 },
  { name: "Nunningen", e: 2613599, n: 1249336 },
  { name: "St. Moritz", e: 2783993, n: 1151418 }
];

// Das Element auf der Seite, in das der Ortsname kommt
const ortNameElement = document.getElementById("ort-name");

// Zeigt den Namen eines Ortes in der Frage «Wo liegt …?»
function zeigeOrt(ort) {
  ortNameElement.textContent = ort.name;
}


// ===== Karte =====

// Grösse der Kartenbilder in Pixeln (so gross liefert swisstopo die Bilder)
const bildBreite = 900;
const bildHoehe = 575;

// Ausschnitt mit der ganzen Schweiz (LV95, in Metern)
const ganzeSchweiz = {
  eMin: 2480000,
  eMax: 2840000,
  nMin: 1070000,
  nMax: 1300000
};

// Kleinster erlaubter Ausschnitt: 5 km breit
const kleinsteBreite = 5000;

// Der Ausschnitt, den man sehen möchte (am Anfang: ganze Schweiz)
let sichtbar = {
  eMin: ganzeSchweiz.eMin,
  eMax: ganzeSchweiz.eMax,
  nMin: ganzeSchweiz.nMin,
  nMax: ganzeSchweiz.nMax
};

const karte = document.getElementById("karte");
const fotoBild = document.getElementById("karten-bild");
const grenzBild = document.getElementById("grenz-bild");

// Baut die Adresse für ein Kartenbild bei swisstopo
// ebene = welche Karte, format = Bildformat
function wmsAdresse(ebene, format) {
  return "https://wms.geo.admin.ch/?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap" +
    "&LAYERS=" + ebene +
    "&STYLES=&CRS=EPSG:2056" +
    "&BBOX=" + sichtbar.eMin + "," + sichtbar.nMin + "," + sichtbar.eMax + "," + sichtbar.nMax +
    "&WIDTH=" + bildBreite + "&HEIGHT=" + bildHoehe +
    "&FORMAT=" + format + "&TRANSPARENT=true";
}

// Lädt die scharfen Bilder für den Ausschnitt «sichtbar»
function ladeKarte() {
  // Falls ein Laden «bald» geplant war: das erledigen wir jetzt gleich
  clearTimeout(ladeWecker);
  // Luftbild (Orthofoto) ohne Ortsnamen
  ladeBild(fotoBild, wmsAdresse("ch.swisstopo.swissimage", "image/jpeg"));
  // Nur die Landesgrenze, auf durchsichtigem Hintergrund (PNG)
  ladeBild(grenzBild, wmsAdresse("ch.swisstopo.swissboundaries3d-land-flaeche.fill", "image/png"));
}

// Lädt ein Bild zuerst unsichtbar im Hintergrund.
// Erst wenn es ganz da ist, kommt es auf die Karte.
// So zeigt die Karte nie ein halb geladenes Bild am falschen Ort.
function ladeBild(bild, adresse) {
  // Diesen Ausschnitt wird das neue Bild zeigen (eine Kopie von «sichtbar»)
  const ausschnitt = {
    eMin: sichtbar.eMin,
    eMax: sichtbar.eMax,
    nMin: sichtbar.nMin,
    nMax: sichtbar.nMax
  };

  // Am Bild merken, welche Adresse wir als neueste wollen
  bild.neuesteAdresse = adresse;

  const unsichtbaresBild = new Image();
  unsichtbaresBild.addEventListener("load", function () {
    // Wurde inzwischen schon ein neueres Bild angefordert? Dann dieses nicht zeigen
    if (bild.neuesteAdresse !== adresse) {
      return;
    }
    // Das Bild ist schon fertig geladen und erscheint darum sofort
    bild.src = adresse;
    // Am Bild merken, welchen Ausschnitt es jetzt zeigt
    bild.ausschnitt = ausschnitt;
    // Ohne Animation: das neue Bild soll sofort genau am richtigen Ort sein.
    // Auch schon laufende Gleit-Animationen sofort beenden (finish = ans Ziel springen),
    // sonst gleitet das andere Bild noch kurz weiter und Foto und Grenze passen nicht.
    karte.classList.remove("gleitend");
    karte.getAnimations({ subtree: true }).forEach(function (animation) {
      animation.finish();
    });
    passeBildAn(bild);
  });
  unsichtbaresBild.src = adresse;
}

// Lädt die Karte erst, wenn man kurz nicht mehr zoomt.
// So schicken wir beim schnellen Drehen am Mausrad nicht Dutzende Anfragen.
let ladeWecker = null;
function ladeKarteBald() {
  clearTimeout(ladeWecker);
  ladeWecker = setTimeout(ladeKarte, 120);
}

// Sorgt dafür, dass der Ausschnitt nicht aus der Schweiz-Karte hinausgeht
function begrenzeAusschnitt() {
  if (sichtbar.eMin < ganzeSchweiz.eMin) {
    const zuWeit = ganzeSchweiz.eMin - sichtbar.eMin;
    sichtbar.eMin = sichtbar.eMin + zuWeit;
    sichtbar.eMax = sichtbar.eMax + zuWeit;
  }
  if (sichtbar.eMax > ganzeSchweiz.eMax) {
    const zuWeit = sichtbar.eMax - ganzeSchweiz.eMax;
    sichtbar.eMin = sichtbar.eMin - zuWeit;
    sichtbar.eMax = sichtbar.eMax - zuWeit;
  }
  if (sichtbar.nMin < ganzeSchweiz.nMin) {
    const zuWeit = ganzeSchweiz.nMin - sichtbar.nMin;
    sichtbar.nMin = sichtbar.nMin + zuWeit;
    sichtbar.nMax = sichtbar.nMax + zuWeit;
  }
  if (sichtbar.nMax > ganzeSchweiz.nMax) {
    const zuWeit = sichtbar.nMax - ganzeSchweiz.nMax;
    sichtbar.nMin = sichtbar.nMin - zuWeit;
    sichtbar.nMax = sichtbar.nMax - zuWeit;
  }
}


// ===== Vorschau =====
// Ein neues Bild von swisstopo braucht etwas Zeit (etwa eine halbe Sekunde).
// Bis es da ist, vergrössern und verschieben wir das alte Bild,
// damit man sofort sieht, was passiert.

// Vergrössert und verschiebt ein Bild so, dass es zum Ausschnitt «sichtbar» passt
function passeBildAn(bild) {
  // Noch gar kein Bild da? Dann gibt es nichts anzupassen
  if (bild.ausschnitt === undefined) {
    return;
  }

  // Welchen Ausschnitt zeigt das Bild gerade? (gemerkt in ladeBild)
  const gezeigt = bild.ausschnitt;
  const breite = sichtbar.eMax - sichtbar.eMin;
  const hoehe = sichtbar.nMax - sichtbar.nMin;

  // Wie stark vergrössern? (1 = gleich gross, 2 = doppelt so gross)
  const massstab = (gezeigt.eMax - gezeigt.eMin) / breite;

  // Wie weit verschieben? (in Prozent der Kartengrösse)
  const verschiebungX = (gezeigt.eMin - sichtbar.eMin) / breite * 100;
  const verschiebungY = (sichtbar.nMax - gezeigt.nMax) / hoehe * 100;

  bild.style.transform =
    "translate(" + verschiebungX + "%, " + verschiebungY + "%) scale(" + massstab + ")";
}

// Passt beide Bilder (Luftbild und Grenze) an den Ausschnitt an
function zeigeVorschau() {
  passeBildAn(fotoBild);
  passeBildAn(grenzBild);
}


// ===== Zoomen =====

// Zoomt zu einem Punkt auf der Karte.
// faktor kleiner als 1 = hineinzoomen (0.5 = doppelt so nah)
// faktor grösser als 1 = herauszoomen (2 = doppelt so weit weg)
// anteilX, anteilY: wo der Punkt liegt (0 = links/oben, 1 = rechts/unten)
// Der Punkt bleibt beim Zoomen an der gleichen Stelle.
function zoome(faktor, anteilX, anteilY) {
  const breite = sichtbar.eMax - sichtbar.eMin;
  const hoehe = sichtbar.nMax - sichtbar.nMin;
  const ganzeBreite = ganzeSchweiz.eMax - ganzeSchweiz.eMin;

  // Neue Breite: nicht kleiner als 5 km und nicht grösser als die ganze Schweiz
  let neueBreite = breite * faktor;
  if (neueBreite < kleinsteBreite) {
    neueBreite = kleinsteBreite;
  }
  if (neueBreite > ganzeBreite) {
    neueBreite = ganzeBreite;
  }

  // Nichts zu tun? (schon ganz nah oder schon die ganze Schweiz)
  if (neueBreite === breite) {
    return;
  }

  if (neueBreite === ganzeBreite) {
    // Ganz herausgezoomt: genau die ganze Schweiz zeigen
    sichtbar.eMin = ganzeSchweiz.eMin;
    sichtbar.eMax = ganzeSchweiz.eMax;
    sichtbar.nMin = ganzeSchweiz.nMin;
    sichtbar.nMax = ganzeSchweiz.nMax;
  } else {
    // Die Höhe ändert sich im gleichen Verhältnis wie die Breite
    const neueHoehe = hoehe * (neueBreite / breite);

    // Der Punkt in LV95-Koordinaten (Achtung: n wird nach unten kleiner)
    const punktE = sichtbar.eMin + anteilX * breite;
    const punktN = sichtbar.nMax - anteilY * hoehe;

    // Neuer Ausschnitt: der Punkt bleibt am gleichen Ort auf der Karte
    sichtbar.eMin = punktE - anteilX * neueBreite;
    sichtbar.eMax = sichtbar.eMin + neueBreite;
    sichtbar.nMax = punktN + anteilY * neueHoehe;
    sichtbar.nMin = sichtbar.nMax - neueHoehe;
    begrenzeAusschnitt();
  }

  // Sofort die Vorschau zeigen – mit sanfter Animation (Klasse «gleitend»),
  // das scharfe Bild kurz danach laden
  karte.classList.add("gleitend");
  zeigeVorschau();
  ladeKarteBald();
}

// Knöpfe: zoomen zur Mitte der Karte (0.5 = Mitte)
document.getElementById("zoom-rein").addEventListener("click", function () {
  zoome(0.5, 0.5, 0.5);
});
document.getElementById("zoom-raus").addEventListener("click", function () {
  zoome(2, 0.5, 0.5);
});

// Mausrad: zoomen zu der Stelle, wo die Maus ist
karte.addEventListener("wheel", function (ereignis) {
  // Verhindert, dass die ganze Seite scrollt
  ereignis.preventDefault();

  // Wo ist die Maus auf der Karte? (als Anteil von 0 bis 1)
  const rahmen = karte.getBoundingClientRect();
  const anteilX = (ereignis.clientX - rahmen.left) / rahmen.width;
  const anteilY = (ereignis.clientY - rahmen.top) / rahmen.height;

  // Wie weit wurde gedreht? (manche Browser zählen in Zeilen statt in Pixeln)
  let gedreht = ereignis.deltaY;
  if (ereignis.deltaMode === 1) {
    gedreht = gedreht * 40;
  }

  // Rad nach vorne (gedreht ist negativ) = hineinzoomen, nach hinten = herauszoomen.
  // Ein normaler Rad-Schritt (100) ergibt etwa Faktor 0.7 bzw. 1.4
  const faktor = Math.pow(2, gedreht / 200);
  zoome(faktor, anteilX, anteilY);
}, { passive: false });


// ===== Ziehen (verschieben) =====

let ziehtGerade = false;
let letzteX = 0;
let letzteY = 0;
// Wo die Maustaste gedrückt wurde (um Klick und Ziehen zu unterscheiden)
let startX = 0;
let startY = 0;

// Verschiebt den Ausschnitt um dx/dy Pixel auf dem Bildschirm
function verschiebe(dx, dy) {
  // Wie viele Meter ist ein Pixel auf dem Bildschirm?
  const meterProPixel = (sichtbar.eMax - sichtbar.eMin) / karte.getBoundingClientRect().width;

  // Karte nach rechts ziehen = wir sehen mehr vom Westen (e wird kleiner)
  sichtbar.eMin = sichtbar.eMin - dx * meterProPixel;
  sichtbar.eMax = sichtbar.eMax - dx * meterProPixel;
  // Karte nach unten ziehen = wir sehen mehr vom Norden (n wird grösser)
  sichtbar.nMin = sichtbar.nMin + dy * meterProPixel;
  sichtbar.nMax = sichtbar.nMax + dy * meterProPixel;

  begrenzeAusschnitt();
  // Beim Ziehen keine Animation: die Karte soll direkt an der Maus «kleben»
  karte.classList.remove("gleitend");
  zeigeVorschau();
}

// Maustaste gedrückt: Ziehen beginnt
karte.addEventListener("mousedown", function (ereignis) {
  // Nur mit der linken Maustaste ziehen
  if (ereignis.button !== 0) {
    return;
  }
  // Verhindert, dass der Browser Text oder Bilder markiert
  ereignis.preventDefault();
  ziehtGerade = true;
  letzteX = ereignis.clientX;
  letzteY = ereignis.clientY;
  startX = ereignis.clientX;
  startY = ereignis.clientY;
  karte.style.cursor = "grabbing";
});

// Maus bewegt: Karte sofort mitschieben (Vorschau mit dem alten Bild)
document.addEventListener("mousemove", function (ereignis) {
  if (!ziehtGerade) {
    return;
  }
  verschiebe(ereignis.clientX - letzteX, ereignis.clientY - letzteY);
  letzteX = ereignis.clientX;
  letzteY = ereignis.clientY;
});

// Maustaste losgelassen: jetzt die scharfen Bilder laden
document.addEventListener("mouseup", function (ereignis) {
  if (!ziehtGerade) {
    return;
  }
  ziehtGerade = false;
  karte.style.cursor = "";
  ladeKarte();

  // Wie weit hat sich die Maus seit dem Drücken bewegt? (in Pixeln)
  const bewegt = Math.abs(ereignis.clientX - startX) + Math.abs(ereignis.clientY - startY);

  // Kaum bewegt (weniger als 5 Pixel)? Dann war es ein Klick und kein Ziehen
  if (bewegt < 5) {
    klickeAufKarte(ereignis.clientX, ereignis.clientY);
  }
});


// ===== Klick auf die Karte =====

const ergebnisElement = document.getElementById("ergebnis");

// Rechnet die Klick-Stelle (Pixel auf dem Bildschirm) in LV95-Koordinaten um
function klickeAufKarte(x, y) {
  // Wo wurde geklickt? (als Anteil von 0 bis 1, wie beim Zoomen)
  const rahmen = karte.getBoundingClientRect();
  const anteilX = (x - rahmen.left) / rahmen.width;
  const anteilY = (y - rahmen.top) / rahmen.height;

  // Vom Anteil zu Metern im sichtbaren Ausschnitt (Achtung: n wird nach unten kleiner)
  const e = sichtbar.eMin + anteilX * (sichtbar.eMax - sichtbar.eMin);
  const n = sichtbar.nMax - anteilY * (sichtbar.nMax - sichtbar.nMin);

  // Auf ganze Meter runden und anzeigen
  ergebnisElement.textContent = "Geklickt bei E " + Math.round(e) + ", N " + Math.round(n);
}


// ===== Start =====
zeigeOrt(orte[0]);
ladeKarte();

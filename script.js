// ===== DATI =====

// I 30 posti con le coordinate svizzere (LV95, in metri)
const orte = [
  { name: "Basel", e: 2611500, n: 1267300 },
  { name: "Zürich", e: 2683000, n: 1248000 },
  { name: "Bern", e: 2600800, n: 1199900 },
  { name: "Genève", e: 2500300, n: 1117700 },
  { name: "Lausanne", e: 2538200, n: 1152600 },
  { name: "Luzern", e: 2666200, n: 1211600 },
  { name: "St. Gallen", e: 2746000, n: 1254300 },
  { name: "Lugano", e: 2717600, n: 1095900 },
  { name: "Locarno", e: 2704585, n: 1113724 },
  { name: "Bellinzona", e: 2722500, n: 1116900 },
  { name: "Chur", e: 2759600, n: 1190600 },
  { name: "Sion", e: 2593900, n: 1120100 },
  { name: "Fribourg", e: 2578800, n: 1183900 },
  { name: "Neuchâtel", e: 2561300, n: 1204500 },
  { name: "Biel/Bienne", e: 2585300, n: 1220800 },
  { name: "Solothurn", e: 2607500, n: 1228600 },
  { name: "Aarau", e: 2645900, n: 1249100 },
  { name: "Winterthur", e: 2697000, n: 1261800 },
  { name: "Schaffhausen", e: 2689700, n: 1283600 },
  { name: "Frauenfeld", e: 2709600, n: 1268200 },
  { name: "Zug", e: 2681600, n: 1224600 },
  { name: "Schwyz", e: 2692200, n: 1208300 },
  { name: "Altdorf", e: 2690900, n: 1192600 },
  { name: "Glarus", e: 2723600, n: 1211600 },
  { name: "Appenzell", e: 2749000, n: 1244000 },
  { name: "Delémont", e: 2593600, n: 1245300 },
  { name: "Thun", e: 2614600, n: 1178600 },
  { name: "Davos", e: 2783500, n: 1185700 },
  { name: "Zermatt", e: 2624300, n: 1097000 },
  { name: "St. Moritz", e: 2784400, n: 1152500 }
];

// Bordi della mappa in coordinate (uguali al BBOX in index.html)
const karteEMin = 2480000;
const karteEMax = 2840000;
const karteNMin = 1070000;
const karteNMax = 1300000;

// Regole: 5 round, max 5000 punti, pieni entro 5 km
const anzahlRunden = 5;
const maxPunkte = 5000;
const vollerRadius = 5;


// ===== STATO DEL GIOCO =====

// Cosa il gioco deve ricordarsi mentre si gioca
let spielOrte = [];   // i 5 posti di questa partita
let runde = 0;        // round attuale (0 = primo)
let punkte = 0;       // punti totali
// Miglior punteggio salvato nel browser
let besterPunktestand = Number(localStorage.getItem("besterPunktestand")) || 0;
let tippE = null;     // dove ho cliccato
let tippN = null;
let geraten = false;  // ho già premuto «Raten»?


// ===== ELEMENTI DELLA PAGINA =====

// Prendo gli elementi da index.html per poterli cambiare
const kartenBild = document.getElementById("karten-bild");
const tippPunkt = document.getElementById("tipp-punkt");
const ortPunkt = document.getElementById("ort-punkt");
const ortName = document.getElementById("ort-name");
const rundeText = document.getElementById("runde-text");
const ergebnis = document.getElementById("ergebnis");
const punktestand = document.getElementById("punktestand");
const besterPunktestandText = document.getElementById("bester-punktestand");
const ratenKnopf = document.getElementById("raten-knopf");
const weiterKnopf = document.getElementById("weiter-knopf");
const karte = document.getElementById("karte");
const kartenInhalt = document.getElementById("karten-inhalt");

// Mostra il miglior punteggio
besterPunktestandText.textContent = "Bester Punktestand: " + besterPunktestand;

// ===== ZOOM =====

let zoom = 1;  // 1 = tutta la Svizzera

// Ingrandisce la mappa cambiando la sua larghezza
function setzeZoom(neuerZoom) {
  zoom = neuerZoom;
  kartenInhalt.style.width = (zoom * 100) + "%";
}

// «+» ingrandisce (max 4x), «−» rimpicciolisce (min 1x)
document.getElementById("zoom-rein").addEventListener("click", function () {
  if (zoom < 4) {
    setzeZoom(zoom * 2);
  }
});
document.getElementById("zoom-raus").addEventListener("click", function () {
  if (zoom > 1) {
    setzeZoom(zoom / 2);
  }
});


// ===== TRASCINARE LA MAPPA =====

let ziehtGerade = false;  // tasto del mouse premuto?
let gezogen = false;      // il mouse si è mosso? (allora non è un clic)
let startX = 0;
let startY = 0;
let letzteX = 0;
let letzteY = 0;

// Premo il mouse: mi segno dove
kartenBild.addEventListener("mousedown", function (ereignis) {
  ereignis.preventDefault();
  ziehtGerade = true;
  gezogen = false;
  startX = ereignis.clientX;
  startY = ereignis.clientY;
  letzteX = ereignis.clientX;
  letzteY = ereignis.clientY;
});

// Muovo il mouse: sposto la mappa di quanto si è mosso
document.addEventListener("mousemove", function (ereignis) {
  if (!ziehtGerade) {
    return;
  }
  karte.scrollLeft = karte.scrollLeft - (ereignis.clientX - letzteX);
  karte.scrollTop = karte.scrollTop - (ereignis.clientY - letzteY);
  letzteX = ereignis.clientX;
  letzteY = ereignis.clientY;

  // Più di 5 pixel = trascinamento, non clic
  const bewegt = Math.abs(ereignis.clientX - startX) + Math.abs(ereignis.clientY - startY);
  if (bewegt > 5) {
    gezogen = true;
  }
});

// Lascio il mouse: fine trascinamento
document.addEventListener("mouseup", function () {
  ziehtGerade = false;
});


// ===== FUNZIONI =====

// Sceglie 5 posti a caso, senza ripetizioni
function waehleOrte() {
  const uebrig = orte.slice();
  const auswahl = [];
  for (let i = 0; i < anzahlRunden; i++) {
    const zufall = Math.floor(Math.random() * uebrig.length);
    auswahl.push(uebrig[zufall]);
    uebrig.splice(zufall, 1);
  }
  return auswahl;
}

// Mette un punto sulla mappa: da coordinate a % della mappa
function setzePunkt(punkt, e, n) {
  const x = (e - karteEMin) / (karteEMax - karteEMin) * 100;
  const y = (karteNMax - n) / (karteNMax - karteNMin) * 100;
  punkt.style.left = x + "%";
  punkt.style.top = y + "%";
  punkt.style.display = "block";
}

// Prepara un nuovo round: nuovo posto, punti nascosti, pulsanti bloccati
function starteRunde() {
  geraten = false;
  tippE = null;
  tippN = null;
  ortName.textContent = spielOrte[runde].name;
  rundeText.textContent = "Runde " + (runde + 1) + " von " + anzahlRunden;
  ergebnis.textContent = "Klicke auf die Karte.";
  tippPunkt.style.display = "none";
  ortPunkt.style.display = "none";
  ratenKnopf.disabled = true;
  weiterKnopf.disabled = true;
  setzeZoom(1);
}

// Nuova partita: sceglie i posti e azzera i punti
function starteSpiel() {
  spielOrte = waehleOrte();
  runde = 0;
  punkte = 0;
  punktestand.textContent = "Punkte: 0";
  weiterKnopf.textContent = "Nächste Runde";
  starteRunde();
}


// ===== CLIC E PULSANTI =====

// Clic sulla mappa: da pixel a coordinate, poi punto rosso
kartenBild.addEventListener("click", function (ereignis) {
  if (geraten || gezogen) {
    return;
  }
  const anteilX = ereignis.offsetX / kartenBild.clientWidth;
  const anteilY = ereignis.offsetY / kartenBild.clientHeight;
  tippE = karteEMin + anteilX * (karteEMax - karteEMin);
  tippN = karteNMax - anteilY * (karteNMax - karteNMin);
  setzePunkt(tippPunkt, tippE, tippN);
  ratenKnopf.disabled = false;
});

// «Raten»: calcola distanza e punti, mostra il posto giusto
ratenKnopf.addEventListener("click", function () {
  const ort = spielOrte[runde];

  // Distanza con Pitagora, in km
  const deltaE = tippE - ort.e;
  const deltaN = tippN - ort.n;
  const km = Math.sqrt(deltaE * deltaE + deltaN * deltaN) / 1000;

  // Punti: entro 5 km tutti, poi -25 per km, mai sotto 0
  let rundenPunkte;
  if (km <= vollerRadius) {
    rundenPunkte = maxPunkte;
  } else {
    rundenPunkte = Math.round(maxPunkte - km * 25);
  }
  if (rundenPunkte < 0) {
    rundenPunkte = 0;
  }

  punkte = punkte + rundenPunkte;
  geraten = true;

  setzePunkt(ortPunkt, ort.e, ort.n);
  ergebnis.textContent = ort.name + ": " + km.toFixed(1) + " km daneben → " + rundenPunkte + " Punkte";
  punktestand.textContent = "Punkte: " + punkte;

  ratenKnopf.disabled = true;
  weiterKnopf.disabled = false;

  // Ultimo round: mostra il totale
  if (runde === anzahlRunden - 1) {
    punktestand.textContent = "Spiel fertig! Total: " + punkte + " von " + (maxPunkte * anzahlRunden) + " Punkten";
    // Salva un nuovo record
    if (punkte > besterPunktestand) {
      besterPunktestand = punkte;
      localStorage.setItem("besterPunktestand", besterPunktestand);
      besterPunktestandText.textContent = "Bester Punktestand: " + besterPunktestand;
    }
    weiterKnopf.textContent = "Neues Spiel";
  }
});

// «Nächste Runde»: round successivo, o nuova partita dopo l'ultimo
weiterKnopf.addEventListener("click", function () {
  if (runde === anzahlRunden - 1) {
    starteSpiel();
  } else {
    runde = runde + 1;
    starteRunde();
  }
});


// 
starteSpiel();


// ohne KI

// Conta i 5 round nella console
for (let r = 1; r <= anzahlRunden; r++) {
  console.log("Runde " + r);
}

// Calcola e stampa il punteggio massimo possibile
function zeigeMaxPunkte() {
  console.log("Max Punkte: " + (maxPunkte * anzahlRunden));
}
zeigeMaxPunkte();

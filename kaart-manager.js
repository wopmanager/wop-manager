// De kaartpagina: eigen zeekaart met je zelfgekozen positie ("Ik ben nu in"), steden, prijzen en vaartijden.
// Staat los van het logboek zelf: gaat hier iets mis, dan blijft de rest van de pagina werken.
(() => {
  // De kaart is de kaart van de website: 4600 x 2575 kachels van 2 plaatjepunten, 40 graden breed (100W tot 60W) en 30 hoog (35N tot 5N)
  const BREED_PX = 9200, HOOG_PX = 5150, MAX_ZOOM = 2.5;
  const punt = (breed, lang) => [(100 - lang) * BREED_PX / 40, (35 - breed) * HOOG_PX / 30];
  const venster = $('kVenster'), vlak = $('kVlak'), paneel = $('kPaneel');
  let zoom = 1, x = 0, y = 0, gekozenStad = null, uitgebreid = false, ingesteld = false;

  const lees = (sleutel, anders) => { try { return localStorage.getItem(sleutel) ?? anders; } catch (e) { return anders; } };
  const bewaar = (sleutel, waarde) => { try { localStorage.setItem(sleutel, waarde); } catch (e) {} };

  // ---- schuiven en zoomen ------------------------------------------------
  function plaats() {
    const w = venster.clientWidth, h = venster.clientHeight, klein = Math.min(w / BREED_PX, h / HOOG_PX);
    zoom = Math.min(MAX_ZOOM, Math.max(klein, zoom));
    const bw = BREED_PX * zoom, bh = HOOG_PX * zoom;
    x = bw <= w ? (w - bw) / 2 : Math.min(0, Math.max(w - bw, x));
    y = bh <= h ? (h - bh) / 2 : Math.min(0, Math.max(h - bh, y));
    vlak.style.transform = `translate(${x}px,${y}px) scale(${zoom})`;
    vlak.style.setProperty('--s', 1 / zoom);           // tekens blijven even groot op het scherm
    // namen en letters pas als je genoeg ingezoomd hebt; sterk ingezoomd: scherpe blokjes in plaats van wazig
    const dichtbij = zoom / klein;
    vlak.classList.toggle('namen', dichtbij >= 1.25);
    vlak.classList.toggle('letters', dichtbij >= 2 && $('kKenmerken').checked);
    vlak.firstElementChild.style.imageRendering = zoom > 1 ? 'pixelated' : 'auto';
  }
  function zoomNaar(factor, mx = venster.clientWidth / 2, my = venster.clientHeight / 2) {
    const oud = zoom;
    zoom = Math.min(MAX_ZOOM, Math.max(Math.min(venster.clientWidth / BREED_PX, venster.clientHeight / HOOG_PX), zoom * factor));
    x = mx - (mx - x) * zoom / oud; y = my - (my - y) * zoom / oud;
    plaats();
  }
  function centreer(breed, lang) {
    const [px, py] = punt(breed, lang);
    x = venster.clientWidth / 2 - px * zoom; y = venster.clientHeight / 2 - py * zoom;
    plaats();
  }
  venster.addEventListener('wheel', e => {
    e.preventDefault();
    const r = venster.getBoundingClientRect();
    zoomNaar(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX - r.left, e.clientY - r.top);
  }, {passive: false});
  let sleep = null, gesleept = false;
  venster.addEventListener('pointerdown', e => {
    if (e.target.closest('#kPaneel,#kKnoppen')) return;
    sleep = [e.clientX - x, e.clientY - y, e.clientX, e.clientY]; gesleept = false;
  });
  window.addEventListener('pointermove', e => {
    if (!sleep) return;
    if (Math.hypot(e.clientX - sleep[2], e.clientY - sleep[3]) > 5) gesleept = true;
    if (!gesleept) return;
    x = e.clientX - sleep[0]; y = e.clientY - sleep[1];
    plaats();
  });
  window.addEventListener('pointerup', () => { sleep = null; });
  $('kMeer').onclick = () => zoomNaar(1.4);
  $('kMinder').onclick = () => zoomNaar(1 / 1.4);
  $('kAlles').onclick = () => { zoom = 0; plaats(); };

  // ---- steden ------------------------------------------------------------
  function maakSteden() {
    const goed = $('kGoed').value;
    const steden = STEDEN.map(s => {
      const [px, py] = punt(...POSITIE[s.naam]), knop = el('button', '', 'kStad');
      knop.style.left = px + 'px'; knop.style.top = py + 'px';
      knop.title = s.naam;
      if (dicht(s.naam)) knop.classList.add('dicht');
      if (s.naam === gekozenStad) knop.classList.add('gekozen');
      const [werf, forten0, bank] = window.STEDENINFO?.[s.naam] || [0, 0, 0];
      const land = window.OORLOG?.steden?.[s.naam], forten = land ? land[1] : forten0;
      const dot = el('i', '', 'kDot');
      dot.style.background = window.LANDKLEUR?.[land ? land[0] : ''] || '#9a8f7a';
      const letters = [forten && 'F' + forten, bank && 'B', werf && 'S' + werf].filter(Boolean).join(' ');
      const tekst = el('span', '', 'kTekst');
      tekst.append(el('span', s.naam, 'kNaam'), el('span', letters, 'kKen'));
      knop.append(dot, tekst);
      if (goed && PRIJZEN[s.naam]) {
        const [voorraad, k, v] = PRIJZEN[s.naam].goederen[goed] || [0, 0, 0];
        const delen = [];
        if (voorraad && k) delen.push(el('b', 'koop ' + k, 'kKoop ' + kleur(goed, k)));
        if (v) delen.push(el('b', 'verkoop ' + v, 'kVerkoop ' + verkoopKleur(goed, v)));
        if (delen.length) { const e = el('span', '', 'kPrijs'); e.append(...delen); knop.append(e); knop.classList.add('metprijs'); }
      }
      // eerste klik: klein venster; nog een keer op dezelfde stad: alles
      knop.onclick = () => { if (!gesleept) { uitgebreid = gekozenStad === s.naam; gekozenStad = s.naam; maakSteden(); toonPaneel(); } };
      return knop;
    });
    $('kSteden').replaceChildren(...steden);
  }

  // ---- paneel bij een stad -------------------------------------------------
  // het spel wil honderdsten van graden: eerst noorderbreedte, dan westerlengte (18,43N 76,61W -> 1843 7661)
  const routepunt = naam => `/addwaypoint ${POSITIE[naam].map(g => Math.round(g * 100)).join(' ')} "${naam}"`;

  function toonPaneel() {
    const naam = gekozenStad;
    paneel.hidden = !naam;
    if (!naam) return;
    const stad = STEDEN.find(s => s.naam === naam), uit = [];
    const sluit = el('button', '✕', 'klein kSluit');
    sluit.onclick = () => { gekozenStad = null; maakSteden(); toonPaneel(); };
    const kop = el('h3', naam);
    uit.push(sluit, kop, el('p', POSITIE[naam][0].toFixed(2) + '°N ' + POSITIE[naam][1].toFixed(2) + '°W', 'uitleg'));
    if (uitgebreid) uit.push(el('p', stad.vlag, 'uitleg'));
    if (dicht(naam)) uit.push(el('p', '⚔ ' + NIET_BINNEN, 'tekort winst'));
    const job = JOBS.steden[naam];
    if (job) {
      const t = el('table');
      [['Scuttle', job[0]], ['Capture', job[1]]].forEach(([soort, k]) => {
        const tr = el('tr'), eis = JOBS.klassen[k - 1];
        tr.append(el('td', soort), schipCel(k));
        t.append(tr);
        if (uitgebreid && eis) {
          const rij = el('tr'), td = el('td', 'Nodig: Nav ' + eis.nav + ', Weapons ' + eis.waffen + ', Fencing ' + eis.fechten, 'uitleg');
          td.colSpan = 2; rij.append(td); t.append(rij);
        }
      });
      uit.push(t);
    }
    if (stad.ankerplaats) uit.push(el('p', '⚓ Ankerplaats op de zeekaart', 'uitleg'));
    if (uitgebreid && stad.maakt.length) uit.push(el('p', 'Maakt: ' + stad.maakt.join(', ') + '.', 'uitleg'));

    paneel.classList.toggle('klein', !uitgebreid);
    const wissel = () => { uitgebreid = !uitgebreid; toonPaneel(); };
    kop.onclick = wissel;
    if (!uitgebreid) {
      const meer = el('button', 'meer info', 'klein');
      meer.onclick = wissel;
      uit.push(meer);
      return void paneel.replaceChildren(...uit);
    }

    const p = PRIJZEN[naam];
    if (!p) uit.push(el('p', 'Nog geen prijzen van deze stad.', 'uitleg'));
    else {
      uit.push(el('p', 'Prijzen van ' + wanneer(naam) + ' (speltijd)', 'uitleg'));
      const {partijen} = rekenLading();
      const verkopen = HANDEL.map(g => ({g, n: aantalAanBoord(g, partijen), v: verkoop(naam, g), eigen: opSchip(g, partijen).filter(q => q.prijs != null)}))
        .filter(r => r.n && r.v);
      if (verkopen.length) {
        uit.push(el('h4', 'Uit je lading verkopen'));
        for (const r of verkopen) {
          const stuks = r.eigen.reduce((s, q) => s + q.n, 0), betaald = stuks ? r.eigen.reduce((s, q) => s + q.n * q.prijs, 0) / stuks : null;
          const winst = betaald == null ? null : r.v - betaald;
          uit.push(el('p', r.n + ' ' + r.g + ' voor ' + dollar(r.v) + (winst == null ? '' : ' (' + (winst < 0 ? 'verlies ' : 'winst ') + dollar(Math.abs(winst)) + ' per stuk)'),
            winst != null && winst < 0 ? 'tekort' : 'goedkoop'));
        }
      }
      const koopjes = slimLijst(naam).slice(0, 4);
      uit.push(el('h4', 'Hier slim om te kopen'));
      if (!koopjes.length) uit.push(el('p', 'Niets goedkoop genoeg.', 'uitleg'));
      for (const r of koopjes) uit.push(el('p', r.goed + ' ' + dollar(r.k) + (r.doel ? ' → ' + r.doel + ' ' + dollar(r.v) + ' (+' + (r.v - r.k).toLocaleString('nl-NL') + ')' : '')));
    }

    const regel = el('input'), kopieer = el('button', 'Kopieer routepunt');
    regel.value = routepunt(naam); regel.readOnly = true;
    kopieer.onclick = async () => {
      regel.select();
      try { await navigator.clipboard.writeText(regel.value); } catch (e) { document.execCommand('copy'); }
      kopieer.textContent = 'Gekopieerd ✓';
    };
    const open = el('button', 'Alle prijzen', 'klein');
    open.onclick = () => { zetPrStad(naam); naarPagina('pPrijzen'); };
    uit.push(el('h4', 'Routepunt voor in het spel'), regel, kopieer, el('p', 'In het spel: Enter, Ctrl+V, Enter.', 'uitleg'), open);
    paneel.replaceChildren(...uit);
  }

  // ---- zoeken: spring naar een stad ---------------------------------------
  $('kStadLijst').append(...STEDEN.map(s => new Option(s.naam, s.naam)).sort((a, b) => a.value.localeCompare(b.value)));
  function gaNaarStad(tekst) {
    const q = tekst.trim().toLowerCase();
    if (!q) return;
    const gevonden = STEDEN.find(s => s.naam.toLowerCase() === q) || STEDEN.find(s => s.naam.toLowerCase().startsWith(q))
      || STEDEN.find(s => s.naam.toLowerCase().includes(q));
    if (!gevonden) return;
    gekozenStad = gevonden.naam; uitgebreid = false;
    zoom = Math.max(zoom, 0.6);
    centreer(...POSITIE[gevonden.naam]);
    maakSteden(); toonPaneel();
  }
  $('kZoek').addEventListener('keydown', e => { if (e.key === 'Enter') gaNaarStad($('kZoek').value); });
  $('kZoek').addEventListener('change', () => gaNaarStad($('kZoek').value));

  // ---- knoppen -----------------------------------------------------------
  $('kGoed').append(new Option('(geen)', ''), ...SPEL.map(g => new Option(g, g)));
  $('kGoed').onchange = maakSteden;
  $('kKenmerken').checked = lees('wop-logboek-kenmerken', '1') === '1';
  $('kKenmerken').onchange = () => { bewaar('wop-logboek-kenmerken', $('kKenmerken').checked ? '1' : '0'); plaats(); };

  function openKaart() {
    maakSteden(); toonPaneel();
    if (!ingesteld) { ingesteld = true; zoom = 0; plaats(); }
    else plaats();
  }
  // het menu wisselt de pagina's al; hier alleen de breedte en het opnieuw tekenen
  $('menu').addEventListener('click', e => {
    const b = e.target.closest('button[data-p]');
    if (!b) return;
    const kaart = b.dataset.p === 'pKaart';
    document.querySelector('.bord').classList.toggle('opKaart', kaart);
    if (kaart) { openKaart(); bewaar('wop-logboek-kaart', '1'); } else bewaar('wop-logboek-kaart', '0');
  });
  window.addEventListener('resize', () => { if (!$('pKaart').hidden) plaats(); });

  setInterval(() => { if (!$('pKaart').hidden && !sleep) maakSteden(); }, 15000);    // oorlog en nieuwe prijzen
  naarPagina('pStart');   // de uitleg is de startpagina
})();

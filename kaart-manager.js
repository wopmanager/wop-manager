// De kaartpagina: eigen zeekaart met je zelfgekozen positie ("Ik ben nu in"), steden, prijzen en vaartijden.
// Staat los van het logboek zelf: gaat hier iets mis, dan blijft de rest van de pagina werken.
(() => {
  // De kaart is de kaart van de website: 4600 x 2575 kachels van 2 plaatjepunten, 40 graden breed (100W tot 60W) en 30 hoog (35N tot 5N)
  const BREED_PX = 9200, HOOG_PX = 5150, MAX_ZOOM = 2.5;
  const punt = (breed, lang) => [(100 - lang) * BREED_PX / 40, (35 - breed) * HOOG_PX / 30];
  // tabel "sailing time" van de website: 100 zeemijl bij 10 knoop duurt 6,7 minuten echt
  const minuten = (nm, knopen) => nm / knopen / 1.5;

  const venster = $('kVenster'), vlak = $('kVlak'), paneel = $('kPaneel');
  let zoom = 1, x = 0, y = 0, gekozenStad = null, uitgebreid = false, ingesteld = false;

  const lees = (sleutel, anders) => { try { return localStorage.getItem(sleutel) ?? anders; } catch (e) { return anders; } };
  const bewaar = (sleutel, waarde) => { try { localStorage.setItem(sleutel, waarde); } catch (e) {} };

  function vlootSnelheid() {
    const snel = vloot.schepen.map(s => schipWaarden(s).knopen);
    return snel.length ? Math.min(...snel) : 11.4;
  }
  const snelheid = () => Number($('kKnopen').value.replace(',', '.')) || vlootSnelheid();

  function bezocht(naam) {
    // prijzen en nieuws delen de spelers, dus die zeggen niet wie er geweest is
    return false;   // geen eigen bezochte-stedenlijst voor bezoekers
  }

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
    if (Math.hypot(e.clientX - sleep[2], e.clientY - sleep[3]) > 5) { gesleept = true; $('kVolg').checked = false; }
    if (!gesleept) return;
    x = e.clientX - sleep[0]; y = e.clientY - sleep[1];
    plaats();
  });
  window.addEventListener('pointerup', () => { sleep = null; });
  $('kMeer').onclick = () => zoomNaar(1.4);
  $('kMinder').onclick = () => zoomNaar(1 / 1.4);
  $('kAlles').onclick = () => { $('kVolg').checked = false; zoom = 0; plaats(); };

  // ---- steden ------------------------------------------------------------
  const VERREKIJKER = '<svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="11" fill="#fff8e6" stroke="#2a2118"/>'
    + '<g fill="#2a2118"><circle cx="8" cy="14" r="3.6"/><circle cx="16" cy="14" r="3.6"/><rect x="6" y="7" width="4" height="6"/><rect x="14" y="7" width="4" height="6"/><rect x="10" y="12" width="4" height="2"/></g>'
    + '<path d="M4 4 20 20M20 4 4 20" stroke="#c0261b" stroke-width="2.4"/></svg>';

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
      if (!bezocht(s.naam)) knop.insertAdjacentHTML('beforeend', VERREKIJKER.replace('<svg ', '<svg class="kVerr" '));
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
  function vanaf() {
    const stad = hierStad();
    return stad && POSITIE[stad] ? {naam: stad, plek: POSITIE[stad]} : null;
  }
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
    if (uitgebreid) uit.push(el('p', stad.vlag + (bezocht(naam) ? '' : ' · nog niet bezocht'), 'uitleg'));
    if (dicht(naam)) uit.push(el('p', '⚔ ' + NIET_BINNEN, 'tekort winst'));

    const van = vanaf();
    if (van) {
      // vanuit een stad (geen live schippositie) kennen we de echte vaarroute; anders rechte lijn als terugval
      const echt = window.VAARAFSTAND?.[van.naam]?.[naam];
      const nm = echt ?? mijlen(van.plek, POSITIE[naam]), min = minuten(nm, snelheid());
      const klok = new Date(Date.now() + min * 60000).toLocaleTimeString('nl-NL', {hour: '2-digit', minute: '2-digit'});
      uit.push(el('p', nm + ' zeemijl van ' + van.naam),
        el('p', 'ETA ' + klok + ' (' + (min < 1 ? 'minder dan 1' : Math.round(min)) + ' min)', 'winst'));
      if (uitgebreid) uit.push(el('p', (echt != null ? 'Langs de kust gevaren' : 'Rechte lijn') + ' bij ' + snelheid().toLocaleString('nl-NL') + ' knoop' + (echt != null ? '' : '; wind en land maken het langer') + '.', 'uitleg'));
    } else uit.push(el('p', 'Afstand onbekend: nog geen positie.', 'uitleg'));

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
    if (!p) uit.push(el('p', 'Nog geen prijzen van deze stad.' + (stad.maakt.length ? ' Maakt: ' + stad.maakt.join(', ') + '.' : ''), 'uitleg'));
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
    const open = el('button', 'Naar stadpagina', 'klein');
    open.onclick = () => { naarPagina('pSteden'); kies(stad); };
    uit.push(el('h4', 'Routepunt voor in het spel'), regel, kopieer, el('p', 'In het spel: Enter, Ctrl+V, Enter.', 'uitleg'), open);
    paneel.replaceChildren(...uit);
  }

  // ---- eigen positie: zelf gekozen stad ("Ik ben nu in"), geen live meekijker ----
  let vorigeHier = '';
  function eigenSchip() {
    const stad = hierStad();
    return stad && POSITIE[stad] ? {breed: POSITIE[stad][0], lang: POSITIE[stad][1], stad} : null;
  }
  function toonSchip() {
    const teken = $('kSchip'), stand = $('kStand'), s = eigenSchip();
    teken.hidden = !s;
    if (!s) { stand.textContent = 'Vul rechts bij "Ik ben nu in" je stad in om hem hier te zien.'; return; }
    const [px, py] = punt(s.breed, s.lang);
    teken.style.left = px + 'px'; teken.style.top = py + 'px';
    teken.classList.remove('oud');
    stand.textContent = 'Jouw positie: ' + s.stad;
    if (s.stad !== vorigeHier) {
      vorigeHier = s.stad;
      if ($('kVolg').checked && !$('pKaart').hidden) centreer(s.breed, s.lang);
    }
  }

  // ---- knoppen -----------------------------------------------------------
  $('kGoed').append(new Option('(geen)', ''), ...SPEL.map(g => new Option(g, g)));
  $('kGoed').onchange = maakSteden;
  $('kKnopen').value = lees(eigenSleutel('wop-logboek-knopen'), '');
  $('kKnopen').oninput = () => { bewaar(eigenSleutel('wop-logboek-knopen'), $('kKnopen').value); toonPaneel(); };
  $('kVolg').checked = lees('wop-logboek-volg', '1') === '1';
  $('kVolg').onchange = () => { bewaar('wop-logboek-volg', $('kVolg').checked ? '1' : '0'); const s = eigenSchip(); if ($('kVolg').checked && s) { zoom = Math.max(zoom, 0.35); centreer(s.breed, s.lang); } };
  $('kKenmerken').checked = lees('wop-logboek-kenmerken', '1') === '1';
  $('kKenmerken').onchange = () => { bewaar('wop-logboek-kenmerken', $('kKenmerken').checked ? '1' : '0'); plaats(); };

  function openKaart() {
    $('kKnopen').placeholder = vlootSnelheid().toLocaleString('nl-NL');
    maakSteden(); toonPaneel();
    if (!ingesteld) {
      ingesteld = true;
      const s = eigenSchip();
      if ($('kVolg').checked && s) { zoom = 0.35; centreer(s.breed, s.lang); }
      else { zoom = 0; plaats(); }
    } else plaats();
    toonSchip();
  }
  // het menu wisselt de pagina's al; hier alleen de breedte en het opnieuw tekenen
  $('menu').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const kaart = b.dataset.p === 'pKaart';
    document.querySelector('.bord').classList.toggle('opKaart', kaart);
    if (kaart) { openKaart(); bewaar('wop-logboek-kaart', '1'); } else bewaar('wop-logboek-kaart', '0');
  });
  window.addEventListener('resize', () => { if (!$('pKaart').hidden) plaats(); });

  toonSchip();
  setInterval(toonSchip, 2000);
  setInterval(() => { if (!$('pKaart').hidden && !sleep) maakSteden(); }, 15000);    // oorlog en nieuwe prijzen
  // op het tweede scherm: na F5 meteen weer de kaart
  if (lees('wop-logboek-kaart', '0') === '1') naarPagina('pKaart');
})();

/* WoP-manager: Nederlands/Engels. De pagina blijft in het Nederlands geschreven; dit script vertaalt
 * wat er op het scherm staat, zelfde aanpak als TDC's tdc-taal.js (MutationObserver, WOORD + STUK).
 * Taal = localStorage 'wop-manager-taal'. Nederlands = dit script doet niets.
 * Nieuwe tekst toevoegen: zet hem in WOORD (hele tekst) of STUK (stukje binnen een langere, opgebouwde tekst).
 */
(function () {
  var taal = 'nl';
  try { taal = localStorage.getItem('wop-manager-taal') || 'nl'; } catch (e) {}
  if (taal !== 'en') taal = 'nl';

  window.addEventListener('storage', function (e) { if (e.key === 'wop-manager-taal' && (e.newValue || 'nl') !== taal) location.reload(); });

  // ---------- hele teksten: Nederlands -> Engels ----------
  var WOORD = {
    'Steden': 'Cities', 'Kaart': 'Map', 'Trader': 'Trader', 'Waar koop?': 'Where to buy?', 'Mijn lading': 'My cargo',
    'Mijn vloot': 'My fleet', 'Mijn anker': 'My anchor', 'Specialisten': 'Specialists', 'Scuttle-jobs': 'Scuttle jobs', 'Kopie': 'Backup',
    'Mijn profiel': 'My profile', '+ Nieuw profiel...': '+ New profile...',
    'Kies een stad': 'Pick a city', 'Zoek stad...': 'Search city...', 'Ingevuld': 'Filled in', 'Alle steden': 'All cities', 'Tekort': 'Shortage',
    'Logboek': 'Logbook', 'Kies rechts een stad om iets op te schrijven. Typ een paar letters in het zoekveld.': 'Pick a city on the right to write something down. Type a few letters in the search box.',
    'Hier waarschijnlijk slim te kopen': 'Probably smart to buy here', 'Handelsvoorstel': 'Trade proposal',
    'Aantal steden': 'Number of cities', '5 dichtstbijzijnde': '5 nearest', '10 dichtstbijzijnde': '10 nearest', '20 dichtstbijzijnde': '20 nearest', 'Alle steden': 'All cities',
    'Nieuws van de stad': "City news", 'Produceert, vraag en verbruik': 'Produces, demand and consumption',
    'Goed': 'Good', 'Produceert': 'Produces', 'Demanded': 'Demanded', 'Consumed': 'Consumed',
    'Produceert is al ingevuld vanaf de website van het spel.': "Produces is already filled in from the game's website.",
    'Prijzen bij de handelaar': 'Trader prices', 'Voorraad': 'Stock', 'Koop': 'Buy', 'Verkoop': 'Sell',
    'Schepen aan anker': 'Ships at anchor', 'Schip hier erbij': 'Add a ship here',
    'Notitie': 'Note',
    'Mijn locatie als stad 1': 'My location as city 1', 'Ook de terugreis tonen': 'Also show the return trip',
    'Trader: vergelijk twee steden': 'Trader: compare two cities', 'Stad 1': 'City 1', 'Stad 2': 'City 2',
    'Prijzen van': 'Prices of', 'Knopen': 'Knots', 'Centreer op mijn positie': 'Centre on my position', 'Kenmerken (F fort, B bank, S werf)': 'Features (F fort, B bank, S shipyard)',
    'Hele kaart': 'Whole map',
    'Wat wil je kopen': 'What do you want to buy', 'Ik ben nu in': "I'm currently in",
    'Steden die het maken': 'Cities that produce it',
    'Mijn schepen aan anker': 'My ships at anchor',
    'Bemanning en voedsel': 'Crew and food', 'Totale crew': 'Total crew', 'Voedsel voor hoeveel speluren': 'Food for how many game hours',
    'Crew moraal meten': 'Measuring crew morale',
    'Cooks stapelen op: hoe meer cooks (en hoe hoger hun moraalpunten), hoe meer crew je blij kunt houden. Er is geen vaste formule voor hoeveel je precies nodig hebt — hier verzamelen we jouw eigen metingen, om zelf de vuistregel te vinden. Cook-moraalpunten komen vanzelf uit je Cooks bij Specialisten.':
      "Cooks stack up: the more cooks (and the higher their morale points), the more crew you can keep happy. There is no fixed formula for exactly how much you need — here we collect your own measurements, to find the rule of thumb yourself. Cook morale points come automatically from your Cooks under Specialists.",
    'Moraal nu': 'Morale now', 'Stijgt': 'Rising', 'Blijft gelijk': 'Stays the same', 'Daalt': 'Falling',
    'Moraal-getal (optioneel, als je er een ziet)': 'Morale number (optional, if you see one)',
    'Meting opslaan': 'Save measurement', 'Nog geen metingen.': 'No measurements yet.',
    'Vaardigheid': 'Skill', 'Mijn level': 'My level', 'Van specialisten': 'From specialists', 'Totaal': 'Total',
    'Hoeveel schepen kan ik varen? Kies een scheepstype en vul je navigatiepunten in.': 'How many ships can I sail? Pick a ship type and fill in your navigation points.',
    'Scheepstype': 'Ship type', 'Mijn navigatiepunten': 'My navigation points',
    'Nog geen schepen. Voeg ze hieronder toe.': 'No ships yet. Add them below.',
    'Schip toevoegen': 'Add a ship', 'Type': 'Type', 'Naam van het schip': 'Name of the ship',
    'Vul per soort in': 'Fill in per kind', 'hoeveel upgrades': 'how many upgrades', 'het schip heeft, niet de waarde zelf.': 'the ship has, not the value itself.',
    'Erbij': 'Add', 'Niet aanpassen': "Don't change",
    'Alle scheepstypes': 'All ship types', 'Vanaf level': 'From level', 'Kost': 'Cost', 'Max. in vloot': 'Max. in fleet', 'Laadruimte': 'Cargo hold',
    'Aankoop nieuw': 'Buy new', 'Aankoop vol upgraded': 'Buy fully upgraded', 'Bouwtijd': 'Build time',
    'Waarden van nieuwe schepen, zonder verbeteringen van de werf. "Vol upgraded" is de nieuwprijs plus alle upgrades van de werf. Bouwtijd is de echte tijd voor een nieuw schip (een upgrade duurt anders). Bron: Game info > Ships op de website.':
      'Values for new ships, without shipyard upgrades. "Fully upgraded" is the new price plus all shipyard upgrades. Build time is the real time for a new ship (an upgrade takes a different time). Source: Game info > Ships on the website.',
    'Schip': 'Ship',
    'Schip in de werf': 'Ship in the shipyard', 'Nu begonnen te bouwen': 'Just started building',
    'Upgrades mee laten bouwen? Vul de speltijd in': 'Build upgrades along with it? Fill in the game time',
    'Speltijd nu': 'Game time now', 'Speltijd klaar': 'Game time ready',
    'Alleen nodig als er ook upgrades mee gebouwd worden (dat duurt langer dan hierboven staat). Kijk naar de klok rechtsonder in het spel (nu) en naar het zandloper-tijdstip bij het schip in de werf/dry dock (klaar), en typ ze hier allebei over zoals het spel ze laat zien. TDC rekent dan zelf de echte tijd uit.':
      'Only needed if upgrades are also being built along with it (that takes longer than shown above). Look at the clock in the bottom-right of the game (now) and the hourglass time next to the ship in the shipyard/dry dock (ready), and type both exactly as the game shows them.',
    'Druk op "Nu begonnen te bouwen" zodra je in de werf op "Build" drukt, dan zie je hier wanneer het schip klaar is.': 'Press "Just started building" as soon as you press "Build" in the shipyard, then you\'ll see here when the ship is ready.',
    'Klik op een specialisme voor de leden ernaast. Nooit heeft één specialist alles: de tabel telt de kwalificaties van die groep bij elkaar, laagste minimum tot hoogste maximum. "Voegt niets toe" betekent: zonder hem verandert er niets aan dat minimum of maximum.':
      'Click a specialism for the members next to it. No single specialist ever has everything: the table combines that group\'s qualifications, lowest minimum to highest maximum. "Adds nothing" means: without them, that minimum or maximum stays the same.',
    'Mijn specialisten': 'My specialists', 'Specialist toevoegen': 'Add a specialist', 'Specialisme': 'Specialism', 'Naam': 'Name', 'Zijn percentage': 'Their percentage',
    'Vul de kwalificaties in zoals ze op het scherm van die specialist staan: links de naam (bv. "Min/Max Ship Cond."), rechts de waarde (bv. "42% - 82%").':
      'Fill in the qualifications as they appear on that specialist\'s screen: name on the left (e.g. "Min/Max Ship Cond."), value on the right (e.g. "42% - 82%").',
    'Scuttle-jobs per stad': 'Scuttle jobs per city',
    'Welk scheepstype je bij een stad kunt krijgen voor een scuttle-job. Hier bestaat geen betrouwbare vaste lijst van (oude lijsten op het internet zijn veel te verouderd) - dit is wat Danny zelf bij elke stad heeft gezien op het Jobs-bord. Puur informatief.':
      "Which ship type you can get at a city for a scuttle job. There's no reliable fixed list for this (old lists online are far too outdated) - this is what Danny himself has seen on the Jobs board at each city. Informational only.",
    'Nog geen stad bekend.': 'No cities known yet.', 'Stad': 'City', 'Gezien op': 'Seen on',
    'Kopie van je logboek': 'Backup of your logbook', 'Kopie bewaren': 'Save backup', 'Kopie terugzetten': 'Restore backup',
    'Alles wat je zelf invult wordt vanzelf bewaard in deze browser. Maak af en toe een kopie, dan raak je niets kwijt.':
      'Everything you fill in is saved automatically in this browser. Make a backup now and then, so you never lose anything.',
    'Aanpassen': 'Edit', 'Negeren': 'Ignore', 'Toevoegen': 'Add', 'Verwijderen': 'Remove',
    'Nog geen schepen ingevuld.': 'No ships filled in yet.', 'Nog niemand ingevuld.': 'Nobody filled in yet.',
    'Nog geen verkoopprijzen gezien.': 'No selling prices seen yet.', 'Nog niet bezocht. Deze stad maakt onderstaande goederen, dus die zijn er waarschijnlijk goedkoop.':
      "Not visited yet. This city produces the goods below, so they're probably cheap here.",
    'Nog niets opgeschreven.': "Nothing written down yet.",
    'Kies eerst waar je bent.': "First pick where you are.", 'Kies twee verschillende steden.': 'Pick two different cities.',
    'Geen winstgevende rit.': 'No profitable trip.', 'Daar kopen, hier verkopen:': 'Buy there, sell here:', 'Hier kopen, daar verkopen:': 'Buy here, sell there:',
    'Klopt niet met het spel': "Doesn't match the game", 'aanpassen': 'edit', 'naar anker': 'to anchor', 'naar vloot': 'to fleet', 'weg': 'remove',
    'Vul je crew en het aantal speluren in.': 'Fill in your crew and the number of game hours.',
    'Minimaal, zonder visser. Een visser vangt onderweg eten en dan heb je minder nodig.': 'Minimum, without a fisher. A fisher catches food along the way, so you need less.',
    'Samen ': 'Together ', 'Toevoegen als buit': 'Add as loot',
    'Vergeleken met de laatste telling van de meekijker (F8 bij een Merchant).': 'Compared to the last reading (F8 at a Merchant).',
    'Steden die bijna het meeste betalen, dichtstbij bovenaan. Afstand langs de kust gevaren, alleen steden waarvan je prijzen stuurde.':
      'Cities paying almost the most, nearest at the top. Distance sailed along the coast, only cities whose prices you sent.',
    'Winst per stuk. Tussen haakjes de speldatum waarop de verkoopprijs gezien is.': 'Profit per item. In brackets the game date on which the selling price was seen.',
    'Voegt niets toe': 'Adds nothing',
    'Waar koop ik dit?': 'Where do I buy this?', 'Daarna verkopen in': 'Then sell in',
    'Koopprijs': 'Buy price', 'Verkoopprijs': 'Sell price', 'niet te koop': 'not for sale', 'nog niet gezien': 'not seen yet',
    'Oorlogen nog niet opgehaald: start de meekijker.': 'Wars not fetched yet: start the meekijker.',
    'buit': 'loot',
    'Nog niets ingevuld. Zoek hierboven je eerste stad.': 'Nothing filled in yet. Search for your first city above.',
    'Geen steden gevonden.': 'No cities found.',
    'Afstand onbekend: nog geen positie.': 'Distance unknown: no position yet.',
    'Hier slim om te kopen': 'Smart to buy here',
    'Routepunt voor in het spel': 'Waypoint for the game',
    'Kopieer routepunt': 'Copy waypoint', 'Gekopieerd ✓': 'Copied ✓',
    'In het spel: Enter, Ctrl+V, Enter.': 'In the game: Enter, Ctrl+V, Enter.',
    'Naar stadpagina': 'To city page', 'meer info': 'more info',
    'Uit je lading verkopen': 'Sell from your cargo',
    'Niets goedkoop genoeg.': 'Nothing cheap enough.',
    'Typ een paar letters': 'Type a few letters',
    'Verkopen met winst': 'Sell at a profit', 'Slim om hier te kopen': 'Smart to buy here',
    'Kies hierboven waar je bent.': 'Pick where you are above.',
    'Aan boord': 'On board',
    'Naar': 'To', 'Van': 'From', 'Zeemijl': 'Nautical miles', 'Beste lading': 'Best cargo', 'Winst': 'Profit', 'geen winst': 'no profit',
    'Nog geen nieuws van deze stad.': 'No news from this city yet.',
    'De dichtstbijzijnde steden waarvan je prijzen hebt. Afstand langs de kust gevaren. Winst per stuk bij het eerste stuk.':
      'The nearest cities you have prices for. Distance sailed along the coast. Profit per item on the first item.',
    '⚔ niet binnen': '⚔ cannot enter',
    'Datum niet bekend': 'Date not known',
    '(geen)': '(none)', '(niet bekend)': '(not known)',
    'Vul eerst rechts in waar je bent.': 'First fill in where you are on the right.',
    'WoP-manager': 'WoP-manager',
    'Gekocht en nog niet verkocht': 'Bought and not sold yet',
    'Opschrijven': 'Write down', 'Gekocht': 'Bought', 'Buit': 'Loot', 'Verkocht': 'Sold',
    'Aan crew gegeven': 'Given to crew', 'Verloren (gevecht)': 'Lost (battle)',
    'Wat': 'What', 'Aantal': 'Quantity', 'Betaald per stuk': 'Paid per item', 'Waar': 'Where',
    'Speldatum': 'Game date', 'Prijs per stuk ($)': 'Price per item ($)',
    'Ook verkochte regels tonen': 'Also show sold lines',
    'Alles is verkocht.': 'Everything is sold.', 'Nog leeg.': 'Still empty.',
    'Winst uit handel': 'Profit from trading', 'Opbrengst van buit': 'Proceeds from loot', 'Samen': 'Total',
    'onbekend': 'unknown',
    'Staat al in Aan boord (alleen de prijs erbij)': 'Already in On board (just add the price)',
    'Was al van boord toen de meekijker telde (alleen opschrijven)': 'Was already off board when the meekijker counted (just write it down)',
    'Buit kost niets.': "Loot costs nothing.",
    'Voor de crew: gaat van je lading af, maar telt niet als verkoop.': "For the crew: comes off your cargo, but doesn't count as a sale.",
    'Verloren: gaat van je lading af, maar telt niet als verkoop.': "Lost: comes off your cargo, but doesn't count as a sale.",
    'Vul het aantal in.': 'Fill in the quantity.',
    'Vul de prijs per stuk in die de Merchant betaalt. Weet je het niet, laat het dan leeg.':
      "Fill in the price per item the Merchant pays. Don't know it? Leave it empty.",
    'Vul de prijs per stuk in. Weet je het niet, laat het dan leeg.':
      "Fill in the price per item. Don't know it? Leave it empty.",
    'Food, wood en cloth staan er niet bij: die gebruikt je schip zelf.':
      "Food, wood and cloth aren't listed: your ship uses those itself.",
    'Mijn vaardigheden': 'My skills',
    'Nog niets in de werf.': 'Nothing in the shipyard yet.',
    'Sails (snelheid)': 'Sails (speed)',
    'Schip aan anker leggen': 'Anchor a ship', '(kies)': '(choose)',
    '(optioneel)': '(optional)', 'bv. 100': 'e.g. 100', '+ Regel': '+ Row',
    'Nog in opbouw: deze lijst is nog niet compleet.': 'Still under construction: this list is not complete yet.',
    'Oorlog: hier kun je (voorlopig) niet naar binnen.': "War: you can't enter here (for now).",
    'Vloot-rekenaar': 'Fleet calculator', '← Terug naar WoP-manager': '← Back to WoP-manager',
    'Mijn vaardigheden': 'My skills', 'Mijn vloot samen varen': 'My fleet sailing together',
    'Hoeveel navigatie je nodig hebt om deze schepen samen te laten varen, en hoeveel je nog over hebt.':
      'How much navigation you need to sail these ships together, and how much you have left.',
    '+ Scheepstype': '+ Ship type', 'Gameuren omrekenen': 'Converting game hours',
    'De speelklok loopt 12x zo snel als de echte tijd.': 'The in-game clock runs 12x faster than real time.',
    'Speluren (bv. 2:30 of 2,5)': 'Game hours (e.g. 2:30 or 2.5)', 'uren': 'hours', 'echt': 'real',
    'Naam, bv. Repair Speed': 'Name, e.g. Repair Speed', 'Waarde, bv. 4.6 AP/min.': 'Value, e.g. 4.6 AP/min.'
  };

  // ---------- landnamen (zoals ze in LANDNAAM staan) ----------
  var LAND_EN = {Spanje: 'Spain', Engeland: 'England', Holland: 'Holland', Frankrijk: 'France', 'de piraten': 'the pirates', Portugal: 'Portugal'};
  function vertaalLand(naam) { return LAND_EN[naam] || naam; }
  function vertaalLandLijst(lijst) { return lijst.split(', ').map(vertaalLand).join(', '); }
  function vertaalWanneer(w) {
    return w.replace(/^(.+) om (\d{1,2}:\d{2})( \(van de site\))?$/, function (x, d, t, s) { return d + ' at ' + t + (s ? ' (from the site)' : ''); });
  }

  // ---------- stukjes binnen opgebouwde teksten ----------
  var STUK = [
    [/^koop (\S+)$/, function (m, bedrag) { return 'buy ' + bedrag; }],
    [/^verkoop (\S+)$/, function (m, bedrag) { return 'sell ' + bedrag; }],
    [/^Overgeslagen door oorlog: (.+)\.$/, function (m, lijst) { return 'Skipped due to war: ' + lijst + '.'; }],
    [/^± (.+) \(verwacht\)$/, function (m, bedrag) { return '± ' + bedrag + ' (expected)'; }],
    [/^(\S+): stad met fort, (.+) is in oorlog met (.+)\. Niet binnen: oorlog\.$/, function (m, stad, vijand, eigen) {
      return stad + ': city with a fort, ' + vertaalLand(vijand) + ' is at war with ' + vertaalLand(eigen) + '. Cannot enter: at war.';
    }],
    [/^⚔ (.+) in oorlog met: (.+)$/, function (m, land, lijst) { return '⚔ ' + vertaalLand(land) + ' at war with: ' + vertaalLandLijst(lijst); }],
    [/^(.+) heeft nu geen oorlog$/, function (m, land) { return vertaalLand(land) + ' is not at war right now'; }],
    [/^Bekeken om (\d{1,2}:\d{2})(?: op ([\d\-]+))?(\. Kan verouderd zijn: start de meekijker\.)?$/, function (m, tijd, datum, oud) {
      return 'Checked at ' + tijd + (datum ? ' on ' + datum : '') + (oud ? '. May be outdated: start the meekijker.' : '');
    }],
    [/^(\d{1,2}-\d{1,2}) tussen (\d{1,2}:\d{2}) en (\d{1,2}:\d{2}): (oorlog met|vrede met) (.+)$/, function (m, dag, van, tot, soort, land) {
      return dag + ' between ' + van + ' and ' + tot + ': ' + (soort === 'oorlog met' ? 'at war with ' : 'at peace with ') + vertaalLand(land);
    }],
    [/^(Geen handelswaar aan boord\. )?Geteld in (.+), (\d{1,2}-\d{1,2}) om (\d{1,2}:\d{2})(, daarna bijgewerkt met Mijn lading)?\.$/, function (m, geen, stad, datum, tijd, bij) {
      return (geen ? 'No cargo on board. ' : '') + 'Counted in ' + stad + ', ' + datum + ' at ' + tijd + (bij ? ', updated afterward with My cargo' : '') + '.';
    }],
    [/^(Geen handelswaar aan boord\. )?Geteld op zee, (\d{1,2}-\d{1,2}) om (\d{1,2}:\d{2})(, daarna bijgewerkt met Mijn lading)?\.$/, function (m, geen, datum, tijd, bij) {
      return (geen ? 'No cargo on board. ' : '') + 'Counted at sea, ' + datum + ' at ' + tijd + (bij ? ', updated afterward with My cargo' : '') + '.';
    }],
    [/^(Geen handelswaar aan boord\. )?Uit Mijn lading\. Druk bij een Merchant op F8, dan staat hier je echte lading\.$/, function (m, geen) {
      return (geen ? 'No cargo on board. ' : '') + 'From My cargo. Press F8 at a Merchant, then your real cargo will show here.';
    }],
    [/^betaald (.+)$/, function (m, bedrag) { return 'paid ' + bedrag; }],
    [/^Wijzigingen \((\d+)\)$/, function (m, n) { return 'Changes (' + n + ')'; }],
    [/^Ongeveer (\d+(?:[.,]\d+)?) zeemijl, langs de kust gevaren \(niet in een rechte lijn\)\.$/, function (m, n) {
      return 'About ' + n + ' nautical miles, sailed along the coast (not a straight line).';
    }],
    [/^Van (.+) heb je nog geen prijzen\.$/, function (m, stad) { return "You don't have prices for " + stad + ' yet.'; }],
    [/^Prijzen (.+): (.+) · (.+): (.+) \(speltijd\)$/, function (m, a, wanneerA, b, wanneerB) {
      var vert = function (w) { return w.replace(/^(.+) om (\d{1,2}:\d{2})( \(van de site\))?$/, function (x, d, t, s) { return d + ' at ' + t + (s ? ' (from the site)' : ''); }); };
      return 'Prices ' + a + ': ' + vert(wanneerA) + ' · ' + b + ': ' + vert(wanneerB) + ' (game time)';
    }],
    [/^(.+)\. Op de zeekaart staat hier (een ankerplaats|geen ankerplaats vermeld)\.$/, function (m, vlag, welke) {
      return vlag + '. ' + (welke === 'een ankerplaats' ? 'The sea chart shows an anchorage here.' : "The sea chart doesn't show an anchorage here.");
    }],
    [/^Gezien op ([\d.]+) om (\d{1,2}:\d{2})\. Groen = gunstig voor jou \(goedkoop kopen of duur verkopen\), rood = ongunstig\.$/, function (m, datum, tijd) {
      return 'Seen on ' + datum + ' at ' + tijd + '. Green = good for you (cheap to buy or expensive to sell), red = bad.';
    }],
    [/^(Gezien op [\d.]+ om \d{1,2}:\d{2}|Datum niet bekend): ([\d.,]+) inwoners(?: \(groei ([^)]+)\))?\. (.*)\.$/, function (m, prefix, inwoners, groei, bedrijven) {
      var p = prefix === 'Datum niet bekend' ? 'Date not known' : prefix.replace(/^Gezien op ([\d.]+) om (\d{1,2}:\d{2})$/, function (a, d, t) { return 'Seen on ' + d + ' at ' + t; });
      return p + ': ' + inwoners + ' inhabitants' + (groei ? ' (growth ' + groei + ')' : '') + '. ' + bedrijven + '.';
    }],
    [/^(Speler \d+) \((.+)\)$/, function (m, naam, land) { return naam.replace('Speler', 'Player') + ' (' + vertaalLand(land) + ')'; }],
    [/^WoP-manager \[(Speler \d+)\]$/, function (m, naam) { return 'WoP-manager [' + naam.replace('Speler', 'Player') + ']'; }],
    [/^(.+) · nog niet bezocht$/, function (m, vlag) { return vlag + ' · not visited yet'; }],
    [/^⚔ Niet binnen: oorlog$/, '⚔ Cannot enter: at war'],
    [/^Prijzen van (.+) om (\d{1,2}:\d{2})( \(van de site\))? \(speltijd\)$/, function (m, datum, tijd, site) {
      return 'Prices as of ' + datum + ' at ' + tijd + (site ? ' (from the site)' : '') + ' (game time)';
    }],
    [/^Nog geen prijzen van deze stad\.( Maakt: (.+)\.)?$/, function (m, _, lijst) {
      return 'No prices for this city yet.' + (lijst ? ' Produces: ' + lijst + '.' : '');
    }],
    [/^(\d+) (.+) voor (.+?)( \((verlies|winst) (.+) per stuk\))?$/, function (m, n, goed, prijs, _, soort, bedrag) {
      return n + ' ' + goed + ' for ' + prijs + (soort ? ' (' + (soort === 'verlies' ? 'loss ' : 'profit ') + bedrag + ' per item)' : '');
    }],
    [/^(\d+(?:[.,]\d+)?) zeemijl van (.+)$/, function (m, n, stad) { return n + ' nautical miles from ' + stad; }],
    [/^ETA (\d{1,2}:\d{2}) \((minder dan 1|\d+) min\)$/, function (m, tijd, n) { return 'ETA ' + tijd + ' (' + (n === 'minder dan 1' ? 'less than 1' : n) + ' min)'; }],
    [/^(Langs de kust gevaren|Rechte lijn) bij (.+) knoop(; wind en land maken het langer)?\.$/, function (m, soort, knoop, extra) {
      return (soort === 'Langs de kust gevaren' ? 'Sailed along the coast' : 'Straight line') + ' at ' + knoop + ' knots' + (extra ? '; wind and land make it longer' : '') + '.';
    }],
    [/^Niet binnen: oorlog$/, 'Cannot enter: at war'],
    [/^Laatst bijgewerkt: (.+)$/, function (m, d) { return 'Last updated: ' + d; }],
    [/^naar (.+) (\S+ [\d.,]+) · (\d+) zeemijl$/, function (m, stad, prijs, mijl) { return 'to ' + stad + ' ' + prijs + ' · ' + mijl + ' nautical miles'; }],
    [/^(\d+) van (\d+)$/, function (m, a, b) { return a + ' of ' + b; }],
    [/^Navigatie gebruikt$/, 'Navigation used'],
    [/^Upgrades: (\d+) van (\d+) gebruikt \(sails hoogstens 3\)\.$/, function (m, a, b) { return 'Upgrades: ' + a + ' of ' + b + ' used (sails at most 3).'; }],
    [/^Vul eerst je crew in bij Mijn vloot( en minstens één Cook bij Specialisten)? om een meting op te slaan\.$/, function (m, extra) {
      return 'First fill in your crew under My fleet' + (extra ? ' and at least one Cook under Specialists' : '') + ' to save a measurement.';
    }],
    [/^Snelheid \(langzaamste schip\)$/, 'Speed (slowest ship)'],
    [/^Cargo ruimte$/, 'Cargo hold'], [/^Cabins$/, 'Cabins'], [/^Crew hoogstens$/, 'Crew at most'], [/^Kanonnen$/, 'Cannons'],
    [/^Te veel crew: er passen er (\d+)\.$/, function (m, n) { return 'Too much crew: only ' + n + ' fit.'; }],
    [/^Je komt (\d+) navigatie tekort: je vloot vaart langzamer\.$/, function (m, n) { return "You're " + n + ' navigation short: your fleet sails slower.'; }],
    [/^Je kan er (\d+) varen\.$/, function (m, n) { return 'You can sail ' + n + ' of them.'; }],
    [/^Pas vanaf level (\d+)\.$/, function (m, n) { return 'Only from level ' + n + '.'; }],
    [/^Vul rechts bij "Ik ben nu in" je stad in om hem hier te zien\.$/, 'Fill in your city on the right under "I\'m currently in" to see it here.'],
    [/^Jouw positie: (.+)$/, function (m, stad) { return 'Your position: ' + stad; }],
    [/^Klaar om (\d+:\d+) · nog (\d+) min$/, function (m, t, n) { return 'Ready at ' + t + ' · ' + n + ' min left'; }],
    [/^Dit schip uit je vloot halen\?$/, 'Remove this ship from your fleet?'],
    [/^(.+) staat al op de lijst \((.+)\)\. Toch toevoegen\?$/, function (m, stad, types) { return stad + ' is already on the list (' + types + '). Add anyway?'; }],
    [/^(.*[.!]) Prijs vanzelf ingevuld: ([^,]+), (.+)\. Klopt hij niet, typ dan de echte prijs\.$/, function (m, basis, stad, wanneer) {
      return vertaal(basis) + ' Price filled in automatically: ' + stad + ', ' + vertaalWanneer(wanneer) + ". If it's wrong, type the real price.";
    }],
    [/^Samen (\d+) stuks\.$/, function (m, n) { return 'Total ' + n + ' items.'; }],
    [/^Samen (\$[\d.,]+) ontvangen\.$/, function (m, bedrag) { return 'Total ' + bedrag + ' received.'; }],
    [/^Samen (\$[\d.,]+) betaald\.$/, function (m, bedrag) { return 'Total ' + bedrag + ' paid.'; }],
    [/^Samen (\$[\d.,]+)\. Verkoop in één keer: dan krijg je voor alles deze prijs, daarna zakt hij\.$/, function (m, bedrag) {
      return 'Total ' + bedrag + '. Sell it all at once: you get this price for everything, then it drops.';
    }],
    [/^Geschiedenis \((\d+)\)$/, function (m, n) { return 'History (' + n + ')'; }],
    [/^(Gekocht|Buit|Verkocht|Aan de crew gegeven 🎉|Verloren): (\d+) (.+?)(, bedrag onbekend| voor ([^()]+) \(([^()]+) per stuk\))?$/,
      function (m, wat, n, goed, _suffix, prijs, perStuk) {
        var watEn = {Gekocht: 'Bought', Buit: 'Loot', Verkocht: 'Sold', 'Aan de crew gegeven 🎉': 'Given to the crew 🎉', Verloren: 'Lost'}[wat];
        var suffixEn = _suffix ? (prijs ? ' for ' + prijs + ' (' + perStuk + ' per item)' : ', amount unknown') : '';
        return watEn + ': ' + n + ' ' + goed + suffixEn;
      }],
    [/^(.+) · speldatum (.+)$/, function (m, stad, datum) { return stad + ' · game date ' + datum; }],
    [/^speldatum (.+)$/, function (m, datum) { return 'game date ' + datum; }],
    [/^(verlies|winst) (\$[\d.,]+)$/, function (m, soort, bedrag) { return (soort === 'verlies' ? 'loss ' : 'profit ') + bedrag; }],
    [/^(\d+) verkochte stuks tellen niet mee: inkoopprijs of opbrengst onbekend\.$/, function (m, n) {
      return n + " sold items don't count: buy price or proceeds unknown.";
    }],
    [/^\$ 0 \(buit\)$/, '$ 0 (loot)'],
    [/^([\d.]+) t\/m ([\d.]+)$/, function (m, a, b) { return a + ' to ' + b; }],
    [/^Voor anker in één haven: schepen met samen hoogstens (\d+) navigatie\.$/, function (m, n) {
      return 'At anchor in one harbour: ships with a combined maximum of ' + n + ' navigation.';
    }],
    [/^Geen upgrades$/, 'No upgrades'],
    [/^Upgrades over: (\d+)$/, function (m, n) { return 'Upgrades left: ' + n; }],
    [/^Nodig: (\d+) nav$/, function (m, n) { return 'Need: ' + n + ' nav'; }],
    [/^Jouw nav: (\d+)$/, function (m, n) { return 'Your nav: ' + n; }],
    [/^Over: (-?\d+)$/, function (m, n) { return 'Left: ' + n; }],
    [/^(\d+) uur\s*(?:(\d+) min)?\s*(?:(\d+) sec)?$/, function (m, u, min, sec) {
      return u + ' hour' + (u === '1' ? '' : 's') + (min ? ' ' + min + ' min' : '') + (sec ? ' ' + sec + ' sec' : '');
    }],
    [/^(\d+) min(?: (\d+) sec)?$/, function (m, min, sec) { return min + ' min' + (sec ? ' ' + sec + ' sec' : ''); }]
  ];

  function vertaal(s) {
    if (!s) return s;
    var voor = s.match(/^\s*/)[0], na = s.match(/\s*$/)[0], kern = s.trim();
    if (!kern) return s;
    var w = WOORD[kern];
    if (w) return voor + w + na;
    var icoonM = kern.match(/^(\S+)\s(.+)$/);                    // bv. "🏰 Steden": icoon + spatie + bekend woord
    if (icoonM && WOORD[icoonM[2]]) return voor + icoonM[1] + ' ' + WOORD[icoonM[2]] + na;
    for (var i = 0; i < STUK.length; i++) {
      var p = STUK[i], m = kern.match(p[0]);
      if (!m) continue;
      var uit = typeof p[1] === 'function' ? p[1].apply(null, m) : p[1];
      return voor + uit + na;
    }
    return s;
  }

  var gedaan = new WeakMap();
  var OVERSLAAN = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1 };
  function knoop(n) {
    if (n.nodeType === 3) {
      var p = n.parentNode; if (!p || OVERSLAAN[p.nodeName] || p.isContentEditable) return;
      if (gedaan.get(n) === n.data) return;
      var v = vertaal(n.data);
      if (v !== n.data) n.data = v;
      gedaan.set(n, n.data);
    } else if (n.nodeType === 1) {
      if (OVERSLAAN[n.nodeName]) return;
      ['title', 'placeholder', 'aria-label', 'alt'].forEach(function (a) {
        var w = n.getAttribute(a); if (w) { var v = vertaal(w); if (v !== w) n.setAttribute(a, v); }
      });
      for (var c = n.firstChild; c; c = c.nextSibling) knoop(c);
    }
  }
  function start() {
    knoop(document.body);
    if (document.title) document.title = vertaal(document.title);
    new MutationObserver(function (lijst) {
      lijst.forEach(function (m) {
        if (m.type === 'characterData') knoop(m.target);
        else if (m.type === 'attributes') knoop(m.target);
        else m.addedNodes.forEach(knoop);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'placeholder'] });
  }

  window.WOP_TAAL = taal;
  window.wopZetTaal = function (t) {
    try { localStorage.setItem('wop-manager-taal', t); } catch (e) {}
    location.reload();
  };
  function merkKnoppen() {
    var nl = document.getElementById('taalNl'), en = document.getElementById('taalEn');
    if (nl) nl.classList.toggle('aan', taal === 'nl');
    if (en) en.classList.toggle('aan', taal === 'en');
  }
  function init() { merkKnoppen(); if (taal === 'en') start(); }
  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();

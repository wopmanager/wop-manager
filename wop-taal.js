/* WoP-manager: Nederlands / Engels / Duits. De pagina blijft in het Nederlands geschreven; dit script vertaalt
 * wat er op het scherm staat (MutationObserver, WOORD = hele teksten, STUK = opgebouwde teksten).
 * Taal = localStorage 'wop-manager-taal'. Nederlands = dit script doet niets.
 * Nieuwe tekst: zet hem in WOORD als [Engels, Duits] of in STUK als [patroon, Engels, Duits] ($1 = eerste stukje).
 */
(function () {
  var taal = 'nl';
  try { taal = localStorage.getItem('wop-manager-taal') || 'nl'; } catch (e) {}
  if (taal !== 'en' && taal !== 'de') taal = 'nl';
  var nr = taal === 'de' ? 1 : 0;
  window.addEventListener('storage', function (e) { if (e.key === 'wop-manager-taal' && (e.newValue || 'nl') !== taal) location.reload(); });

  var WOORD = {
 "Kaart": [
  "Map",
  "Karte"
 ],
 "Handelsprijzen": [
  "Trade prices",
  "Handelspreise"
 ],
 "Waar koop?": [
  "Where to buy?",
  "Wo kaufen?"
 ],
 "Mijn lading": [
  "My cargo",
  "Meine Ladung"
 ],
 "Mijn anker": [
  "My anchor",
  "Mein Anker"
 ],
 "Specialisten": [
  "Specialists",
  "Spezialisten"
 ],
 "Mijn profiel": [
  "My profile",
  "Mein Profil"
 ],
 "+ Nieuw profiel...": [
  "+ New profile...",
  "+ Neues Profil..."
 ],
 "Goed": [
  "Good",
  "Ware"
 ],
 "Goed om te weten": [
  "Good to know",
  "Gut zu wissen"
 ],
 "Voorraad": [
  "Stock",
  "Vorrat"
 ],
 "Koop": [
  "Buy",
  "Kauf"
 ],
 "Verkoop": [
  "Sell",
  "Verkauf"
 ],
 "Stad": [
  "City",
  "Stadt"
 ],
 "Alle steden": [
  "All cities",
  "Alle Städte"
 ],
 "Alle prijzen": [
  "All prices",
  "Alle Preise"
 ],
 "Nog geen prijzen.": [
  "No prices yet.",
  "Noch keine Preise."
 ],
 "Nog geen prijzen van deze stad.": [
  "No prices for this city yet.",
  "Noch keine Preise für diese Stadt."
 ],
 "Typ een paar letters": [
  "Type a few letters",
  "Tipp ein paar Buchstaben"
 ],
 "Geen stad gevonden.": [
  "No city found.",
  "Keine Stadt gefunden."
 ],
 "Zoek stad...": [
  "Search city...",
  "Stadt suchen..."
 ],
 "Prijzen van": [
  "Prices of",
  "Preise von"
 ],
 "Knopen": [
  "Knots",
  "Knoten"
 ],
 "Centreer op mijn positie": [
  "Centre on my position",
  "Auf meine Position zentrieren"
 ],
 "Kenmerken (F fort, B bank, S werf)": [
  "Features (F fort, B bank, S shipyard)",
  "Merkmale (F Fort, B Bank, S Werft)"
 ],
 "Hele kaart": [
  "Whole map",
  "Ganze Karte"
 ],
 "(geen)": [
  "(none)",
  "(keine)"
 ],
 "Oorlog: hier kun je (voorlopig) niet naar binnen.": [
  "War: you can't enter here (for now).",
  "Krieg: Hier kommst du (vorerst) nicht hinein."
 ],
 "Zeekaart": [
  "Sea chart",
  "Seekarte"
 ],
 "Mijn schip": [
  "My ship",
  "Mein Schiff"
 ],
 "meer info": [
  "more info",
  "mehr Infos"
 ],
 "Routepunt voor in het spel": [
  "Waypoint for the game",
  "Wegpunkt für das Spiel"
 ],
 "Kopieer routepunt": [
  "Copy waypoint",
  "Wegpunkt kopieren"
 ],
 "Gekopieerd ✓": [
  "Copied ✓",
  "Kopiert ✓"
 ],
 "In het spel: Enter, Ctrl+V, Enter.": [
  "In the game: Enter, Ctrl+V, Enter.",
  "Im Spiel: Enter, Strg+V, Enter."
 ],
 "⚓ Ankerplaats op de zeekaart": [
  "⚓ Anchorage on the sea chart",
  "⚓ Ankerplatz auf der Seekarte"
 ],
 "Afstand onbekend: nog geen positie.": [
  "Distance unknown: no position yet.",
  "Entfernung unbekannt: noch keine Position."
 ],
 "Uit je lading verkopen": [
  "Sell from your cargo",
  "Aus deiner Ladung verkaufen"
 ],
 "Hier slim om te kopen": [
  "Smart to buy here",
  "Hier günstig einkaufen"
 ],
 "Niets goedkoop genoeg.": [
  "Nothing cheap enough.",
  "Nichts günstig genug."
 ],
 "Waar koop ik dit?": [
  "Where do I buy this?",
  "Wo kaufe ich das?"
 ],
 "Wat wil je kopen": [
  "What do you want to buy",
  "Was willst du kaufen"
 ],
 "Ik ben nu in": [
  "I'm currently in",
  "Ich bin gerade in"
 ],
 "Steden die het maken": [
  "Cities that produce it",
  "Städte, die es herstellen"
 ],
 "Daarna verkopen in": [
  "Then sell in",
  "Danach verkaufen in"
 ],
 "Zeemijl": [
  "Nautical miles",
  "Seemeilen"
 ],
 "Koopprijs": [
  "Buy price",
  "Kaufpreis"
 ],
 "Verkoopprijs": [
  "Sell price",
  "Verkaufspreis"
 ],
 "Gezien op": [
  "Seen on",
  "Gesehen am"
 ],
 "niet te koop": [
  "not for sale",
  "nicht zu kaufen"
 ],
 "nog niet gezien": [
  "not seen yet",
  "noch nicht gesehen"
 ],
 "Kies eerst waar je bent.": [
  "First pick where you are.",
  "Wähle zuerst, wo du bist."
 ],
 "Nog geen verkoopprijzen gezien.": [
  "No selling prices seen yet.",
  "Noch keine Verkaufspreise gesehen."
 ],
 "Steden die bijna het meeste betalen, dichtstbij bovenaan. Afstand langs de kust gevaren, alleen steden waarvan je prijzen stuurde.": [
  "Cities paying almost the most, nearest at the top. Distance sailed along the coast.",
  "Städte, die fast am meisten zahlen, die nächste oben. Entfernung entlang der Küste gesegelt."
 ],
 "Scuttle & Capture per stad": [
  "Scuttle & Capture per city",
  "Scuttle & Capture je Stadt"
 ],
 "Welk scheepstype je bij een stad krijgt: scuttle (laten zinken) en capture (buitmaken). Gegevens van de website van het spel. Klik op een kop om te sorteren.": [
  "Which ship type you get at a city: scuttle (sink) and capture. Data from the game's website. Click a heading to sort.",
  "Welchen Schiffstyp du in einer Stadt bekommst: Scuttle (versenken) und Capture (kapern). Daten von der Website des Spiels. Zum Sortieren auf eine Überschrift klicken."
 ],
 "Wat heb je nodig": [
  "What you need",
  "Was du brauchst"
 ],
 "Minimum levels en loon per scheepstype.": [
  "Minimum levels and pay per ship type.",
  "Mindeststufen und Lohn je Schiffstyp."
 ],
 "Schip": [
  "Ship",
  "Schiff"
 ],
 "Loon scuttle": [
  "Scuttle pay",
  "Lohn Scuttle"
 ],
 "Loon capture": [
  "Capture pay",
  "Lohn Capture"
 ],
 "Schip aan anker leggen": [
  "Anchor a ship",
  "Schiff vor Anker legen"
 ],
 "Schip aanpassen (ook verplaatsen)": [
  "Edit ship (or move it)",
  "Schiff ändern (auch verlegen)"
 ],
 "Type": [
  "Type",
  "Typ"
 ],
 "Naam van het schip": [
  "Name of the ship",
  "Name des Schiffs"
 ],
 "Vul per soort in": [
  "Fill in per kind",
  "Trage je Art ein,"
 ],
 "hoeveel upgrades": [
  "how many upgrades",
  "wie viele Upgrades"
 ],
 "het schip heeft, niet de waarde zelf.": [
  "the ship has, not the value itself.",
  "das Schiff hat, nicht den Wert selbst."
 ],
 "Erbij": [
  "Add",
  "Hinzufügen"
 ],
 "Opslaan": [
  "Save",
  "Speichern"
 ],
 "Niet aanpassen": [
  "Don't change",
  "Nicht ändern"
 ],
 "Mijn schepen aan anker": [
  "My ships at anchor",
  "Meine Schiffe vor Anker"
 ],
 "Nog geen schepen ingevuld.": [
  "No ships filled in yet.",
  "Noch keine Schiffe eingetragen."
 ],
 "Voor anker in één haven: schepen met samen hoogstens 10 × je navigatielevel.": [
  "At anchor in one harbour: ships with a combined maximum of 10 × your navigation level.",
  "Vor Anker in einem Hafen: Schiffe mit zusammen höchstens 10 × deiner Navigationsstufe."
 ],
 "Steden met een ankerplaats op de zeekaart:": [
  "Cities with an anchorage on the sea chart:",
  "Städte mit Ankerplatz auf der Seekarte:"
 ],
 "aanpassen": [
  "edit",
  "ändern"
 ],
 "weg": [
  "remove",
  "weg"
 ],
 "(kies)": [
  "(choose)",
  "(wählen)"
 ],
 "Geen upgrades": [
  "No upgrades",
  "Keine Upgrades"
 ],
 "Sails (speed)": [
  "Sails (speed)",
  "Sails (Tempo)"
 ],
 "Dit schip uit de lijst halen?": [
  "Remove this ship from the list?",
  "Dieses Schiff aus der Liste entfernen?"
 ],
 "Bewaren lukt niet in deze browser.": [
  "Saving doesn't work in this browser.",
  "Speichern geht in diesem Browser nicht."
 ],
 "Sails kan hoogstens 3 keer.": [
  "Sails can be upgraded at most 3 times.",
  "Sails geht höchstens 3-mal."
 ],
 "Mijn specialisten": [
  "My specialists",
  "Meine Spezialisten"
 ],
 "Een Cook-moraalpunt is goed voor ongeveer 20 man crew. Nooit heeft één specialist alles: de tabel telt de kwalificaties van die groep bij elkaar, laagste minimum tot hoogste maximum. \"Voegt niets toe\" betekent: zonder hem verandert er niets aan dat minimum of maximum.": [
  "One Cook morale point covers about 20 crew. No single specialist has everything: the table combines that group's qualifications, lowest minimum to highest maximum. \"Adds nothing\" means: without them, that minimum or maximum stays the same.",
  "Ein Moralpunkt des Cooks reicht für etwa 20 Mann Crew. Kein Spezialist hat alles: Die Tabelle fasst die Werte der Gruppe zusammen, niedrigstes Minimum bis höchstes Maximum. \"Bringt nichts dazu\" heißt: Ohne ihn ändert sich an Minimum oder Maximum nichts."
 ],
 "Klik op een specialisme voor de leden ernaast. Een Cook-moraalpunt is goed voor ongeveer 20 man crew. Nooit heeft één specialist alles: de tabel telt de kwalificaties van die groep bij elkaar, laagste minimum tot hoogste maximum. \"Voegt niets toe\" betekent: zonder hem verandert er niets aan dat minimum of maximum.": [
  "Click a specialism to see its members. One Cook morale point covers about 20 crew. No single specialist has everything: the table combines that group's qualifications, lowest minimum to highest maximum. \"Adds nothing\" means: without them, that minimum or maximum stays the same.",
  "Klick auf eine Spezialität, um die Mitglieder zu sehen. Ein Moralpunkt des Cooks reicht für etwa 20 Mann Crew. Kein Spezialist hat alles: Die Tabelle fasst die Werte der Gruppe zusammen, niedrigstes Minimum bis höchstes Maximum. \"Bringt nichts dazu\" heißt: Ohne ihn ändert sich an Minimum oder Maximum nichts."
 ],
 "Specialist toevoegen": [
  "Add a specialist",
  "Spezialist hinzufügen"
 ],
 "Specialist aanpassen": [
  "Edit specialist",
  "Spezialist ändern"
 ],
 "Specialisme": [
  "Specialism",
  "Spezialität"
 ],
 "Naam": [
  "Name",
  "Name"
 ],
 "(optioneel)": [
  "(optional)",
  "(freiwillig)"
 ],
 "Zijn percentage": [
  "Their percentage",
  "Sein Prozentsatz"
 ],
 "bv. 100": [
  "e.g. 100",
  "z. B. 100"
 ],
 "Vul de kwalificaties in zoals ze op het scherm van die specialist staan: links de naam (bv. \"Min/Max Ship Cond.\"), rechts de waarde (bv. \"42% - 82%\").": [
  "Fill in the qualifications as they appear on that specialist's screen: name on the left (e.g. \"Min/Max Ship Cond.\"), value on the right (e.g. \"42% - 82%\").",
  "Trage die Werte so ein, wie sie beim Spezialisten stehen: links der Name (z. B. \"Min/Max Ship Cond.\"), rechts der Wert (z. B. \"42% - 82%\")."
 ],
 "+ Regel": [
  "+ Row",
  "+ Zeile"
 ],
 "Naam, bv. Repair Speed": [
  "Name, e.g. Repair Speed",
  "Name, z. B. Repair Speed"
 ],
 "Waarde, bv. 4.6 AP/min.": [
  "Value, e.g. 4.6 AP/min.",
  "Wert, z. B. 4.6 AP/min."
 ],
 "Vul een specialisme in.": [
  "Fill in a specialism.",
  "Trage eine Spezialität ein."
 ],
 "Nog niemand ingevuld.": [
  "Nobody filled in yet.",
  "Noch niemand eingetragen."
 ],
 "Kwalificatie": [
  "Qualification",
  "Wert"
 ],
 "Minimaal": [
  "Minimum",
  "Minimum"
 ],
 "Maximaal": [
  "Maximum",
  "Maximum"
 ],
 "Aanpassen": [
  "Edit",
  "Ändern"
 ],
 "Verwijderen": [
  "Remove",
  "Entfernen"
 ],
 "Voegt niets toe": [
  "Adds nothing",
  "Bringt nichts dazu"
 ],
 "Gekocht en nog niet verkocht": [
  "Bought and not sold yet",
  "Gekauft und noch nicht verkauft"
 ],
 "Food, wood en cloth staan er niet bij: die gebruikt je schip zelf.": [
  "Food, wood and cloth aren't listed: your ship uses those itself.",
  "Food, Wood und Cloth fehlen: Die verbraucht dein Schiff selbst."
 ],
 "Opschrijven": [
  "Write down",
  "Aufschreiben"
 ],
 "Regel aanpassen": [
  "Edit line",
  "Zeile ändern"
 ],
 "Wat": [
  "What",
  "Was"
 ],
 "Gekocht": [
  "Bought",
  "Gekauft"
 ],
 "Buit": [
  "Loot",
  "Beute"
 ],
 "Verkocht": [
  "Sold",
  "Verkauft"
 ],
 "Verloren": [
  "Lost",
  "Verloren"
 ],
 "Aan crew gegeven": [
  "Given to crew",
  "An die Crew gegeben"
 ],
 "Verloren (gevecht)": [
  "Lost (battle)",
  "Verloren (Kampf)"
 ],
 "Aantal": [
  "Quantity",
  "Anzahl"
 ],
 "Prijs per stuk ($)": [
  "Price per item ($)",
  "Preis pro Stück ($)"
 ],
 "Betaald per stuk": [
  "Paid per item",
  "Pro Stück bezahlt"
 ],
 "Waar": [
  "Where",
  "Wo"
 ],
 "Speldatum": [
  "Game date",
  "Spieldatum"
 ],
 "(niet bekend)": [
  "(not known)",
  "(unbekannt)"
 ],
 "Winst": [
  "Profit",
  "Gewinn"
 ],
 "Geschiedenis": [
  "History",
  "Verlauf"
 ],
 "Ook verkochte regels tonen": [
  "Also show sold lines",
  "Auch verkaufte Zeilen zeigen"
 ],
 "Nog niets opgeschreven.": [
  "Nothing written down yet.",
  "Noch nichts aufgeschrieben."
 ],
 "Nog leeg.": [
  "Still empty.",
  "Noch leer."
 ],
 "Alles is verkocht.": [
  "Everything is sold.",
  "Alles ist verkauft."
 ],
 "Winst uit handel": [
  "Profit from trading",
  "Gewinn aus Handel"
 ],
 "Opbrengst van buit": [
  "Proceeds from loot",
  "Erlös aus Beute"
 ],
 "Samen": [
  "Total",
  "Zusammen"
 ],
 "onbekend": [
  "unknown",
  "unbekannt"
 ],
 "buit": [
  "loot",
  "Beute"
 ],
 "Buit kost niets.": [
  "Loot costs nothing.",
  "Beute kostet nichts."
 ],
 "Voor de crew: gaat van je lading af, maar telt niet als verkoop.": [
  "For the crew: comes off your cargo, but doesn't count as a sale.",
  "Für die Crew: geht von der Ladung ab, zählt aber nicht als Verkauf."
 ],
 "Verloren: gaat van je lading af, maar telt niet als verkoop.": [
  "Lost: comes off your cargo, but doesn't count as a sale.",
  "Verloren: geht von der Ladung ab, zählt aber nicht als Verkauf."
 ],
 "Vul het aantal in.": [
  "Fill in the quantity.",
  "Trage die Anzahl ein."
 ],
 "Vul de prijs per stuk in die de Merchant betaalt. Weet je het niet, laat het dan leeg.": [
  "Fill in the price per item the Merchant pays. Don't know it? Leave it empty.",
  "Trage den Stückpreis ein, den der Merchant zahlt. Weißt du ihn nicht, lass das Feld leer."
 ],
 "Vul de prijs per stuk in. Weet je het niet, laat het dan leeg.": [
  "Fill in the price per item. Don't know it? Leave it empty.",
  "Trage den Stückpreis ein. Weißt du ihn nicht, lass das Feld leer."
 ],
 "Deze regel weghalen?": [
  "Remove this line?",
  "Diese Zeile entfernen?"
 ],
 "Verkopen met winst": [
  "Sell at a profit",
  "Mit Gewinn verkaufen"
 ],
 "Slim om hier te kopen": [
  "Smart to buy here",
  "Hier günstig einkaufen"
 ],
 "Kies hierboven waar je bent.": [
  "Pick where you are above.",
  "Wähle oben, wo du bist."
 ],
 "Hier is nu niets goedkoop genoeg.": [
  "Nothing is cheap enough here right now.",
  "Hier ist gerade nichts günstig genug."
 ],
 "Nog niet bezocht, en niet bekend wat deze stad maakt.": [
  "Not visited yet, and unknown what this city produces.",
  "Noch nicht besucht, und unbekannt, was diese Stadt herstellt."
 ],
 "Nog niet bezocht: verwachte prijzen (±).": [
  "Not visited yet: expected prices (±).",
  "Noch nicht besucht: erwartete Preise (±)."
 ],
 "prijs onbekend": [
  "price unknown",
  "Preis unbekannt"
 ],
 "Niets uit je lading levert hier winst op.": [
  "Nothing in your cargo makes a profit here.",
  "Nichts aus deiner Ladung bringt hier Gewinn."
 ],
 "Er staat niets in Mijn lading.": [
  "Nothing in My cargo.",
  "In Meine Ladung steht nichts."
 ],
 "Aan boord": [
  "On board",
  "An Bord"
 ],
 "Geen handelswaar aan boord. Uit Mijn lading.": [
  "No cargo on board. From My cargo.",
  "Keine Ware an Bord. Aus Meine Ladung."
 ],
 "Uit Mijn lading.": [
  "From My cargo.",
  "Aus Meine Ladung."
 ],
 "Oorlogen nog niet opgehaald.": [
  "Wars not fetched yet.",
  "Kriege noch nicht geladen."
 ],
 "Naam van je nieuwe profiel:": [
  "Name of your new profile:",
  "Name deines neuen Profils:"
 ],
 "Die naam bestaat al.": [
  "That name already exists.",
  "Den Namen gibt es schon."
 ],
 "Onbekend land.": [
  "Unknown country.",
  "Unbekanntes Land."
 ],
 "Wisselen lukt niet in deze browser.": [
  "Switching doesn't work in this browser.",
  "Wechseln geht in diesem Browser nicht."
 ],
 "Klik op een stad voor scuttle- en capture-info, afstand en prijzen. Zoek hierboven een stad om er snel naartoe te springen.": [
  "Click a city for scuttle and capture info, distance and prices. Search a city above to jump there quickly.",
  "Klicke auf eine Stadt für Scuttle- und Capture-Infos, Entfernung und Preise. Suche oben nach einer Stadt, um schnell dorthin zu springen."
 ],
 "Prijzen van één goed in alle steden, of van één stad alle goederen. Kies een goed of typ een stad.": [
  "Prices of one good in all cities, or of one city all goods. Choose a good or type a city.",
  "Preise eines Gutes in allen Städten, oder einer Stadt alle Güter. Wähle ein Gut oder gib eine Stadt ein."
 ],
 "Zoek een goed op: je ziet welke steden het maken, en waar je het daarna met winst verkoopt.": [
  "Look up a good: you'll see which cities produce it, and where to sell it afterwards for a profit.",
  "Suche eine Ware: Du siehst, welche Städte sie herstellen, und wo du sie danach mit Gewinn verkaufst."
 ],
 "Alle 134 steden met het scheepstype voor scuttle en capture, en de levels en het loon die je ervoor nodig hebt.": [
  "All 134 cities with the ship type for scuttle and capture, and the levels and pay you need for it.",
  "Alle 134 Städte mit dem Schiffstyp für Scuttle und Capture, sowie die Level und den Lohn, die du dafür brauchst."
 ],
 "Houd bij welke schepen je in welke stad aan anker hebt liggen, met hun upgrades.": [
  "Keep track of which ships you have anchored in which city, with their upgrades.",
  "Halte fest, welche Schiffe du in welcher Stadt vor Anker liegen hast, mit ihren Upgrades."
 ],
 "Houd bij welke specialisten je hebt en wat ze samen aan je bemanning toevoegen.": [
  "Keep track of which specialists you have and what they add together to your crew.",
  "Halte fest, welche Spezialisten du hast und was sie zusammen zu deiner Crew beitragen."
 ],
 "Start": [
  "Start",
  "Start"
 ],
 "Welkom bij WoP-manager": [
  "Welcome to WoP-manager",
  "Willkommen bei WoP-manager"
 ],
 "WoP-manager is een hulppagina voor het spel World of Pirates, gemaakt door spelers voor spelers. Je vindt hier scuttle- en capture-informatie, handelsprijzen, en meer, allemaal bij elkaar.": [
  "WoP-manager is a helper page for the game World of Pirates, made by players for players. Here you'll find scuttle and capture info, trade prices, and more, all in one place.",
  "WoP-manager ist eine Hilfsseite für das Spiel World of Pirates, von Spielern für Spieler gemacht. Hier findest du Scuttle- und Capture-Infos, Handelspreise und mehr, alles an einem Ort."
 ],
 "Let op: deze site slaat niets op een server op. Alles wat je hier invult blijft alleen in jouw eigen browser. Vul hier nooit je echte e-mailadres, wachtwoord of andere persoonlijke gegevens in.": [
  "Note: this site doesn't store anything on a server. Everything you enter here stays only in your own browser. Never enter your real email address, password or other personal information here.",
  "Achtung: Diese Website speichert nichts auf einem Server. Alles, was du hier einträgst, bleibt nur in deinem eigenen Browser. Gib hier niemals deine echte E-Mail-Adresse, dein Passwort oder andere persönliche Daten ein."
 ],
 "Wat kun je hier doen": [
  "What you can do here",
  "Was du hier tun kannst"
 ],
 "Ga naar": [
  "Go to",
  "Gehe zu"
 ],
 "Reken uit hoeveel navigatie je nodig hebt om je schepen samen te laten varen, en hoeveel je nog over hebt.": [
  "Work out how much navigation you need to sail your ships together, and how much you have left.",
  "Berechne, wie viel Navigation du brauchst, um deine Schiffe gemeinsam fahren zu lassen, und wie viel dir noch übrig bleibt."
 ],
 "Naar Fleet Manager": [
  "Go to Fleet Manager",
  "Zu Fleet Manager"
 ],
 "Vul hiernaast je profiel in, en je kunt ook zien of je een stad wel of niet in kunt (vanwege natie-oorlog).": [
  "Fill in your profile on the side, and you can also see whether or not you can enter a city (because of a nation war).",
  "Trage nebenan dein Profil ein, und du siehst auch, ob du eine Stadt betreten kannst oder nicht (wegen eines Nationenkriegs)."
 ],
 "Hier kun je berekenen hoeveel schepen (en van welk type) je kunt varen met jouw level.": [
  "Here you can calculate how many ships (and which type) you can sail with your level.",
  "Hier kannst du berechnen, wie viele Schiffe (und welchen Typs) du mit deinem Level segeln kannst."
 ],
 "Hier kun je inzoomen en bij elke stad zien of ze een fort, bank en welke werf (shipyard) hebben: F = fort, B = bank, S5 = werf class 5. Klik op een stad om te zien welke scuttle- en capture-jobs er zijn en welke goederen de stad produceert. Klik bovenin op 'Prijzen van' om per goed de in- en verkoopprijzen te zien. De goederenprijzen worden elke 10 minuten ververst.": [
  "Here you can zoom in and see for each city whether it has a fort, bank and which shipyard: F = fort, B = bank, S5 = shipyard class 5. Click a city to see which scuttle and capture jobs there are and which goods the city produces. Click 'Prices of' at the top to see the buy and sell prices per good. Goods prices are refreshed every 10 minutes.",
  "Hier kannst du hineinzoomen und bei jeder Stadt sehen, ob sie ein Fort, eine Bank und welche Werft hat: F = Fort, B = Bank, S5 = Werft Klasse 5. Klicke auf eine Stadt, um zu sehen, welche Scuttle- und Capture-Jobs es gibt und welche Güter die Stadt herstellt. Klicke oben auf 'Preise von', um pro Gut die Kauf- und Verkaufspreise zu sehen. Die Güterpreise werden alle 10 Minuten aktualisiert."
 ],
 "Hier kun je per goed zien wat de prijzen zijn in elke stad.": [
  "Here you can see per good what the prices are in every city.",
  "Hier siehst du pro Gut, wie die Preise in jeder Stadt sind."
 ],
 "Hier kun je terugvinden welke scuttle- en capture-jobs er bij elke stad horen.": [
  "Here you can look up which scuttle and capture jobs belong to each city.",
  "Hier findest du, welche Scuttle- und Capture-Jobs zu welcher Stadt gehören."
 ],
 "Hier kun je invullen welke schepen je voor anker hebt liggen en waar ze liggen. Ook kun je hier aangeven welke upgrades een schip heeft.": [
  "Here you can fill in which ships you have at anchor and where they lie. You can also enter which upgrades a ship has.",
  "Hier kannst du eintragen, welche Schiffe du vor Anker hast und wo sie liegen. Du kannst hier auch angeben, welche Upgrades ein Schiff hat."
 ],
 "Hier kun je je eigen specialisten invullen met hun skills, zo heb je een beter overzicht van wat je hebt.": [
  "Here you can enter your own specialists with their skills, so you have a better overview of what you have.",
  "Hier kannst du deine eigenen Spezialisten mit ihren Fähigkeiten eintragen, damit du einen besseren Überblick hast, was du hast."
 ]
};

  var LANDEN = {Spanje: ['Spain', 'Spanien'], Engeland: ['England', 'England'], Holland: ['Holland', 'Holland'],
    Frankrijk: ['France', 'Frankreich'], 'de piraten': ['the pirates', 'die Piraten'], Piraten: ['Pirates', 'Piraten'], Portugal: ['Portugal', 'Portugal']};
  function land(naam) { return LANDEN[naam] ? LANDEN[naam][nr] : naam; }
  function landen(lijst) { return lijst.split(', ').map(land).join(', '); }
  function wanneer(w) { return w.replace(/(\S+) om (\d{1,2}:\d{2})( \(van de site\))?/g, function (x, d, t) { return d + (nr ? ' um ' : ' at ') + t; }); }

  // [patroon, Engels, Duits]; een functie mag ook
  var STUK = [
    [/^Speler (\d+) \((.+)\)$/, function (m, n, l) { return (nr ? 'Spieler ' : 'Player ') + n + ' (' + land(l) + ')'; }],
    [/^(.+) \((Spanje|Engeland|Frankrijk|Holland|Portugal|de piraten)\)$/, function (m, a, l) { return a + ' (' + land(l) + ')'; }],
    [/^WoP-manager \[Speler (\d+)\]$/, 'WoP-manager [Player $1]', 'WoP-manager [Spieler $1]'],
    [/^Welk land speel je\?[\s\S]*$/, 'Which country do you play? Type the number:\n1 Spain\n2 England\n3 Holland\n4 France\n5 Pirates\n6 Portugal', 'Welches Land spielst du? Tipp die Nummer:\n1 Spanien\n2 England\n3 Holland\n4 Frankreich\n5 Piraten\n6 Portugal'],
    [/^koop (\S+)$/, 'buy $1', 'Kauf $1'],
    [/^verkoop (\S+)$/, 'sell $1', 'Verkauf $1'],
    [/^Prijzen van (\S+) om (\d{1,2}:\d{2})( \(van de site\))? \(speltijd\)$/, 'Prices as of $1 at $2 (game time)', 'Preise vom $1 um $2 (Spielzeit)'],
    [/^Prijzen van (\S+) om (\d{1,2}:\d{2})( \(van de site\))?$/, 'Prices as of $1 at $2', 'Preise vom $1 um $2'],
    [/^In (.+), prijzen van (.+)$/, function (m, s, w) { return 'In ' + s + (nr ? ', Preise vom ' : ', prices as of ') + wanneer(w); }],
    [/^Van (.+) heb je nog geen prijzen\.$/, 'No prices for $1 yet.', 'Für $1 gibt es noch keine Preise.'],
    [/^Maakt: (.+)\.$/, 'Produces: $1.', 'Stellt her: $1.'],
    [/^Nodig: Nav (\d+), Weapons (\d+), Fencing (\d+)$/, 'Needed: Nav $1, Weapons $2, Fencing $3', 'Nötig: Nav $1, Weapons $2, Fencing $3'],
    [/^(\d+) zeemijl van (.+)$/, '$1 nautical miles from $2', '$1 Seemeilen von $2'],
    [/^ETA (\S+) \(minder dan 1 min\)$/, 'ETA $1 (less than 1 min)', 'ETA $1 (unter 1 Min.)'],
    [/^ETA (\S+) \((\d+) min\)$/, 'ETA $1 ($2 min)', 'ETA $1 ($2 Min.)'],
    [/^Langs de kust gevaren bij (.+) knoop\.$/, 'Sailed along the coast at $1 knots.', 'Entlang der Küste bei $1 Knoten.'],
    [/^Rechte lijn bij (.+) knoop; wind en land maken het langer\.$/, 'Straight line at $1 knots; wind and land make it longer.', 'Luftlinie bei $1 Knoten; Wind und Land machen es länger.'],
    [/^Vul rechts bij "Ik ben nu in" je stad in om hem hier te zien\.$/, 'Fill in your city on the right under "I\'m currently in" to see it here.', 'Trage rechts bei "Ich bin gerade in" deine Stadt ein, um sie hier zu sehen.'],
    [/^Jouw positie: (.+)$/, 'Your position: $1', 'Deine Position: $1'],
    [/^(.+): stad met fort, (.+) is in oorlog met (.+)\. Niet binnen: oorlog\.$/, function (m, s, v, e) {
      return nr ? s + ': Stadt mit Fort, ' + land(v) + ' ist im Krieg mit ' + land(e) + '. Kein Zutritt: Krieg.'
        : s + ': city with a fort, ' + land(v) + ' is at war with ' + land(e) + '. Cannot enter: at war.';
    }],
    [/^⚔ Niet binnen: oorlog$/, '⚔ Cannot enter: at war', '⚔ Kein Zutritt: Krieg'],
    [/^⚔ (.+) in oorlog met: (.+)$/, function (m, l, lijst) { return '⚔ ' + land(l) + (nr ? ' im Krieg mit: ' : ' at war with: ') + landen(lijst); }],
    [/^(.+) heeft nu geen oorlog$/, function (m, l) { return land(l) + (nr ? ' ist gerade in keinem Krieg' : ' is not at war right now'); }],
    [/^Bekeken om (\d{1,2}:\d{2})(?: op ([\d\-]+))?(\. Kan verouderd zijn\.)?$/, function (m, t, d, oud) {
      return nr ? 'Stand ' + t + (d ? ' am ' + d : '') + (oud ? '. Vielleicht veraltet.' : '') : 'Checked at ' + t + (d ? ' on ' + d : '') + (oud ? '. May be outdated.' : '');
    }],
    [/^Wijzigingen \((\d+)\)$/, 'Changes ($1)', 'Änderungen ($1)'],
    [/^(\S+) tussen (\S+) en (\S+): (oorlog met|vrede met) (.+)$/, function (m, d, a, b, soort, l) {
      var oorlog = soort === 'oorlog met';
      return nr ? d + ' zwischen ' + a + ' und ' + b + ': ' + (oorlog ? 'Krieg mit ' : 'Frieden mit ') + land(l)
        : d + ' between ' + a + ' and ' + b + ': ' + (oorlog ? 'at war with ' : 'at peace with ') + land(l);
    }],
    [/^Overgeslagen door oorlog: (.+)\.$/, 'Skipped due to war: $1.', 'Wegen Krieg ausgelassen: $1.'],
    [/^± (.+) \(verwacht\)$/, '± $1 (expected)', '± $1 (erwartet)'],
    [/^(\d+) (\S+) voor (\$ \S+) \((verlies|winst) (.+) per stuk\)$/, function (m, n, g, p, soort, b) {
      return nr ? n + ' ' + g + ' für ' + p + ' (' + (soort === 'winst' ? 'Gewinn ' : 'Verlust ') + b + ' pro Stück)'
        : n + ' ' + g + ' for ' + p + ' (' + (soort === 'winst' ? 'profit ' : 'loss ') + b + ' per item)';
    }],
    [/^(\d+) (\S+) voor (\$ \S+)$/, '$1 $2 for $3', '$1 $2 für $3'],
    [/^Upgrades: (\d+) van (\d+) gebruikt \(sails hoogstens 3\)\.$/, 'Upgrades: $1 of $2 used (sails at most 3).', 'Upgrades: $1 von $2 genutzt (Sails höchstens 3).'],
    [/^Upgrades over: (\d+)$/, 'Upgrades left: $1', 'Upgrades übrig: $1'],
    [/^Een (.+) kan maar (\d+) upgrades hebben\.$/, 'A $1 can only have $2 upgrades.', 'Ein $1 kann nur $2 Upgrades haben.'],
    [/^Niet opgeslagen\. (.+) Vul het aantal upgrades in, niet de waarde\.$/, function (m, f) {
      return (nr ? 'Nicht gespeichert. ' : 'Not saved. ') + vertaal(f) + (nr ? ' Trage die Anzahl Upgrades ein, nicht den Wert.' : ' Fill in the number of upgrades, not the value.');
    }],
    [/^(.+) verwijderen\?$/, 'Remove $1?', '$1 entfernen?'],
    [/^Samen (\d+) stuks\.$/, 'Total $1 items.', 'Zusammen $1 Stück.'],
    [/^Samen (\$ \S+) ontvangen\.( (Verlies|Winst) (\$ [\d.,]+)(.*))?$/, function (m, s, x, soort, b) {
      var uit = nr ? 'Zusammen ' + s + ' erhalten.' : 'Total ' + s + ' received.';
      return soort ? uit + ' ' + (soort === 'Winst' ? (nr ? 'Gewinn ' : 'Profit ') : (nr ? 'Verlust ' : 'Loss ')) + b + '.' : uit;
    }],
    [/^Samen (\$ \S+) betaald\.$/, 'Total $1 paid.', 'Zusammen $1 bezahlt.'],
    [/^(.*[.!]) Prijs vanzelf ingevuld: ([^,]+), (.+)\. Klopt hij niet, typ dan de echte prijs\.$/, function (m, basis, s, w) {
      return vertaal(basis) + (nr ? ' Preis automatisch eingetragen: ' : ' Price filled in automatically: ') + s + ', ' + wanneer(w)
        + (nr ? '. Stimmt er nicht, tipp den echten Preis.' : ". If it's wrong, type the real price.");
    }],
    [/^Samen (\$ [\d.,]+)\. Verkoop in één keer: dan krijg je voor alles deze prijs, daarna zakt hij\.$/, 'Total $1. Sell it all at once: you get this price for everything, then it drops.', 'Zusammen $1. Verkaufe alles auf einmal: Dann bekommst du für alles diesen Preis, danach sinkt er.'],
    [/^(\d+) stuks zonder bekende inkoopprijs staan er niet bij\.$/, '$1 items without a known buy price are not included.', '$1 Stück ohne bekannten Einkaufspreis fehlen.'],
    [/^Er staat maar (\d+) (\S+) aan boord\. Toch opschrijven\?$/, 'Only $1 $2 on board. Write it down anyway?', 'Es sind nur $1 $2 an Bord. Trotzdem aufschreiben?'],
    [/^Geschiedenis \((\d+)\)$/, 'History ($1)', 'Verlauf ($1)'],
    [/^(Gekocht|Buit|Verkocht|Aan de crew gegeven 🎉|Verloren): (\d+) (.+?)(, bedrag onbekend| voor (\$ [^()]+) \((\$ [^()]+) per stuk\))?$/, function (m, wat, n, g, rest, p, stuk) {
      var w = {Gekocht: ['Bought', 'Gekauft'], Buit: ['Loot', 'Beute'], Verkocht: ['Sold', 'Verkauft'], 'Aan de crew gegeven 🎉': ['Given to the crew 🎉', 'An die Crew gegeben 🎉'], Verloren: ['Lost', 'Verloren']}[wat][nr];
      var eind = !rest ? '' : p ? (nr ? ' für ' + p + ' (' + stuk + ' pro Stück)' : ' for ' + p + ' (' + stuk + ' per item)') : (nr ? ', Betrag unbekannt' : ', amount unknown');
      return w + ': ' + n + ' ' + g + eind;
    }],
    [/^(.+) · speldatum (.+)$/, '$1 · game date $2', '$1 · Spieldatum $2'],
    [/^speldatum (.+)$/, 'game date $1', 'Spieldatum $1'],
    [/^(verlies|winst) (\$ [\d.,]+)$/, function (m, soort, b) { return (soort === 'winst' ? (nr ? 'Gewinn ' : 'profit ') : (nr ? 'Verlust ' : 'loss ')) + b; }],
    [/^(\d+) verkochte stuks tellen niet mee: inkoopprijs of opbrengst onbekend\.$/, "$1 sold items don't count: buy price or proceeds unknown.", '$1 verkaufte Stück zählen nicht: Einkaufspreis oder Erlös unbekannt.'],
    [/^\$ 0 \(buit\)$/, '$ 0 (loot)', '$ 0 (Beute)'],
    [/^([\d.]+) t\/m ([\d.]+)$/, '$1 to $2', '$1 bis $2'],
    [/^Klik om iets op te schrijven voor (.+)$/, 'Click to write something down for $1', 'Klicken, um etwas zu $1 aufzuschreiben'],
    [/^betaald (.+) · hier (.+)$/, 'paid $1 · here $2', 'bezahlt $1 · hier $2'],
    [/^buit · hier (.+)$/, 'loot · here $1', 'Beute · hier $1'],
    [/^betaald (.+)$/, 'paid $1', 'bezahlt $1'],
    [/^winst (\$ .+)$/, 'profit $1', 'Gewinn $1'],
    [/^naar (.+) (\$ [\d.,]+) · (\d+) zeemijl$/, 'to $1 $2 · $3 nautical miles', 'nach $1 $2 · $3 Seemeilen'],
    [/^(± )?\+([\d.]+) per stuk$/, '$1+$2 per item', '$1+$2 pro Stück']
  ];

  function vertaal(s) {
    if (!s) return s;
    var voor = s.match(/^\s*/)[0], na = s.match(/\s*$/)[0], kern = s.trim();
    if (!kern) return s;
    if (WOORD.hasOwnProperty(kern)) return voor + WOORD[kern][nr] + na;
    var icoon = kern.match(/^(\S+)\s(.+)$/);                     // bv. "🗺 Kaart": icoon + spatie + bekend woord
    if (icoon && !/[A-Za-z0-9]/.test(icoon[1]) && WOORD.hasOwnProperty(icoon[2])) return voor + icoon[1] + ' ' + WOORD[icoon[2]][nr] + na;
    for (var i = 0; i < STUK.length; i++) {
      var p = STUK[i], m = kern.match(p[0]);
      if (!m) continue;
      if (typeof p[1] === 'function') return voor + p[1].apply(null, m) + na;
      return voor + p[1 + nr].replace(/\$(\d)/g, function (x, n) { return m[n] || ''; }) + na;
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
    document.documentElement.lang = taal;
    var oudBevestig = window.confirm, oudMeld = window.alert, oudVraag = window.prompt;
    window.confirm = function (t) { return oudBevestig.call(window, vertaal(t)); };
    window.alert = function (t) { return oudMeld.call(window, vertaal(t)); };
    window.prompt = function (t, d) { return oudVraag.call(window, vertaal(t), d); };
    knoop(document.body);
    new MutationObserver(function (lijst) {
      lijst.forEach(function (m) {
        if (m.type === 'childList') m.addedNodes.forEach(knoop);
        else knoop(m.target);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'placeholder'] });
  }

  window.WOP_TAAL = taal;
  window.wopZetTaal = function (t) {
    try { localStorage.setItem('wop-manager-taal', t); } catch (e) {}
    location.reload();
  };
  function init() {
    ['nl', 'en', 'de'].forEach(function (t) {
      var k = document.getElementById('taal' + t.charAt(0).toUpperCase() + t.slice(1));
      if (k) k.classList.toggle('aan', taal === t);
    });
    if (taal !== 'nl') start();
  }
  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();
